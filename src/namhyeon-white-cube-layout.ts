export const whiteCubeName='화이트큐브'
export const whiteCubeFront=[[797.9,164.9],[778.4,170.7]] as const
const [[x0,z0],[x1,z1]]=whiteCubeFront
const width=Math.hypot(x1-x0,z1-z0)
const ax=(x1-x0)/width,az=(z1-z0)/width

export const whiteCubeParking={
  depth:6.1,
  soffit:3.16,
  pierDepth:.62,
  bays:[[.071,.277],[.317,.561],[.601,.948]] as const,
}

export function whiteCubeParkingPoint(fraction:number,depth:number):[number,number] {
  return [x0+ax*fraction*width+az*depth,z0+az*fraction*width-ax*depth]
}

export function whiteCubeParkingPassage(x:number,z:number,y:number,radius:number,headroom:number,base:number){
  const dx=x-x0,dz=z-z0
  const along=dx*ax+dz*az,depth=dx*az-dz*ax
  if(depth>whiteCubeParking.depth-radius || y+headroom>base+whiteCubeParking.soffit)return false
  const {bays,pierDepth}=whiteCubeParking
  if(depth-radius<=pierDepth)return bays.some(([a,b])=>along-radius>a*width&&along+radius<b*width)
  return along-radius>bays[0][0]*width&&along+radius<bays[2][1]*width
}
