import { newLawFlights, newLawStairPoint } from './ku-new-law-stairs-layout'
import { kuLawCafePoint } from './ku-law-cafe-layout'

// Metres along the CJ facade toward Old Law, and depth into the building.
// The carriageway bends away from the lobby before the Old Law crossing.
const [ox,oz]=kuLawCafePoint(0,0),[ex,ez]=kuLawCafePoint(1,0)
const ax=ex-ox,az=ez-oz
export function lawApproachLocal(x:number,z:number) {
  return [(x-ox)*ax+(z-oz)*az,(x-ox)*az-(z-oz)*ax] as const
}
export const lawApproachSections=[
  [-31.5,-5.76,4.30],[-28.2,-5.94,3.26],[-25,-5.98,2.16],
  [9,-5.98,2.16],[13,-6.30,2.16],[18,-7.50,2.16],[22.46,-8.24,2.16],
] as const
export function lawApproachSection(u:number){
  const i=lawApproachSections.findIndex(([station])=>station>=u)
  const j=i<0 ? lawApproachSections.length-1 : Math.max(1,i)
  const [a,c,w]=lawApproachSections[j-1],[b,d,r]=lawApproachSections[j]
  const t=Math.max(0,Math.min(1,(u-a)/(b-a)))
  return {center:c+(d-c)*t,half:w+(r-w)*t}
}
export const lawApproachTrees=[-9.8,-4.5,1.3,8.4,13.6].map((u,i)=>({
  u,d:lawApproachSection(u).center-6.15,height:5.9+.88*Math.sin(i*4),
}))
export const lawTable=[-19.28,-18.55,-12.39,-11.6] as const
// 8O3jfyH1MqYWWXYsUu90lw: the perpendicular strip terminates just
// short of the first riser, with five warning tiles along the granite kerb.
const [axis,riser]=lawApproachLocal(...newLawStairPoint(0,newLawFlights[0].start))
export const lawStairGuide={axis,inner:riser+.12,outer:-8.60,through:-9.41}
export const lawArm={u:-11.08,base:-8.29,end:-4.93}
export const lawReader={u:-9.28,d:-8.45}
export const lawPots=[-9.56,-7.58,-5.6] as const
export const lawWalkRails=[
  [-24.98,-19.52,-3.73],[-23.4,-18.47,-8.23],[-8.32,8.61,-8.23],
] as const
export const lawFlexPosts=[[-18.51,-3.89],[-16.69,-3.89],[-13.04,-3.89],[-11.32,-3.89]] as const
// Parked parallel to the two railings, outside the yellow guides.
export const lawBicycles=[
  ...[-7.19,-5.05,-2.62,-.58,1.47,3.41,5.66,7.52].map((u,i)=>({u,d:-8.56,angle:i%2 ? .07 : -.08})),
  ...[-9.25,-7.28,-5.27,-2.24].map((u,i)=>({u,d:-3.51,angle:Math.PI+(i%2 ? -.06 : .08)})),
]
// In front of the hedge, xqVDpVF_e1Yw1Kd7pfF05w and 8O3jfyH1MqYWWXYsUu90lw.
// Headings run from the CJ facade axis toward the road, in radians.
export const lawDirectory={u:-22.95,d:-11.10,width:2.63,height:1.38,center:1.58}
export const lawParkedCycles=[
  {u:-17.56,d:-10.43,angle:-2.66,model:'ivory'},
  {u:-18.99,d:-10.35,angle:-.56,model:'ivory'},
  {u:-20.15,d:-10.34,angle:-.46,model:'lime'},
  {u:-20.94,d:-10.50,angle:-.84,model:'lime'},
  {u:-21.97,d:-10.29,angle:-.52,model:'ivory'},
  {u:-19.30,d:-8.84,angle:-3.10,model:'blue'},
  {u:-21.09,d:-8.66,angle:-.055,model:'scooter'},
] as const

export function lawDirectoryBlocked(u:number,d:number,radius:number,height:number){
  const board=lawDirectory
  if(height<2.69 && Math.abs(u-board.u)<board.width/2+.08+radius && Math.abs(d-board.d)<.09+radius)return true
  if(height>1.55 || u> -16+radius || u< -24-radius)return false
  return lawParkedCycles.some(b=>{
    const dx=u-b.u,dz=d-b.d,ax=Math.cos(b.angle),az=Math.sin(b.angle)
    const scooter=b.model==='scooter'
    return Math.abs(dx*ax+dz*az)<radius+(scooter ? .96 : .72) &&
      Math.abs(dz*ax-dx*az)<radius+(scooter ? .245 : .18)
  })
}
export const lawSigns=[[-12.81,-3.48],[8.46,-8.54]] as const
export function lawApproachLift(x:number,z:number){
  if(x< -230||x> -177||z< -172||z> -120)return
  const [u,d]=lawApproachLocal(x,z)
  if(u< -31.5||u>22.46)return
  const {center,half}=lawApproachSection(u)
  if(d<center-half-3.02||d>Math.min(-.24,center+half+3.14))return
  const [a,b,c,f]=lawTable
  const raised=Math.max(0,Math.min(1,(u-a)/(b-a),(f-u)/(f-c)))
  const apron=Math.max(0,Math.min(1,(22.46-u)/1.85))
  const depth=Math.abs(d-center)
  const sidewalk=d>center ? .207 : .263
  return .175+apron*((depth>half ? sidewalk : .19+.073*raised)-.175)
}
export function lawApproachBlocked(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number){
  if(x< -226-radius||x> -181+radius||z< -166-radius||z> -123+radius)return false
  const [u,d]=lawApproachLocal(x,z)
  const height=y-ground(x,z)
  if(height<6 && lawApproachTrees.some(t=>Math.hypot(t.u-u,t.d-d)<radius+.14))return true
  if(height>3.16)return false
  if(lawDirectoryBlocked(u,d,radius,height))return true
  if(lawSigns.some(([a,b])=>Math.hypot(u-a,d-b)<radius+.045))return true
  if(height<1.96 && Math.abs(u-lawReader.u)<radius+.25 && Math.abs(d-lawReader.d)<radius+.28)return true
  if(height>1.46)return false
  if(lawBicycles.some(b=>Math.abs(u-b.u)<radius+.83&&Math.abs(d-b.d)<radius+.20))return true
  if(lawWalkRails.some(([a,b,v])=>u>a-radius&&u<b+radius&&Math.abs(d-v)<radius+.067))return true
  if(lawFlexPosts.some(([a,b])=>Math.hypot(u-a,d-b)<radius+.052))return true
  if(lawPots.some(a=>Math.abs(u-a)<radius+.44&&Math.abs(d+4.33)<radius+.27))return true
  if(Math.abs(u-lawArm.u)<radius+.23&&Math.abs(d-lawArm.base)<radius+.24)return true
  return Math.abs(u-lawArm.u)<radius+.05&&d>lawArm.base-radius&&d<lawArm.end+radius&&height<1.17
}
