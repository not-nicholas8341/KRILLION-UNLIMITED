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
  }
})()
