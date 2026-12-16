import type { TrainPhase } from './transit-phases'
import { playTone, RideScore } from './ride-score'
import type { PasserStep } from './pedestrians'
import { t } from './i18n'

export type AudioScene = 'drive' | 'walk' | 'fly' | 'metro' | 'loading'
export interface TrafficSound {
  x: number
  z: number
  distance: number
  speed: number
  heading: number
  heavy?: boolean
  boarding?: string
}
export interface TrainSound {
  phase: TrainPhase
  x: number
  z: number
  speed: number
  departing: boolean
}
interface SoundFrame {
  scene: AudioScene
  speed: number
  throttle: number
  steering: number
  braking: boolean
  obstacleImpact: number
  walked: number
  passer?: PasserStep
  walkway: number
  liftMotor: number
  liftDoors: boolean
  paved: boolean
  market: number
  altitude: number
  light: number
  x: number
  z: number
  heading: number
  velocity: number
  movementHeading: number
  traffic: TrafficSound
  train?: TrainSound
}
interface Settings {
  muted: boolean
  effects: number
  music: number
}
const storageKey = 'ku-walk-audio-v1'
const level = (value: number) => Math.max(0,Math.min(value,1))
const defaults: Settings = {muted:false,effects:.72,music:.65}
const musicBusGain = 5

function readSettings(): Settings {
  try {
    const data: Partial<Settings> | null = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (data) return {
      muted: data.muted === true,
      effects: Number.isFinite(data.effects) ? level(data.effects!) : defaults.effects,
      music: Number.isFinite(data.music) ? level(data.music!) : defaults.music,
    }
  } catch { /* Browser storage can be unavailable in private contexts. */ }
  return {...defaults}
}

function createNoise(context: AudioContext) {
  const length = context.sampleRate*3
  const buffer = context.createBuffer(1,length,context.sampleRate)
  const channel = buffer.getChannelData(0)
  let smoothed = 0
  for (let i=0;i<length;i++) {
    const n = Math.random()*2-1
    smoothed = smoothed*.975+n*.025
    channel[i] = n*.52+smoothed*.48
  }
  // The loop join is silent over less than a millisecond.
  const seam = Math.floor(context.sampleRate*.0008)
  for (let i=0;i<seam;i++) {
    channel[i] *= i/seam
    channel[length-i-1] *= i/seam
  }
  return buffer
}

function createHallEcho(context: AudioContext) {
  const impulse = context.createBuffer(2,Math.round(context.sampleRate*.62),context.sampleRate)
  for (let c=0;c<2;c++) {
    const channel = impulse.getChannelData(c)
    for (let i=0;i<channel.length;i++) {
      const t = i/context.sampleRate
      channel[i] = t < .023 ? 0 : (Math.random()*2-1)*Math.exp(-t*10)*.18
    }
    for (const [time,gain] of [[.027,.48],[.068,.31],[.126,.19]]) {
      channel[Math.floor((time+.009*c)*context.sampleRate)] += gain
    }
  }
  const echo = context.createConvolver()
  echo.buffer = impulse
  return echo
}

