import test from 'node:test'
import assert from 'node:assert/strict'
import '../dist/transition.js'

const {stop,route,sample}=globalThis.DiveTransition

test('a skip and the next question both move the camera at a fixed score',()=>{
  const question=stop('question',2,850)
  const skip=stop('reveal',2,850)
  const next=stop('question',3,850)
  for(const trip of [route(question,skip),route(skip,next)]) {
    const middle=sample(trip,trip.duration/2)
    assert.ok(trip.from.current<middle.current && middle.current<trip.to.current)
    assert.ok(trip.from.reef<middle.reef && middle.reef<trip.to.reef)
    assert.equal(middle.depth,850)
  }
})

test('bigger rewards travel farther and take longer, with no overshoot',()=>{
  const start=stop('question')
  const short=route(start,stop('reveal',0,100))
  const long=route(start,stop('reveal',0,1000))
  assert.ok(short.duration<long.duration)
  assert.ok(short.to.current<long.to.current)
  let depth=0
  for(let t=0;t<long.duration;t+=16) {
    const point=sample(long,t)
    assert.ok(point.depth>=depth && point.depth<=1000)
    depth=point.depth
  }
  assert.equal(sample(long,long.duration).depth,1000)
})

test('the full route fits in the artwork and ascends to the replay position',()=>{
  const start=stop('home')
  const last=stop('reveal',6,7000)
  const up=route(last,stop('summary',6,7000))
  assert.ok(last.reef+1<=5.86)
  assert.equal(up.kind,'surface')
  const halfway=sample(up,up.duration/2)
  assert.ok(halfway.current<last.current && halfway.current>0)
  const end=sample(up,up.duration)
  assert.equal(end.current,start.current)
  assert.equal(end.reef,start.reef)
  assert.equal(route(up.to,stop('question')).kind,'launch')
})
