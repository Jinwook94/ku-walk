import type { Point } from './geo'

// Local coordinates follow the north edge of the 19.2 m carriageway.
// Along increases east toward CU. Across increases north toward the shops.
export const kuAnamExit2 = {
  label:'안암|2',
  direction:[Math.sqrt(1-.0195**2),-.0195],
  mouth:[-518.75,366.29],
  depth:10.2,width:3.37,
  postAcross:-1.39,postAlong:2.91,
  postHalfWidth:.168,postHalfDepth:.137,postHeight:3.05,
  curb:-2.61,lift:.264,apron:.39,
} as const
const {mouth:[x0,z0],direction:[ax,az],depth,width,curb,lift,apron}=kuAnamExit2
export const exit2Frame={x:x0,z:z0,ax,az,width:1}
export function exit2Point(u:number,d:number):[number,number]{
  return [x0+ax*u+az*d,z0+az*u-ax*d]
}
export function exit2View(u:number,d:number,to=u,toward=4.5){
  const [x,z]=exit2Point(u,d),[a,b]=exit2Point(to,toward)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const anamStart=/* @__PURE__ */ exit2View(5.64,2.83,0,-.58)
export function alignExitTwo(p:Point):Point{
  if(p[0]!==1 || p[3]!==kuAnamExit2.label)return p
  return [1,x0,z0,p[3],width,2,6,[ax,az,depth]]
}
export const exit2Rail={start:3.46,end:18.82,d:-2.035}
export const exit2Bins=[5.18,5.825]
export const cuCornerPole={u:34.67,d:-1.61}
export const exit2Pole={u:-13.61,d:-1.61}
export const exit2Steps=[{end:.78,y:apron+.13},{end:1.19,y:apron}]
export const exit2Walks=[[-20.55,35.18],[42.54,62.86]] as const
export function exit2Paving(x:number,z:number,terrain:(x:number,z:number)=>number){
  if(x< -540 || x> -455 || z<360 || z>370)return
  const u=(x-x0)*ax+(z-z0)*az,d=(x-x0)*az-(z-z0)*ax
  if(d<curb || d>4.6 || u< -20.55 || u>62.86)return
  if(u>.26 && Math.abs(d)<width*.5+.08){
    for(const step of exit2Steps)if(u<=step.end)return terrain(x0,z0)+step.y
  }
  return terrain(x,z)+(exit2Walks.some(([a,b])=>u>=a && u<=b)?lift:.218)
}
export function kuAnamExit2Blocks(x:number,z:number,radius=0) {
  if (x< -534-radius || x> -483+radius || Math.abs(z-z0)>4+radius) return false
  const u=(x-x0)*ax+(z-z0)*az,d=(x-x0)*az-(z-z0)*ax
  const close=(along:number,across:number,halfDepth:number,halfWidth:number)=>
    Math.hypot(Math.max(0,Math.abs(u-along)-halfDepth),Math.max(0,Math.abs(d-across)-halfWidth))<=radius
  const {postAcross,postAlong,postHalfDepth,postHalfWidth}=kuAnamExit2
  const rail=exit2Rail
  return close(postAlong,postAcross,postHalfDepth,postHalfWidth) ||
    close(-depth/2,width/2,depth/2+.1,.12) || close(-depth/2,-width/2,depth/2+.1,.12) ||
    close(-depth,0,.11,width/2) ||
    close((rail.start+rail.end)/2,rail.d,(rail.end-rail.start)/2,.047) ||
    close(cuCornerPole.u,cuCornerPole.d,.17,.17) || close(exit2Pole.u,exit2Pole.d,.14,.14) || exit2Bins.some(a=>close(a,-1.38,.296,.291))
}
