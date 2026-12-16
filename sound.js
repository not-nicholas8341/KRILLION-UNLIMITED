'use strict'

// Short original synthesized cues. No autoplay, external audio, or downloads.
globalThis.Sonar = (() => {
  let context, master, audible=true
  function enable(on) {
    audible=on
    if (master) master.gain.setTargetAtTime(on?.17:0, context.currentTime,.008)
  }
  function unlock() {
    if (!audible) return
    try {
      context ||= new (window.AudioContext || window.webkitAudioContext)()
      if (!master) {
        master=context.createGain()
        master.gain.value=.17
        master.connect(context.destination)
      }
      if (context.state==='suspended') context.resume().catch(()=>{})
    } catch { /* Sound is optional. */ }
  }
  function note(hz,length=.11,offset=0,volume=.38,type='sine',end=hz) {
    if(!audible || !master || context.state!=='running') return
    const source=context.createOscillator(), envelope=context.createGain()
    const t=context.currentTime+offset
    source.type=type
    source.frequency.setValueAtTime(hz,t)
    source.frequency.exponentialRampToValueAtTime(end,t+length)
    envelope.gain.setValueAtTime(.0001,t)
    envelope.gain.exponentialRampToValueAtTime(volume,t+.012)
    envelope.gain.exponentialRampToValueAtTime(.0001,t+length)
    source.connect(envelope).connect(master)
    source.start(t)
    source.stop(t+length+.01)
  }
  // A filtered rush of water. Reuse the noise, but sweep the filter in the
  // direction of travel and let the sound trail off before the landing.
  let water
  function rush(up,length) {
    if(!audible || !master || context.state!=='running') return
    if (!water) {
      water=context.createBuffer(1,context.sampleRate*2,context.sampleRate)
      const data=water.getChannelData(0)
      for (let i=0;i<data.length;i++) data[i]=Math.random()*2-1
    }
    const source=context.createBufferSource()
    const filter=context.createBiquadFilter()
    const gain=context.createGain(), t=context.currentTime
    source.buffer=water
    filter.type='lowpass'
    filter.Q.value=1.1
    filter.frequency.setValueAtTime(up?220:1180,t)
    filter.frequency.exponentialRampToValueAtTime(up?1500:160,t+length)
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(.54,t+length*.26)
    gain.gain.exponentialRampToValueAtTime(.001,t+length)
    source.connect(filter).connect(gain).connect(master)
    source.start(t)
    source.stop(t+length)
  }
  function play(event, tier=0) {
    if(!audible) return
    if(event==='touch') note(480,.1,0,.18,'triangle',740)
    if(event==='tick') note(760,.074,0,.17,'sine',580)
    if(event==='retry') {note(190,.14,0,.5,'triangle',128);note(150,.13,.09,.22,'triangle',105)}
    if(event==='miss') [329,247,196].forEach((f,i)=>note(f,.25,.12*i,.38,'triangle'))
    if(event==='surface') {
      rush(true,1.9)
      note(96,1.15,0,.38,'sine',360)
    }
    if(event==='mark') note(350+tier*85,.18,0,.23,'sine',590+tier*85)
    if(event==='dive') {
      rush(false,1.55)
      note(265,.14,0,.34,'triangle',170)
      note(135,.78,.08,.44,'sine',58)
    }
    if(event==='go') {
      rush(false,1.25)
      note(175,.6,0,.45,'sine',88)
      ;[390,530,680].forEach((f,i)=>note(f,.19,i*.064,.3,'sine',f*1.65))
    }
    if(event==='win') {
      const tones=[392,494,587,784,988,1175,1568]
      const count=tier===5?2:tier+3
      for(let i=0;i<count;i++) note(tones[i],.34,i*.088,.42,'triangle')
      note(tones[count-1],.8,count*.088,.22)
    }
    if(event==='end') [262,330,392,523,659,784,659,784,1047].forEach((f,i)=>{
      note(f,.5,i*.115,.46,'triangle')
      if(i%3===0)note(f*.5,.55,i*.115,.31)
    })
  }
  return {enable,unlock,play}
})()
