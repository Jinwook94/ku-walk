// The stop register locates 21124 by the Art Hill building. The July road view
// shows the shelter at the curb, in front of the west half of the shop windows.
const shelterWest=[270.5,151.50] as const
const east=.898,south=Math.sqrt(1-east*east)
export const inheonStopLength=4.7
export const inheonStopDepth=1.42
export const inheonStopLift=.244
export const inheonStopHeight=2.49

export function inheonStopPoint(u:number,d:number):[number,number] {
  return [shelterWest[0]+east*u-south*d,shelterWest[1]+south*u+east*d]
}

export const inheonStopCenter=inheonStopPoint(inheonStopLength*.5,inheonStopDepth*.5)
// The bus is centered in the curb lane with its front door just beyond its midpoint.
export const inheonBoardingLane=inheonStopPoint(1.7,-3.8)

export function inheonStopBlocks(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  if(y>=base+inheonStopHeight || y+headroom<=base-.06)return false
  const dx=x-shelterWest[0],dz=z-shelterWest[1]
  const u=dx*east+dz*south,d=-dx*south+dz*east,r=radius+.045
  if(u<-r || u>inheonStopLength+r || d<-r || d>inheonStopDepth+r)return false
  const bench=u>1.44-r&&u<3.46+r&&d>1.0-r&&y<base+.48
  return d>inheonStopDepth-r || u<r || u>inheonStopLength-r || bench || y+headroom>base+2.34
}
