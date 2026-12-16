'use strict'

globalThis.Ocean = (() => {
  const byId = id => document.getElementById(id)
  const canvas=byId('wildlife'), ctx=canvas.getContext('2d')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const landscape=document.querySelector('.landscape')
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
  const subs=Array.from({length:6},(_,i)=>Pixel.submarine(i))
  const mini=byId('miniSub'), pilot=byId('pilot'), sub=byId('sub')
  let prop=-1
  function propeller(n) {
    if (n===prop) return
    prop=n
    for (const target of [sub,mini,pilot]) {
      const context = target.firstElementChild.getContext('2d')
      context.clearRect(0,0,64,40)
      context.drawImage(subs[n],0,0)
    }
  }
  byId('gameTitle').append(Pixel.wordmark())
  sub.append(Pixel.submarine())
  mini.append(Pixel.submarine())
  pilot.append(Pixel.submarine())
  for (let i=0;i<3;i++) {
    const wake=document.createElement('span')
    wake.className='wake'
    sub.append(wake)
  }
  // Each swimming fish has two distinct tail beats.
  const fish = [
    ['........xx.......','......xxxxx.....x','...xxxxxxxxx...xx','.xxxxxxxxxxx..xxx','xxx.xxxxxxxxxxxx.','.xxxxxxxxxxx..xxx','...xxxxxxxxx...xx','......xxx.x.....x','..........x......'],
    ['........xx......','......xxxxx...x.','...xxxxxxxxx..xx','.xxxxxxxxxxx.xx.','xxx.xxxxxxxxxxx.','.xxxxxxxxxxx.xx.','...xxxxxxxxx..xx','......xxx.x...x.','..........x.....']
  ].map(rows=>Pixel.tile(rows,{x:'#001948'}))
  const goldfish=Pixel.tile([
    '......kkykk........','....kkyyryyk....kk.','..kkowwyyrwok..kyk.',
    '.kyywwwyyrwwokkook.','kywywwyyrwwwyooyyk.','kykkwwyyrwwwyooyyk.',
    'kykywwyyyrwwokkook.','.koowwwyyrwoookkyk.','..kkowwoorook...kk.',
    '....kkkyoook.......','.......kkkk........'
  ],{y:'#ffae30',r:'#ec5123',o:'#eb6528',w:'#fff2c6',k:'#071442'})
  const bubbles = [
    Pixel.tile(['.ww.','w..b','a..a','.aa.'],{w:'#d9feff',a:'#67eaff',b:'#d1fbff'}),
    Pixel.tile(['..www..','.ww..b.','ww....b','w.....a','b....aa','.a..aa.','..aaa..'],{w:'#e7ffff',a:'#67ecff',b:'#b9ffff'}),
    Pixel.tile(['...wwww...','.www...aa.','.ww.....a.','ww.......a','w........a','a........a','a.......aa','.a.....aa.','.aa..aaaa.','...aaaa...'],{w:'#dcffff',a:'#58e5fe'})
  ]
  const bell=Pixel.tile([
    '.....bbbb.....','...bbwwwwbb...','..bwwwwwwwwb..','.bwwwcccccwcb.',
    '.bwwccccccwcb.','bwcccccccccccb','bccccccccccccb','bccaaacccaaacb','bbbaabbbaabbbb'
  ],{b:'#9388fd',w:'#bdffff',c:'#86d9ff',a:'#d4bcff'})

  // The same sprites keep their world positions between prompts. Near objects
  // pass much faster than the reef so that even a short descent reads clearly.
  const specks=Array.from({length:154},()=>({
    x:Math.random(),y:Math.random(),v:.28+Math.random()*.9,phase:Math.random()*6.28
  }))
  const strings=Array.from({length:24},(_,i)=>({
    x:i%2===0 ? .035+Math.random()*.24 : .725+Math.random()*.24,
    y:Math.random(),v:3+Math.random()*8,i:i%3
  }))
  const water=document.querySelector('.water')
  const zone=byId('zone')
  let W=0,H=0,lastFrame=0,raf=0,level=0,current=0
  let camera=DiveTransition.stop('home')
  let moving=false
  const wrap=(v,n)=>((v%n)+n)%n
  const saturate=x=>Math.min(1,Math.max(0,x))
  const fade=DiveTransition.ease

  function resize() {
    const ratio=Math.min(4,Math.max(2,innerWidth/495))
    canvas.width=W=Math.round(innerWidth/ratio)
    canvas.height=H=Math.round(innerHeight/ratio)
    ctx.imageSmoothingEnabled=false
    draw(performance.now()/1000)
  }

  function place(frame, motion=null) {
    camera=frame
    moving=!!motion
    current=camera.current
    level=camera.depth
    landscape.style.transform='translate3d(0,'+(-camera.reef*100)+'%,0)'
    // Use a single translucent layer above the artwork. Re-filtering a whole
    // multi-screen image strip on every frame would be expensive on mobile.
    const shade=.15*fade(current,0,1)+.38*(1-Math.exp(-level/1100))+.08*fade(current,1,9)
    water.style.opacity=String(shade)
    mini.style.top=level/70+'%'
    const name=Deepdrop.zone(level)
    if (zone.textContent!==name) zone.textContent=name
    draw(performance.now()/1000,motion)
    run()
  }
  function school(x,y,n,t,scale,right) {
    ctx.save()
    ctx.translate(Math.round(x),Math.round(y))
    ctx.scale(right?-scale:scale,scale)
    for(let i=0;i<n;i++){
      const xp=(i%3)*19+Math.floor(i/3)*12,yp=(i%3)*9-Math.floor(i/3)*14
      ctx.drawImage(fish[Math.floor(t*4+i)%2],Math.round(xp+2*Math.cos(t+i)),Math.round(yp+Math.sin(t*1.5+i)*2))
    }
    ctx.restore()
  }
  function jelly(x,y,t,n) {
    ctx.save()
    const pump=Math.sin(t*2.2+n)
    ctx.translate(Math.round(x+Math.cos(t/3)*4),Math.round(y+pump*2))
    for(let k=1;k<14;k+=3) {
      ctx.fillStyle=k%2?'#8ab0ff':'#c393ff'
      for(let j=0;j<10+(k%4)*3;j++) ctx.fillRect(Math.round(k+1.6*Math.sin(t*1.8+k+j*.4)),8+j,1,1)
    }
    ctx.drawImage(bell,0,0,14,Math.round(9+pump))
    ctx.restore()
  }

  // A string of small rocky ledges provides a nearby plane in the water.
  // They are drawn once at sprite resolution and reused along both edges.
  function ledge(seed) {
    const c=document.createElement('canvas')
    c.width=58
    c.height=70
    const g=c.getContext('2d')
    let n=seed
    const rand=()=>((n=n*16807%2147483647)/2147483647)
    const pigment=seed%2 ? '#14638f' : '#235199'
    for(let i=0;i<7;i++) {
      let x=3+Math.floor(rand()*26)
      const h=9+Math.floor(rand()*24)
      for(let j=0;j<h;j+=2) {
        x+=Math.round(Math.sin(i+j*.22))
        g.fillStyle=j>h-5?pigment:'#062958'
        g.fillRect(x,36-j,2,3)
        if (j%6===0) g.fillRect(x+(j%4===0?-3:1),34-j,4,2)
      }
    }
    for(let i=0;i<11;i++) {
      const y=31+i*3
      const w=Math.floor(19+Math.sin(.53*i)*9+rand()*5)-i
      g.fillStyle='#031338'
      g.fillRect(0,y,w,4)
      g.fillStyle='#08234e'
      g.fillRect(w-4,y,4,4)
      if(i<3){
        g.fillStyle=pigment
        g.fillRect(w-7,y,7,1)
      }
    }
    return c
  }
  const rocks=[71,842,1327,446].map(ledge)
  function edges(t) {
    const offset=current*1.14
    const first=Math.max(0,Math.floor((offset-.7)/.54))
    const scale=Math.max(.66,Math.min(1.45,W/410))
    for(let i=first;i<first+5;i++){
      const row=(1.07+i*.54-offset)*H
      if(row>H+95 || row< -95) continue
      const side=i%2 ? -1 : 1
      const size=scale*(.84+.23*Math.sin(i*17))
      ctx.save()
      ctx.globalAlpha=.54+.16*fade(current,0,2)
      ctx.translate(side===1 ? 0 : W,Math.round(row))
      ctx.scale(side*size,size)
      ctx.drawImage(rocks[i%rocks.length],0,-34)
      ctx.globalAlpha=.34
      ctx.drawImage(bubbles[0],24+Math.round(Math.sin(t+i)*3),-21-Math.floor(wrap(t*4,27)))
      ctx.restore()
    }
  }

  function wake(t,motion) {
    const {strength,leader,marks}=motion
    if (strength<=0) return
    ctx.save()
    if (marks?.length) {
      const margin=Math.round(W*.06)
      ctx.font='14px Arcade,monospace'
      for(const depth of marks) {
        const y=Math.round(H*(.53+(depth-level)*.00255))
        if (y < 0 || y>H) continue
        const hot=1-fade(Math.abs(depth-level),0,38)
        ctx.globalAlpha=(.46+hot*.42)*strength
        ctx.fillStyle=hot>.5?'#fff697':'#a1ebff'
        ctx.fillText(depth+' m',margin,y-4)
        for(let x=0;x<W*.34;x+=6) {
          ctx.fillRect(x,y,3,1)
          ctx.fillRect(W-x-3,y,3,1)
        }
      }
    }
    if (leader?.opacity) {
      const cx=leader.x*W,cy=leader.y*H
      for (let i=0;i<38;i++) {
        const a=wrap(i*.618+t*(.64+.06*(i%4)),1)
        const x=cx-leader.width*W*.36-a*10+Math.sin(t*3+i*37)*(5+22*a)
        const y=cy+leader.width*W*.02-H*a*(.24+(i%3)*.07)
        ctx.globalAlpha=strength*leader.opacity*(1-a)*.86
        ctx.drawImage(bubbles[i%8===0?2:i%3===0?1:0],Math.round(x),Math.round(y))
      }
    }
    ctx.restore()
  }

  function draw(t,motion=null) {
    ctx.clearRect(0,0,W,H)
    const offset=current*H
    const shallow=saturate(1-level/1800)
    const flow=motion?.strength||0
    ctx.fillStyle=level>3500?'#a2ffee':'#b0faff'
    for (const s of specks) {
      ctx.globalAlpha=(.09+.37*s.v)*(.76+.22*Math.sin(t*1.6+s.phase))
      const x=wrap(s.x*W+Math.cos(t*s.v*.55+s.phase)*3,W)
      const y=wrap(s.y*H-(t*3+offset)*s.v,H)
      ctx.fillRect(Math.round(x),Math.round(y),1,1+Math.floor(flow*s.v*2))
    }
    if(shallow) {
      ctx.globalAlpha=.48*shallow
      school(wrap(W*.72+t*7,W+120)-40,wrap(H*.25-offset*.76,H+52)-26,7,t,.69,true)
      ctx.globalAlpha=.39*shallow
      school(W+10-wrap(W*.75+t*5,W+130),wrap(H*.70-offset*.92,H+52)-26,5,t+2,.88,false)
      ctx.globalAlpha=shallow*.92
      for (let i=0; i<3; i++) {
        const x=W*(.81+i*.043)+Math.sin(t*.14+i)*9
        const y=wrap(H*(.55+.06*(i%2))+Math.sin(t*1.05+i)*2.5-offset*.82,H+38)-19
        const w=i===0?18:13
        ctx.drawImage(goldfish,Math.round(x),Math.round(y),w,Math.round(w*.62))
      }
    }
    ctx.globalAlpha=fade(level,250,1100)*(1-fade(level,4700,6600))*.74
    if(level>250 && level<6600) {
      for(let i=0;i<5;i++) jelly((i%2 ? .075 : .78)*W+i*6,wrap(H*.38*i-offset*.87-2*t,H+65)-26,t+i,i)
    }
    ctx.globalAlpha=1
    edges(t)
    for (const b of strings) {
      const x=b.x*W+Math.sin(t*.85+b.y*30)*4
      const y=wrap(b.y*H-t*b.v-offset*(1.04+b.i*.19),H+20)-10
      ctx.globalAlpha=(.29+.17*shallow+flow*.23)*(.7+b.i*.14)
      ctx.drawImage(bubbles[b.i],Math.round(x),Math.round(y))
    }
    ctx.globalAlpha=1
    if (motion) wake(t,motion)
  }
  function frame(now) {
    raf=0
    if(document.hidden) return
    if(now-lastFrame>=32 || reduced.matches) {
      lastFrame=now
      propeller(reduced.matches?0:Math.floor(now/85)%6)
      if(!moving) draw(now/1000)
    }
    if (!reduced.matches) run()
  }
  function run(){if(!raf) raf=requestAnimationFrame(frame)}
  addEventListener('resize',resize)
  document.addEventListener('visibilitychange',run)
  reduced.addEventListener?.('change',()=>{syncMotion();run()})
  syncMotion()
  resize()
  place(camera)
  return {place,setDiveScroll,get diveScroll(){return animationsOn()}}
})()
