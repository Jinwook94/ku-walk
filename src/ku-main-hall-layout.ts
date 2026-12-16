import { campusLocal, campusWorld } from './ku-campus-layout'

export const kuMainHallName = '본관'
export const mainHallTowerU = -3.16
export const mainHallFront = 206.41
export const mainHallBack = 221.45
export const mainHallTowerHalf = 4.26

type Ground = (x:number,z:number)=>number

// Granite forecourt, as seen from P9QLWIoc5lFf4YaZr8QxLQ and xwkvI_l-XSKohih01p3McQ.
// Broad lower stair, flagged landing and the narrower portal flight.
export const mainHallSteps = {halfWidth:1.42,length:1.96,count:3}
export const hallApron={foot:202.24,run:.36,half:3.62,pot:1.85}
export const hallThreshold=mainHallFront-mainHallSteps.length
export function mainHallStepHeight(step:number,ground:Ground) {
  return ground(...campusWorld(mainHallTowerU,hallThreshold))+.30+.164*step
}

export function mainHallStairHeight(x:number,z:number,ground:Ground) {
  const [u,v]=campusLocal(x,z)
  if(v>217 && v<221)for(const d of sideDoors){
    const depth=(u-d.u)*d.sign
    if(Math.abs(v-d.v)<=1.09 && depth>=0 && depth<=d.count*.32)
      return hallSideLanding(d,ground)-Math.min(d.count-1,Math.floor(depth/.32))*.135
  }
  const {foot,run,half}=hallApron
  const across=Math.abs(u-mainHallTowerU)
  if(across>half || v<foot || v>=mainHallFront)return
  if(v<hallThreshold){
    return mainHallStepHeight(0,ground)-.135*Math.max(0,2-Math.floor((v-foot)/run))
  }
  if(across>mainHallSteps.halfWidth)return mainHallStepHeight(0,ground)
  return mainHallStepHeight(Math.min(mainHallSteps.count,1+Math.floor((v-hallThreshold)/.39)),ground)
}

export function mainHallTowerBlocks(x:number,z:number,radius:number) {
  const [u,v]=campusLocal(x,z)
  const offset=Math.abs(u-mainHallTowerU)
  if(Math.hypot(offset-hallApron.pot,v-(hallThreshold-.3))<.27+radius)return true
  if(v>=hallApron.foot-radius && v<mainHallFront && Math.abs(offset-hallApron.half-.13)<.13+radius)return true
  const gapAcross=Math.max(0,Math.abs(u-mainHallTowerU)-mainHallTowerHalf)
  const gapDepth=Math.max(0,mainHallFront-v,v-mainHallBack)
  return Math.hypot(gapAcross,gapDepth)<=radius
}

export const rearHallEntry={
  left:mainHallTowerU-1.53,right:mainHallTowerU+1.61,
  landing:mainHallBack+1.52,foot:mainHallBack+2.70,count:3,
}
export const rearHallRamp={
  left:rearHallEntry.right,right:rearHallEntry.right+4.73,
  back:mainHallBack+.16,front:rearHallEntry.landing-.19,
}

export function rearHallSill(terrain:Ground) {
  return terrain(...campusWorld(mainHallTowerU,rearHallEntry.foot))+.49
}

export function rearHallRampFoot(terrain:Ground) {
  const ramp=rearHallRamp
  return terrain(...campusWorld(ramp.right,(ramp.back+ramp.front)*.5))+.051
}

export function rearHallHeight(x:number,z:number,terrain:Ground) {
  if(x< -299 || x> -284 || z< 12 || z>25) return
  const [u,v]=campusLocal(x,z),e=rearHallEntry,r=rearHallRamp
  const top=rearHallSill(terrain)
  if(u>=e.left && u<=e.right && v>=mainHallBack && v<=e.foot) {
    if(v<=e.landing) return top
    const i=Math.floor((v-e.landing)/(e.foot-e.landing)*e.count)
    return top-.128*Math.min(i+1,e.count)
  }
  if(u>r.left && u<=r.right && v>=r.back && v<=r.front) {
    return top+(rearHallRampFoot(terrain)-top)*(u-r.left)/(r.right-r.left)
  }
}

export function rearHallApproachBlocks(x:number,z:number,ground:number,radius:number,terrain:Ground) {
  if(x< -299-radius || x> -284+radius || z< 12-radius || z>25+radius) return false
  const [u,v]=campusLocal(x,z),e=rearHallEntry,r=rearHallRamp,top=rearHallSill(terrain)
  if(ground>top+.67) return false
  if(v>=e.landing-radius && v<=e.foot+radius) {
    if(Math.abs(u-e.left)<radius+.13 || Math.abs(u-e.right)<radius+.13) return true
  }
  return u>=r.left-radius && u<=r.right+radius && Math.abs(v-r.front)<radius+.13
}

export function rearHallView(u:number,v:number,towardU:number,towardV=mainHallBack) {
  const [x,z]=campusWorld(u,v),[a,b]=campusWorld(towardU,towardV)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

// Side entrances on the short north returns. Positions follow the model shell
// at the door centres. The western pavement rises more steeply than the east.
export const sideDoors=[
  {u:-40.52,v:219.48,sign:-1,count:3},
  {u:34.21,v:219.11,sign:1,count:1},
] as const
export function hallSideLanding(d:typeof sideDoors[number],ground:Ground){
  return ground(...campusWorld(d.u+d.sign*d.count*.32,d.v))+.175+.135*d.count
}
