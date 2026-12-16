// Short elevation facing 4.18 Memorial Hall. The second point between
// these mapped corners is a redundant seam in the imported footprint.
export const studentUnionEndCorners = [[-257.1,298.0],[-276.6,281.4]] as const
const [start,end]=studentUnionEndCorners
export const studentUnionEndLength=Math.hypot(end[0]-start[0],end[1]-start[1])
const ax=(end[0]-start[0])/studentUnionEndLength, az=(end[1]-start[1])/studentUnionEndLength
export const studentUnionEndRibs = [2.89,5.96,9.05,12.19,15.25,18.32,21.39] as const
export const studentUnionSideCanopy={left:2.79,right:6.39,depth:1.45}
export const studentUnionRoofRise = 3.25
export const studentUnionBalconyDrop = 3.13

export function studentUnionEndPoint(u:number,d:number):[number,number] {
  return [start[0]+u*ax-d*az,start[1]+u*az+d*ax]
}

export function isStudentUnionEndSegment(x:number,z:number,ex:number,ez:number) {
  const distance=(px:number,pz:number)=>Math.abs((px-start[0])*az-(pz-start[1])*ax)
  return distance(x,z)<.075 && distance(ex,ez)<.075
}

export function studentUnionSidePiersBlock(x:number,z:number,radius=0) {
  if (x<-280-radius || x>-252+radius || z<279-radius || z>301+radius) return false
  const dx=x-start[0],dz=z-start[1]
  const u=dx*ax+dz*az,d=-dx*az+dz*ax
  if(d<-.05-radius || d>.565+radius) return false
  if(u>-.20-radius && u<.63+radius || u>studentUnionEndLength-.71-radius && u<studentUnionEndLength+.25+radius) return true
  return studentUnionEndRibs.some(center=>Math.abs(center-u)<.20+radius)
}

// Exact survey camera position from Naver g23Oo51nmbA32bV46v4NGg.
const camera=[-253.13,268.69] as const
const target=studentUnionEndPoint(12.3,0)
export const studentUnionEndView=[...camera,Math.atan2(target[0]-camera[0],target[1]-camera[1])] as const
