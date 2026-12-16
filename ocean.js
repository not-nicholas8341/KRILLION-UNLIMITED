'use strict'

globalThis.Ocean = (() => {
  const byId = id => document.getElementById(id)
  const canvas=byId('wildlife'), ctx=canvas.getContext('2d')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const layers=['reef','twilight','canyon','trench'].map(byId)
  const subs=Array.from({length:6},(_,i)=>Pixel.submarine(i))
  const mini=byId('miniSub'), sub=byId('sub')
  let prop=-1
  function propeller(n) {
    if (n===prop) return
    prop=n
    for (const target of [sub,mini]) {
      const context = target.firstElementChild.getContext('2d')
      context.clearRect(0,0,64,40)
      context.drawImage(subs[n],0,0)
    }
  }
  byId('gameTitle').append(Pixel.wordmark())
  sub.append(Pixel.submarine())
  mini.append(Pixel.submarine())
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
  // The water particles are stable between screens and accelerate on descent.
  const specks=Array.from({length:154},()=>({
    x:Math.random(),y:Math.random(),v:.24+Math.random()*.76,phase:Math.random()*6.28
  }))
  const strings=Array.from({length:14},(_,i)=>({
    x:i%2===0 ?.05+Math.random()*.2 :.75+Math.random()*.2,
    y:Math.random(),v:3+Math.random()*8,i:i%3
  }))
  let W=0,H=0,level=0,start=0,goal=0,began=0,travel=0,HUD=null,lastFrame=0,raf=0
  const wrap=(v,n)=>((v%n)+n)%n
  const saturate=x=>Math.min(1,Math.max(0,x))
  const smooth=x=>x*x*(3-2*x)
  const fade=(v,lo,hi)=>smooth(saturate((v-lo)/(hi-lo)))
  function resize() {
    const ratio=Math.min(4,Math.max(2,innerWidth/495))
    canvas.width=W=Math.round(innerWidth/ratio)
    canvas.height=H=Math.round(innerHeight/ratio)
    ctx.imageSmoothingEnabled=false
    draw(performance.now()/1000)
  }
  let submerged=0, camera=0, flight=null
  function scenery(depth) {
    const inGame=document.body.dataset.page!=='home'
    if (!flight) submerged=inGame?1:0
    const darkness=.22*submerged+.48*(1-Math.exp(-depth/1550))
    byId('sea').style.setProperty('--water-light',String(1-darkness))
    const entering=fade(depth,80,680),night=fade(depth,1100,2550),deep=fade(depth,3800,5700)
    const blend=[1-entering,entering*(1-night),night*(1-deep),deep]
    const offsets=[-Math.min(12,depth*.05),8-Math.min(16,depth*.0065),
      8-Math.max(0,depth-900)*.0033,9-Math.max(0,depth-3800)*.0028]
    layers.forEach((layer,i)=>{
      layer.style.opacity=String(blend[i])
      layer.style.filter='brightness(var(--water-light))'
      // Slide a little of the image out at each edge. No stretching of objects in motion.
      const y=offsets[i] - (i===0?9*submerged:0)
      const zoom = i===0 ? 1 + Math.abs(y)/50 : 1.185
      layer.style.transform='translateY('+y.toFixed(2)+'%) scale('+zoom+')'
    })
    mini.style.top=depth/70+'%'
    byId('zone').textContent=Deepdrop.zone(depth)
    if (HUD) HUD(Math.round(depth))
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
  function draw(t) {
    ctx.clearRect(0,0,W,H)
    const fraction=level*.12+camera
    const shallow=saturate(1-level/1800)
    ctx.fillStyle=level>3500?'#a2ffee':'#b0faff'
    for (const s of specks) {
      ctx.globalAlpha=(.09+.4*s.v)*(.76+.22*Math.sin(t*1.6+s.phase))
      const x=wrap(s.x*W+Math.cos(t*s.v*.55+s.phase)*3,W),y=wrap(s.y*H-(t*3+fraction)*s.v,H)
      ctx.fillRect(Math.round(x),Math.round(y),1,1)
    }
    ctx.globalAlpha=.29+.23*shallow
    for (const b of strings) {
      const x=b.x*W+Math.sin(t*.85+b.y*30)*4, y=wrap(b.y*H-t*b.v-level*.16-camera*1.45,H+20)-10
      ctx.drawImage(bubbles[b.i],Math.round(x),Math.round(y))
    }
    if(shallow) {
      ctx.globalAlpha=.54*shallow
      school(wrap(W*.72+t*7,W+120)-40,wrap(H*.25-fraction,H),7,t,.69,true)
      ctx.globalAlpha=.38*shallow
      school(W+10-wrap(W*.75+t*5,W+130),wrap(H*.70-fraction,H),5,t+2,.88,false)
      ctx.globalAlpha=shallow*.96
      const turn=t*.14
      for (let i=0; i<3; i++) {
        const x=W*(.84+i*.034)+Math.sin(turn+i)*9
        const y=H*(.55+.06*(i%2))+Math.sin(t*1.05+i)*2.5-fraction
        const w=i===0?18:13
        ctx.drawImage(goldfish,Math.round(x),Math.round(y),w,Math.round(w*.62))
      }
    }
    ctx.globalAlpha=fade(level,400,1600)*(1-fade(level,4200,6000))*.77
    if(level>400 && level<6000) {
      for(let i=0;i<5;i++) jelly((i%2 ? .08 : .77)*W+i*7,wrap(H*.38*i-fraction-2*t,H+65)-26,t+i,i)
    }
    ctx.globalAlpha=1
    if (flight) {
      const p=flight.progress
      const size=Math.max(52,Math.min(90,W*.22))
      const x=W*(.32+.22*p), y=H*(.14+.58*p)
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(.45*Math.sin(Math.PI*p)+.12)
      ctx.drawImage(subs[Math.floor(t*12)%6],-size/2,-size*.31,size,size*.625)
      ctx.restore()
    }
  }
  function frame(now) {
    raf=0
    if(document.hidden) return
    if (travel) {
      const f=saturate((now-began)/travel)
      level=start+(goal-start)*smooth(f)
      if (flight) {
        flight.progress=smooth(f)
        camera=flight.origin+H*flight.progress*(1.15+Math.min(1,(goal-start)/1000))
        if(flight.opening) submerged=flight.progress
      }
      scenery(level)
      if (f>=1) {
        travel=0
        const done=flight?.done
        flight=null
        if(done) done()
      }
    }
    if(now-lastFrame>=32 || reduced.matches) {
      lastFrame=now
      propeller(reduced.matches?0:Math.floor(now/85)%6)
      draw(now/1000)
    }
    if (!reduced.matches || travel) raf=requestAnimationFrame(frame)
  }
  function run(){if(!raf) raf=requestAnimationFrame(frame)}
  function plunge(depth,opening,done) {
    if(reduced.matches) {go(depth,null,true);done();return}
    start=level
    goal=depth
    HUD=null
    began=performance.now()
    travel=opening?1250:1100+Math.min(600,depth-start)
    flight={opening,done,progress:0,origin:camera}
    if(opening) submerged=0
    run()
  }
  function go(depth, callback=null, instant=false) {
    start=level
    goal=depth
    HUD=callback
    began=performance.now()
    travel=instant||reduced.matches||goal===level?0:Math.min(1600,760+Math.abs(goal-start)*.78)
    if(!travel) level=goal
    scenery(level)
    run()
  }
  addEventListener('resize',resize)
  document.addEventListener('visibilitychange',run)
  reduced.addEventListener?.('change',()=>{if(reduced.matches) {const done=flight?.done;flight=null;go(goal,HUD,true);if(done)done()}run()})
  resize()
  go(0)
  return {go,plunge}
})()
