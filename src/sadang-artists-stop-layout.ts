// The November 2026 stop register puts stop 21125 at (917.41, 129.10).
// Street views locate the shelter at the road edge, slightly west of that marker.
const shelterEast=[918.94,121.65] as const
const alongX=-.965,alongZ=Math.sqrt(1-alongX*alongX)
// Vehicle center at the stop, with the front door aligned to the boarding pad.
export const artistsBoardingLane:[number,number]=[914.10,119.23]

export const artistsShelterLength=4.32
export const artistsShelterDepth=1.24

export function artistsShelterPoint(u:number,depth:number):[number,number] {
  return [shelterEast[0]+u*alongX-depth*alongZ,shelterEast[1]+u*alongZ+depth*alongX]
}

export function artistsShelterBlocks(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  if(x<913||x>920||z<119||z>124.5||y>=base+2.47||y+headroom<=base+.08)return false
  const dx=x-shelterEast[0],dz=z-shelterEast[1],u=dx*alongX+dz*alongZ,d=-dx*alongZ+dz*alongX
  const r=radius+.045
  if(u<-r||u>artistsShelterLength+r||d<-r||d>artistsShelterDepth+r)return false
  const bench=u>1.18-r&&u<3.63+r&&d>.184-r&&d<.595+r&&y<base+.495&&y+headroom>base+.02
  return d<r||u<r||u>artistsShelterLength-r||bench
}
