import type { Road } from './geo'
import { kuJongamRoadHeight } from './ku-road-elevations'

// The two footways are separately mapped and cross the stream on a skew.
// Outer edges use the published 25 m deck width. The curb and rail offsets
// are estimated from the two September 2026 views across the roadway.
export const jongamBridgeWalks = [
  { side:-1, start:268.1, end:325.1, innerStart:264.5, innerEnd:323.6 },
  { side:1, start:261.8, end:320.1, innerStart:262.9, innerEnd:320.8 },
] as const
export const jongamBridgeCurb = 8
export const jongamBridgeOuter = 12.5
export const jongamBridgeBarrier = 8.33
export const jongamBridgeRail = 12.21
export const jongamBridgeWalkLift = .236

export function jongamBridgeAxis(x:number) {
  return -171.9+(x-264.2)*.00935
}

export function jongamBridgeFootway(road:Road) {
  const [kind,,,layer,,name,ring]=road
  return kind===6 && layer===1 && name==='' &&
    ring.every((value,i)=> i%2===0 ? value>=263 && value<=326 : value>=-182.1 && value<=-160)
}

export function jongamBridgeWalkHeight(x:number,z:number,previous:number) {
  const edge=Math.abs(z-jongamBridgeAxis(x))
  if (edge<jongamBridgeCurb || edge>jongamBridgeOuter) return undefined
  const height=kuJongamRoadHeight(x)+jongamBridgeWalkLift
  if (Math.abs(previous-height)>1.5) return undefined
  const walk=jongamBridgeWalks[z<jongamBridgeAxis(x) ? 0 : 1]
  if (x>=walk.start-.15 && x<=walk.end+.15) return height
  return undefined
}

export function jongamBridgeRailsBlock(x:number,z:number,ground:number,radius:number,headroom:number) {
  if (x<260-radius || x>326+radius) return false
  const cross=z-jongamBridgeAxis(x)
  const edge=Math.abs(cross)
  const walk=jongamBridgeWalks[cross<0 ? 0 : 1]
  const base=kuJongamRoadHeight(x)
  if (ground+headroom<base+.18) return false
  return (
    x>=walk.innerStart-radius && x<=walk.innerEnd+radius && ground<base+.93 &&
      Math.abs(edge-jongamBridgeBarrier)<radius+.115
  ) || (
    x>=walk.start-radius && x<=walk.end+radius && ground<base+1.47 &&
      Math.abs(edge-jongamBridgeRail)<radius+.09
  )
}
