/** Node 22.18+ or 24+. Run from the project root with the downloaded JSON path. */
import {readFileSync, writeFileSync, renameSync} from 'node:fs'
import {resolve} from 'node:path'
import '../dist/engine.js'

type Tier = {name:string, picks:string[]}
type Prompt = {q:string, accepted:number|null, tiers:Tier[]}
type Source = {n:number, date:string, prompts:Prompt[]}
const {TIERS,ROUNDS,normalize} = (globalThis as typeof globalThis & {
  Deepdrop:{TIERS:{name:string,points:number}[],ROUNDS:number,normalize:(s:string)=>string}
}).Deepdrop
const points=new Map(Object.entries({
  'Plankton':10, 'Schooler':30, 'Rare':60, 'Deep cut':85,
  'One in a Krillion':100, 'Too Clever':15
}))
function convert(d:Source,p:Prompt,i:number) {
  if(!p?.q?.trim() || p.accepted===0 || !Array.isArray(p.tiers)) return null
  const tiers=TIERS.filter(t=>t.points>0).map(()=>new Set<string>())
  for(const row of p.tiers) {
    const index=TIERS.findIndex(t=>t.points===points.get(row.name))
    if(!tiers[index]) throw Error('Unmapped tier '+row.name)
    // Published counts include answers not present in picks. Never invent them.
    for(const answer of row.picks??[]) {
      const value=answer.trim()
      if(!normalize(value)) continue
      if(/[|~]/.test(value)||value.length>120) throw Error('Unrepresentable answer in dive '+d.n)
      tiers[index].add(value)
    }
  }
  if(!tiers.some(t=>t.size)) return null
  return {id:'daily-'+d.n+'-'+(i+1),daily:d.n,date:d.date,topic:'Dive '+d.n,
    prompt:p.q.trim(),tiers:tiers.map(t=>[...t].join('|'))}
}

const input=resolve(process.argv[2]??'krillion_dives.json')
const source:Source[]=JSON.parse(readFileSync(input,'utf8').replace(/^\uFEFF/,''))
if(!Array.isArray(source)) throw Error('Expected an array of dives')
const seen=new Set<number>()
const cards=[]
for(const d of source) {
  if(!Number.isInteger(d?.n)||!d.date||!Array.isArray(d.prompts)||d.prompts.length!==ROUNDS) continue
  const group=d.prompts.map((p,i)=>convert(d,p,i))
  if(!group.every(c=>c!==null)) continue
  if(seen.has(d.n)) throw Error('Duplicate dive '+d.n)
  seen.add(d.n)
  cards.push(...group)
}
if(!cards.length) throw Error('No complete dives. Bank unchanged.')
const out=resolve(process.argv[3]??'dist/bank.js')
const js="// Generated from the supplied StruggleYang/krillion-dataset snapshot.\n'use strict'\nglobalThis.DIVE_BANK = [\n"+
  cards.map(c=>'  '+JSON.stringify(c)).join(',\n')+'\n]\n'
writeFileSync(out+'.tmp',js)
renameSync(out+'.tmp',out)
const count=cards.reduce((n,c)=>n+c.tiers.flatMap(t=>t.split('|').filter(Boolean)).length,0)
console.log(seen.size+' dives, '+cards.length+' prompts, '+count+' answers, '+(source.length-seen.size)+' skipped dives')
