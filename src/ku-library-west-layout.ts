const corner=[-157.1,-109.5] as const
const axisLength=Math.hypot(23.8,26.8)
const tx=23.8/axisLength,tz=-26.8/axisLength

export const libraryParking = {start:1.21,count:6,pitch:2.98,inside:.20,outside:4.80,aisle:5.91}
export const libraryWestSigns = [[.84,.64],[8.68,.57],[16.82,.66]] as const
export const libraryWestPosts = [[20.45,.86],[1.08,4.66],[11.97,.80],[21.02,1.30]] as const
export const libraryParkingLabel = {text:'P ♿︎',caption:'장애인 전용',background:'#1e466e',ink:'#f3eee3',width:.49,height:.51} as const
export const libraryServiceDoor = {station:23.83,width:1.26}

export function libraryWestPoint(s:number,d:number):[number,number] {
  return [corner[0]+tx*s+tz*d,corner[1]+tz*s-tx*d]
}

export function libraryWestLocal(x:number,z:number) {
  const dx=x-corner[0],dz=z-corner[1]
  return [dx*tx+dz*tz,dx*tz-dz*tx] as const
}

function view(s:number,d:number,a:number,b:number) {
  const [x,z]=libraryWestPoint(s,d),[tx,tz]=libraryWestPoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const libraryWestRoadView = view(-8.44,-7.32,.40,-13.45)
export const libraryWestParkingView = view(-4.52,8.14,10.67,3.71)
export const libraryWestAisleView = view(9.62,8.38,22.75,4.48)

export type LibraryWestFace = 'road'|'court'|'back'
export function libraryWestFace(a:readonly [number,number],b:readonly [number,number]):LibraryWestFace|undefined {
  const match=(x:readonly [number,number],p:readonly [number,number])=>Math.hypot(x[0]-p[0],x[1]-p[1])<.20
  const endA=[-146.2,-148.8] as const,endB=[-133.3,-136.3] as const
  if((match(a,endA) && match(b,endB)) || (match(a,endB) && match(b,endA))) return 'back'
  if(!match(a,corner) && !match(b,corner)) return
  const other=match(a,corner) ? b : a
  if(match(other,[-133.4,-89.6])) return 'road'
  if(match(other,[-133.3,-136.3])) return 'court'
}

export function libraryWestLiftAt(s:number,d:number) {
  if(s<-.7 || s>34.96 || d<.06 || d>13.23) return
  if(d<libraryParking.outside+.08 && s<libraryParking.start) return .266
  if(d<libraryParking.outside+.08 && s<=libraryParking.start+libraryParking.count*libraryParking.pitch) return .214
  const sidewalk=s<1.12 ? Math.max(0,1-Math.abs(s+.43)/1.76) : 0
  return .202+.063*sidewalk
}

export function libraryWestHeight(x:number,z:number,terrain:(a:number,b:number)=>number) {
  if(x<-170 || x>-130 || z<-147 || z>-101) return
  const lift=libraryWestLiftAt(...libraryWestLocal(x,z))
  if(lift!==undefined) return terrain(x,z)+lift
}

export function libraryWestFixturesBlock(x:number,z:number,y:number,radius:number,terrain:(a:number,b:number)=>number) {
  if(x<-168 || x>-136 || z<-144 || z>-103) return false
  const [s,d]=libraryWestLocal(x,z)
  if (y>terrain(x,z)+2.0) return false
  return libraryWestSigns.some(([a,b])=>Math.hypot(a-s,b-d)<radius+.055) ||
    libraryWestPosts.some(([a,b])=>Math.hypot(a-s,b-d)<radius+.15)
}
