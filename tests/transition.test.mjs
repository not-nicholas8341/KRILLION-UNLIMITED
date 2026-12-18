import test from 'node:test'
import assert from 'node:assert/strict'
import '../dist/transition.js'
import '../dist/engine.js'

const {stop,route,sample}=globalThis.DiveTransition

test('three-second approach submerges the surface and holds earned meters',()=>{
  for(const from of [stop('home'),stop('reveal',1,850)]) {
    const path=route(from,stop('question',from.round+1,from.depth))
    assert.equal(path.duration,3000)
    const mid=sample(path,1500)
    assert.ok(mid.current>from.current && mid.current<path.to.current)
    assert.equal(mid.depth,from.depth)
    assert.equal(sample(path,3000).cameraDepth,from.depth)
  }
})

test('launch, descent and roll-up preserve every tier and never overshoot',()=>{
  for(const {points} of Deepdrop.TIERS.filter(t=>t.points)) {
    const from=stop('question',2,850), to=stop('reveal',2,850+points*10)
    const path=route(from,to)
    assert.equal(sample(path,500).cameraDepth,from.cameraDepth)
    assert.equal(sample(path,(path.landing+500)/2).cameraDepth,(to.cameraDepth+from.cameraDepth)/2)
    let last=from.cameraDepth
    for(let t=501;t<=path.landing;t+=16) {
      const f=sample(path,t)
      assert.ok(f.cameraDepth>=last && f.cameraDepth<=to.depth)
      assert.equal(f.depth,Math.round(f.cameraDepth))
      assert.equal(f.score,85)
      assert.ok(Math.abs(f.angle)<15)
      last=f.cameraDepth
    }
    assert.equal(sample(path,path.landing).depth,to.depth)
    assert.ok(Math.abs(sample(path,path.landing).angle)<1e-9)
    const halfway=sample(path,path.landing+200).score
    assert.ok(halfway>85 && halfway<85+points)
    assert.equal(sample(path,path.landing+400).score,85+points)
  }
})

test('skip earns no meters or points',()=>{
  const path=route(stop('question',2,850),stop('reveal',2,850))
  assert.equal(path.skip,true)
  for(const ms of [0,300,path.duration]) {
    assert.equal(sample(path,ms).depth,850)
    assert.equal(sample(path,ms).score,85)
  }
})

test('summary ascends to the title waterline',()=>{
  const up=route(stop('reveal',6,7000),stop('summary',6,7000))
  assert.equal(up.kind,'surface')
  assert.equal(sample(up,up.duration).cameraDepth,stop('home').cameraDepth)
  assert.equal(route(up.to,stop('question')).kind,'prompt')
})

test('ruler and every earned tier land at the same centered pixel',()=>{
  const {projection,markers}=DiveTransition
  for(const h of [700,845,1080]) {
    const waterline=projection(h,stop('home').cameraDepth).depthToScreenY(0)
    assert.ok(waterline>=.25*h && waterline<=.3*h)
    for(const start of [0,100,300,400,600,1000]) {
      const lines=markers(start)
      assert.equal(projection(h,start).depthToScreenY(start),h/2)
      for(const tier of Deepdrop.TIERS.filter(t=>t.points)) {
        const end=start+tier.points*10
        const line=lines.find(l=>l.depth===end)
        assert.equal(line.label,tier.name.toUpperCase()+' · '+tier.points)
        assert.equal(line.color,tier.color)
        const path=route(stop('question',1,start),stop('reveal',1,end))
        const f=sample(path,path.landing)
        assert.equal(projection(h,f.cameraDepth).depthToScreenY(line.depth),h/2)
        assert.equal(f.depth,end)
        assert.equal(Math.abs(f.sway),0)
        assert.equal(sample(path,path.landing+300).fade,0)
      }
    }
  }
})

test('each countdown maintains depth while the current moves 26 meters',()=>{
  for(let round=0;round<7;round++) {
    const start=round?stop('reveal',round-1,400):stop('home')
    const path=route(start,stop('question',round,start.depth))
    const end=sample(path,3000)
    assert.equal(end.cameraDepth+end.current-start.cameraDepth-start.current,26)
    assert.equal(sample(path,1750).depth,start.depth)
  }
})

test('each scored tier has a distinct profile and a guarded reveal',()=>{
  const tiers=Deepdrop.TIERS.filter(t=>t.points).sort((a,b)=>a.points-b.points)
  let previousDuration=0,previousPeak=0
  for(const tier of tiers) {
    const path=route(stop('question'),stop('reveal',0,tier.points*10),tier)
    const {landing,profile,buttonAt}=path
    assert.equal(profile,DiveTransition.revealProfile(tier))
    assert.ok(landing>previousDuration)
    const peak=sample(path,(landing+500)/2).velocity
    assert.ok(peak>previousPeak)
    assert.equal(sample(path,landing).velocity,0)
    assert.equal(buttonAt-landing-profile.beat-profile.enter,300)
    assert.equal(path.duration-buttonAt,200)
    if(tier.points>=50) {
      const tail=sample(path,landing-550)
      assert.ok(tail.depth>=path.to.depth-60 && tail.depth<path.to.depth)
      assert.ok(tail.velocity<peak*.3)
    }
    previousDuration=landing
    previousPeak=peak
  }
  assert.equal(DiveTransition.revealProfile(Deepdrop.TIERS[Deepdrop.RED_HERRING]).bubbles,5)
  assert.equal(DiveTransition.revealProfile(tiers[0]).landing,1800)
  assert.equal(previousDuration,3800)
})
