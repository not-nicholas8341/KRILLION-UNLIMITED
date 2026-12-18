'use strict'

globalThis.Ocean = (() => {
  const byId = id => document.getElementById(id)
  const canvas=byId('wildlife'), ctx=canvas.getContext('2d')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  // Follow the OS until the player explicitly chooses a game preference.
  // A preview link affects just this tab and never writes to system settings.
  const params=new URLSearchParams(location.search)
  let motion=params.get('motion')
  if (!['on','off'].includes(motion)) {
    try { motion=localStorage.getItem('deepdrop.scroll') } catch {}
  }
  const animationsOn=()=>motion==='on' || (motion!=='off' && !reduced.matches)
  function syncMotion() {
    const control=byId('motion')
    control.setAttribute('aria-pressed',String(animationsOn()))
    control.textContent=animationsOn()?'Dive motion on':'Dive motion off'
  }
  function setDiveScroll(on) {
    motion=on?'on':'off'
    try {
      localStorage.setItem('deepdrop.scroll',motion)
      if (params.has('motion')) {
        const url=new URL(location.href)
        url.searchParams.delete('motion')
        history.replaceState(history.state,'',url)
      }
    } catch {}
    syncMotion()
    run()
  }
  byId('gameTitle').append(Pixel.wordmark())
  const fish = [
    ['........xx.......','......xxxxx.....x','...xxxxxxxxx...xx','.xxxxxxxxxxx..xxx','xxx.xxxxxxxxxxxx.','.xxxxxxxxxxx..xxx','...xxxxxxxxx...xx','......xxx.x.....x','..........x......'],
    ['........xx......','......xxxxx...x.','...xxxxxxxxx..xx','.xxxxxxxxxxx.xx.','xxx.xxxxxxxxxxx.','.xxxxxxxxxxx.xx.','...xxxxxxxxx..xx','......xxx.x...x.','..........x.....']
  ].map(rows=>Pixel.tile(rows,{x:'#001948'}))
  const {projection,VISIBLE_METERS}=DiveTransition
  const scale=byId('scale'), ink=scale.getContext('2d')
  const krill=Pixel.tile([
    '...........ppppp..','.........pp.....p.','........p.........',
    '.....pppp...pppp..','...ppwwwwwpp....p.','..phhhhhhkhp......',
    '.phwwhhhhhpp......','.phhhpppppp.p.....','phhhp.p.p.p..p....',
    'phhsp..p.p........','phhhp.............','.pshhp.......pp...',
    '..phhhpp...pphp...','...ppshhppphhp....','.....ppphhppppp...',
    '........pp..pphp..'
  ],{p:'#e72e69',h:'#ff6379',s:'#bc2058',w:'#ffded3',k:'#190e38'})
  krill.id='answerKrill'
  krill.setAttribute('aria-hidden','true')
  byId('answerForm').append(krill)
  const facts=[
    [80,'light begins to fade'],[200,'most sunlight stops here'],
    [332,'deepest scuba dive ever - 332m'],[380,'sperm whales hunt below here'],
    [500,'emperor penguins dive this deep'],[560,'pressure: ~57x the surface'],
    [700,'siphonophores drift here']
  ]
  const stops=[[0,22,177,194],[150,9,102,151],[280,10,55,103],
    [400,6,19,54],[500,2,6,20],[775,1,3,12]]
  const clamp=x=>Math.max(0,Math.min(1,x))
  const wrap=(v,n)=>((v%n)+n)%n
  const mix=(a,b,u)=>a+(b-a)*u
  function color(m) {
    let i=1
    while(i<stops.length-1 && m>stops[i][0]) i++
    const a=stops[i-1], b=stops[i], u=clamp((m-a[0])/(b[0]-a[0]))
    return 'rgb('+[1,2,3].map(j=>Math.round(mix(a[j],b[j],u))).join(',')+')'
  }
  const particles=Array.from({length:155},(_,i)=>({
    x:Math.random(),y:Math.random(),v:.5+Math.random()*.65,i
  }))
  let W,H,raf=0,animation=null,start=0,tracking=0,last=0,lastX=0
  let frame=DiveTransition.stop('home')
  function resize() {
    rewardFrame?.resize()
    const ratio=Math.max(1.5,innerWidth/740,innerHeight/510)
    W=canvas.width=Math.round(innerWidth/ratio)
    H=canvas.height=Math.round(innerHeight/ratio)
    scale.width=innerWidth
    scale.height=innerHeight
    ink.imageSmoothingEnabled=ctx.imageSmoothingEnabled=false
    run()
  }
  function box(x,y,w,h,c) {
    ctx.fillStyle=c
    ctx.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function surface(t,y) {
    if(y<-4) return
    box(0,0,W,y+1,'#9edfff')
    box(W*.74,y-57,28,28,'#fff8c1')
    for(let i=0;i<7;i++) {
      const x=wrap(i*137+3*t,W+64)-64, top=y-21-(i*23)%54
      box(x,top,54,5,'#d5f5ff')
      box(x+9,top-5,33,6,'#eafaff')
      box(x+17,top-10,15,6,'#eafaff')
    }
    const x=W*.31, b=y+Math.round(1.6*Math.sin(t*2)), hull='#102440'
    box(x-31,b-9,62,7,hull)
    box(x-26,b-3,52,5,hull)
    box(x-17,b-20,25,12,hull)
    box(x-20,b-22,31,3,hull)
    for(let j=0;j<3;j++) box(x-14+j*7,b-18,4,5,'#ffdf9e')
    box(x+14,b-38,2,30,hull)
    box(x-24,b-26,4,18,hull)
    for(let i=0;i<9;i++) box(x+16+i*2,b-38+Math.sin(i*.7-t*6)*1.4,2,8-(i>>1),'#ff427f')
    for(let i=0;i<W;i+=5) {
      const wave=y+Math.round(Math.sin(i*.08+t*2)+1.2*Math.sin(i*.15-t))
      box(i,wave,5,3,'#cbffff')
      box(i,wave+3,5,2,'#50e8ea')
    }
  }
  function water(t,f) {
    const d=f.cameraDepth
    const {depthToScreenY,top,pxPerMeter}=projection(H,d)
    const grad=ctx.createLinearGradient(0,0,0,H)
    for(let i=0;i<=8;i++) grad.addColorStop(i/8,color(top+i*VISIBLE_METERS/8))
    ctx.fillStyle=grad
    ctx.fillRect(0,0,W,H)
    if(d<200) {
      const beam=ctx.createLinearGradient(0,0,0,H)
      beam.addColorStop(0,'#cdffff')
      beam.addColorStop(1,'#cdffff00')
      ctx.fillStyle=beam
      ctx.globalAlpha=.13*clamp(1-d/200)
      for(let i=0;i<10;i++) {
        const x=W*i/8+Math.sin(t*.32+i)*9-d*.35
        const w=i%3===0?34:9
        ctx.beginPath()
        ctx.moveTo(x,0);ctx.lineTo(x+w,0)
        ctx.lineTo(x-H*.34+w*1.6,H);ctx.lineTo(x-H*.34,H)
        ctx.fill()
      }
      ctx.globalAlpha=1
    }
    if(f.surface) {
      ctx.globalAlpha=f.surface
      surface(t,Math.round(depthToScreenY(0)))
    }
    if(d<450) {
      ctx.globalAlpha=.72*clamp((450-d)/130)
      for(let i=0;i<17;i++) {
        const dir=i%2?1:-1, s=.48+(i%4)*.22
        const y=depthToScreenY(25+i*29+d*(.29-s*.22)-f.current*.75)
        if(y<-35||y>H+35) continue
        const x=wrap(i*157-dir*t*(7+s*4),W+190)-95
        ctx.save()
        ctx.translate(Math.round(x),Math.round(y))
        ctx.scale(dir*s,s)
        for(let j=0;j<(i%3?1:6);j++)
          ctx.drawImage(fish[Math.floor(t*5+j)%2],j*19,Math.round(Math.sin(t+j)*4+(j%2?12:-8)))
        ctx.restore()
      }
    }
    for(const p of particles) {
      const y=wrap(depthToScreenY(p.y*VISIBLE_METERS+d*(1-p.v)-f.current*p.v)-t*4*p.v,H)
      const m=top+y/pxPerMeter
      if(f.surface && m<4) continue
      const x=p.x*W+Math.sin(t*.6+p.i)*5
      if(p.i<13) {
        ctx.globalAlpha=.36
        box(x,y,1,1,'#bffbff')
      } else {
        ctx.globalAlpha=(.09+.57*clamp((m-450)/90))*(.68+.32*Math.sin(t+p.i))
        box(x,y,p.i%9?1:2,1,p.i%4?'#88e4ff':'#88ffe3')
      }
    }
    ctx.globalAlpha=1
  }
  function labels(f) {
    const w=scale.width,h=scale.height,{depthToScreenY,top}=projection(h,f.cameraDepth)
    ink.clearRect(0,0,w,h)
    ink.font=(w<600?10:13)+'px Console, monospace'
    ink.textAlign='right'
    ink.fillStyle='#d2f8ff'
    ink.globalAlpha=.68
    for(let m=Math.max(0,Math.ceil(top/10)*10);m<=top+VISIBLE_METERS;m+=10) {
      const y=depthToScreenY(m), major=m%50===0
      ink.fillRect(w-(major?19:8),y-1,19,major?2:1)
      if(major) ink.fillText(m+'m',w-24,y+4)
    }
    const factAlpha=.55*(f.facts??(f.page==='question'?1:0))
    facts.forEach(([m,label],i)=>{
      const y=depthToScreenY(m)
      if(y<0||y>h) return
      // Keep fixed-depth captions clear of nearby checkpoint labels.
      const clearance=f.trail?Math.min(...f.lines.map(line=>Math.abs(depthToScreenY(line.depth)-y))):Infinity
      ink.globalAlpha=factAlpha*(1-(f.launch||0)*(1-clamp((clearance-18)/15)))
      if(!ink.globalAlpha) return
      ink.textAlign=i%2?'right':'left'
      ink.fillText(i%2?label+' ──':'── '+label,i%2?w-75:16,y)
    })
    if(!f.trail) return
    ink.textAlign='right'
    ink.font='bold '+(w<600?11:14)+'px Console, monospace'
    ink.setLineDash([5,5])
    for(const line of f.lines) {
      const y=depthToScreenY(line.depth)
      if(y<0||y>h+24) continue
      const lit=line.crossedAt!==null
      const pulse=lit?clamp(1-(f.ms-line.crossedAt)/290):0
      ink.globalAlpha=f.launch*f.fade*(lit?.88+.12*pulse:.6)
      ink.fillStyle=ink.strokeStyle=lit?line.color:'#deefff'
      ink.shadowBlur=pulse*12
      ink.shadowColor=line.color
      ink.lineWidth=lit?2+pulse:1
      ink.beginPath()
      ink.moveTo(.07*w,y);ink.lineTo(w-70,y);ink.stroke()
      ink.fillText(line.label,w-70,y-8)
    }
    ink.shadowBlur=0
    ink.setLineDash([])
  }

  // Full-resolution overlay keeps each bubble highlight exactly one CSS pixel.
  const bubbles=[]
  let emission=0
  function spawn(x,y,speed) {
    bubbles.push({x,y,speed,size:2+Math.floor(Math.random()*5),
      phase:Math.random()*6.28,wobble:3+Math.random()*10,
      life:.65+Math.random()*.7,age:0})
  }
  function stream(f,dt) {
    const w=scale.width,h=scale.height
    if(f.rush && f.velocity>.18) {
      const rush=clamp((f.velocity-.18)*1.5)
      ink.fillStyle='#a5ebff'
      for(let i=0;i<12;i++) {
        const phase=wrap(i*.618+f.cameraDepth/190,1)
        ink.globalAlpha=.25*rush*Math.sin(phase*Math.PI)
        const x=w*(.5+(i%2?1:-1)*(.13+wrap(i*.137,.32)))
        ink.fillRect(Math.round(x),Math.round(h*(1-phase)),1,Math.round((12+i%5*6)*rush))
      }
    }
    emission+=dt*(9+68*f.velocity)*f.launch*clamp((1-f.u)*5)
    while(emission>=1) {
      spawn(w/2+f.sway+(Math.random()-.5)*56,h/2-20,62+Math.random()*75+185*f.velocity)
      emission--
    }
    for(let i=bubbles.length-1;i>=0;i--) {
      const b=bubbles[i]
      b.age+=dt
      b.y-=dt*b.speed
      if(b.age>b.life || b.y<0) {
        bubbles.splice(i,1)
        continue
      }
      const x=Math.round(b.x+b.wobble*Math.sin(b.phase+b.age*5))
      const y=Math.round(b.y), n=b.size
      ink.globalAlpha=f.fade*(1-b.age/b.life)
      ink.fillStyle='#9aeaff'
      if(n<=3) ink.fillRect(x,y,n,n)
      else {
        ink.fillRect(x+1,y,n-2,1)
        ink.fillRect(x+1,y+n-1,n-2,1)
        ink.fillRect(x,y+1,1,n-2)
        ink.fillRect(x+n-1,y+1,1,n-2)
      }
      ink.fillStyle='white'
      ink.fillRect(x+1,y,1,1)
    }
  }
  let lastY=0, dash=null
  function dashFrom(x,y) {
    dash={x,y,start:performance.now()}
  }
  function leaveAnswer() {
    if(!animationsOn()) return
    const rect=krill.getBoundingClientRect()
    dashFrom((rect.left+rect.width/2)/innerWidth,(rect.top+rect.height/2)/innerHeight)
    krill.style.transform=''
  }
  function swim(f,t,dt,now) {
    const answering=f.page==='question'
    const u=dash && animationsOn()?clamp((now-dash.start)/320):1
    const travel=u*u*(3-2*u)
    const arc=.045*Math.sin(travel*Math.PI)
    if(answering) {
      if(!dash) return
      if(u===1) {
        krill.style.transform=''
        dash=null
        return
      }
      if(!dash.target) dash.target=krill.getBoundingClientRect()
      const rect=dash.target
      const dx=(dash.x*innerWidth-rect.left-rect.width/2)*(1-travel)
      const dy=(dash.y*innerHeight-rect.top-rect.height/2)*(1-travel)-arc*innerHeight
      krill.style.transform='translate3d('+dx+'px,'+dy+'px,0) scaleX('+(dx>0?-1:1)+')'
      return
    }
    const hover=f.page==='reveal'||f.trail||f.reveal>0
    tracking=mix(tracking,hover?1:0,1-Math.exp(-dt*2.2))
    const angle=t*.65+.12*Math.sin(t*.45)
    const side=.5+Math.min(.31,180/innerWidth)
    let x=side+mix(.045,.018,tracking)*Math.sin(angle)
    const idleY=mix(.585,.87,f.surface)
    const targetY=f.trail?mix(.39,.28,f.reveal):.28
    let y=mix(idleY,targetY,tracking)+.012*Math.sin(2*angle)
    if(dash) {
      x=mix(dash.x,x,travel)
      y=mix(dash.y,y,travel)-arc
      if(u===1) dash=null
    }
    const size=Math.round(Math.min(H*.055,W*.076))
    ctx.save()
    ctx.translate(Math.round(x*W),Math.round(y*H))
    if(x<lastX) ctx.scale(-1,1)
    lastX=x
    lastY=y
    ctx.drawImage(krill,-Math.floor(size/2),-Math.floor(size/2),size,size)
    ctx.restore()
  }
  // Reward effects share the ocean clock. The sprite bounds are measured once
  // on entry (and after resize), before any scale or bob transform is applied.
  let rewardFrame=null
  function reward(profile,color) {
    const sprite=byId('treasure'), title=byId('rating')
    const letters=[]
    if(profile.spacing || profile.shimmer) {
      const text=title.textContent
      title.replaceChildren()
      for(const char of text) {
        const letter=document.createElement('span')
        letter.className='letter'
        letter.textContent=char
        if(profile.shimmer) {
          const gleam=document.createElement('span')
          gleam.className='gleam'
          gleam.dataset.char=char
          gleam.setAttribute('aria-hidden','true')
          letter.append(gleam)
        }
        title.append(letter)
        letters.push(letter)
      }
    }
    let bounds=sprite.getBoundingClientRect(), epoch=null
    const sparks=Array.from({length:profile.sparks||profile.bubbles||0},(_,i)=>({
      angle:i*2.4,reach:48+Math.random()*54,size:2+i%3,delay:Math.random()*105
    }))
    function render(now,f) {
      if(f.rewardTime!=null) epoch=now-f.rewardTime
      if(epoch===null) epoch=now-2200
      const ms=now-epoch
      if(ms<0) return
      if(!bounds) bounds=sprite.getBoundingClientRect()
      const x=bounds.left+bounds.width/2, y=bounds.top+bounds.height/2
      const t=ms/1000, p=clamp(ms/profile.enter)
      const idle=clamp((ms-profile.enter)/350)
      const bob=profile.bob*Math.sin(t*1.85)*idle
      const tilt=(profile.tilt||0)*Math.sin(t*1.6)*idle
      sprite.style.transform='translate3d(0,'+bob+'px,0) rotate('+tilt+'deg)'
      if(ms<1400 || !render.settled) {
        letters.forEach((letter,i)=>{
          if(profile.spacing) {
            const dx=(i-(letters.length-1)/2)*(.125+.08*(1-p)**3)
            letter.style.transform='translateX('+dx+'em)'
          }
          if(profile.shimmer) {
            const sweep=(ms-profile.enter-65)/65
            letter.lastElementChild.style.opacity=clamp(1-Math.abs(i-sweep)/1.6)
          }
        })
        render.settled=ms>=1400
      }
      ink.save()
      ink.translate(Math.round(x),Math.round(y+bob))
      const radius=Math.max(76,bounds.height*1.32)
      const bloom=ink.createRadialGradient(0,0,0,0,0,radius)
      bloom.addColorStop(0,color)
      bloom.addColorStop(.35,color+'a0')
      bloom.addColorStop(1,color+'00')
      ink.globalAlpha=profile.glow*p*(profile.rings ? .88+.12*Math.sin(t*3) : 1)
      ink.fillStyle=bloom
      ink.fillRect(-radius,-radius,2*radius,2*radius)
      ink.fillStyle=color
      for(let i=0;i<(profile.rings||0);i++) {
        const u=clamp((ms-i*165)/690)
        if(u===0 || u===1) continue
        ink.globalAlpha=.55*Math.sin(Math.PI*Math.sqrt(u))*(1-u)
        const r=Math.round(radius*(.16+.79*(1-(1-u)**2)))
        // Symmetric one-pixel arcs avoid antialiasing a stroked circle.
        for(let a=0;a<=r/Math.SQRT2;a++) {
          const b=Math.round(Math.sqrt(r*r-a*a))
          for(const dx of [-1,1]) for(const dy of [-1,1]) {
            ink.fillRect(dx*a,dy*b,1,1)
            ink.fillRect(dx*b,dy*a,1,1)
          }
        }
      }
      for(const spark of sparks) {
        const u=clamp((ms-spark.delay)/(profile.shimmer?2100:profile.shake?1650:1050))
        if(!u || u===1) continue
        const dist=25+spark.reach*(1-(1-u)**(profile.shimmer?6:2))
        const sx=Math.round(Math.cos(spark.angle)*dist+Math.sin(t*3+spark.angle)*5)
        const sy=Math.round(Math.sin(spark.angle)*dist*(profile.bubbles ? .2 : .76)-u*(profile.bubbles?85:36))
        ink.globalAlpha=clamp(u*8)*(1-u*u)
        ink.fillStyle=color
        if(profile.bubbles) {
          ink.fillRect(sx-1,sy-2,3,1);ink.fillRect(sx-1,sy+2,3,1)
          ink.fillRect(sx-2,sy-1,1,3);ink.fillRect(sx+2,sy-1,1,3)
        } else {
          const n=spark.size
          ink.fillRect(sx-n,sy,2*n+1,1)
          ink.fillRect(sx,sy-n,1,2*n+1)
          ink.fillStyle='#ffffff'
          ink.fillRect(sx,sy,1,1)
        }
      }
      ink.restore()
    }
    render.resize=()=>{bounds=null}
    render.clear=()=>{sprite.style.transform=''}
    rewardFrame=render
  }
  function paint(now) {
    raf=0
    if(animation) {
      const next=animation(Math.max(0,now-start))
      if(next) frame=next
    }
    const t=animationsOn()?now/1000:0
    if(!animationsOn()) tracking=frame.page==='reveal'?1:0
    const dt=Math.min(.05,(now-last)/1000)
    water(t,frame)
    swim(frame,t,dt,now)
    labels(frame)
    if(frame.trail) stream(frame,dt)
    if(rewardFrame && animationsOn()) rewardFrame(now,frame)
    last=now
    if(animationsOn()||animation) run()
  }
  function run() {
    if(!raf && !document.hidden) raf=requestAnimationFrame(paint)
  }
  function animate(update) {
    rewardFrame?.clear()
    rewardFrame=null
    animation=update
    start=performance.now()
    frame=update(0)||frame
    run()
  }
  function place(station) {
    if(station.page!=='reveal') {rewardFrame?.clear();rewardFrame=null}
    dash=null
    krill.style.transform=''
    if(animation && station.page==='question' && animationsOn()) dashFrom(lastX,lastY)
    animation=null
    bubbles.length=0
    emission=0
    frame=station
    document.body.dataset.phase=({home:'HOME',summary:'SURFACE',question:'ACTIVE_PROMPT',reveal:'REVEAL'})[station.page]
    run()
  }
  function launch(rect) {
    if(!animationsOn()) return
    const count=12+Math.floor(Math.random()*7)
    for(let i=0;i<count;i++)
      spawn(rect.left+rect.width*(.25+Math.random()*.5),rect.top+Math.random()*24,80+Math.random()*160)
  }
  function pause() {
    cancelAnimationFrame(raf)
    raf=0
  }
  addEventListener('resize',resize)
  addEventListener('pagehide',pause)
  addEventListener('pageshow',run)
  document.addEventListener('visibilitychange',()=>document.hidden?pause():run())
  reduced.addEventListener('change',()=>{syncMotion();run()})
  document.fonts.ready.then(run)
  syncMotion()
  resize()
  return {place,animate,reward,launch,leaveAnswer,setDiveScroll,get diveScroll(){return animationsOn()}}
})()
