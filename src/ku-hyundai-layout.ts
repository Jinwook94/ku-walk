import { passage } from './ku-business-passage-layout'
import { lectureWalk } from './ku-hyundai-lecture-layout'
import { lowerHallBlocks } from './ku-hyundai-lower-layout'
import { hyundaiB1Blocks, kccWalk } from './ku-hyundai-b1-layout'
import { studentLoungeBlocks } from './ku-hyundai-lounge'
import { businessFloors, businessY, linkBoundary } from './ku-business-route'

export const hyundaiName='현대자동차경영관'
// Anchor 3F to the existing Business Main 4F transfer. Other levels are estimates.
export const hyundaiLevels=[24.35,28.45,32.55,36.55,businessY.lower,businessY.upper,businessY.fifth,50.35]
export const hyundaiSections=['B3','B2','B1','1층','2층','3층','4층','5층'].map(f=>hyundaiName+' '+f)
export const hyundaiStair={front:103,back:115,left:275,mid:280,right:285}
export const forecourtBenches=[284.85,287.92]
export const signPier={u:293.33,v:79.68}
export const hyundaiDoor={u:280,half:1.85,v:85.45}
export const linkedBusinessSections:readonly string[]=[businessFloors.lobby,businessFloors.main,businessFloors.fifth]
export const hyundaiCut=[262.31,85.46,298.96,138.94] as const
export const hyundaiEntryY=(v:number)=>30.18+6.37*Math.max(0,Math.min(1,(v-69)/11))
export const donorFlights=[109,99,89]
export function donorHeight(i:number,v:number) {
  const t=Math.min(1,Math.max(0,(v-donorFlights[i])/8))
  return hyundaiLevels[i+1]*(1-t)+hyundaiLevels[i]*t
}
export function hyundaiFlightY(i:number,v:number) {
  const t=Math.min(1,Math.max(0,(v-hyundaiStair.front)/(hyundaiStair.back-hyundaiStair.front)))
  return hyundaiLevels[i]+(hyundaiLevels[i+1]-hyundaiLevels[i])*(i%2 ? 1-t : t)
}

