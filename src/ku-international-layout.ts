// Local metres along the southeast curtain wall, with positive depth toward the road.
const length=Math.hypot(27.1,32.1)
const a=27.1/length,b=-32.1/length
const center=.47*length
export function forecourtPoint(u:number,d:number):[number,number]{
  return [-423.7+a*(center+u)-b*d,202.6+b*(center+u)+a*d]
}
export function internationalView(u:number,d:number,target:number,depth=0){
  const [x,z]=forecourtPoint(u,d),[tx,tz]=forecourtPoint(target,depth)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const landing=36.91
export const beds=[[-18.4,-15.3],[-11.9,-9.3],[-5.9,-3.26],[8.12,12.16],[12.16,18.24]]
export const benches=[-13.6,-7.6]
export const rampY=(u:number)=>landing-.13*Math.max(0,u-1)

function local(x:number,z:number){
  if(x< -425 || x> -391 || z<170 || z>208)return
  const dx=x+423.7,dz=z-202.6
  return {u:a*dx+b*dz-center,d:-b*dx+a*dz}
}

export function internationalHeight(x:number,z:number){
  const p=local(x,z)
  if(!p)return
  const {u,d}=p
  if(d<0||d>4.35||u< -3.26||u>6.48)return
  if(u<=3.26 && d<2.97)return landing
  if(u>=.5 && d>=2.97)return rampY(u)
  if(u<.5)return landing-.16*Math.floor((d-2.97)/.345)
}

export function internationalBlocks(x:number,z:number,r:number,y:number){
  const p=local(x,z)
  if(!p || y>39)return false
  const {u,d}=p
  if(d< -r || d>4.5+r)return false
  if(u>=.44-r && u<=6.45+r && (Math.abs(d-4.29)<.09+r||Math.abs(d-3.02)<.06+r))return true
  if(u>3.26-r && u<6.48+r && d<2.97+r)return true
  if(beds.some(([l,h])=>u>l-r&&u<h+r&&d<4.23+r))return true
  return benches.some(c=>Math.abs(u-c)<1.7+r && d<3.93+r)
}

// Support frames straddle the bend between International Hall and Tiger Plaza.
export const bannerU=-25.6
export const bannerFrames=[5.36,14.98]
export const bannerBase=38.55
export function bannerWalkBlocks(x:number,z:number,y:number,r:number,head:number){
  if(x< -432-r||x> -403+r||z<190-r||z>226+r)return false
  const dx=x+423.7,dz=z-202.6
  const u=a*dx+b*dz-center,d=-b*dx+a*dz
  if(y<37.5 && ((u> -32.9-r && u< -19.84+r && d>3.96-r && d<5.81+r) ||
    (u> -33.24-r && u< -12+r && d>14.7-r && d<16.1+r)))return true
  if(y>bannerBase+3.46 || Math.abs(u-bannerU)>r+.34)return false
  if(bannerFrames.some(post=>Math.abs(d-post)<r+.14))return true
  return d>5.7-r && d<14.68+r && y+head>bannerBase-.14
}