function createMix(context: AudioContext) {
  const noise = createNoise(context)
  const analyser = context.createAnalyser()
  analyser.fftSize = 1024
  const master = context.createGain()
  master.gain.value = 0
  const limiter = context.createDynamicsCompressor()
  limiter.threshold.value = -18
  limiter.ratio.value = 3
  limiter.attack.value = .006
  limiter.release.value = .17
  master.connect(limiter).connect(analyser).connect(context.destination)

  const effects = context.createGain()
  const music = context.createGain()
  effects.connect(master)
  music.connect(master)
  const echo = createHallEcho(context)
  const echoTail = context.createGain()
  echoTail.gain.value = .38
  echo.connect(echoTail).connect(effects)

  const noiseSource = context.createBufferSource()
  noiseSource.buffer = noise
  noiseSource.loop = true
  noiseSource.start()
  function noiseLayer(type: BiquadFilterType, frequency: number, resonance: number, destination: AudioNode = effects) {
    const filter = context.createBiquadFilter()
    filter.type = type
    filter.frequency.value = frequency
    filter.Q.value = resonance
    const gain = context.createGain()
    gain.gain.value = 0
    noiseSource.connect(filter).connect(gain).connect(destination)
    return {filter,gain}
  }
  function toneLayer(type: OscillatorType, frequency: number, filterHz: number, destination: AudioNode = effects) {
    const tone = context.createOscillator()
    tone.type = type
    tone.frequency.value = frequency
    const gain = context.createGain()
    gain.gain.value = 0
    const filter = context.createBiquadFilter()
    filter.frequency.value = filterHz
    tone.connect(filter).connect(gain).connect(destination)
    tone.start()
    return {tone,gain,filter}
  }

  const panner = context.createStereoPanner()
  panner.connect(effects)
  const railPanner = context.createStereoPanner()
  railPanner.connect(effects)
  railPanner.connect(echo)
  const motor = toneLayer('triangle',36,460)
  const inverter = toneLayer('sine',115,940)
  const passing = toneLayer('triangle',51,490,panner)
  const passingTires = noiseLayer('bandpass',480,.8,panner)
  const airBrake = noiseLayer('bandpass',1370,.62,panner)
  const tires = noiseLayer('bandpass',412,.77)
  const roadWind = noiseLayer('bandpass',610,.52)
  const slip = noiseLayer('bandpass',1470,3.1)
  const outside = noiseLayer('lowpass',510,.60)
  const marketPanner = context.createStereoPanner()
  marketPanner.connect(effects)
  const marketVoices = noiseLayer('bandpass',585,.88,marketPanner)
  const marketFans = noiseLayer('bandpass',1235,.65)
  const flight = noiseLayer('bandpass',410,.52)
  const subway = noiseLayer('bandpass',105,.84)
  const hum = toneLayer('sine',49.5,165)
  const liftMotor = toneLayer('triangle',40,212)
  const liftDrive = toneLayer('sine',115,460)
  const liftDoor = noiseLayer('bandpass',630,1.16)
  const trainMotor = toneLayer('triangle',43,380,railPanner)
  const trainRolling = noiseLayer('lowpass',240,.74,railPanner)
  const trainRail = noiseLayer('bandpass',1190,4.2,railPanner)

  return {
    context, noise, analyser, master, effects, music, echo, panner, motor, inverter, passing, passingTires, airBrake,
    tires, roadWind, slip, outside, flight, subway, hum, trainMotor, trainRolling, trainRail,
    marketPanner,marketVoices,marketFans,
    liftMotor,liftDrive,liftDoor,railPanner,score:new RideScore(context,music),
  }
}

type AudioGraph = ReturnType<typeof createMix>
type AudioEngine =
  | { kind:'locked' | 'unavailable' }
  | { kind:'ready'; graph:AudioGraph }
  | { kind:'resuming'; graph:AudioGraph; pending:Promise<void> }

export class RideAudio {
  private engine: AudioEngine = { kind:'locked' }
  private prepared?:AudioContext
  private preparedMix?:AudioGraph
  private activity: 'active' | 'paused' = 'active'
  private preferences = readSettings()
  private lastMix = -Infinity
  private scene: AudioScene = 'loading'
  private stride = 0
  private left = false
  private footsteps = 0
  private horns = 0
  private curbHits = 0
  private touchingCurb = false
  private lastCurb = -Infinity
  private departure = false
  private trainCues = 0
  private liftChimes = 0
  private gateCues = 0
  private lastGateCue = -Infinity
  private trafficDoppler = 1
  private hearingBus = false
  private boarding: string | undefined
  private busCues = 0
  private passerSteps = 0
  private marketLevel = 0
  private readonly meter = new Float32Array(1024)

  constructor(private readonly onChange: () => void) {}

  private get mix() { return 'graph' in this.engine ? this.engine.graph : undefined }
  get settings() { return this.preferences }
  get playing() {
    return this.mix?.context.state === 'running' && !this.preferences.muted && !document.hidden && this.activity === 'active'
  }
  get status() {
    if (this.engine.kind === 'unavailable') return t('soundUnavailable')
    if (this.preferences.muted) return t('soundMuted')
    if (this.playing) return t('soundPlaying')
    return t('startSound')
  }

