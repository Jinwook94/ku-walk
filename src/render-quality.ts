export type Quality = 'auto' | 'sharp' | 'fast'
type Adaptation = { phase:'steady' } | { phase:'raising' | 'lowering'; samples:number }

const baseline = (quality:Quality,deviceRatio:number) =>
  quality === 'fast' ? .8 : Math.min(deviceRatio,quality === 'sharp' ? 1.6 : 1.2)

export class RenderQuality {
  private selection: Quality = 'auto'
  private pixelRatio = 1
  private adaptation: Adaptation = {phase:'steady'}

  get mode() { return this.selection }
  get ratio() { return this.pixelRatio }

  select(quality:Quality,deviceRatio:number,compact=false) {
    this.selection = quality
    const initial = baseline(quality,deviceRatio)
    this.pixelRatio = compact && quality==='auto' ? Math.min(initial,.92) : initial
    this.adaptation = {phase:'steady'}
  }

  sample(p95:number,fps:number,deviceRatio:number) {
    if (this.selection !== 'auto') return false
    const previous = this.adaptation
    const count = previous.phase === 'steady' ? 0 : previous.samples * (previous.phase === 'raising' ? 1 : -1)
    const next = count + (p95 > 28 && fps < 49 ? -1 : p95 < 19 && fps > 54 ? 1 : -count)
    const ceiling = baseline('auto',deviceRatio)
    let ratio = this.pixelRatio
    if (next <= -2 && ratio > .68) ratio = Math.max(.68,ratio-.12)
    else if (next >= 5 && ratio < ceiling) ratio = Math.min(ceiling,ratio+.06)
    if (ratio !== this.pixelRatio) {
      this.pixelRatio = ratio
      this.adaptation = {phase:'steady'}
      return true
    }
    this.adaptation = next === 0 ? {phase:'steady'} :
      {phase:next > 0 ? 'raising' : 'lowering',samples:Math.abs(next)}
    return false
  }

  snapshot() { return {mode:this.selection,ratio:this.pixelRatio,adaptation:{...this.adaptation}} }
}
