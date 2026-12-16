export const tigerPlazaName='타이거플라자'
export const tigerSpan=Math.hypot(11.5,33.4)
const a=11.5/tigerSpan,b=33.4/tigerSpan
export const tigerOut:[number,0,number]=[b,0,a]
export const tigerBase=36.36
export const tigerRoof=14.16
export const tigerPiers=[9.84,13.01,16.18,19.35,22.52,25.69,28.86,32.03,35.04]
export const tigerStores=[
  {left:21.9,right:28.08,door:24.05,sign:'tigerEmart'},
  {left:28.08,right:34.87,door:30.45,sign:'tigerMoms'},
] as const
export const tigerFront=-2.72,tigerBack=-7.52
export const tigerFurniture=[
  [22.07,22.69,-7.46,-3.3],[24.99,25.74,-6.16,-3.94],[26.8,27.91,-6.04,-3.33],
  [28.16,29.46,-5.95,-3.84],[31.47,34.75,-6.57,-5.64],[33.41,34.33,-4.84,-3.55],
] as const

export function tigerPlazaPoint(u:number,d:number):[number,number]{
  return [-446.5+a*u+b*d,254.5-b*u+a*d]
}
export function tigerPlazaView(u:number,d:number,target:number,depth=0){
  const [x,z]=tigerPlazaPoint(u,d),[tx,tz]=tigerPlazaPoint(target,depth)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}
function local(x:number,z:number){
  const dx=x+446.5,dz=z-254.5
  return [dx*a-dz*b,dx*b+dz*a]
}

export function tigerPlazaAllows(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=local(x,z)
  if(u<21.9 || y>tigerBase+3.1)return cafeAllows(u,d,y,r,head)
  if(y<tigerBase-.4 || y+head>tigerBase+3.13)return false
  if(u<21.9+r || u>tigerSpan-r || d<tigerBack+r)return false
  if(d>tigerFront+r+.05)return true
  return tigerStores.some(({left,right,door})=>u>left+r+.05 && u<right-r-.05 &&
    (d<tigerFront-r-.09 || Math.abs(u-door)<.84-r))
}

export function tigerPlazaBlocks(x:number,z:number,y:number,r:number){
  if(x< -447-r||x> -432+r||z<219-r||z>249+r)return false
  const [u,d]=local(x,z)
  if(y<tigerBase+2.9 && Math.abs(d-tigerTableDepth)<r+.44 &&
    tigerTables.some(c=>Math.abs(u-c)<r+1.13))return true
  if(y<tigerBase+7.28 && tigerPiers.some(c=>c>22 && Math.hypot(u-c,d+.34)<r+.211))return true
  return y<tigerBase+2.42 && tigerFurniture.some(([l,h,back,front])=>u>l-r && u<h+r && d>back-r && d<front+r)
}

export const tigerApronDepth=4.78
export function tigerPlazaWalk(x:number,z:number,terrain:(x:number,z:number)=>number,previous:number){
  if(x< -451||x> -428||z<216||z>250)return
  const [u,d]=local(x,z)
  const cafe=cafeHeight(u,d,previous)
  if(cafe!==undefined)return cafe
  if(Math.abs(u-cafeEntrance)<.82 && d>0 && d<1.28){
    return cafeLobby+(terrain(...tigerPlazaPoint(u,1.28))+.225-cafeLobby)*d/1.28
  }
  if(u<21.9||u>tigerSpan||d<tigerBack||d>tigerApronDepth)return
  if(d<=0)return tigerBase
  const edge=terrain(...tigerPlazaPoint(u,tigerApronDepth))
  return tigerBase+(edge-tigerBase)*d/tigerApronDepth
}

// Café terrace in the 2012 view. Keep the path along the curb unobstructed.
export const tigerTables=[10.28,13.32,16.86,20.06]
export const tigerTableDepth=1.57

// The lobby and the upper landing overlap in plan. Select them by approach
// height, and compute both stair flights from the same tread index as the mesh.
export const cafeFloor=tigerBase+4.14
export const cafeLobby=37.07
export const cafeStair={foot:17.58,turn:20.55,end:21.88,steps:11,
  outer:-6.12,divider:-4.79,inner:-3.41,landing:16.12}
export const cafeEntrance=15.07
export const cafeTables=[23.44,25.63,27.82,30.01,32.2]
export const cafePatio=[10.84,13.69,19.57]
export const cafeTread=(n:number)=>cafeLobby+(cafeFloor-cafeLobby)*n/(2*cafeStair.steps)
const s=cafeStair
export function cafeHeight(u:number,d:number,previous:number){
  if(u>=s.foot && u<s.turn && d>=s.outer && d<=s.inner){
    const step=Math.min(s.steps-1,Math.floor((u-s.foot)*s.steps/(s.turn-s.foot)))
    return cafeTread(d<s.divider ? step+1 : 2*s.steps-1-step)
  }
  if(u>=s.turn && u<=s.end && d>=s.outer && d<=s.inner)return cafeTread(s.steps)
  if(previous>cafeFloor-.46){
    if(u>=8.76 && u<=21.9 && d>=s.inner && d<=0 ||
      u>=s.landing && u<=s.foot && d>=-7.39 && d<=s.inner ||
      u>=16.62 && u<=21.9 && d>=-7.39 && d<=s.outer ||
      u>=21.9 && u<=34.87 && d>=tigerBack && d<=tigerFront)return cafeFloor
  }
  if(u>=14.25 && u<=s.foot && d>=-6.12 && d<=0)return cafeLobby
}

function cafeAllows(u:number,d:number,y:number,r:number,head:number){
  if(y+head>tigerBase+7.19)return false
  const upper=Math.abs(y-cafeFloor)<.13
  const tread=cafeHeight(u,d,y)
  if(u>=s.foot && u<=s.end-r-.04 && d>s.outer+r+.04 && d<s.inner-r-.04){
    return tread!==undefined && Math.abs(y-tread)<.28 &&
      (u>s.turn+r+.035 || Math.abs(d-s.divider)>r+.052)
  }
  if(!upper){
    if(Math.abs(y-cafeLobby)>.23 || y+head>cafeFloor-.14 || d<-6.12+r+.05 || u<14.25+r+.04 || u>=s.foot)return false
    if(d>-.12-r && Math.abs(u-cafeEntrance)>.72-r)return false
    return u<s.foot-r-.055 || d<s.divider-r-.05
  }
  if(d>-3.41+r+.05){
    if(u>=21.9+r+.05)return cafeRoom(u,d,r)
    return u>8.76+r && u<21.9-r-.1 && d<-.12-r &&
      !tigerPiers.some(c=>Math.hypot(u-c,d+.34)<r+.215) &&
      !cafePatio.some(c=>Math.abs(u-c)<1.04+r && Math.abs(d+1.13)<.41+r)
  }
  if(u>=21.9+r+.05)return cafeRoom(u,d,r)
  if(u>21.9-r-.05)return Math.abs(d+6.75)<.535-r
  if(d<-7.39+r+.04 || u<s.landing+r+.04)return false
  if(d>s.inner-r-.055)return Math.abs(u-16.85)<.603-r
  if(d<s.outer-r-.04)return u>16.62+r+.035
  return u<s.foot && (u<s.foot-r-.046 || d>s.divider+r+.05)
}

function cafeRoom(u:number,d:number,r:number){
  return u<34.87-r-.055 && d>tigerBack+r+.045 && d<tigerFront-r-.055 &&
    !(u>29.1-r && u<34.64+r && d<-5.89+r) &&
    !(d> -4.55-r && cafeTables.some(c=>Math.abs(u-c)<.92+r))
}
