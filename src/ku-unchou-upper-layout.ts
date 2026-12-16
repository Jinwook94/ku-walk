type GroundHeight=(x:number,z:number)=>number
type Point=readonly [number,number]

const corner:Point=[-116.1,-173.6]
const westEnd:Point=[-138.3,-192.1]
const eastEnd:Point=[-67.1,-234]
const westLength=Math.hypot(westEnd[0]-corner[0],westEnd[1]-corner[1])
const eastLength=Math.hypot(eastEnd[0]-corner[0],eastEnd[1]-corner[1])
const ux=(westEnd[0]-corner[0])/westLength
const uz=(westEnd[1]-corner[1])/westLength
const vx=(eastEnd[0]-corner[0])/eastLength
const vz=(eastEnd[1]-corner[1])/eastLength
const det=ux*vz-uz*vx

export const unchouUpper={
  floor:40.24,
  soffit:46.95,
  westColumns:[0,3.86,7.72,11.58,15.44,19.30,23.16,27.02],
  eastColumns:[0,5.32,10.63,15.95],
  glassInset:2.98,
  entry:[5.14,6.88],
  foyer:{left:4.49,right:7.45,back:6.18},
} as const

export function unchouUpperPoint(u:number,v:number):[number,number] {
  return [corner[0]+ux*u+vx*v,corner[1]+uz*u+vz*v]
}

function toLocal(x:number,z:number) {
  const a=x-corner[0],b=z-corner[1]
  return [(a*vz-b*vx)/det,(b*ux-a*uz)/det] as const
}

export function isUnchouUpperWestEdge(start:Point,end:Point) {
  return start[0]===-138.3 && end[0]===-123.1 || start[0]===-123.1 && end[0]===-116.1
}

export function isUnchouUpperEastEdge(start:Point,end:Point) {
  return start[0]===-116.1 && end[0]===-67.1
}

export function unchouUpperCourtHeight(x:number,z:number,previous:number,ground:GroundHeight) {
  if(x<-145 || x>-96 || z<-197 || z>-159 || Math.abs(previous-unchouUpper.floor)>2.0) return
  const [u,v]=toLocal(x,z), e=unchouUpper
  if(u>=-.49 && u<=27.56 && v>=-.47 && v<=e.glassInset+.04) return e.floor
  if(v>=-.47 && v<=16.42 && u>=-.49 && u<=e.glassInset+.04) return e.floor
  if(u>=e.foyer.left && u<=e.foyer.right && v>e.glassInset && v<=e.foyer.back) return e.floor
  if(u<-5.4 || u>28.94 || v<-10.9 || v>17.2 || (u>=0 && v>=0)) return
  const base=ground(x,z)+.13
  const factor=Math.max(0,Math.min(1,Math.min((u+5.4)/4.7,(28.94-u)/1.45,(v+10.9)/8.3,(17.2-v)/1.1)))
  return base+(e.floor-.14-base)*factor
}

export function unchouUpperFixtureBlocks(x:number,z:number,y:number,radius:number) {
  if(x<-143-radius || x>-101+radius || z<-195-radius || z>-172+radius ||
    y<unchouUpper.floor-.40 || y>unchouUpper.soffit) return false
  const [u,v]=toLocal(x,z),e=unchouUpper
  if ((Math.abs(v)<radius+.37 && e.westColumns.some(c=>Math.abs(u-c)<radius+.38)) ||
      (Math.abs(u)<radius+.38 && e.eastColumns.some(c=>Math.abs(v-c)<radius+.38))) return true
  return Math.hypot(u-4.94,v-2.09)<radius+.30 && y<e.floor+1.34
}

export function unchouUpperPassageAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,v]=toLocal(x,z),e=unchouUpper
  if(y<e.floor-.31 || y+headroom>e.soffit-.07 || u<-radius || v<-radius) return false
  if((v<e.glassInset-radius && u<27.54-radius) || (u<e.glassInset-radius && v<16.37-radius)) return true
  if(v<e.glassInset+radius && u>e.entry[0]+radius && u<e.entry[1]-radius) return true
  return v<e.foyer.back-radius && v>=e.glassInset &&
    u>e.foyer.left+radius && u<e.foyer.right-radius
}

const view=(x:number,z:number,px:number,pz:number)=>[x,z,Math.atan2(px-x,pz-z)] as const
export const unchouUpperCornerView=view(...unchouUpperPoint(-6.6,-11.3),...unchouUpperPoint(6.1,5.7))
export const unchouUpperDoorView=view(...unchouUpperPoint(6.02,-4.6),...unchouUpperPoint(6.04,4.38))
export const unchouUpperInteriorView=view(...unchouUpperPoint(6.02,4.39),...unchouUpperPoint(6.08,.71))
