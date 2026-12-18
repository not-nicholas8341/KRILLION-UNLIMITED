'use strict'

// A few crowd-pleasing "obscure" picks have a separate 15-point reveal.
;(() => {
  const redHerrings={
    'world-un':'Iceland',
    'world-africa':'Chad',
    'world-us-states':'Ohio',
    'world-presidents':'William Howard Taft',
    'culture-pixar':'Ratatouille',
    'culture-nba':'Toronto Raptors',
    'culture-nfl':'Cleveland Browns',
    'culture-paris':'Breaking',
    'science-elements':'Einsteinium',
    'science-planets':'Pluto',
    'science-emoji':'Unicorn',
    'science-colors':'rebeccapurple',
    'science-dog-breeds':'Shiba Inu',
  }
  const openers=new Set(['science-elements','science-planets','science-emoji','science-dog-breeds','science-zodiac','science-colors','science-bears','science-chinese-zodiac','world-canada','world-us-capitals','world-eu-capitals','culture-mlb'])
  for(const q of DIVE_BANK) {
    if(redHerrings[q.id]) q.herring=redHerrings[q.id]
    if(openers.has(q.id)) q.starter=true
    if(Array.isArray(q.tiers) && !q.variant) {
      const additions=newAnswers(q.id,q.tiers.join('|').split('|'))
      if(additions.length) q.tiers[1]=[q.tiers[1],...additions].filter(Boolean).join('|')
      if(DiveVocabulary.has(q.id)||q.id==='easy-rivers') enrichAliases(q)
    }
  }

  // Keep the full bank available for saved dives and the answer review.
  // New dives use familiar prompts people can answer without specialist trivia.
  const familiar = new Set([
    'everyday-pasta','everyday-days','everyday-months','everyday-card-ranks',
    'world-un','world-us-states','world-holidays','world-south-america',
    'science-planets','science-colors','science-heart-emojis','science-dog-breeds',
    'culture-pixar','culture-disney-princesses','culture-pokemon-all-types'
  ])
  globalThis.CASUAL_BANK = DIVE_BANK.filter(q=>{
    if(!q.id.startsWith('casual-') && !q.id.startsWith('easy-') && !familiar.has(q.id)) return false
    return q.tiers.join('|').split('|').filter(Boolean).length>=22
  })
})()