  // Prime the device and the synthesis graph under the loading cover.
  // Keep it separate from the live engine: visibility and volume events
  // must not resume an unactivated graph or start the music clock.
  async prepare() {
    if(this.preferences.muted || document.hidden || this.prepared || this.engine.kind!=='locked')return false
    try {
      const context=new AudioContext({latencyHint:'interactive'})
      this.prepared=context
      await context.suspend()
      // A trusted input can consume the context while suspend is pending.
      if(this.prepared!==context || context.state!=='suspended')return false
      this.preparedMix=createMix(context)
      return true
    } catch {
      // Retry on an actual gesture on platforms with stricter audio policy.
      const context=this.prepared
      this.prepared=undefined
      if(context)void context.close().catch(()=>{})
      return false
    }
  }

  unlock() {
    if (this.preferences.muted || document.hidden || this.activity === 'paused' || this.playing ||
        this.engine.kind === 'resuming' || this.engine.kind === 'unavailable') return
    try {
      let graph = this.mix
      if (!graph) {
        const context=this.prepared
        const prepared=this.preparedMix
        this.prepared=undefined
        this.preparedMix=undefined
        graph=context && context.state!=='closed' ? prepared??createMix(context) :
          createMix(new AudioContext({latencyHint:'interactive'}))
        graph.context.addEventListener('statechange',() => {
          this.applyLevels()
          this.onChange()
        })
      }
      const pending = graph.context.resume().then(() => {
        this.applyLevels()
      }).catch(() => {
        // The existing graph can be resumed by a later trusted gesture.
      }).finally(() => {
        if (this.engine.kind === 'resuming') this.engine = {kind:'ready',graph}
        this.onChange()
      })
      this.engine = {kind:'resuming',graph,pending}
    } catch {
      this.engine = {kind:'unavailable'}
      this.onChange()
    }
  }

  swapMute() {
    this.setPreferences({muted:this.playing})
    if (!this.preferences.muted) this.unlock()
  }

  liftArrival() {
    const graph = this.mix
    if (!graph || !this.playing) return
    const now = graph.context.currentTime
    playTone(graph.context,graph.effects,now,659.25,.39,.13,'sine',.012)
    playTone(graph.context,graph.effects,now+.131,880,.51,.10,'sine',.016)
    playTone(graph.context,graph.echo,now+.135,1760,.22,.019,'sine',.015)
    this.liftChimes++
  }

  setPreferences(update: Partial<Settings>) {
    this.preferences = {...this.preferences,...update}
    try { localStorage.setItem(storageKey,JSON.stringify(this.preferences)) }
    catch { /* Sound controls also work without persistent storage. */ }
    this.applyLevels()
    this.onChange()
  }

  setPaused(paused:boolean) {
    this.activity = paused ? 'paused' : 'active'
    this.lastMix = -Infinity
    this.applyLevels()
    this.onChange()
  }

  visibilityChanged() {
    this.stride = 0
    this.lastMix = -Infinity
    this.touchingCurb = false
    this.applyLevels()
    if (!this.mix) return
    if (document.hidden) void this.mix.context.suspend().catch(()=>{})
    else this.unlock()
  }

  private applyLevels() {
    const graph = this.mix
    if (!graph) return
    const now = graph.context.currentTime
    graph.master.gain.setTargetAtTime(this.playing ? .68 : 0,now,.025)
    graph.effects.gain.setTargetAtTime(this.preferences.effects,now,.045)
    graph.music.gain.setTargetAtTime(this.preferences.music*musicBusGain,now,.075)
    graph.score.setPlaying(this.playing && this.preferences.music > 0)
  }

