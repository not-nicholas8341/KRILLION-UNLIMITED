import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '../dist/bank.js'
import '../dist/engine.js'

const {ROUNDS,deal,indexFor,match,suggest,TIERS}=Deepdrop

test('the live bank contains only complete, ordered daily sets',()=>{
  const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
  assert.doesNotMatch(html,/src="(?:data\/|catalog\.js)/)
  assert.ok(DIVE_BANK.length>=ROUNDS)
  assert.equal(DIVE_BANK.length%ROUNDS,0)
  assert.equal(new Set(DIVE_BANK.map(q=>q.id)).size,DIVE_BANK.length)
  assert.equal(new Set(DIVE_BANK.map(q=>q.daily)).size,DIVE_BANK.length/ROUNDS)
  for(let i=0;i<DIVE_BANK.length;i+=ROUNDS) {
    const first=DIVE_BANK[i]
    for(let j=0;j<ROUNDS;j++) {
      const q=DIVE_BANK[i+j]
      assert.equal(q.id,'daily-'+first.daily+'-'+(j+1))
      assert.equal(q.date,first.date)
      assert.ok(q.prompt && indexFor(q).entries.length,q.id)
    }
  }
})

test('every listed answer keeps its source tier and matches directly',()=>{
  assert.deepEqual(TIERS.slice(0,6).map(t=>t.points),[10,30,60,85,100,15])
  for(const q of DIVE_BANK) q.tiers.forEach((row,tier)=>{
    for(const entry of row.split('|').filter(Boolean)) {
      const [name,...aliases]=entry.split('~')
      for(const form of [name,...aliases]) {
        assert.deepEqual(match(q,form,false),{name,tier},q.id+' / '+form)
        assert.equal(suggest(q,form),null)
      }
    }
  })
})

test('dealing cycles through all dates without mixing or reordering prompts',()=>{
  const recent=[]
  for(let i=0;i<DIVE_BANK.length;i+=ROUNDS) {
    const ids=deal(DIVE_BANK,recent)
    const first=DIVE_BANK.findIndex(q=>q.id===ids[0])
    assert.equal(first%ROUNDS,0)
    assert.deepEqual(ids,DIVE_BANK.slice(first,first+ROUNDS).map(q=>q.id))
    recent.push(...ids)
  }
  assert.equal(new Set(recent).size,DIVE_BANK.length)
})

test('articles and accents are direct matches, only close typos need confirmation',()=>{
  const q={tiers:['An éclair|The Coconut|A plum|C|C++|C#']}
  for(const guess of ['éclair','THE ECLAIR!','an eclair','a plum','plum','a coconut']) {
    assert.ok(match(q,guess,false))
    assert.equal(suggest(q,guess),null)
  }
  for(const name of ['C','C++','C#']) assert.equal(match(q,name).name,name)
  assert.equal(suggest(q,'a cocnout').name,'The Coconut')
  assert.equal(suggest(q,'an unrelated answer'),null)
})
