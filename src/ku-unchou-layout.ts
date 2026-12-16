export const unchouName='운초우선교육관'

export const unchouRoad=[[-151.2,-210.77],[-140.7,-216.5],[-127.9,-225.2],[-114.3,-233.8],[-104.6,-240.6],[-91.7,-249.82]] as const
export const unchouRoadRail=3.65

export function unchouRoadEdge(index:number,d:number):[number,number] {
  const [x,z]=unchouRoad[index]
  const a=unchouRoad[Math.max(0,index-1)],b=unchouRoad[Math.min(unchouRoad.length-1,index+1)]
  const span=Math.hypot(a[0]-b[0],a[1]-b[1])
  return [x+(a[1]-b[1])/span*d,z+(b[0]-a[0])/span*d]
}

const railPoints=unchouRoad.map((_,i)=>unchouRoadEdge(i,unchouRoadRail))
export function unchouRoadRailBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<-151-radius || x>-89+radius || z<-248-radius || z>-205+radius) return false
  for(let i=1;i<railPoints.length;i++){
    const [a,b]=railPoints[i-1],[c,d]=railPoints[i]
    const dx=c-a,dz=d-b
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    const px=a+t*dx,pz=b+t*dz
    if(Math.hypot(x-px,z-pz)<radius+.045 && y<terrain(px,pz)+1.11) return true
  }
  return false
}

const corner=[-83.2,-246.6] as const
const span=Math.hypot(12.1,14.5)
const dx=-12.1/span,dz=14.5/span

export const unchouEntrance={
  first:.91,last:6.49,back:10.72,
  floor:29.56,soffit:36.11,
} as const

export function unchouPoint(u:number,d:number):[number,number] {
  return [corner[0]+dx*u+dz*d,corner[1]+dz*u-dx*d]
}

function local(x:number,z:number) {
  const a=x-corner[0],b=z-corner[1]
  return [dx*a+dz*b,dz*a-dx*b] as const
}

export function unchouPorticoHeight(u:number,d:number) {
  return unchouEntrance.floor+.029*d+.014*u
}

export function unchouWalkHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  if(x<-95 || x>-72 || z<-253 || z>-234) return
  const [u,d]=local(x,z), e=unchouEntrance
  if(u<e.first-.18 || u>e.last+.25 || d<-3.03 || d>e.back+.24) return
  const floor=unchouPorticoHeight(u,d)
  if(Math.abs(previous-floor)>2.3) return
  const mix=Math.max(0,Math.min(1,(d+3.03)/2.26))
  const grade=terrain(...unchouPoint(u,-3.03))+.17
  return grade+(floor-grade)*mix
}

export function unchouPorticoAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,d]=local(x,z),e=unchouEntrance
  return u>=e.first+radius && u<=e.last-radius && d>=-radius && d<e.back-radius &&
    y>=unchouPorticoHeight(u,d)-.35 && y+headroom<e.soffit-.14
}

export function unchouPorticoBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<-95 || x>-72 || z<-253 || z>-234) return false
  const [u,d]=local(x,z), e=unchouEntrance
  if(y>e.soffit || y<unchouPorticoHeight(u,d)-.4) return false
  if(d>-radius-.20 && d<.69+radius &&
    (Math.abs(u-e.first*.5)<radius+e.first*.5 || Math.abs(u-(e.last+.38))<radius+.38)) return true
  const railDepth=-3.26
  return (u<.49 || u>7.07) && u>-.9-radius && u<13.2+radius &&
    Math.abs(d-railDepth)<radius+.08 && y<terrain(x,z)+1.16
}

export const unchouEntranceOpening={
  bounds:[-91.5,-250.4,-72.0,-233.0] as [number,number,number,number],
  planes:[
    [dx,dz,dx*corner[0]+dz*corner[1]+.31],
    [-dx,-dz,-dx*corner[0]-dz*corner[1]-7.11],
    [dz,-dx,dz*corner[0]-dx*corner[1]-3.03],
    [-dz,dx,-dz*corner[0]+dx*corner[1]-11.22],
  ] as [number,number,number][],
}

const view=(x:number,z:number,px:number,pz:number)=>[x,z,Math.atan2(px-x,pz-z)] as const
export const unchouWestView=view(-144.67,-212.60,-129.5,-200.2)
export const unchouStreetView=view(-120.5,-227.5,-113.2,-217.1)
export const unchouPorticoView=view(-87.31,-251.38,...unchouPoint(3.60,2.2))
export const unchouDoorView=view(...unchouPoint(3.53,3.31),...unchouPoint(6.45,5.2))
