export const engineeringHall='한국엔지니어링협회 회관'
export const gyeongsinBuilding='경신빌딩'
export const chungangAlumniHall='중앙대학교동창회관'

// The municipal 20142 point is [825.57,116.62]. Street imagery locates the
// open face nearer the westbound kerb, behind the yellow boarding line.
export const engineeringScope={x:822.72,z:118.83,length:5.42,depth:1.40,axis:[.963,-.2695] as const}
export const engineeringBoarding:[number,number]=[825.27,122.05]
export const artHighSchoolWestPole:[number,number]=[181.60,78.18]
export const artHighSchoolWestBoarding:[number,number]=[181.40,82.30]

export function engineeringStopPoint(along:number,inset:number):[number,number]{
  const {x,z,axis:[dx,dz]}=engineeringScope
  return [x+along*dx+inset*dz,z+along*dz-inset*dx]
}

export function engineeringStopBlocks(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  const {x:ox,z:oz,length,depth,axis:[dx,dz]}=engineeringScope
  const u=(x-ox)*dx+(z-oz)*dz
  const d=(x-ox)*dz-(z-oz)*dx
  if(y>=base+2.52 || y+headroom<=base+.02) return false
  if(u<-radius-.12||u>length+radius+.12||d<-radius-.12||d>depth+radius+.12)return false
  if(y>=base+2.34)return true
  const side=u<radius+.10||u>length-radius-.10
  const back=d>depth-.12-radius
  const bench=u>1.24-radius&&u<4.65+radius&&d>depth-.57-radius&&y<base+.52
  return (side && d>.06-radius) || back || bench
}