  update(frame: SoundFrame) {
    const graph = this.mix
    if (!graph || !this.playing) return
    if (frame.scene !== this.scene) {
      this.stride = 0
      this.scene = frame.scene
      this.lastMix = -Infinity
    }
    const walking = frame.scene === 'walk' || frame.scene === 'metro'
    if (walking && frame.walked > .002 && frame.walked < .5) {
      const distance = frame.speed > 4 ? 1.48 : 1.05
      this.stride += frame.walked
      if (this.stride >= distance) {
        this.stride -= distance
        this.footstep(frame.scene === 'metro',frame.paved)
      }
    } else if (walking) {
      this.stride = Math.min(this.stride,.72)
    }

    const now = graph.context.currentTime
    const passer=frame.passer
    if (passer && frame.scene==='walk') {
      const across=(passer.x-frame.x)*Math.cos(frame.heading)-(passer.z-frame.z)*Math.sin(frame.heading)
      const pan=Math.max(-.88,Math.min(.88,across/Math.max(2.3,Math.hypot(passer.x-frame.x,passer.z-frame.z))))
      this.footstep(false,true,{pan,strength:passer.strength})
    }
    if (frame.obstacleImpact >= .23) {
      if (!this.touchingCurb && now-this.lastCurb > .42) {
        const weight = frame.obstacleImpact
        playTone(graph.context,graph.effects,now,64+42*weight,.18,.21*weight,'triangle',.008)
        playTone(graph.context,graph.effects,now+.016,173+85*weight,.09,.072*weight,'triangle',.012)
        this.lastCurb = now
        this.curbHits++
      }
      this.touchingCurb = true
    } else if (frame.obstacleImpact < .08) {
      this.touchingCurb = false
    }
    if (now-this.lastMix < 1/24) return
    this.lastMix = now
    const ramp = (param: AudioParam, target: number, smoothing = .09) =>
      param.setTargetAtTime(target,now,smoothing)
    const driving = frame.scene === 'drive'
    const airborne = frame.scene === 'fly'
    const indoors = frame.scene === 'metro'
    const outside = driving || frame.scene === 'walk' || airborne
    const cruise = level(frame.speed/30)
    const throttle = driving ? frame.throttle : 0
    ramp(graph.motor.tone.frequency,36+frame.speed*2.05+throttle*13)
    ramp(graph.motor.filter.frequency,142+cruise*340+throttle*105)
    ramp(graph.motor.gain.gain,driving ? .018+cruise*.09+throttle*.033 : 0)
    ramp(graph.inverter.tone.frequency,115+frame.speed*6.1+throttle*23)
    ramp(graph.inverter.gain.gain,driving ? .012+cruise*.043+throttle*.026 : 0)
    ramp(graph.tires.filter.frequency,390+cruise*790-frame.obstacleImpact*220)
    ramp(graph.tires.gain.gain,driving ? Math.pow(cruise,.73)*.39 : 0)
    ramp(graph.roadWind.filter.frequency,610+570*cruise)
    ramp(graph.roadWind.gain.gain,driving ? .18*cruise*cruise : 0)
    const slide = frame.braking ? level((frame.speed-5)/16)*.36 : level((Math.abs(frame.steering)*frame.speed-11)/29)*.10
    ramp(graph.slip.gain.gain,driving ? Math.max(slide,frame.obstacleImpact*.26) : 0,.048)
    ramp(graph.slip.filter.frequency,1190+frame.speed*22)
    ramp(graph.outside.gain.gain,outside && !airborne ? .11*frame.light : 0,.28)
    ramp(graph.flight.gain.gain,airborne ? .21+.47*level(frame.speed/75)+.17*frame.altitude : 0,.23)
    ramp(graph.flight.filter.frequency,325+185*cruise+120*frame.altitude,.2)
    ramp(graph.hum.gain.gain,indoors ? .045 : 0,.31)
    const walkway = indoors ? frame.walkway : 0
    ramp(graph.subway.filter.frequency,105+walkway*71,.23)
    ramp(graph.subway.gain.gain,indoors ? .42+.18*Math.cos(now*.51)+walkway*.22 : 0,.33)
    const lift = frame.liftMotor
    ramp(graph.liftMotor.tone.frequency,36+lift*13,.12)
    ramp(graph.liftMotor.gain.gain,.11*lift,.095)
    ramp(graph.liftDrive.tone.frequency,101+lift*69,.15)
    ramp(graph.liftDrive.gain.gain,.028*lift,.13)
    ramp(graph.liftDoor.gain.gain,frame.liftDoors ? .22 : 0,.092)

    const car = frame.traffic
    const nearby = outside && !airborne ? (1-level(car.distance/(car.heavy ? 74 : 58)))**2 : 0
    const dx = car.x-frame.x, dz = car.z-frame.z
    const rightX = Math.cos(frame.heading), rightZ = -Math.sin(frame.heading)
    const lateral = dx*rightX+dz*rightZ
    const alongSight = (heading: number) => (Math.sin(heading)*dx+Math.cos(heading)*dz)/car.distance
    if (frame.market>0 || this.marketLevel>0) {
      const market=frame.market*frame.light
      const murmur=.72+.12*Math.sin(now*1.28)+.10*Math.sin(now*2.90+.8)
      ramp(graph.marketPanner.pan,Math.cos(frame.heading)*Math.sin(frame.z*.21)*.54,.29)
      ramp(graph.marketVoices.filter.frequency,549+126*(.5+.5*Math.sin(now*.91)),.30)
      ramp(graph.marketVoices.gain.gain,market*.28*murmur,.32)
      ramp(graph.marketFans.gain.gain,market*(.082+.014*Math.sin(now*3.36)),.45)
      this.marketLevel=market
    }
    this.trafficDoppler = nearby > 0
      ? (343+frame.velocity*alongSight(frame.movementHeading))/(343+car.speed*alongSight(car.heading))
      : 1
    ramp(graph.panner.pan,nearby > 0 ? Math.max(-.9,Math.min(.9,lateral/Math.max(5,car.distance))) : 0,.14)
    this.hearingBus = Boolean(car.heavy && nearby > 0)
    const passingHz = car.heavy ? 36+car.speed*2.8 : 51+car.speed*3.8
    const tireCutoff = (car.heavy ? 270 : 360)+420*nearby
    ramp(graph.passing.tone.frequency,passingHz*this.trafficDoppler,.15)
    ramp(graph.passing.gain.gain,(car.heavy ? .153 : .083)*nearby,.2)
    ramp(graph.passingTires.gain.gain,.21*nearby*(car.heavy ? .25+Math.min(car.speed/14,.75) : 1),.2)
    ramp(graph.passingTires.filter.frequency,tireCutoff*this.trafficDoppler,.23)
    const boarding = this.hearingBus ? car.boarding : undefined
    if (boarding && this.boarding !== boarding) {
      const pressure = graph.airBrake.gain.gain
      pressure.cancelScheduledValues(now)
      pressure.setValueAtTime(.0001,now)
      pressure.exponentialRampToValueAtTime(.0001+.43*nearby,now+.036)
      pressure.exponentialRampToValueAtTime(.0001,now+.45)
      // A short unlocked latch and a lower door rail contact, through the
      // same positional panner as the bus. Synthesized locally with no asset.
      playTone(graph.context,graph.panner,now+.023,152,.076,.095*nearby,'triangle',.005)
      playTone(graph.context,graph.panner,now+.30,83,.098,.080*nearby,'sine',.013)
      this.busCues++
    }
    this.boarding = boarding

    let trainLevel = 0, trainSpeed = 0
    const train = frame.train
    if (train) {
      const tx = train.x-frame.x, tz = train.z-frame.z
      const distance = Math.hypot(tx,tz)
      trainLevel = (1-level(distance/66))**1.75
      trainSpeed = level(train.speed/21)
      ramp(graph.railPanner.pan,(tx*rightX+tz*rightZ)/Math.max(6,distance)*.87,.12)
      if (train.departing && !this.departure && distance < 38) {
        for (const [step,frequency] of [604,758,904].entries()) {
          playTone(graph.context,graph.railPanner,now+step*.17,frequency,.22,.11*trainLevel,'sine',.018)
        }
        this.trainCues++
      }
    }
    this.departure = train?.departing ?? false
    ramp(graph.trainMotor.tone.frequency,43+210*trainSpeed,.16)
    ramp(graph.trainMotor.gain.gain,trainLevel*(.019+.10*trainSpeed),.18)
    ramp(graph.trainRolling.filter.frequency,220+540*trainSpeed,.16)
    ramp(graph.trainRolling.gain.gain,trainLevel*trainSpeed*.72,.20)
    ramp(graph.trainRail.filter.frequency,1350-520*trainSpeed,.16)
    ramp(graph.trainRail.gain.gain,trainLevel*Math.sin(Math.PI*trainSpeed)*.18,.16)
  }

