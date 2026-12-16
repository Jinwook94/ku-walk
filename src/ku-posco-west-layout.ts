const corner=[-34.5,12.1] as const
const width=Math.hypot(10.9,10.6)
const ax=10.9/width,az=10.6/width

export const poscoWestDoor=3.14
export const poscoWestPortal={left:poscoWestDoor-1.63,right:poscoWestDoor+1.63,depth:2.83,floor:30.21} as const
export const poscoWestView=[-45.37,32.14,2.59] as const
export const poscoWestWalk=[
  [-42.31,7.77,1.27],[-38.13,11.59,1.37],[-35.33,15.25,1.50],
  [-33.10,18.46,1.51],[-32.02,21.77,1.42],[-31.91,25.95,1.37],
] as const
export const poscoWestTrees=[
  [...poscoWestPoint(8.18,-1.72),4.92],[...poscoWestPoint(13.52,-3.08),6.21],
] as const

export const poscoWestBikes=[
  {u:-.17,d:-.91,angle:.17},{u:15.08,d:-3.19,angle:-.29},
] as const

export function poscoWestBikeBlocks(x:number,z:number,radius:number) {
  if(x< -37-radius || x> -23+radius || z<10-radius || z>28+radius) return false
  const [u,d]=local(x,z)
  return poscoWestBikes.some(bike=>{
    const cos=Math.cos(bike.angle),sin=Math.sin(bike.angle)
    const along=(u-bike.u)*cos+(d-bike.d)*sin
    const across=(d-bike.d)*cos-(u-bike.u)*sin
    return Math.abs(along)<.90+radius && Math.abs(across)<.20+radius
  })
}

export const poscoWestLabel={text:'KOREA UNIVERSITY BUSINESS SCHOOL',background:'transparent',ink:'#343533',width:3.22,height:.22} as const

export function poscoWestPoint(u:number,d:number):[number,number] {
  return [corner[0]+u*ax+d*az,corner[1]+u*az-d*ax]
}
function local(x:number,z:number) {
  const dx=x-corner[0],dz=z-corner[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

export function poscoWestFacade(ax:number,az:number,bx:number,bz:number) {
  if(ax< -66 || ax> -23 || bx< -66 || bx> -23) return
  if(Math.abs(az-12.1)<.20 && Math.abs(bz-22.7)<.20) return 'portal'
  if(Math.abs(ax+65.3)<.20 && Math.abs(az+17.8)<.20) return 'tower'
  if(bz>az && Math.abs((bx-ax)-(bz-az))<.53 && az>= -17.9 && bz<=12.2) return 'wing'
}

export function poscoWestVestibule(x:number,z:number,y:number,radius:number,headroom:number) {
  if(x< -35.4 || x> -28.4 || z<10 || z>17.6) return false
  const [u,d]=local(x,z)
  const {left,right,depth,floor}=poscoWestPortal
  if(d>depth-.1-radius && Math.abs(u-poscoWestDoor)>.71-radius) return false
  return d>-.40-radius && d<depth+.08 && u-radius>left && u+radius<right &&
    y>floor-.54 && y+headroom<floor+3.26
}

export function poscoWestHeight(x:number,z:number,ground:(x:number,z:number)=>number) {
  if(x< -45 || x> -28 || z<6 || z>27.5) return
  const [u,d]=local(x,z)
  const {left,right,depth,floor}=poscoWestPortal
  if(u>=left && u<=right && d>=-.72 && d<=depth) return floor
  for(let i=1;i<poscoWestWalk.length;i++) {
    const [a,b,aw]=poscoWestWalk[i-1],[c,e,ew]=poscoWestWalk[i]
    const dx=c-a,dz=e-b,n=Math.hypot(dx,dz)
    const t=((x-a)*dx+(z-b)*dz)/(n*n)
    if(t>-.045 && t<1.045 && Math.abs((z-b)*dx-(x-a)*dz)/n<aw+(ew-aw)*t) return ground(x,z)+.25
  }
}

// Metres uphill from the pedestrian path to the Centennial side entrance.
// Positive lateral offsets point towards LG-POSCO.
const length=Math.hypot(55.5,51.2)
const fx=-55.5/length,fz=-51.2/length
export const poscoStreet={start:-37,end:37,edge:3.36,left:-5.58,right:6.68,road:.206,walk:.31}
export const poscoCrossings=[4.4,25.2] as const
export function poscoStreetPoint(s:number,u:number):[number,number] {
  return [-74+s*fx-u*fz,-16.1+s*fz+u*fx]
}
export function poscoStreetLift(x:number,z:number) {
  const bend=poscoBendLift(x,z)
  if(bend!==undefined)return bend
  if(x< -106 || x> -41 || z< -47 || z>14) return
  const dx=x+74,dz=z+16.1
  const s=dx*fx+dz*fz,u=dz*fx-dx*fz
  const {start,end,left,right,edge,road,walk}=poscoStreet
  if(s<start || s>end || u<left || u>right) return
  return Math.abs(u)<edge ? road : walk
}

// Anam-ro crosswalk to the straight road at LG-POSCO. Mapped centreline,
// fitted kerb offsets from wY--6hrt7QotuYJlCusD-A and UhhZaX9KVGkZsl9zAmYQ9A.
const bendControls=[
  [-59.6,53],[-53.8,46.5],[-47.3,39],[-42.9,33.6],[-41.8,31.9],[-40.9,29.5],
  [-40.5,27.2],[-40.3,23.3],[-40.5,19.4],[-41.7,15.6],[-43,13.6],[-44.8,11.6],
  poscoStreetPoint(poscoStreet.start,0),
]
export const bendEdge=poscoStreet.edge
export const bendRoad=.197,bendWalk=.248
export const bendCrossView=[-57.35,52.55,2.406] as const
export const bendStairView=[-43.9,35.1,1.087] as const
const sections=bendControls.map(([x,z],i)=>{
  const [a,b]=bendControls[Math.max(i-1,0)]
  const [c,d]=bendControls[i+1] ?? poscoStreetPoint(poscoStreet.start+2,0)
  const length=Math.hypot(c-a,d-b)
  return {x,z,nx:(b-d)/length,nz:(c-a)/length}
})
export const bendSegments=sections.slice(1).map((end,i)=>{
  const a=sections[i],dx=end.x-a.x,dz=end.z-a.z
  const length=Math.hypot(dx,dz)
  function point(t:number,u:number):[number,number] {
    return [a.x+t*dx+(a.nx+t*(end.nx-a.nx))*u,a.z+t*dz+(a.nz+t*(end.nz-a.nz))*u]
  }
  return {a,dx,dz,length,point}
})

export function poscoBendLift(x:number,z:number) {
  if(x< -64 || x> -33 || z<4 || z>58)return
  for(const {a,dx,dz,length,point} of bendSegments) {
    // Test against the same two joint normals as the tapered paving.
    const [bx,bz]=point(1,0),[cx,cz]=point(1,1)
    if((x-a.x)*a.nz-(z-a.z)*a.nx<0 || (x-bx)*(cz-bz)-(z-bz)*(cx-bx)>0)continue
    const u=((z-a.z)*dx-(x-a.x)*dz)/length
    if(u< -6.03 || u>5.61)continue
    return Math.abs(u)<bendEdge ? bendRoad : bendWalk
  }
}
