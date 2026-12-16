'use strict'

// Each sprite is drawn at its native pixel size. The browser scales it with
// nearest-neighbor sampling, and the ocean reuses these same tiny bitmaps.
globalThis.Pixel = (() => {
  const ink = '#061437'
  const paint = (ctx, x, y, w, h, fill) => {
    ctx.fillStyle = fill
    ctx.fillRect(x, y, w, h)
  }
  function sprite(w,h,draw) {
    const c = document.createElement('canvas')
    c.width=w
    c.height=h
    c.setAttribute('aria-hidden','true')
    draw(c.getContext('2d'))
    return c
  }
  function tile(rows, palette) {
    return sprite(Math.max(...rows.map(s=>s.length)),rows.length,context => {
      rows.forEach((line,y) => [...line].forEach((ch,x) => {
        if (palette[ch]) paint(context,x,y,1,1,palette[ch])
      }))
    })
  }
  const letters = {
    D: ['########..','#########.','##########','###....###','###....###','###....###','###....###','###....###','###....###','##########','#########.','########..'],
    E: ['########','########','########','###.....','###.....','#######.','#######.','###.....','###.....','########','########','########'],
    P: ['########.','#########','#########','###...###','###...###','#########','#########','########.','###......','###......','###......','###......'],
    R: ['########.','#########','#########','###...###','###...###','#########','########.','#######..','###.####.','###..####','###...###','###...###'],
    O: ['..######..','.########.','##########','###....###','###....###','###....###','###....###','###....###','###....###','##########','.########.','..######..'],
  }
  function wordmark() {
    let left=2
    const grid=[]
    for (const l of 'DEEPDROP') {
      letters[l].forEach((row,y) => [...row].forEach((v,x) => {
        if (v==='#') grid.push([x+left,y+2])
      }))
      left+=letters[l][0].length+1
    }
    return sprite(left+1,20,ctx => {
      for (const [x,y] of grid) paint(ctx,x-1,y-1,3,8,'#041135')
      for (const [x,y] of grid) paint(ctx,x-1,y-1,3,6,'#091747')
      for (const [x,y] of grid) paint(ctx,x,y+4,1,1,'#103582')
      for (const [x,y] of grid) paint(ctx,x,y+3,1,1,'#125699')
      for (const [x,y] of grid) paint(ctx,x,y+2,1,1,'#0085ba')
      for (const [x,y] of grid) paint(ctx,x,y+1,1,1,'#22bed8')
      for (const [x,y] of grid) {
        const level = y-2
        const bands=['#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#ffffff','#e5fffe','#c3fdff','#a9f8ff','#87f0ff','#72eaff','#56def6']
        const color = (level===6 && x%7 < 2) ? '#fff' : (level===7 && x%9===0) ? '#e5fffe' : bands[level]
        paint(ctx,x,y,1,1,color)
      }
    })
  }

  function submarine(frame=0) {
    return sprite(64,40,ctx => {
      const rect=(x,y,w,h,c) => paint(ctx,x,y,w,h,c)
      const gold='#ffca21', light='#fff486', orange='#f5881d', shade='#bd4526', red='#ff4b48'
      const white='#eefeff', steel='#6999b8', dark='#193159'
      const oval=(x,y,rx,ry,color) => {
        for (let h=-ry; h<=ry; h++) {
          const span=Math.floor((rx+.34)*Math.sqrt(1-(h/(ry+.25))**2))
          rect(x-span,y+h,span*2+1,1,color)
        }
      }
      // Propeller shaft, two turning blades and a rubber keel
      rect(5,21,13,6,ink)
      rect(6,23,10,2,steel)
      const blade=[8,6,3,1,3,6][frame%6]
      for (const sign of [-1,1]) {
        const x = sign===1 ? 5 : 3
        const y = sign===1 ? 24 : 23-blade
        rect(x-1,y-1,5,blade+2,ink)
        rect(x,y,3,blade,steel)
        rect(x,y,1,blade,white)
      }
      rect(3,21,6,6,ink)
      rect(4,22,4,4,orange)
      rect(4,22,4,2,light)
      rect(22,34,5,5,ink)
      rect(43,34,5,5,ink)
      rect(17,37,36,3,ink)
      rect(18,37,33,1,steel)
      rect(52,36,3,3,ink)
      // Periscope with a red glass cap
      rect(31,2,6,10,ink)
      rect(32,1,11,6,ink)
      rect(33,3,2,7,white)
      rect(35,3,2,7,steel)
      rect(34,2,7,3,white)
      rect(37,4,5,2,steel)
      rect(40,0,5,8,ink)
      rect(41,1,3,6,red)
      rect(41,1,2,2,'#ffcb92')
      rect(43,2,1,4,white)
      rect(22,10,25,7,ink)
      rect(25,8,18,3,ink)
      rect(26,9,16,4,gold)
      rect(25,10,2,3,orange)
      rect(28,9,12,1,light)
      rect(40,9,3,3,orange)
      rect(19,7,2,9,ink)
      rect(17,5,6,5,ink)
      rect(18,4,4,6,ink)
      rect(18,6,4,3,frame<3 ? red : '#ab2734')
      rect(19,5,2,2,frame<3 ? '#fff2de' : '#ff554c')
      // Tail fins
      rect(11,12,6,22,ink)
      rect(17,14,3,18,ink)
      rect(12,13,4,20,red)
      rect(16,15,3,17,'#dc3035')
      rect(12,13,4,1,'#ffbd95')
      // Hull. Scanlines keep the silhouette chunky and the shadows level.
      const body=[ [24,46],[21,49],[19,51],[17,53],[16,54],[15,55],[14,56],[14,56],[13,57],[13,57],[13,57],[13,57],[13,57],[13,57],[13,57],[14,56],[14,56],[15,55],[16,54],[17,53],[19,51],[21,49],[24,46] ]
      body.forEach(([a,b],i)=>rect(a-2,i+10,b-a+5,5,ink))
      body.forEach(([a,b],i)=>{
        const y=i+12
        const color=i===0 ? light : i<14 ? gold : i<18 ? '#ffa319' : i<21 ? orange : shade
        rect(a,y,b-a+1,1,color)
        rect(a,y,2,1,i<16?orange:shade)
        rect(b-1,y,2,1,i<14?'#ffaf19':shade)
      })
      rect(17,16,5,2,light)
      rect(21,14,13,2,light)
      rect(23,14,7,1,white)
      rect(20,17,3,1,'#fff8ac')
      rect(19,21,12,7,orange)
      rect(19,20,12,7,'#ffae14')
      for (let i=0;i<3;i++) {
        rect(20+i*4,21,2,5,shade)
        rect(20+i*4,21,2,4,dark)
        rect(20+i*4,26,2,1,light)
      }
      rect(22,29,9,1,'#f26e1d')
      rect(16,23,1,2,shade)
      // Ring of rivets around a deep glass viewing port
      oval(42,24,10,10,'#df6418')
      oval(42,22,10,10,ink)
      oval(42,22,8,8,steel)
      oval(42,21,8,7,white)
      oval(42,22,7,7,dark)
      oval(42,22,6,6,'#0464ab')
      oval(42,21,5,5,'#0fb9e4')
      rect(38,18,8,2,'#67f4fc')
      rect(37,20,5,2,'#67f4fc')
      rect(40,17,4,1,white)
      rect(39,18,3,2,white)
      rect(38,20,2,2,white)
      rect(43,20,1,1,white)
      rect(45,24,2,1,'#84faff')
      rect(44,25,2,1,'#84faff')
      // Headlamp
      rect(55,20,5,9,ink)
      rect(57,21,4,7,ink)
      rect(56,21,2,7,steel)
      rect(58,22,2,5,light)
      rect(59,23,2,3,white)
      rect(56,21,1,4,white)
    })
  }

  const symbols = {
    sound:['......ww........','.....www....w...','....wwww..w..w..','...wwwww...w..w.','wwwwwwww...w..w.','wwwwwwww....w..w','wwwwwwww....w..w','wwwwwwww....w..w','wwwwwwww....w..w','wwwwwwww...w..w.','...wwwww...w..w.','....wwww..w..w..','.....www....w...','......ww........'],
    mute:['......ww........','.....www........','....wwww........','...wwwww........','wwwwwwww..rr..rr','wwwwwwww...rrrr.','wwwwwwww....rr..','wwwwwwww....rr..','wwwwwwww...rrrr.','wwwwwwww..rr..rr','...wwwww........','....wwww........','.....www........','......ww........'],
    help:['..wwwwww..','.wwwwwwww.','www....www','www....www','......www.','.....www..','....www...','...www....','...www....','..........','...www....','...www....','...www....'],
    close:['ww.......ww','www.....www','.www...www.','..www.www..','...wwwww...','....www....','...wwwww...','..www.www..','.www...www.','www.....www','ww.......ww'],
    home:['......ww......','.....wwww.....','....wwwwww....','...www..www...','..www....www..','.www......www.','www........www','..ww......ww..','..ww.wwww.ww..','..ww.wwww.ww..','..ww.wwww.ww..','..wwwwwwwwww..'],
    cup:['...yyyyyyyyyy...','rrrywwyyyyyoorrr','y..ywwyyyyyoo..o','y..ywwyyyyyoo..o','oy.ywyyyyyyoo.yo','.oyyyyyyyyyoooo.','..ooyyyyyyoor...','....oyyyyroo....','.....oyyyo......','......oyo.......','......oyo.......','....yyyyyyo.....','...ywwyyyyoo....','...ooooooooo....'],
    clock:['....wwww....','..wwwwwwww..','.ww......ww.','.w...w....w.','ww...w....ww','ww...w....ww','ww...www..ww','ww.....w..ww','.w........w.','.ww......ww.','..wwwwwwww..','....wwww....'],
    infinity:['..www......www..','.wwwww....wwwww.','ww...ww..ww...ww','ww....wwww....ww','ww....wwww....ww','ww...ww..ww...ww','.wwwww....wwwww.','..www......www..'],
    list:['ww..wwwwwwww','ww..wwwwwwww','............','............','ww..wwwwwwww','ww..wwwwwwww','............','............','ww..wwwwwwww','ww..wwwwwwww'],
    copy:['wwwwwwww....','ww....ww....','ww..wwwwwwww','ww..ww....ww','ww..ww....ww','ww..ww....ww','ww..ww....ww','ww..ww....ww','ww..ww....ww','....ww....ww','....wwwwwwww'],
    check:['...........ww','..........www','.........www.','........www..','ww.....www...','www...www....','.www.www.....','..wwwww......','...www.......','....w........'],
    shell:['.......kkkkk.......','....kkkwwwwwkkk....','..kkwwcwwwwwcwwkk..','.kwwwcwcccccwcwwwk.','.kwcwcwwcccwwcwcwk.','kwwccwwcccccwwccwwk','kwcwcwccwcwccwcwcwk','kcwccwccwcwccwccwck','kccwccwcwcwcwccwcck','.kccwcccwcwcccwcck.','..kccwccwcwccwcck..','...kbccwcccwccbk...','....kbbcccccbbk....','.....kkbcwcbkk.....','......kbbbbbk......','.......kkkkk.......'],
    starfish:['.........k.........','........kgk........','.......kwggk.......','.......kwggk.......','......kwggegk......','......kgggggk......','.kkkkkwggggggkkkkk.','kwggggggwwggggggggk','.kwggggwggwgggggek.','..kkggggwwggggekk..','....kggggggggek....','.....kggggggek.....','....kwggggggek.....','....kgggeegggek....','...kwggekkegggek...','...kggek..kkgeek...','..kggkk.....kkek...','..kkk.........kk...'],
    jelly:['.......kkkkk.......','.....kkwwwwwkk.....','....kwaaaaaaaak....','...kwaaaaaaaaaak...','..kwaaccaaaaaaabk..','..kwaccaaaaaaaabk..','.kwaaaaaaaaaaaaabk.','.kaaaakaaaaakaaabk.','.kaaaakaaaaakaaabk.','.kabbbbaaaaabbbabk.','..kkkbbkkkbbkkkbbk.','...akkk...kkb..kk..','..aa..aa...bb..aa..','...aa..aa..aa.aa...','....a.aa....a..a...','...aa..a...aa..aa..','..aa...aa..a....a..','........a..aa......'],
    octopus:['.......kkkkkk......','.....kkpwwpppkk....','....kpwwpppppppk...','...kpwpppppppppqk..','...kwppppppppppqk..','..kpppppppppppppqk.','..kpppkppppppkppqk.','..kpppkppppppkppqk.','..kprrpppkkppprrqk.','...kpppppppppppqk..','.kkkqpppppppppqqkk.','kppkkqpppppppqqkppk','kpqpppppppppppppqqk','.kqqppppqppppppqqk.','..kkpqkppkppkqpkk..','...kpqkppkppkqpk...','..kpqkkpqkqpk.kqpk.','..kkk.kqk.kqk..kkk.','.......k...k.......'],
    pearl:['...........ww..........','...........ww..........','....y...wwwwwwww...y...','...yyy.....ww.....yyy..','....y..kkkkwwkkk...y...','.....kkwwwwwwwwwkk.....','....kwyyyyyyyyyyyok....','...kwyyykkkkkkkyyyok...','..kwyykkwwwwwwwkkyyok..','.kwyykwwwwwcccccckyyok.','.kyykwccccwwwwwcbckyyk.','.kyykwccwawwwwccbbkyyk.','..kokccccccccccbbbkro..','..kyokccccccccbbbkork..','.kkyyokbbbbbbbbbkooykk.','kwwyyyokkkkkkkkkoyyyyok','.kywwyyyyyyyyyyywwyyok.','..kkoyyyyyyyyyyyyookk..','....kkorooooooorokk....','......kkkkkkkkkkk......'],
    herring:['.......kkk.........','......krrrk........','.....krrrrrkkk.....','kk..kkwrrrrrrrkk...','krkkrrwwrrrrrrrwk..','krrrrrrrrrrrkwkrkk.','.krrrrrrrrrrkkkrkk.','.krrroorrrrrrrrrrk.','krrrrrooorrwwwwwwk.','krkkrrrrwwwwwwwkk..','kk..kkkwwwwwkkk....','.......kkkkk.......'],
    anchor:['......kkkkk......','.....kbbccck.....','.....kcwkwck.....','.....kbbccck.....','......kbbbk......','...kkkwwwwwkkk...','..kbcccccccccbk..','...kkkbcwbkkkk...','......kbcwk......','......kbcwk......','.kk...kbcwk...kk.','kwck..kbcwk..kcwk','kwwwkkkbcwkkkwwwk','kccck.kbcwk.kccck','.kbcckkbcwkkccbk.','..kbbcccccccbbk..','...kkbbbbbbbkk...','.....kkbbbkk.....','.......kkk.......'],
  }
  const colors={k:ink,w:'#faffff',c:'#b9ddff',b:'#6395c5',a:'#27eafa',r:'#ff6470',y:'#ffdc41',o:'#f4921a',g:'#63ffb1',e:'#12b793',p:'#d598ff',q:'#8758da'}
  function icon(name) { return tile(symbols[name],colors) }
  function mount(el, name) { el.replaceChildren(icon(name)) }
  return {sprite, wordmark, submarine, tile, mount, icon}
})()