  gateCue() {
    const graph=this.mix
    if (!graph || !this.playing) return
    const now=graph.context.currentTime
    if (now-this.lastGateCue<.24) return
    this.lastGateCue=now
    playTone(graph.context,graph.effects,now,946,.083,.098,'sine',.005)
    playTone(graph.context,graph.effects,now+.066,1419,.14,.075,'sine',.007)
    playTone(graph.context,graph.echo,now+.09,1419,.16,.024,'sine',.014)
    this.gateCues++
  }

  async horn() {
    if (this.engine.kind === 'resuming') await this.engine.pending
    const graph = this.mix
    if (!graph || !this.playing) return
    const now = graph.context.currentTime
    playTone(graph.context,graph.effects,now,421,.38,.15,'triangle',.031)
    playTone(graph.context,graph.effects,now,514,.40,.105,'triangle',.029)
    this.horns++
  }

  private footstep(indoors: boolean, paved: boolean, passer?:{pan:number;strength:number}) {
    const graph = this.mix!
    const context = graph.context
    const now = context.currentTime
    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const gain = context.createGain()
    const panner = context.createStereoPanner()
    source.buffer = graph.noise
    filter.type = 'bandpass'
    filter.frequency.value = (indoors ? 596 : paved ? 431 : 360)+(Math.random()-.5)*140
    filter.Q.value = paved || indoors ? .8 : 1.33
    panner.pan.value = passer?.pan ?? (this.left ? -.22 : .22)
    if(!passer) this.left = !this.left
    const duration = indoors || paved ? .17 : .23
    gain.gain.setValueAtTime(.0001,now)
    gain.gain.exponentialRampToValueAtTime(passer ? Math.max(.001,passer.strength*.15) : indoors ? .56 : .48,now+.013)
    gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
    source.connect(filter).connect(gain).connect(panner).connect(graph.effects)
    if (indoors) panner.connect(graph.echo)
    if (!passer) playTone(context,graph.effects,now,indoors ? 102 : 83,.12,.045,'sine',.009)
    source.onended = () => {
      source.disconnect()
      filter.disconnect()
      gain.disconnect()
      panner.disconnect()
    }
    source.start(now,Math.random()*2,duration+.01)
    if (passer) this.passerSteps++
    else this.footsteps++
  }

  snapshot() {
    let power = 0
    const graph = this.mix
    if (graph) {
      graph.analyser.getFloatTimeDomainData(this.meter)
      for (const sample of this.meter) power += sample*sample
    }
    return {
      state: graph?.context.state ?? 'locked', engine:this.engine.kind, playing: this.playing, prepared:!!this.preparedMix,
      ...this.preferences, scene: this.scene, footsteps: this.footsteps, passerSteps:this.passerSteps, horns: this.horns, curbHits: this.curbHits,
      motorHz: graph?.motor.tone.frequency.value ?? 0, musicBeats:graph?.score.notes ?? 0,
      subwayAmbienceHz: graph?.subway.filter.frequency.value ?? 0,
      liftHz:graph?.liftMotor.tone.frequency.value ?? 0,liftChimes:this.liftChimes,gateCues:this.gateCues,
      railHz:graph?.trainMotor.tone.frequency.value ?? 0, trainCues:this.trainCues, trafficDoppler:this.trafficDoppler,
      hearingBus:this.playing && this.hearingBus,busCues:this.busCues,
      marketLevel:this.playing ? this.marketLevel : 0,
      rms: Math.sqrt(power/this.meter.length),
    }
  }
}