export function walkHyundai(u:number,v:number,y:number,section:string,oldV:number) {
  const floor=hyundaiSections.indexOf(section)
  const link=linkedBusinessSections.indexOf(section)
  // Side access from the archway meets the terrace above the front stairs.
  if(v>=passage.landing+.22 && v<=passage.back-.22 && Math.abs(y-hyundaiLevels[3])<.25){
    if(floor===3 && u<passage.end && u>passage.end-.6)return
    if(!section && u>=passage.end && u<passage.end+.6)return {section:hyundaiSections[3],y:hyundaiLevels[3]}
  }
  if(floor<0 && link<0) {
    if(section || u<276 || u>294 || v<68.7 || v>80 || Math.abs(y-hyundaiEntryY(v))>.55) return
  }
  const at=(i:number,h=hyundaiLevels[i])=>({section:hyundaiSections[i],y:h})
  if(link>=0 || (floor>=4 && floor<=6)) {
    const i=link>=0 ? link+4 : floor
    if(v>=96.3 && v<=98.7) {
      if(u>=linkBoundary && u<=262.65)return at(i)
      if(link<0 && u<linkBoundary && u>linkBoundary-.65)return {section:linkedBusinessSections[i-4],y:hyundaiLevels[i]}
    }
    if(link>=0)return u>=linkBoundary ? false : undefined
  }
  if(floor===3 || floor<0) {
    if(v<68.7 && oldV<69.2) return
    if(v<85.8 && (u<276 || u>294 || v<68.7)) return false
    if(Math.abs(v-hyundaiDoor.v)<.34 && Math.abs(u-hyundaiDoor.u)>hyundaiDoor.half-.25) return false
    if(Math.abs(u-signPier.u)<.82 && Math.abs(v-signPier.v)<.83)return false
    if(Math.abs(v-82.56)<.68 && forecourtBenches.some(x=>Math.abs(u-x)<1.42))return false
    if(v<85.8) return Math.abs(u-291)<1.35 && Math.abs(v-82)<1.52 ? false : at(3,hyundaiEntryY(v))
  }
  if(u<262.62 || u>298.58 || v<85.8 || v>138.6) return false
  // A straight descent from the lobby to B3, with a landing at every floor.
  if(floor<=3 && u>265.75 && u<272.25) {
    for(const [i,start] of donorFlights.entries()) {
      if(floor!==i && floor!==i+1)continue
      const end=start+8
      if(v>start && v<end) {
        const h=donorHeight(i,v)
        return u<266.25 || u>271.75 || Math.abs(y-h)>.42 ? false : at(i,h)
      }
      if(oldV>start && oldV<end && v<=start && y>hyundaiLevels[i+1]-.42)return at(i+1)
    }
  }
  if(floor===2 || floor===3){
    const stair=kccWalk(u,v,y,hyundaiLevels[2],hyundaiLevels[3])
    if(stair===false)return false
    if(stair!==undefined)return at(stair===hyundaiLevels[3]?3:2,stair)
    if(floor===2 && hyundaiB1Blocks(u,v))return false
  }
  if(floor===0){
    const offset=lectureWalk(u,v)
    if(offset===false)return false
    if(offset!==undefined)return at(0,hyundaiLevels[0]+offset)
  }
  if(lowerHallBlocks(floor,u,v))return false
  const s=hyundaiStair
  if(floor!==0 && v>s.front && v<s.back && u>s.left-.25 && u<s.right+.25) {
    if(u<s.left+.25 || u>s.right-.25 || Math.abs(u-s.mid)<.22) return false
    const i=floor%2===(u<s.mid?0:1) ? floor : floor-1
    if(i<3 || i>=hyundaiLevels.length-1) return false
    const h=hyundaiFlightY(i,v)
    return Math.abs(y-h)>.42 ? false : at(i,h)
  }
  if(oldV>s.front && oldV<s.back && u>=s.left && u<=s.right && (v<=s.front || v>=s.back)) {
    const i=hyundaiLevels.findIndex(h=>Math.abs(y-h)<.42)
    return i<0 ? false : at(i)
  }
  if((floor===2 || floor===3) && u>287.75 && u<296.25 && v>93 && v<103) {
    if(v<102.8 && Math.abs(Math.abs(u-292)-1.56)<1.24)return false
    const h=hyundaiLevels[3]-(v-93)*.4
    return u<288.25 || u>295.75 || Math.abs(y-h)>.42 ? false : at(2,h)
  }
  if(floor===2 && oldV>93 && oldV<103 && v<=93 && u>288 && u<296 && y>36) return at(3)
  if(floor===3 && u>287.75 && u<296.25 && v>=103 && v<106) return false
  if(floor===2){
    if(u>285.58 && u<287.6 && v>107.5 && v<111.1)return false
    if(u>288.31 && u<290.26 && v>115.03 && v<117.48)return false
    if(Math.abs(u-289.29)<.58 && Math.abs(v-114.74)<.46)return false
    if(u>298.14 && Math.abs(v-110)<3.18)return false
  }
  if(floor===4 && studentLoungeBlocks(u,v))return false
  if(floor===3 && u<270 && v<87.98) return false
  if(floor===2 && u>285.54 && u<290.54 && Math.abs(v-117.84)<.32)return false
  if(v>117.7 && v<134.3 && u>264.7 && u<295.3) {
    if([265,272,288,295].some(x=>Math.abs(u-x)<.3))return false
    if(u<272 || u>288) {
      if(Math.abs(v-126)<.33 || (Math.abs(v-134)<.33 && Math.min(Math.abs(u-268.5),Math.abs(u-291.5))>1)) return false
      if(Math.abs(v-118)<.32 && Math.min(Math.abs(u-268.5),Math.abs(u-291.5))>1) return false
      if((Math.abs(v-122)<2 || Math.abs(v-130)<2) && Math.min(Math.abs(u-268.5),Math.abs(u-291.5))<2.4) return false
    } else if(Math.abs(u-272)<.32 || Math.abs(u-288)<.32) return false
    else if(floor>=3 && v>121 && v<131 && Math.abs(u-280)>3) return false
  }
  return floor<0 ? false : at(floor)
}
