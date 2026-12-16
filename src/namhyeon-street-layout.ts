const stopOrigin:[number,number]=[1215.93,69.24]
export const namhyeonBoardingLane:[number,number]=[1216.15,65.44]
export const stopLength=4.08
export const stopDepth=1.32
const az=-.0774,ax=Math.sqrt(1-az*az)
export const namhyeonStopCenter=namhyeonStopPoint(stopLength*.5,stopDepth*.5)

export function namhyeonStopPoint(u:number,d:number):[number,number] {
  return [stopOrigin[0]+ax*u+az*d,stopOrigin[1]+az*u-ax*d]
}

export function namhyeonStopBlocks(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  if(x<1215-radius||x>1221+radius||z<67-radius||z>70+radius)return false
  if(y>base+2.46||y+headroom<base+.08)return false
  const dx=x-stopOrigin[0],dz=z-stopOrigin[1],u=ax*dx+az*dz,d=az*dx-ax*dz
  const r=radius+.033
  if(u<-r||u>stopLength+r||d<-r||d>stopDepth+r)return false
  const bench=u>.42-r&&u<3.01+r&&d<.53+r&&y<base+.482
  return u<r||u>stopLength-r||d<r||bench
}
