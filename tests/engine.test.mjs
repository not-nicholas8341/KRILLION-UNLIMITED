import test from 'node:test'
import assert from 'node:assert/strict'
import '../dist/engine.js'
const { Dive, DURATION, ROUNDS, TIERS, MISS, match, deal, shareText } = globalThis.Deepdrop

const example = {
  tiers:['Apple|Pear', 'Coconut|Peach', 'Clementine|Plum', 'Açaí~Açaí Berry|The Foo & Bar', 'Rambutan'],
  herring:'Pear'
}
const bank = Array.from({length:28}, (_, i) => ({ ...example, id:'q'+i, group:i%7, family:'f'+i%14, starter:i%3===0 }))
const byId = new Map(bank.map(q => [q.id,q]))
const create = () => new Dive(bank.slice(0,ROUNDS),100)
const restore = (dive, now) => Dive.restore(JSON.parse(JSON.stringify(dive.save())), byId, now)

test('aliases, accents, whitespace, casing, articles and common typos', () => {
  for (const raw of [' aÇaÍ ','acai','Acai berry','açaí-berry']) assert.equal(match(example,raw).name,'Açaí')
  for (const raw of ['The Foo and Bar','foo & BAR']) assert.equal(match(example,raw).tier,3)
  for (const raw of ['cocnout','coconuut','coonut','cocontt']) assert.equal(match(example,raw).name,'Coconut')
  assert.equal(match(example,'Clemnitne').name,'Clementine')
  assert.equal(TIERS[match(example,'pear').tier].points,15)
})

test('no arbitrary short guesses, fuzzy numbers, tied guesses, or spelling shortcuts', () => {
  for (const raw of ['','!!',' xyz! ', 'coin','bean','pear apple','p','app']) assert.equal(match(example,raw),null)
  const pool = {tiers:['Model 88|Model 99|cards|cords']}
  assert.equal(match(pool,'model 98'),null)
  assert.equal(match(pool,'curds'),null)
  assert.equal(match({...example,strict:true}, 'applle'),null)
  assert.equal(match({...example,strict:true}, 'ap ple'),null)
})

test('a retry costs time but no points or round; an answer locks until continue', () => {
  const d = create()
  assert.equal(d.submit('nothing',500),'retry')
  assert.equal(d.remaining(500),DURATION-400)
  assert.equal(d.round,0)
  assert.equal(d.results.length,0)
  assert.equal(d.submit('Apple',510),'accepted')
  assert.equal(d.submit('Rambutan',515),'locked')
  assert.equal(d.score,10)
  assert.equal(d.depth,100)
  assert.equal(d.next(520),true)
  assert.equal(d.next(521),false)
  assert.equal(d.round,1)
  assert.equal(d.remaining(521),DURATION-1)
})

test('expired timer, refresh before or after timeout, and manual pass', () => {
  const d = create()
  assert.equal(restore(d,20100).remaining(20100),5000)
  const expired = restore(d,40000)
  assert.equal(expired.phase,'reveal')
  assert.equal(expired.last.reason,'timeout')
  assert.equal(d.submit('Apple',100+DURATION),'miss')
  assert.equal(d.last.tier,MISS)
  assert.equal(d.last.reason,'timeout')
  d.next(50000)
  assert.equal(d.submit('',50500,true),'miss')
  assert.equal(d.last.reason,'pass')
  assert.equal(d.depth,0)
  assert.equal(restore(d,90000).results.length,2)
})

test('seven perfect rounds end at 7,000 meters and share no answers', () => {
  let d = create()
  for (let i=0; i<ROUNDS; i++) {
    assert.equal(d.round,i)
    assert.equal(d.submit('Rambutan',i*1000+101),'accepted')
    assert.equal(d.phase,'reveal')
    d.next(i*1000+102)
    d = restore(d,i*1000+103)
  }
  assert.equal(d.phase,'summary')
  assert.equal(d.depth,7000)
  assert.equal(d.score,700)
  assert.equal(d.next(9000),false)
  assert.equal(d.submit('Apple',9000),'locked')
  assert.ok(shareText(d).endsWith('🟨'.repeat(7)))
  assert.ok(!shareText(d).includes('Rambutan'))
})

test('invalid saved data fails safely', () => {
  for (const x of [null,{}, {ids:[]}, {phase:'reveal', results:[]}, {results:[{tier:4,name:'Apple'}]}, {results:[null]}, {deadline:Infinity}]) {
    assert.equal(Dive.restore({...create().save(),phase:'bad',...x},byId,100),null)
  }
  const d = create()
  d.submit('Apple',1000)
  const s = d.save()
  s.results[0].tier = 4
  assert.equal(Dive.restore(s, byId, 1010),null)
})

test('unlimited replay cycles through groups without repeating the last set', () => {
  let last = [], recent = []
  for (let i=0; i<250; i++) {
    const ids = deal(bank, recent)
    assert.equal(new Set(ids).size,7)
    assert.equal(ids.some(id=>last.includes(id)),false)
    assert.equal(new Set(ids.map(id=>byId.get(id).family)).size,7)
    last = ids
    recent = recent.concat(ids).slice(-bank.length)
  }
})
