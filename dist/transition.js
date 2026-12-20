'use strict'

globalThis.DiveTransition = (() => {
  const clamp=x=>Math.max(0,Math.min(x,1))
  const ease=x=>x<.5 ? 4*x*x*x : 1-4*(1-x)**3
  const out=x=>1-(1-clamp(x))**3
  const VISIBLE_METERS=260
  function projection(height,cameraDepth) {
    const pxPerMeter=height/VISIBLE_METERS, anchorY=height*.5
    const depthToScreenY=worldDepth=>anchorY+(worldDepth-cameraDepth)*pxPerMeter
    return {depthToScreenY,pxPerMeter,anchorY,top:cameraDepth-VISIBLE_METERS/2}
  }
  // Match Dive.depth's ten meters per point without changing the scoring table.
  const sinkMeters=tier=>tier.sinkMeters??tier.points*10
  function markers(startDepth) {
    return Deepdrop.TIERS.filter(t=>sinkMeters(t)>0).map(t=>({
      depth:startDepth+sinkMeters(t),label:t.name.toUpperCase()+' · '+t.points,
      color:t.color,crossedAt:null
    })).sort((a,b)=>a.depth-b.depth)
  }
  function stop(page,round=0,depth=0) {
    const surface=page==='home'||page==='summary'
    return {page,round,depth,cameraDepth:surface?60:depth,
      current:surface?0:60+(round+1)*26,surface:surface?1:0}
  }
  // Reward order is determined by earned meters, not the engine's storage order.
  const profiles=[
    {landing:2100,beat:0,enter:290,scale:1,glow:.15,bob:2},
    {landing:2500,beat:0,enter:325,scale:.92,glow:.25,bob:2,bubbles:5},
    {landing:3050,beat:0,enter:370,scale:.85,peak:1.05,glow:.35,bob:3,tilt:3,rings:1},
    {landing:3800,beat:115,enter:405,scale:.8,peak:1.06,glow:.46,bob:3,rings:1,sparks:10,spacing:true},
    {landing:4150,beat:160,enter:440,scale:.8,peak:1.06,glow:.56,bob:4,rings:2,sparks:16,shake:2},
    {landing:4700,beat:250,enter:575,scale:.78,peak:1.07,glow:.68,bob:4,rings:2,sparks:24,shake:3,shimmer:true,crown:true}
  ]
  const quiet={landing:520,beat:0,enter:250,scale:1,glow:0,bob:0}
  function revealProfile(tier) {
    if(!tier || !tier.points) return quiet
    const rank=Deepdrop.TIERS.filter(t=>t.points>0 && t.points<tier.points).length
    return profiles[Math.min(rank,profiles.length-1)]
  }
  function route(from,to,tier) {
    const kind=to.page==='summary'?'surface':to.page==='question'?'prompt':'drop'
    const skip=kind==='drop' && from.depth===to.depth
    const meters=to.depth-from.depth
    const profile=revealProfile(kind==='drop' ? tier??Deepdrop.TIERS.find(t=>sinkMeters(t)===meters) : null)
    const landing=kind==='prompt'?3000:kind==='surface'?1800:profile.landing
    const buttonAt=landing+profile.beat+profile.enter+300
    const duration=kind==='drop'?buttonAt+200:landing
    return {from,to,kind,skip,landing,duration,profile,buttonAt}
  }
  function sample(path,ms) {
    const {from,to,kind,landing,skip}=path
    const drop=kind==='drop', delay=drop&&!skip?500:0
    const u=clamp((ms-delay)/(landing-delay)), progress=ease(u)
    const cameraDepth=from.cameraDepth+(to.cameraDepth-from.cameraDepth)*progress
    const reveal=clamp((ms-landing)/400)
    const depth=drop&&!skip && ms>delay?Math.round(cameraDepth):kind==='prompt'?to.depth:from.depth
    const score=kind==='prompt'?to.depth/10:Math.round((from.depth+(to.depth-from.depth)*out(reveal))/10)
    const flutter=drop&&!skip?clamp(ms/500)*ease(clamp((landing-ms)/600)):0
    const angle=11*flutter*Math.sin(u*5*Math.PI)
    const sway=12*flutter*Math.sin(u*4*Math.PI+.85)
    // The cubic tail slows continuously through the last 60m. Its derivative
    // gives actual meters per millisecond, including each profile's duration.
    const velocity=drop?12*Math.min(u,1-u)**2*(to.depth-from.depth)/(landing-delay):0
    const current=from.current+(to.current-from.current)*progress
    const surface=kind==='prompt'?from.surface*(1-clamp(ms/600)):to.surface*progress
    return {cameraDepth,depth,score,angle,sway,velocity,current,surface,progress,reveal,u,
      fade:1-clamp((ms-landing)/300),ms}
  }

  function run({path,oldScreen,nextScreen,result,count,land,finish}) {
    const $=id=>document.getElementById(id)
    const {kind,from,to,landing,duration,skip,profile,buttonAt}=path
    const card=$('card'), controls=$('controls'), pill=$('countdown'), cargo=$('cargo')
    const next=$('next'), feedback=$('feedback')
    const pip=$('pips').children[to.round]
    const lines=markers(from.depth)
    const coloredText=document.createElement('span')
    const crown=profile.crown?document.createElement('span'):null
    const leaving=kind==='prompt' && from.page==='reveal' && Ocean.diveScroll
    if(leaving) {
      oldScreen.hidden=false
      oldScreen.inert=true
    }
    let landed=false,done=false,seconds=0,passed=0
    const setPhase=name=>{document.body.dataset.phase=name}
    const reduced=!Ocean.diveScroll
    const tint=result && !skip ? Deepdrop.TIERS[result.tier].color : null
    if(kind==='prompt') {
      setPhase('PRE_ROUND_DESCENT')
      controls.hidden=true
      pill.hidden=false
      count(to.depth,to.depth/10)
    } else if(result) {
      setPhase('DIVING')
      oldScreen.hidden=false
      oldScreen.inert=true
      controls.hidden=true
      nextScreen.hidden=true
      pip.className='current'
      pip.style.backgroundColor=''
      cargo.hidden=skip
      next.disabled=true
      cargo.replaceChildren()
      if(tint) {
        coloredText.className='coloredText'
        coloredText.textContent=result.name+' ▼'
        cargo.append(coloredText)
      }
      if(crown) {
        crown.className='crown'
        crown.style.color=tint
        cargo.append(crown)
      }
      for(const line of lines) {
        if(skip || line.depth>to.depth) break
        const layer=document.createElement('span')
        layer.className='tint'
        layer.style.setProperty('--tint',line.color)
        cargo.append(layer)
        line.layer=layer
        line.rgb=line.color.slice(1).match(/../g).map(hex=>parseInt(hex,16))
      }
      if(!skip && feedback.textContent && !$('answer').hasAttribute('aria-invalid')) {
        controls.hidden=false
        controls.classList.add('correction')
      }
      if(!skip) Sonar.play('dive',result.tier)
    } else setPhase('SURFACE')

    function arrive() {
      if(landed) return
      landed=true
      if(result) {
        oldScreen.hidden=true
        nextScreen.hidden=false
        pip.className=skip?'failed':''
        if(!skip) pip.style.backgroundColor=Deepdrop.TIERS[result.tier].color
        setPhase('REVEAL')
        if(!skip && !reduced) Ocean.reward(profile,tint)
      }
      land()
    }
    function update(elapsed) {
      const ms=reduced && kind!=='prompt'?duration:elapsed
      const f=sample(path,ms)
      if(reduced) Object.assign(f,{cameraDepth:to.cameraDepth,current:to.current,surface:to.surface})
      if(kind==='prompt') {
        const left=Math.max(1,Math.ceil((3000-ms)/1000))
        if(left!==seconds) {
          seconds=left
          pill.textContent='descending · the clock starts in '+left
        }
        if(leaving) {
          const exit=out(ms/320)
          oldScreen.style.opacity=1-exit
          oldScreen.style.transform='translate3d(0,'+(-20*exit)+'px,0)'
          oldScreen.hidden=ms>=320
        }
        card.style.opacity=reduced?1:clamp((ms-(leaving?320:0))/420)
        card.style.transform=reduced?'':'translate3d(0,'+18*(1-out(ms/3000))+'dvh,0)'
        f.facts=f.progress
      } else if(result) {
        count(f.depth,f.score)
        const launch=clamp(ms/500)
        const rise=projection(innerHeight,f.cameraDepth).depthToScreenY(from.depth)-innerHeight/2
        card.style.transform='translate3d(0,'+(rise-innerHeight*.72*launch*launch)+'px,0)'
        if(ms>1450 && !controls.hidden) controls.hidden=true
        f.trail=!skip && ms<landing+300
        f.rush=to.depth-from.depth>=300
        f.launch=launch
        f.facts=f.fade
        f.lines=lines
        while(!skip && passed<lines.length && f.cameraDepth>=lines[passed].depth) {
          lines[passed].crossedAt=ms
          if(!reduced && ms<landing && !document.hidden) Sonar.play('mark',passed)
          passed++
        }
        if(tint) {
          // Crossfade prepainted borders and halos without animating shadows.
          // Ease into the next color over the last few meters so even
          // the final crossing is visible before the capsule disappears.
          const upcoming=lines[passed]
          // The visible letters use the same weights as the active glow layers.
          let remaining=1,red=0,green=0,blue=0
          const paint=(line,weight)=>{
            line.layer.style.opacity=weight
            red+=line.rgb[0]*weight
            green+=line.rgb[1]*weight
            blue+=line.rgb[2]*weight
          }
          if(upcoming?.layer) {
            const preview=.65*ease(clamp(1-(upcoming.depth-f.cameraDepth)/14))
            paint(upcoming,preview)
            remaining-=preview
          }
          for(let i=passed-1;i>=0;i--) {
            const line=lines[i]
            const strength=.65+.35*out((ms-line.crossedAt)/130)
            paint(line,remaining*strength)
            remaining*=1-strength
          }
          const white=255*remaining
          coloredText.style.color='rgb('+Math.round(red+white)+','+Math.round(green+white)+','+Math.round(blue+white)+')'
        }
        if(crown) {
          const rise=clamp((ms-landing+1035)/620)
          crown.style.opacity=out(rise)
          crown.style.transform='translateY('+8*(1-rise)+'px) scale('+(out(rise)+.12*Math.sin(Math.PI*rise))+')'
        }
        cargo.style.opacity=out(launch)*(1-clamp((ms-landing-profile.beat)/175))
        cargo.style.transform='translate3d(calc(-50% + '+f.sway+'px),-50%,0) rotate('+f.angle+'deg) scale('+(.85+.15*out(launch))+')'
        if(ms>=landing) {
          arrive()
          const elapsed=ms-landing-profile.beat
          const p=clamp(elapsed/profile.enter)
          const scale=profile.peak
            ? p<.62 ? profile.scale+(profile.peak-profile.scale)*out(p/.62)
              : profile.peak-(profile.peak-1)*out((p-.62)/.38)
            : profile.scale+(1-profile.scale)*out(p)
          const lock=clamp((ms-landing)/180)
          const shake=(profile.shake||0)*Math.sin(lock*Math.PI*4)*(1-lock)
          cargo.style.translate=shake+'px 0'
          nextScreen.style.opacity=profile.peak?out(p*1.6):p
          nextScreen.style.transform='scale('+scale+')'
          next.style.opacity=clamp((ms-buttonAt)/200)
          f.rewardTime=elapsed
        }
      } else nextScreen.style.opacity=out(ms/600)
      if(ms>=duration) {
        complete()
        return null
      }
      return f
    }
    function complete() {
      if(done) return
      done=true
      arrive()
      controls.classList.remove('correction')
      controls.hidden=false
      pill.hidden=cargo.hidden=true
      cargo.style.translate=''
      next.disabled=false
      oldScreen.hidden=true
      oldScreen.inert=false
      for(const el of [card,oldScreen,nextScreen,next,cargo]) {
        el.style.opacity=''
        el.style.transform=''
      }
      if(kind==='prompt') setPhase('ACTIVE_PROMPT')
      Ocean.place(to)
      finish()
    }
    Ocean.animate(update)
    return complete
  }
  return {stop,route,sample,run,markers,revealProfile,sinkMeters,projection,VISIBLE_METERS}
})()
