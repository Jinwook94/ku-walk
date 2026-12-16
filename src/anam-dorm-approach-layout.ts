export type DormPoint = [number,number]
export const dormCornerHouse = '개운사길 90'
export const dormGuardhouse = '안암학사 정문 경비실'

export const dormGateCenter = [-552.9,-80.65] as const
export const dormGatePosts = [
  { x:-556.09,z:-80.29,width:.92,depth:.85,height:1.65 },
  { x:-549.89,z:-81.04,width:.92,depth:.85,height:1.65 },
  { x:-556.13,z:-81.93,width:.62,depth:.70,height:1.22 },
  { x:-549.20,z:-82.91,width:.62,depth:.70,height:1.22 },
] as const

export const dormGateWalls:readonly (readonly [DormPoint,DormPoint,number])[] = [
  [[-557,-80.4],[-558.5,-80.6],.86],
  [[-549.4,-81.0],[-547.8,-81.4],.86],
  [[-556.0,-80.6],[-556.13,-81.64],.82],
  [[-549.9,-81.4],[-549.2,-82.6],.82],
]

export const dormPilotis = [
  [-550.3,-72.34],[-546.87,-70.65],[-549.4,-76.1],
] as const

export const dormWoodland = [
  [-575.3,-92.6,5.8],[-578.5,-95.5,7.0],[-582.6,-97.9,8.9],
  [-571.1,-95.3,6.9],[-573.8,-102.9,8.3],[-579.5,-104.1,9.6],
  [-568.7,-102.3,7.1],[-565.5,-105.9,7.9],[-560.4,-102.2,8.6],
  [-562.7,-97.4,7.3],[-558.4,-94.45,6.7],[-553.8,-92.9,7.2],
  [-550.2,-91.8,6.6],[-545.5,-93.0,7.9],[-540.4,-92.6,6.3],
  [-544.7,-98.0,8.0],[-551.1,-99.8,6.7],[-543.8,-105.2,8.5],
  [-555.8,-106.9,8.9],[-550.1,-111.4,9.3],[-572,-111.2,7.8],
  [-559.0,-111.7,8.2],[-580.2,-115.0,6.9],[-585.0,-107.5,7.1],
] as const

export const dormSteps = {
  foot: [-566.65,-88.30] as const,
  landing: [-566.93,-95.18] as const,
  width: 1.68,
  steps: 14,
}
const [startX,startZ] = dormSteps.foot
const [endX,endZ] = dormSteps.landing
const run = Math.hypot(endX-startX,endZ-startZ)
const stepX=(endX-startX)/run,stepZ=(endZ-startZ)/run
const tread=run/dormSteps.steps

export function dormStepPoint(across:number,up:number):DormPoint {
  return [startX+stepX*up-stepZ*across,startZ+stepZ*up+stepX*across]
}

export function dormStepLevels(terrain:(x:number,z:number)=>number) {
  const lower=terrain(...dormSteps.foot)+.185
  const upper=terrain(...dormSteps.landing)+.185
  return {lower,upper,run,tread,rise:(upper-lower)/dormSteps.steps}
}

export function dormStepHeight(x:number,z:number,terrain:(x:number,z:number)=>number) {
  const dx=x-startX,dz=z-startZ
  const across=dz*stepX-dx*stepZ
  const up=dx*stepX+dz*stepZ
  if (Math.abs(across)>dormSteps.width*.5 || up<0 || up>=run) return
  const {lower,rise}=dormStepLevels(terrain)
  return lower+(Math.floor(up/tread)+1)*rise
}

export function isDormStairSegment(ax:number,az:number,bx:number,bz:number) {
  return Math.abs(ax+566.75)<.42 && Math.abs(bx+566.75)<.42 &&
    Math.max(az,bz)<-88 && Math.max(az,bz)>-88.55 && Math.min(az,bz)<-94.78 && Math.min(az,bz)>-95.3
}

export function dormApproachBlocks(x:number,z:number,radius:number) {
  if (x < -570-radius || x > -545+radius || z < -98-radius || z > -69+radius) return false
  if (dormGatePosts.some(p=>Math.abs(x-p.x)<p.width*.5+radius && Math.abs(z-p.z)<p.depth*.5+radius)) return true
  if (dormPilotis.some(([px,pz])=>Math.abs(x-px)<.20+radius && Math.abs(z-pz)<.20+radius)) return true
  return dormGateWalls.some(([[ax,az],[bx,bz]])=>{
    const dx=bx-ax,dz=bz-az,length=dx*dx+dz*dz
    const sample=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/length))
    return Math.hypot(x-ax-sample*dx,z-az-sample*dz)<.16+radius
  })
}
