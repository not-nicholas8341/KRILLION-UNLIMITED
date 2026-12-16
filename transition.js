'use strict'

// Positions are viewport heights. Course progress moves the camera even when
// the player earns no meters. The far reef moves more slowly than the current.
globalThis.DiveTransition = (() => {
  const clamp = t => Math.min(1, Math.max(0, t))
  const mix = (a,b,t) => a + (b-a)*t
  function ease(t, start=0, end=1) {
    const v=clamp((t-start)/(end-start))
    return v*v*(3-2*v)
  }

  function stop(page, round=0, depth=0) {
    if (page==='home' || page==='summary') return {page, depth:0, current:0, reef:0}
    const landed=page==='reveal'
    return {
      page, depth,
      current: .98 + round*1.25 + (landed ? .58 : 0) + depth*.0024,
      reef: .36 + round*.265 + (landed ? .115 : 0) + depth*.000395
    }
  }

  function route(from, to) {
    const gained=to.depth-from.depth
    let kind, duration
    if (to.page==='summary') {
      kind='surface'
      duration=2600+Math.min(1400,from.depth*.42)
    } else if (to.page==='reveal') {
      kind='answer'
      duration=gained ? 2080+gained*1.35 : 1550
    } else if (from.page==='reveal') {
      kind='advance'
      duration=1950
    } else {
      kind='launch'
      duration=2400
    }
    return {from,to,kind,duration}
  }

  function sample(path,elapsed) {
    const {from,to,kind,duration}=path
    const t=clamp(elapsed/duration)
    let p
    if (kind==='surface') {
      // Start with a short acceleration and coast up through the lighter water.
      p=1-(1-t)**3*(1+3*t)
    } else if (kind==='answer') {
      // Dip as the answer leaves the dock, then follow it to the earned depth.
      p=.12*ease(t,0,.26)+.88*ease(t,.07,.84)
    } else {
      p=ease(t,0,.95)
    }
    return {
      t, p,
      current:mix(from.current,to.current,p),
      reef:mix(from.reef,to.reef,p),
      depth:mix(from.depth,to.depth,p)
    }
  }

  // Both screens, the ocean, sound cues and the input unlock share a clock.
  // A change of motion preference or a suspended tab settles the same route.
  function play(path, paint, finish) {
    const begin=performance.now()
    let raf=0, done=false
    function tick(now) {
      if (done) return
      const last=!Ocean.diveScroll || document.hidden
      const frame=sample(path,last ? path.duration : now-begin)
      paint(frame)
      if (frame.t===1) {
        done=true
        document.removeEventListener('visibilitychange',settle)
        finish()
      } else raf=requestAnimationFrame(tick)
    }
    function settle() {
      if (!document.hidden) return
      cancelAnimationFrame(raf)
      tick(performance.now())
    }
    document.addEventListener('visibilitychange',settle)
    tick(begin)
    return () => {
      if (done) return
      cancelAnimationFrame(raf)
      tick(begin+path.duration)
    }
  }

  function move(element,y,alpha) {
    element.style.transform='translate3d(0,'+(y*innerHeight)+'px,0)'
    element.style.opacity=alpha
  }

  // The boat leaves the title at its actual on-screen position. A scored
  // answer travels with it while the milestones slide past in world space.
  function pilotFrame(path,origin,boat,frame) {
    const {t,p}=frame
    const launch=path.kind==='launch'
    const bank=ease(t,.35,.69)
    const width=launch ? mix(origin.width||108,Math.min(innerWidth*.22,118),bank)
                       : Math.min(innerWidth*.24,114)
    const x=launch ? .5+.18*ease(t,0,.38)+.29*bank : .5+.042*Math.sin(p*Math.PI*2)
    const y=launch ? mix(origin.center||-.12,.56,ease(t,0,.46))-.18*bank
                   : .46+.052*Math.sin(p*Math.PI)-.054*ease(t,.56,.8)
    const opacity=launch ? 1-ease(t,.52,.69) : ease(t,.08,.22)*(1-ease(t,.64,.79))
    const angle=launch ? 23*Math.sin(t*5.3) : 12*Math.sin(t*4.5)
    boat.style.transform='translate3d('+x*innerWidth+'px,'+y*innerHeight+'px,0)'
    boat.style.opacity=opacity
    const pilot=boat.firstElementChild
    pilot.style.transform='translate(-50%,-50%) rotate('+angle+'deg) scale('+width/128+')'
    boat.lastElementChild.style.top=(width*.4+6)+'px'
    return {x,y,width:width/innerWidth,opacity}
  }

  function run({path,oldScreen,nextScreen,origin,result,count,land,finish}) {
    const {kind,from,to}=path
    const main=nextScreen.parentElement
    const hud=document.querySelector('.hud')
    const boat=document.getElementById('flight')
    const question=document.getElementById('question')
    const sub=document.getElementById('sub')
    const skip=result?.tier===Deepdrop.MISS
    const hasBoat=kind==='launch' || kind==='answer'
    const marks=[]
    if (kind==='answer' && !skip) {
      for (let d=from.depth+200; d<=to.depth-100; d+=200) marks.push(d)
      marks.push(to.depth)
    }
    let passed=0,landed=false,unlocked=false
    function signal() {
      if (landed) return
      landed=true
      land()
    }
    if (!Ocean.diveScroll) {
      Ocean.place(to)
      signal()
      finish()
      return
    }
    if (kind==='answer') Sonar.play('dive')
    else if (kind==='surface') Sonar.play('surface')
    else Sonar.play('go')
    main.inert=true
    main.classList.add('scrolling')
    hud.inert=true
    document.body.dataset.motion=kind
    oldScreen.hidden=false
    oldScreen.setAttribute('aria-hidden','true')
    if (hasBoat) {
      boat.hidden=false
      if (kind==='launch') sub.style.visibility='hidden'
      const label=boat.lastElementChild
      label.textContent=result?.name||''
      if (result) label.style.setProperty('--accent',Deepdrop.TIERS[result.tier].color)
    }

    function unlock() {
      if (unlocked) return
      unlocked=true
      oldScreen.hidden=true
      oldScreen.removeAttribute('aria-hidden')
      for (const node of [oldScreen,nextScreen]) {
        node.style.removeProperty('transform')
        node.style.removeProperty('opacity')
      }
      question.style.removeProperty('--controls')
      boat.hidden=true
      sub.style.removeProperty('visibility')
      main.classList.remove('scrolling')
      main.inert=hud.inert=false
      delete document.body.dataset.motion
      finish()
    }

    return play(path,frame=>{
      const {t,p}=frame
      const leader=hasBoat ? pilotFrame(path,origin,boat,frame) : null
      const strength=ease(t,0,.19)*(1-ease(t,.62,.91))
      Ocean.place(frame,{strength,leader,marks})
      if (kind==='surface') {
        if (unlocked) return
        const entry=ease(t,0,.26)
        move(oldScreen,entry*.58,1-ease(t,0,.15))
        move(nextScreen,-.12*(1-entry),ease(t,.07,.22))
        if (t>=.12) signal()
        if (t>=.36) unlock()
        return
      }
      const score=kind==='answer' ? mix(from.depth,to.depth,ease(t,.8,.98)) : to.depth
      count(Math.round(frame.depth),Math.round(score/10))
      if (kind==='answer') {
        question.style.setProperty('--controls',1-ease(t,0,.115))
        move(oldScreen,-.96*ease(t,0,.52),1-ease(t,.09,.36))
        const arrive=ease(t,.59,.93)
        move(nextScreen,(1-arrive)*.64,ease(t,.67,.9))
        while (passed<marks.length && frame.depth>=marks[passed]) {
          if (t<.76 && !skip) Sonar.play('mark',passed)
          passed++
        }
        if (t>=.8) signal()
      } else {
        const exit=kind==='launch' ? ease(t,.02,.28) : ease(p,.1,.53)
        move(oldScreen,-1.13*p,1-exit)
        move(nextScreen,(1-p)*1.06,ease(p,.13,.58))
        question.style.setProperty('--controls',ease(t,.74,.98))
      }
    },()=>{
      Ocean.place(to)
      unlock()
    })
  }
  return {stop,route,sample,run,ease}
})()
