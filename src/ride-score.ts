// Original eight-bar cue. Scheduling uses the audio clock, independent of rendering.
const bars = [
  { bass:38, chord:[54,61,64], theme:[69,76,73] },
  { bass:47, chord:[54,57,61], theme:[71,73,69] },
  { bass:43, chord:[54,57,59], theme:[67,73,66] },
  { bass:45, chord:[55,61,66], theme:[69,71,64] },
  { bass:42, chord:[57,61,64], theme:[73,76,78] },
  { bass:47, chord:[54,57,62], theme:[74,69,71] },
  { bass:43, chord:[54,62,64], theme:[67,69,73] },
  { bass:45, chord:[55,61,64], theme:[76,73,69] },
]
const beatLength = 60/84
const pitch = (note: number) => 440 * 2**((note-69)/12)

export function playTone(
  context: AudioContext, output: AudioNode, at: number, frequency: number, duration: number,
  volume: number, type: OscillatorType = 'sine', attack = .025,
) {
  const oscillator = context.createOscillator()
  const envelope = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = frequency
  envelope.gain.setValueAtTime(.0001,at)
  envelope.gain.exponentialRampToValueAtTime(volume,at+attack)
  envelope.gain.exponentialRampToValueAtTime(.0001,at+duration)
  oscillator.connect(envelope).connect(output)
  oscillator.start(at)
  oscillator.stop(at+duration+.008)
  oscillator.onended = () => {
    oscillator.disconnect()
    envelope.disconnect()
  }
}

export class RideScore {
  private readonly keys: BiquadFilterNode
  private playback: {kind:'stopped'} | {kind:'playing'; timer:number; nextBeat:number} = {kind:'stopped'}
  private beat = 0
  notes = 0

  constructor(private readonly context: AudioContext, private readonly output: GainNode) {
    this.keys = context.createBiquadFilter()
    this.keys.frequency.value = 1850
    const echo = context.createDelay(.5)
    const echoGain = context.createGain()
    echo.delayTime.value = beatLength*.49
    echoGain.gain.value = .23
    this.keys.connect(output)
    this.keys.connect(echo).connect(echoGain).connect(output)
  }

  setPlaying(playing: boolean) {
    if (playing && this.playback.kind === 'stopped') {
      this.playback = {kind:'playing',nextBeat:this.context.currentTime+.06,
        timer:window.setInterval(() => this.schedule(),90)}
      this.schedule()
    } else if (!playing && this.playback.kind === 'playing') {
      window.clearInterval(this.playback.timer)
      this.playback = {kind:'stopped'}
    }
  }

  private schedule() {
    const playback = this.playback
    if (playback.kind !== 'playing') return
    const now = this.context.currentTime
    if (playback.nextBeat < now) playback.nextBeat = now+.065
    while (playback.nextBeat < now+.22) {
      const bar = bars[Math.floor(this.beat/4)%bars.length]
      const count = this.beat%4
      const t = playback.nextBeat
      if (count === 0) {
        playTone(this.context,this.output,t,pitch(bar.bass),2.68,.078,'sine',.13)
        for (const note of bar.chord) playTone(this.context,this.keys,t+.035,pitch(note),2.74,.028,'triangle',.22)
      }
      if (count < bar.theme.length) {
        const note = pitch(bar.theme[count])
        const accent = t+(count === 1 ? beatLength*.50 : 0)
        playTone(this.context,this.keys,accent,note,1.12,.041,count === 0 ? 'triangle' : 'sine')
        playTone(this.context,this.keys,accent,note*2.006,.47,.013)
      }
      this.notes++
      playback.nextBeat += beatLength
      this.beat++
    }
  }
}
