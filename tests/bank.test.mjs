import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
for(const [,file] of html.matchAll(/<script defer src="([^"]+\.js)"/g)) {
  await import('../dist/'+file)
  if(file==='data/coverage.js') break
}
const {match,indexFor,deal}=Deepdrop
const cards=new Map(CASUAL_BANK.map(q=>[q.id,q]))

test('active cards have broad, reachable answers and one Legendary',()=>{
  assert.equal(cards.size,CASUAL_BANK.length)
  for(const q of CASUAL_BANK) {
    const {entries}=indexFor(q)
    assert.ok(entries.length>=22,q.id)
    assert.equal(entries.filter(e=>e.tier===4).length,1,q.id)
    for(const e of entries) assert.equal(match(q,e.name),e,q.id+' / '+e.name)
  }
})

test('everyday guesses and alternate names reach the intended prompts',()=>{
  for(const [id,guesses] of Object.entries({
    'easy-drinks':['iced latte','boba','chai','matcha'],
    'easy-rivers':['Amazon River','River Nile','Mississippi River'],
    'easy-dogs':['golden','labradoodle','pitbull'],
    'easy-city-break':['LA','Tokyo','NYC'],
    'easy-supermarket':['shampoo','peanut butter cups','batteries'],
    'casual-ocean-animals':['sea bunny','blue whale','manta ray'],
    'casual-kitchen':['fork','spoon','garlic press'],
    'easy-superpowers':['teleport','flying','time travel'],
    'casual-school-day':['eraser','sharpener','sticky notes'],
    'easy-video-games':['GTA V','Warzone','Brawl Stars']
  })) for(const guess of guesses) assert.ok(match(cards.get(id),guess),id+' / '+guess)
  assert.equal(match(cards.get('easy-dogs'),'airplane'),null)
})

test('a dive deals at least six direct questions',()=>{
  const recent=[]
  for(let i=0;i<50;i++) {
    const ids=deal(CASUAL_BANK,recent)
    assert.equal(new Set(ids).size,7)
    assert.ok(ids.filter(id=>cards.get(id).variant).length<=1)
    recent.push(...ids)
  }
})

test('expanded guesses work in direct prompts and respect word clues',()=>{
  for(const [id,guess] of [
    ['casual-rainy-day','brolly'],
    ['easy-drinks','hojicha'],
    ['easy-casual-costumes-long','Jack Skellington'],
    ['casual-ocean-animals','cookiecutter shark'],
    ['easy-u-s-cities','Alabaster'],
    ['easy-park','go jogging'],
    ['easy-superpowers','pause time']
  ]) assert.ok(match(cards.get(id),guess),id+' / '+guess)
  assert.equal(match(cards.get('easy-casual-costumes-long'),'witch'),null)
})
