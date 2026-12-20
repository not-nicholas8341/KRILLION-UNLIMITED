'use strict'

;(() => {
  const {Dive, ROUNDS, DURATION, TIERS, MISS, RED_HERRING, deal, indexFor, normalize, shareText} = Deepdrop
  const $=id=>document.getElementById(id)
  function make(tag, text, cls) {
    const el=document.createElement(tag)
    if (text != null) el.textContent=text
    if (cls) el.className=cls
    return el
  }
  const fmt=n=>n.toLocaleString('en-US')
  const depthText=n=>fmt(n)+' m'
  const byId=new Map(DIVE_BANK.map(q=>[q.id,q]))
  const bands=[0,RED_HERRING,1,2,3,4]
  let dive=null, view='home', revealed=0, tick=0, clock=0, copyTimer=0
  let dialogFocus=null, previousDialog=null
  let saveAvailable=true

  function read(key,fallback,session=false) {
    try {
      const value=(session?sessionStorage:localStorage).getItem('deepdrop.1.'+key)
      return value ? JSON.parse(value) : fallback
    } catch {return fallback}
  }
  function write(key,value,session=false) {
    try {
      const db=session?sessionStorage:localStorage
      if(value===null) db.removeItem('deepdrop.1.'+key)
      else db.setItem('deepdrop.1.'+key,JSON.stringify(value))
    } catch {saveAvailable=false}
  }
  let sound=read('audio',true)!==false
  let stats=read('stats',{})
  if (!stats || !Array.isArray(stats.items) || !Number.isInteger(stats.count) || !Number.isFinite(stats.high))
    stats={count:0,high:0,items:[],total:0}
  let recent=read('recent',[])
  if (!Array.isArray(recent)) recent=[]

  function save() {write('dive',dive?.save() || null,true)}
  function soundState() {
    Sonar.enable(sound)
    $('sound').setAttribute('aria-pressed',String(sound))
    $('sound').title=sound?'Mute sound':'Enable sound'
    Pixel.mount($('sound').firstElementChild, sound?'sound':'mute')
  }
  function icon(name) {
    const holder=make('span',null,'glyph')
    Pixel.mount(holder,name)
    return holder
  }
  const colored=(element,tier)=>{
    element.style.setProperty('--accent',TIERS[tier].color)
    return element
  }
  function motion(el,cls='enter') {
    el.classList.remove(cls)
    void el.offsetWidth
    el.classList.add(cls)
  }


  let scrolling=false
  let station=DiveTransition.stop('home')
  let settle=null

  function arrival() {
    scrolling=false
    if(view==='question') {
      counters(dive.depth)
      tick=0
      clock=setInterval(updateTime,50)
      updateTime()
      $('answer').focus({preventScroll:true})
    } else if(view==='reveal') {
      counters(dive.depth)
      revealed=Ocean.diveScroll?0:performance.now()
      $('next').focus({preventScroll:true})
      $('announcer').textContent=[$('rating').textContent,dive.last.name,
        TIERS[dive.last.tier].points+' points',$('hint').textContent].filter(Boolean).join('. ')
    } else if(view==='summary') {
      $('announcer').textContent='Dive complete. '+dive.score+' points. '+depthText(dive.depth)
      $('again').focus({preventScroll:true})
    }
  }

  function scrollToScreen(render) {
    // Results are readable during ascent. A replay can finish that trip early.
    settle?.()
    const oldScreen=$(view)
    const from=station
    scrolling=true
    render()
    station=DiveTransition.stop(view,dive.round,dive.depth)
    const result=view==='reveal' ? dive.last : null
    const path=DiveTransition.route(from,station,result && TIERS[result.tier])
    if (view==='question') {
      // Keep the checkpoint within the engine’s restorable 25-second window.
      dive.deadline=Date.now()+DURATION
      save()
    }
    settle=DiveTransition.run({
      path,oldScreen,nextScreen:$(view),result,count:counters,
      land(){
        if (document.hidden) return
        if (result) Sonar.play(result.tier===MISS?'miss':'win',result.tier)
        else if (view==='summary') Sonar.play('end')
        else if (view==='question') Sonar.play('go')
      },
      finish(){
        if(view==='question') {
          dive.deadline=Date.now()+DURATION
          save()
        }
        arrival()
      }
    })
  }

  function viewPage(page) {
    view=page
    clearInterval(clock)
    document.body.dataset.page=page
    for (const id of ['home','question','reveal','summary']) $(id).hidden=id!==page
    const match=page==='question'||page==='reveal'
    $('best').textContent=depthText(stats.high)
    $('bestButton').hidden=match
    $('help').hidden=page!=='home'
    $('homeButton').hidden=page==='home'
    for (const id of ['progress','gauges']) $(id).hidden=!match
    if (match) {
      $('round').textContent='Round '+(dive.round+1)+' of '+ROUNDS
      $('pips').replaceChildren()
      for(let i=0; i<ROUNDS; i++) {
        const p=make('i')
        const r=dive.results[i]
        if (r && r.tier!==MISS) p.style.backgroundColor=TIERS[r.tier].color
        else if (r) p.className='failed'
        else if (i===dive.round) p.className='current'
        $('pips').append(p)
      }
    }
    window.scrollTo(0,0)
  }
  function counters(depth,score=Math.round(depth/10)) {
    const meters=depthText(depth), points=fmt(score)
    if ($('depth').textContent!==meters) $('depth').textContent=meters
    if ($('score').textContent!==points) $('score').textContent=points
  }
  function start() {
    if (scrolling || (view!=='home' && view!=='summary')) return
    Sonar.unlock()
    const ids=deal(DIVE_BANK,recent)
    recent=recent.concat(ids).slice(-DIVE_BANK.length)
    write('recent',recent)
    clearInterval(clock)
    dive=new Dive(ids.map(id=>byId.get(id)),Date.now())
    scrollToScreen(showQuestion)
  }
  function home() {
    settle?.()
    settle=null
    if ($('dialog').open) $('dialog').close()
    dive=null
    save()
    viewPage('home')
    station=DiveTransition.stop('home')
    Ocean.place(station)
    $('announcer').textContent=''
  }

  function updateTime() {
    if (scrolling || view!=='question') return
    const now=Date.now(), left=dive.remaining(now)
    if (left<=0) {
      submit(false, now)
      return
    }
    const seconds=Math.ceil(left/1000)
    $('air').style.transform='scaleX('+(left/DURATION)+')'
    if (tick!==seconds) {
      tick=seconds
      $('time').textContent=seconds+'s'
      $('time').parentElement.classList.toggle('urgent', seconds<=5)
      if(seconds<=5) Sonar.play('tick')
    }
  }
  function showQuestion() {
    viewPage('question')
    const {prompt,topic}=dive.current
    $('topic').textContent='Prompt '+(dive.round+1)+' of '+ROUNDS+' · '+topic
    $('prompt').textContent=prompt
    $('answer').value=''
    $('answer').removeAttribute('aria-invalid')
    $('feedback').textContent=''
    $('controls').hidden=false
    $('air').style.transform='scaleX(1)'
    $('time').textContent=Math.ceil(DURATION/1000)+'s'
    $('time').parentElement.classList.remove('urgent')
  }
  function submit(pass=false,now=Date.now()) {
    if(scrolling || view!=='question') return
    const raw=$('answer').value.trim()
    if (!pass && dive.remaining(now)>0) {
      const suggestion=Deepdrop.suggest(dive.current,raw)
      if (suggestion) {
        $('feedback').textContent=raw+' → '+suggestion.name+' · Submit again to confirm'
        $('answer').value=suggestion.name
        $('answer').removeAttribute('aria-invalid')
        $('answer').focus({preventScroll:true})
        $('answer').select()
        return
      }
    }
    $('answer').blur()
    const result=dive.submit($('answer').value,now,pass)
    if (result==='locked') return
    if (result==='retry') {
      $('feedback').textContent=$('answer').value.trim()
        ? 'No match. Try another answer.' : 'Type an answer to dive.'
      $('answer').setAttribute('aria-invalid','true')
      $('answer').focus({preventScroll:true})
      $('answer').select()
      motion($('answer'),'shake')
      Sonar.play('retry')
      return
    }
    $('feedback').textContent=''
    Ocean.leaveAnswer()
    if (dive.last.name) Ocean.launch($('answerForm').getBoundingClientRect())
    if (dive.last.name && normalize(raw)!==normalize(dive.last.name)) {
      $('answer').value=dive.last.name
      $('feedback').textContent=raw+' → '+dive.last.name
    }
    if ($('dialog').open) $('dialog').close()
    save()
    scrollToScreen(showReveal)
  }
  function showReveal() {
    viewPage('reveal')
    const result=dive.last
    const def=TIERS[result.tier]
    const miss=result.tier===MISS
    const final=dive.results.length===ROUNDS
    colored($('rating').parentElement,result.tier)
    $('rating').parentElement.classList.toggle('miss',miss)
    Pixel.mount($('treasure'),def.icon)
    const title=miss ? result.reason==='timeout'?'Time’s up':'Skipped' : def.name
    $('rating').textContent=title
    $('accepted').classList.toggle('crowned',Boolean(DiveTransition.revealProfile(def).crown))
    $('accepted').textContent=miss?'':result.name
    $('reward').replaceChildren(make('span','+'+def.points+' pts'),make('i'),make('span','sink '+depthText(DiveTransition.sinkMeters(def))))
    const sample=()=>{
      const {entries}=indexFor(dive.current)
      return (entries.find(e=>e.tier===2) || entries[0]).name
    }
    const hint=miss ? 'One possible answer was '+sample()+'.'
      : result.tier===RED_HERRING ? 'A popular pick that sounds unusual.' : ['A little splash starts the dive.', 'You slipped past the school.', 'A flash of blue in the dark.', 'Even the anglerfish are impressed.', 'The trench remembers that one.'][result.tier]
    $('hint').textContent=hint
    $('next').textContent=final?'See results':'Descend ▼'
  }

  function proceed() {
    if(scrolling || view!=='reveal' || performance.now()-revealed<290) return
    dive.next(Date.now())
    if(dive.phase==='summary') {
      const record=dive.depth>stats.high
      stats={count:stats.count+1,high:Math.max(stats.high,dive.depth),total:stats.total+dive.depth,
        items:[{...dive.save(),finished:Date.now()},...stats.items].slice(0,20)}
      write('stats',stats)
      save()
      scrollToScreen(() => summary(record))
    } else {
      scrollToScreen(showQuestion)
    }
  }

  function summary(record=false) {
    viewPage('summary')
    $('done').textContent=dive.depth===7000?'Perfect dive':record?'New personal best':'Dive complete'
    $('total').textContent=depthText(dive.depth)
    $('details').textContent=dive.score+' / 700 points  ·  '+Deepdrop.zone(dive.depth)
    $('rows').replaceChildren()
    dive.results.forEach((item,i)=>{
      const row=colored(make('button',null,'resultRow'),item.tier)
      const info=make('span',null,'title')
      const name=item.name || (item.reason==='timeout'?'Time’s up':'Skipped')
      const tier=TIERS[item.tier]
      info.append(make('small',(i+1)+'. '+dive.questions[i].prompt),make('strong',name))
      row.append(icon(tier.icon),info,make('span',tier.name,'tier'),make('span','+'+tier.points,'pts'))
      row.addEventListener('click',()=>answerSheet(dive,i))
      $('rows').append(make('li'))
      $('rows').lastElementChild.append(row)
    })
    resetCopy()
  }

  function resetCopy() {
    clearTimeout(copyTimer)
    $('copy').lastElementChild.textContent='Copy results'
    Pixel.mount($('copy').firstElementChild,'copy')
  }
  async function copy() {
    const text=shareText(dive)
    try {
      await navigator.clipboard.writeText(text)
      resetCopy()
      $('copy').lastElementChild.textContent='Copied!'
      Pixel.mount($('copy').firstElementChild,'check')
      $('announcer').textContent='Results copied'
      copyTimer=setTimeout(resetCopy,2300)
    } catch {
      const body=dialog('Copy results')
      body.append(make('p','Select and copy your score below.'))
      const box=make('textarea')
      box.rows=3
      box.value=text
      box.readOnly=true
      box.setAttribute('aria-label','Shareable results')
      body.append(box)
      box.focus()
      box.select()
    }
  }

  function dialog(title,back=null) {
    const modal=$('dialog'), body=$('dialogBody')
    $('dialogTitle').textContent=title
    previousDialog=back
    body.replaceChildren()
    if (!modal.open) {
      dialogFocus=document.activeElement
      modal.showModal()
    }
    $('close').focus({preventScroll:true})
    body.scrollTop=0
    return body
  }
  function dialogButton(text,fn,cls='primary') {
    const button=make('button',text,'retro '+cls)
    button.addEventListener('click',fn)
    $('dialogBody').append(button)
    return button
  }
  function legendRow(tier) {
    const spec=TIERS[tier]
    const row=colored(make('div',null,'legendRow'),tier)
    row.append(icon(spec.icon),make('span',spec.name),make('b',spec.points+' pts'))
    return row
  }
  function instructions() {
    const body=dialog('How to play')
    const toggle=make('input')
    toggle.type='checkbox'
    toggle.checked=Ocean.diveScroll
    toggle.addEventListener('change',()=>Ocean.setDiveScroll(toggle.checked))
    const motionLabel=make('label')
    motionLabel.append(toggle,' Animate dive transitions')
    body.append(motionLabel)
    body.append(make('p','Answer 7 questions. You have 25 seconds for each one. Type a guess and press Enter or tap Dive.'))
    body.append(make('p','The first accepted answer counts. If a guess misses, try again before time runs out. Skips and timeouts earn 0 points.'))
    const legend=make('div',null,'legend')
    for(const tier of bands) legend.append(legendRow(tier))
    body.append(legend,make('p','Each question has one Legendary answer worth 100 points. Each point takes you 10 meters deeper. Seven legendary answers reach the trench floor at 7,000 m.'))
    body.append(make('p','Rarity is set in advance. A red herring is a popular answer that sounds obscure.','note'))
    dialogButton('Got it',()=>$('dialog').close())
  }
  function answerSheet(run,i) {
    const body=dialog('Question '+(i+1))
    const item=run.results[i], q=run.questions[i]
    body.append(make('h3',q.prompt))
    const entries=indexFor(q).entries
    body.append(make('p',item.name ? 'You answered '+item.name+' for '+TIERS[item.tier].points+' points.' : 'You missed this one.'))
    const search=make('input')
    search.type='search'
    search.autocomplete='off'
    search.placeholder='Search '+fmt(entries.length)+' answers'
    search.setAttribute('aria-label','Search accepted answers')
    const pool=make('div',null,'pool')
    body.append(search,pool)
    function filter() {
      const needle=normalize(search.value)
      pool.replaceChildren()
      for(const tier of [...bands].reverse()) {
        const found=entries.filter(e=>e.tier===tier && normalize(e.name).includes(needle))
        if(!found.length) continue
        pool.append(legendRow(tier))
        const line=make('p',null,'ans')
        for(const [n,a] of found.entries()) {
          if(n) line.append(' · ')
          line.append(a.name===item.name ? make('mark',a.name) : a.name)
        }
        pool.append(line)
      }
      if(!pool.childNodes.length) pool.append(make('p','No matching answers.'))
    }
    search.addEventListener('input',filter)
    filter()
  }
  function logbook() {
    const body=dialog('Dive log')
    if (!stats.count) {
      body.append(make('h3','No dives yet'),make('p','Complete seven questions to record your first dive. Your best depth and recent results stay in this browser.'))
      dialogButton('Got it',()=>$('dialog').close())
      return
    }
    const dives=stats.count===1?'1 dive':fmt(stats.count)+' dives'
    body.append(make('h3','Best dive · '+depthText(stats.high)),make('p',dives+'  ·  '+depthText(Math.round(stats.total/stats.count))+' average depth'))
    const list=make('ol',null,'logs')
    for(const entry of stats.items) {
      const run=Dive.restore(entry,byId,Date.now())
      if (!run || run.phase!=='summary') continue
      const li=make('li'),row=make('button',null,'logResult')
      const text=make('span'), dots=make('span',null,'dots')
      for(const r of run.results) {
        const square=make('i')
        square.style.background=TIERS[r.tier].color
        dots.append(square)
      }
      const date=new Date(entry.finished).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
      text.append(make('small',date),dots)
      row.append(text,make('b',depthText(run.depth)))
      row.addEventListener('click',()=>{
        const pane=dialog('Dive summary',logbook)
        pane.append(make('h3',depthText(run.depth)+' · '+run.score+' points'))
        run.results.forEach((r,i)=>{
          const line=make('p')
          line.append(make('small',run.questions[i].prompt),make('br'),make('strong',r.name || 'Missed'),' · '+TIERS[r.tier].points+' pts')
          pane.append(line)
        })
        dialogButton('Dive log',logbook,'secondary')
      })
      li.append(row)
      list.append(li)
    }
    body.append(list,make('p',saveAvailable?'Your last 20 dives are kept in this browser.':'Storage is disabled. Results will last until you close or reload this page.','note'))
  }

  function requestHome() {
    if (view==='summary') {home();return}
    const body=dialog('Leave this dive?')
    body.append(make('p','You’ll lose this unfinished dive.'+(view==='question'?' The clock is still running.':'')))
    dialogButton('Keep playing',()=>$('dialog').close())
    dialogButton('Leave dive',home,'secondary')
  }
  function dismiss() {
    if(previousDialog) previousDialog()
    else $('dialog').close()
  }
  $('dialog').addEventListener('cancel',e=>{e.preventDefault();dismiss()})
  $('dialog').addEventListener('click',e=>{if(e.target===$('dialog')) dismiss()})
  $('dialog').addEventListener('close',()=>{
    previousDialog=null
    if(scrolling) return
    if(view==='question') $('answer').focus({preventScroll:true})
    else if(dialogFocus && dialogFocus.isConnected && dialogFocus.getClientRects().length) dialogFocus.focus({preventScroll:true})
  })
  document.querySelectorAll('[data-sprite]').forEach(el=>Pixel.mount(el,el.dataset.sprite))
  $('close').addEventListener('click',dismiss)
  $('start').addEventListener('click',start)
  $('again').addEventListener('click',start)
  $('next').addEventListener('click',proceed)
  $('help').addEventListener('click',instructions)
  $('motion').addEventListener('click',()=>Ocean.setDiveScroll(!Ocean.diveScroll))
  $('bestButton').addEventListener('click',logbook)
  $('homeButton').addEventListener('click',requestHome)
  $('sound').addEventListener('click',()=>{
    sound=!sound
    write('audio',sound)
    soundState()
    Sonar.unlock()
    Sonar.play('touch')
    if (view==='question') $('answer').focus({preventScroll:true})
  })
  $('skip').addEventListener('click',()=>submit(true))
  $('answerForm').addEventListener('submit',e=>{e.preventDefault();submit()})
  $('answer').addEventListener('input',()=>{
    $('answer').removeAttribute('aria-invalid')
    $('feedback').textContent=''
  })
  $('copy').addEventListener('click',copy)
  document.addEventListener('keydown',e=>{
    if (scrolling || e.isComposing || e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key==='Enter' && e.repeat) {e.preventDefault();return}
    if ($('dialog').open) return
    if(e.key==='Escape') {
      e.preventDefault()
      if(view!=='home') requestHome()
    }
    if(e.key==='Enter' && document.activeElement===document.body) {
      e.preventDefault()
      if (view==='home') start()
      else if(view==='reveal') proceed()
    }
  })
  document.addEventListener('pointerdown',()=>Sonar.unlock(),{capture:true,passive:true})
  document.addEventListener('keydown',()=>Sonar.unlock(),{capture:true})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateTime()})
  window.addEventListener('pageshow',updateTime)
  soundState()
  dive=Dive.restore(read('dive',null,true),byId,Date.now())
  if(!dive) home()
  else {
    if(dive.phase==='summary') summary()
    else if(dive.phase==='reveal') showReveal()
    else showQuestion()
    station=DiveTransition.stop(view,dive.round,dive.depth)
    Ocean.place(station)
    save()
    arrival()
  }
})()
