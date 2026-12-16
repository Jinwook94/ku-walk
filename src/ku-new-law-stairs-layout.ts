type Ground = (x:number,z:number)=>number

// The eastern footway follows the side wall of New Law Hall.
const origin = [-212.65,-150.14] as const
const forwardX = -.626
const forwardZ = Math.sqrt(1-forwardX**2)

export function newLawStairPoint(across:number,depth:number):[number,number] {
  return [origin[0]+forwardZ*across+forwardX*depth,origin[1]-forwardX*across+forwardZ*depth]
}

export const newLawStairHalf = 1.93
export const newLawRailFoot = 1.83
export const newLawStairEnd = 10.44
export const newLawWalkEnd = 20.1
export const newLawFlights = [
  {start:2.13,end:4.85,count:8},
  {start:6.43,end:9.49,count:9},
] as const
export const newLawRise = .148
export const newLawFullRise = newLawFlights.reduce((sum,flight)=>sum+flight.count*newLawRise,0)
export const newLawStairView = [...newLawStairPoint(-.28,-5.45),Math.atan2(forwardX,forwardZ)] as const
export const newLawUpperView = [...newLawStairPoint(.10,11.78),Math.atan2(-forwardX,-forwardZ)] as const
export const newLawStairShrubs = [
  [3.05,2.84,1.75],[3.71,3.6,1.88],[3.85,3.85,1.9],[3.96,5.0,1.9],[3.9,6.34,2.12],
  [4.02,7.5,2.15],[4.04,8.72,2.07],[3.79,9.93,2.17],[-4.21,3.62,1.19],[-3.75,5.45,1.58],
  [-3.75,6.88,1.27],[-3.67,8.02,1.49],[-3.79,9.14,1.76],
] as const
export const newLawStairPines = [[-5.84,4.52,7.6],[-6.51,6.77,8.1],[4.3,9.35,6.2]] as const

export function newLawStairDatum(ground:Ground) {
  return ground(...newLawStairPoint(0,newLawRailFoot))+.263
}

export function newLawStepRise(depth:number) {
  return newLawFlights.reduce((sum,{start,end,count})=>{
    const steps = Math.ceil((depth-start)*count/(end-start))
    return sum+Math.min(count,Math.max(0,steps))*newLawRise
  },0)
}

export const newLawMarker={u:-3.74,d:2.85,width:2.20}
export function newLawMarkerPose(ground:Ground) {
  const {u,d}=newLawMarker
  const [x,z]=newLawStairPoint(u,d-.018)
  const bed=Math.max(ground(...newLawStairPoint(u,d)),newLawStairDatum(ground)+newLawStepRise(d)-.26)
  return {x,z,centerY:bed+1.04,yaw:Math.atan2(-forwardX,-forwardZ)}
}

export function newLawUpperWalkY(across:number,depth:number,ground:Ground) {
  const top = newLawStairDatum(ground)+newLawFullRise
  const end = ground(...newLawStairPoint(across,newLawWalkEnd))+.10
  return top+(end-top)*(depth-newLawStairEnd)/(newLawWalkEnd-newLawStairEnd)
}

const local = (x:number,z:number) => {
  const dx=x-origin[0],dz=z-origin[1]
  return [forwardZ*dx-forwardX*dz,forwardX*dx+forwardZ*dz]
}

export function newLawStairHeight(x:number,z:number,ground:Ground) {
  if (x<-230 || x>-207 || z<-154 || z>-132) return
  const [across,depth]=local(x,z)
  if (Math.abs(across)>newLawStairHalf || depth<newLawRailFoot || depth>=newLawWalkEnd) return
  if (depth<=newLawStairEnd) return newLawStairDatum(ground)+newLawStepRise(depth)
  return newLawUpperWalkY(across,depth,ground)
}

export function newLawStairsPedestrianOnly(x:number,z:number) {
  if (x<-224 || x>-209 || z<-154 || z>-139) return false
  const [across,depth]=local(x,z)
  return Math.abs(across)<newLawStairHalf && depth>=newLawRailFoot && depth<=newLawStairEnd
}

export function newLawStairRailBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-230-radius || x>-208+radius || z<-154-radius || z>-132+radius) return false
  const [across,depth]=local(x,z)
  if (depth<newLawRailFoot-.12-radius || depth>13.1+radius || Math.abs(Math.abs(across)-newLawStairHalf)>.15+radius) return false
  const deck = depth<=newLawStairEnd ? newLawStairDatum(ground)+newLawStepRise(depth) : newLawUpperWalkY(across,depth,ground)
  return y<deck+1.10
}

const cut = [
  newLawStairPoint(-newLawStairHalf-.13,newLawRailFoot), newLawStairPoint(-newLawStairHalf-.13,13.15),
  newLawStairPoint(newLawStairHalf+.13,13.15), newLawStairPoint(newLawStairHalf+.13,newLawRailFoot),
]

export const newLawStairOpening = {
  bounds:[Math.min(...cut.map(([x])=>x)),Math.min(...cut.map(([,z])=>z)),
    Math.max(...cut.map(([x])=>x)),Math.max(...cut.map(([,z])=>z))] as [number,number,number,number],
  planes:cut.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=cut[(i+1)%cut.length]
    return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
  }),
}
