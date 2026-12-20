import type { Mode } from '../../geo'

type Pose = {x:number, y:number, z:number, angle:number}

// Deltas per report. Use the two poses within a simulation step so jumps
// between observations, mode changes and loading never add travel.
export class PlayMeter {
  private region = ''
  private mode: Mode = 'walk'
  private x = 0
  private y = 0
  private z = 0
  private place = ''
  private walk = 0
  private drive = 0
  private fly = 0
  private stick = 0
  private yaw = 0
  private pitch = 0
  private active = 0
  private playing = 0
  private grace = 0
  private cellX = NaN
  private cellZ = NaN
  private cells = new Set<string>()
  private dirty = false
  private interval = 10000

  private readonly send: (data: ReturnType<PlayMeter['summary']>) => void
  constructor(send: PlayMeter['send']) { this.send = send }

  interact() {
    this.grace = 5000
  }

  rotate(yaw:number, pitch:number) {
    this.yaw += Math.abs(yaw)
    this.pitch += Math.abs(pitch)
    this.interact()
  }

  pause() {
    this.grace = 0
  }

  sample(ms:number, region:string, mode:Mode, pose:Pose, place:string,
         dx:number, dy:number, dz:number, turn:number, stick:boolean, input:boolean) {
    if (this.region !== region) {
      this.flush()
      this.region = region
      this.cells.clear()
      this.cellX = NaN
    }
    if (this.cells.size >= 64) this.flush()
    this.mode = mode
    this.x = pose.x
    this.y = pose.y
    this.z = pose.z
    this.place = place
    const cx = Math.floor(pose.x / 100), cz = Math.floor(pose.z / 100)
    if (cx !== this.cellX || cz !== this.cellZ) {
      this.cells.add(cx + ':' + cz)
      this.cellX = cx
      this.cellZ = cz
      this.dirty = true
    }
    // Ignore coordinate discontinuities such as changing underground floors.
    if (mode !== 'fly') dy = 0
    const squared = dx*dx + dy*dy + dz*dz
    if (squared > 0 && squared <= 100) {
      this[mode] += Math.sqrt(squared)
      this.dirty = true
    }
    if (turn) this.yaw += Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn)))
    if (stick) this.stick += ms
    if (input || stick) this.interact()
    if (this.grace > 0) {
      this.active += Math.min(this.grace, ms)
      this.grace = Math.max(0, this.grace - ms)
      this.dirty = true
    }
    this.playing += ms
    if (this.playing >= this.interval) {
      if (this.dirty) this.flush()
      this.interval = 30000
    }
  }

  private summary() {
    const degrees = 180 / Math.PI
    return {
      region:this.region, mode:this.mode, last_place:this.place || undefined,
      last_x_m:Math.round(this.x), last_y_m:Math.round(this.y), last_z_m:Math.round(this.z),
      visited_cells:[...this.cells],
      walk_cm:Math.round(this.walk*100), drive_cm:Math.round(this.drive*100), fly_cm:Math.round(this.fly*100),
      joystick_ms:Math.round(this.stick), active_ms:Math.round(this.active), play_ms:Math.round(this.playing),
      camera_yaw_deg:Math.round(this.yaw*degrees), camera_pitch_deg:Math.round(this.pitch*degrees),
    }
  }

  flush() {
    if (!this.playing) return
    this.send(this.summary())
    this.playing = this.walk = this.drive = this.fly = this.stick = this.active = this.yaw = this.pitch = 0
    this.cells.clear()
    this.cells.add(this.cellX + ':' + this.cellZ)
    this.dirty = false
  }
}
