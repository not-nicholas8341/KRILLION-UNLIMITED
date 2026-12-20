'use strict'

// Pure rules. Dates and random values are passed in so the clock, replay and
// late submissions have the same behavior in the browser and in tests.
globalThis.Deepdrop = (() => {
  const ROUNDS = 7
  const DURATION = 25000
  const TIERS = [
    {name:'Common',      points:10,  color:'#c8e5fa', emoji:'⬜', icon:'shell'},
    {name:'Uncommon',    points:30,  color:'#66ffbb', emoji:'🟩', icon:'starfish'},
    {name:'Rare',        points:60,  color:'#53e6ff', emoji:'🟦', icon:'jelly'},
    {name:'Epic',        points:85,  color:'#e0a4ff', emoji:'🟪', icon:'octopus'},
    {name:'Legendary',   points:100, color:'#ffdf56', emoji:'🟨', icon:'pearl'},
    {name:'Red herring', points:15,  color:'#ff9786', emoji:'🟥', icon:'herring'},
    {name:'Miss',        points:0,   color:'#adbfdd', emoji:'⬛', icon:'anchor'},
  ]
  const MISS = 6
  const RED_HERRING = 5
  const indices = new WeakMap()

  function normalize(value) {
    return String(value).toLowerCase().normalize('NFKD')
      .replace(/\p{Mark}/gu, '').replace(/&/g,'and')
      .replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/ø/g,'o')
      .replace(/ß/g,'ss').replace(/ł/g,'l').replace(/ð/g,'d').replace(/ı/g,'i')
      .replace(/[^\p{Letter}\p{Number}]/gu, '')
  }

  const stripArticle = text=>text.replace(/^(?:a|an|the)[\s\p{P}]+/iu,'')
  function indexFor(question) {
    if (indices.has(question)) return indices.get(question)
    const literal = new Map(), exact = new Map(), variants = new Map(), plurals = new Map(), entries = []
    // Proper names and word clues may depend on the exact spelling.
    const flexible = /^(casual|easy)-/.test(question.id) && !question.variant &&
      ['animals','food','home','outdoors','school','creative','travel','classics'].includes(question.group)
    const singular = value=>value.replace(/ies$/, 'y').replace(/(ch|sh|ss|x|zz|bus)es$/, '$1').replace(/([^su])s$/, '$1')
    const special = new Set((question.herring || '').split('|').filter(Boolean).map(normalize))
    const sets = typeof question.tiers === 'function' ? question.tiers() : question.tiers
    let legendaryAssigned = false
    const previousLegendary = new Set()
    sets.forEach((row, i) => {
      if (!row) return
      for (const candidate of row.split('|')) {
        const [name, ...aliases] = candidate.split('~').map(s => s.trim())
        let tier = special.has(normalize(name)) ? RED_HERRING : i
        if (tier === 4 && question.daily==null) {
          if (legendaryAssigned) {
            previousLegendary.add(name)
            tier = 3
          }
          legendaryAssigned = true
        }
        const item = {name, tier}
        entries.push(item)
        for (const alias of [name, ...aliases]) {
          const key = normalize(alias)
          if (!key) continue
          literal.set(alias.toLowerCase(),item)
          if (!exact.has(key)) exact.set(key, item)
          if (question.strict) continue
          if (flexible && key.length>=4) {
            const root=singular(key)
            if (!plurals.has(root)) plurals.set(root,item)
            else if (plurals.get(root)!==item) plurals.set(root,null)
          }
          const forms = []
          if (stripArticle(alias)!==alias) forms.push(stripArticle(alias))
          if (alias.includes('&')) forms.push(alias.replaceAll('&',''))
          for (const form of forms) {
            const v = normalize(form)
            if (variants.has(v) && variants.get(v) !== item) variants.set(v, null)
            else variants.set(v, item)
          }
        }
      }
    })
    for (const [key, item] of variants) if (key && item && !exact.has(key)) exact.set(key, item)
    const index = {literal, exact, entries, previousLegendary, inflected: flexible ? key=>plurals.get(singular(key)) : null}
    indices.set(question, index)
    return index
  }

  // Bounded optimal string alignment. One swapped pair counts as one mistake.
  function distance(a, b, limit) {
    if (Math.abs(a.length-b.length) > limit) return limit + 1
    let older, prev = Array.from({length:b.length+1}, (_, i) => i)
    for (let i=1; i<=a.length; i++) {
      const next = new Array(b.length+1).fill(limit+1)
      next[0] = i
      let smallest = i
      for (let j=Math.max(1, i-limit); j<=Math.min(b.length, i+limit); j++) {
        let step = Math.min(prev[j]+1, next[j-1]+1, prev[j-1]+Number(a[i-1]!==b[j-1]))
        if (i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])
          step = Math.min(step, older[j-2]+1)
        smallest = Math.min(smallest, next[j] = step)
      }
      if (smallest > limit) return limit+1
      older = prev
      prev = next
    }
    return prev[b.length]
  }

  function match(question, raw, fuzzy=true) {
    const value = raw.trim()
    if (!value || value.length>120) return null
    if (question.strict && !/^[a-z]+$/i.test(value)) return null
    const {literal,exact,inflected} = indexFor(question)
    const hit = literal.get(value.toLowerCase()) || exact.get(normalize(value))
    if (hit) return hit
    // A spelling question really does need a correctly spelled word.
    if (question.strict) return null
    const bare = stripArticle(value)
    const key = normalize(bare)
    const variant = literal.get(bare.toLowerCase()) || exact.get(key) || inflected?.(key)
    if (variant) return variant
    if (!fuzzy || key.length < 4 || /\d/.test(key)) return null
    let best = null, bestDistance = 3, tied = false
    for (const [alias, entry] of exact) {
      if (alias.length < 4 || /\d/.test(alias)) continue
      const limit = Math.min(bestDistance, Math.min(alias.length, key.length)>=9 ? 2 : 1)
      if (Math.abs(alias.length-key.length)>limit) continue
      const d = distance(key, alias, limit)
      if (d > limit) continue
      // Avoid treating a different short word with one changed letter as a guess.
      if (alias.length===4 && key.length===4 && [...alias].sort().join('')!==[...key].sort().join('')) continue
      if (d < bestDistance) {
        best = entry
        bestDistance = d
        tied = false
      } else if (entry!==best) tied = true
    }
    return tied ? null : best
  }

  function suggest(question, raw) {
    return match(question,raw,false) ? null : match(question,raw)
  }

  function shuffle(items, random) {
    const a = [...items]
    for (let i=a.length-1; i>0; i--) {
      const j = Math.floor(random()*(i+1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  // Recent prompts fall behind unseen ones. Families keep questions with
  // substantially overlapping answers out of the same dive.
  function deal(bank, recent = [], random = Math.random) {
    // Choose a whole unseen daily set. The importer preserves source order.
    if (bank[0]?.daily!=null) {
      const groups=[]
      for (let i=0;i<bank.length;i+=ROUNDS) groups.push(bank.slice(i,i+ROUNDS))
      const lastSeen=new Map(recent.map((id,i)=>[id,i+1]))
      const age=group=>lastSeen.get(group[0].id)||0
      const oldest=Math.min(...groups.map(age))
      const choices=groups.filter(group=>age(group)===oldest)
      return choices[Math.floor(random()*choices.length)].map(q=>q.id)
    }
    if (new Set(bank.map(q => q.id)).size < ROUNDS) throw new Error('Insufficient prompts')
    const recency = new Map(recent.map((id,i) => [id, i+1]))
    const lastDive = new Set(recent.slice(-ROUNDS))
    const list = shuffle(bank, random)
    const picked = [], groups = new Map(), families = new Set(), topics = new Set()
    let variants = 0
    const penalty = (q, first) =>
      1e6 * Number(lastDive.has(q.id)) +
      1e5 * Number(families.has(q.family || q.id)) +
      5e4 * Number(Boolean(q.variant) && variants>=1) +
      1e4 * Number(first && !q.starter) +
      2000 * (groups.get(q.group) || 0) +
      500 * Number(topics.has(q.topic)) +
      (q.variant ? 2500 : 100) * (recency.get(q.id) || 0) / Math.max(1, recent.length)
    for (let i=0; i<ROUNDS; i++) {
      let best = 0, cost = Infinity
      list.forEach((q,n) => {
        const rank = penalty(q, i===0)
        if (rank < cost) { cost = rank; best = n }
      })
      const [item] = list.splice(best, 1)
      picked.push(item.id)
      if (item.variant) variants++
      families.add(item.family || item.id)
      groups.set(item.group, (groups.get(item.group) || 0)+1)
      topics.add(item.topic)
    }
    return picked
  }

  class Dive {
    constructor(questions, now) {
      this.questions = questions
      this.phase = 'question'
      this.deadline = now + DURATION
      this.results = []
    }

    get round() { return this.results.length - Number(this.phase !== 'question') }
    get current() { return this.questions[this.round] }
    get last() { return this.results.at(-1) }
    get score() { return this.results.reduce((sum,r) => sum+TIERS[r.tier].points, 0) }
    get depth() { return this.score * 10 }

    remaining(now) {
      return Math.max(0, Math.min(DURATION, this.deadline-now))
    }

    submit(raw, now, pass = false) {
      if (this.phase !== 'question') return 'locked'
      const timeout = this.remaining(now)===0
      const item = (timeout || pass) ? null : match(this.current, raw)
      if (!timeout && !pass && !item) return 'retry'
      this.results.push(item ? {tier:item.tier, name:item.name} :
        {tier:MISS, name:'', reason:timeout?'timeout':'pass'})
      this.phase = 'reveal'
      this.deadline = 0
      return item ? 'accepted' : 'miss'
    }

    next(now) {
      if (this.phase !== 'reveal') return false
      if (this.results.length === ROUNDS) this.phase = 'summary'
      else {
        this.phase = 'question'
        this.deadline = now + DURATION
      }
      return true
    }

    save() {
      return {ids:this.questions.map(q=>q.id), phase:this.phase, deadline:this.deadline, results:this.results}
    }

    static restore(data, byId, now) {
      if (!data || !Array.isArray(data.ids) || data.ids.length!==ROUNDS ||
          new Set(data.ids).size!==ROUNDS || !data.ids.every(id => byId.has(id)) ||
          !Array.isArray(data.results) || data.results.length>ROUNDS ||
          !['reveal','question','summary'].includes(data.phase)) return null
      if (data.phase==='question' && (!Number.isFinite(data.deadline) ||
          data.deadline>now+DURATION || data.results.length===ROUNDS)) return null
      if (data.phase==='reveal' && !data.results.length) return null
      if (data.phase==='summary' && data.results.length!==ROUNDS) return null
      const dive = new Dive(data.ids.map(id => byId.get(id)), now)
      for (const [i, result] of data.results.entries()) {
        if (result?.tier===MISS && ['pass','timeout'].includes(result.reason)) {
          dive.results.push({tier:MISS, name:'', reason:result.reason})
        } else {
          const index = indexFor(dive.questions[i])
          // Keep points that were awarded before the one-Legendary rule.
          if (result?.tier === 4 && index.previousLegendary.has(result.name)) {
            dive.results.push({tier:4, name:result.name})
            continue
          }
          const item = index.entries.find(e=>e.name===result?.name && e.tier===result.tier)
          if (!item) return null
          dive.results.push({...item})
        }
      }
      dive.phase = data.phase
      dive.deadline = data.deadline
      if (dive.phase==='question' && dive.remaining(now)===0) dive.submit('',now)
      return dive
    }
  }

  function shareText(dive) {
    const squares = dive.results.map(r => TIERS[r.tier].emoji).join('')
    return 'Deepdrop · ' + dive.depth.toLocaleString('en-US') + ' m · ' + dive.score + '/700\n' + squares
  }

  function zone(depth) {
    if (depth>=7000) return 'Trench floor'
    if (depth>=6000) return 'Hadal trench'
    if (depth>=4000) return 'Abyssal plain'
    if (depth>=1000) return 'Midnight zone'
    if (depth>=200) return 'Twilight zone'
    return 'Sunlit reef'
  }
  return {TIERS, ROUNDS, DURATION, MISS, RED_HERRING, normalize, indexFor, match, suggest, deal, Dive, shareText, zone}
})()
