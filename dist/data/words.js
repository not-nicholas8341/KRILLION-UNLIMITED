'use strict'
// Word challenges use a frequency-ranked local dictionary.
;(() => {
  if (!globalThis.OCEAN_WORDS) return
  let vocab
  function rankedRows(test) {
    vocab ||= OCEAN_WORDS.map(chunks=>chunks.join(' ').split(' '))
    const ranked=vocab[0].filter(w=>test.test(w))
    const extras=vocab[1].filter(w=>test.test(w))
    // Percentiles are local to each question. Rare words outside the ranked
    // corpus share the 85-point band, with a small group of 100-point finds
    // sampled deterministically so the answer list stays stable on replay.
    const row=[[],[],[],[],[]]
    const count=ranked.length
    ranked.forEach((word,i)=>{
      const ratio=i/count
      const tier=ratio<.05 ? 0 : ratio<.23 ? 1 : ratio<.61 ? 2 : ratio<.95 ? 3 : 4
      row[tier].push(word)
    })
    extras.forEach((word,i)=>row[i%19===13?4:3].push(word))
    return row.map(a=>a.join('|'))
  }
  function add(id,prompt,test) {
    DIVE_BANK.push({id:'word-'+id,group:'words',family:'spelling',topic:'Wordplay',prompt,
      strict:true, test, tiers:()=>rankedRows(test)})
  }
  function wordEdges(n,letterPool,first) {
    for(const l of letterPool) {
      const exp=first ? '^'+l+'[a-z]{'+(n-1)+'}$' : '^[a-z]{'+(n-1)+'}'+l+'$'
      const side=first?'starting with ':'ending in '
      add(n+'-'+(first?'first':'last')+'-'+l,'Name a '+n+'-letter English word '+side+l.toUpperCase()+'.',new RegExp(exp))
    }
  }
  wordEdges(4,'bcdfghlmprstw',true)
  wordEdges(5,'abcdefghjlmnoprstw',true)
  wordEdges(6,'abcdefgilmnprstw',true)
  wordEdges(4,'deklnrty',false)
  wordEdges(5,'dehklnrty',false)
  wordEdges(6,'deglnrty',false)
  for(const suffix of ['able','tion','ment','ness','less','ous','ful','age','ist','ate','ity','ible','ship','ine','er','ing','ish','ic','ly','ed','en','ure','ant']) {
    add('end-'+suffix,'Name an English word ending in “'+suffix+'”.',new RegExp(suffix+'$'))
  }
  for(const prefix of ['un','re','sub','pre','inter','over','mis','under','dis','trans','pro','in','ex','co','anti','out','tri','micro','bio']) {
    add('start-'+prefix,'Name an English word beginning with “'+prefix+'”.',new RegExp('^'+prefix))
  }
  for(const pair of ['oo','ee','tt','ll','ss','nn','pp','mm','rr','ff','cc','gg','zz','ck','ph','qu','igh','air','ea','ch','sh','ow','ie','ough','ice']) {
    add('has-'+pair,'Name an English word containing “'+pair+'”.',new RegExp(pair))
  }
  add('triple-e','Name an English word with at least three E’s.',/e.*e.*e/)
  add('triple-a','Name an English word with at least three A’s.',/a.*a.*a/)
  add('triple-i','Name an English word with at least three I’s.',/i.*i.*i/)
  add('triple-o','Name an English word with at least three O’s.',/o.*o.*o/)
  add('z','Name a five-letter English word containing Z.',/^(?=.*z)[a-z]{5}$/)
  add('x','Name an English word with the letter X.',/x/)
  add('double-pair','Name an English word with two pairs of doubled letters.',/([a-z])\1.*([a-z])\2/)
})()
