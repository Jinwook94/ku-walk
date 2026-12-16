// The world file still uses the pre-construction name and six-storey proposal.
export const humanitiesMapName='인문사회관'
const span=Math.hypot(20.5,23.1)
const a=-20.5/span,b=23.1/span
export function humanitiesPoint(u:number,d:number):[number,number]{
  return [-360.9+a*u-b*d,211.1+b*u+a*d]
}
export function humanitiesView(u:number,d:number,to:number,depth:number){
  const [x,z]=humanitiesPoint(u,d),[tx,tz]=humanitiesPoint(to,depth)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

// The plaza sits one level below the International Hall side.
export const humanitiesDatum=34.38
export const humanitiesRoof=humanitiesDatum+3*4.24
export const humanitiesFence={left:-2.52,right:58.28,front:-3.08,back:35.96}

export const humanitiesRail={u:-12.8,start:3,end:31}
export function humanitiesBlocks(x:number,z:number,r:number,y:number,terrain:(x:number,z:number)=>number){
  if(x< -428-r||x> -354+r||z<180-r||z>259+r)return false
  const dx=x+360.9,dz=z-211.1
  const u=a*dx+b*dz,d=-b*dx+a*dz
  const rail=humanitiesRail
  if(Math.abs(u-rail.u)<r+.055 && d>rail.start-r && d<rail.end+r && y<terrain(x,z)+1.04)return true
  const {left,right,front,back}=humanitiesFence
  if(u<left-r-.09||u>right+r+.09||d<front-r-.09||d>back+r+.09)return false
  if(y<terrain(x,z)+2.28)return true
  return y<humanitiesRoof+1.9 && u> -1.17-r && u<57.25+r && d> -1.18-r && d<34.88+r
}
