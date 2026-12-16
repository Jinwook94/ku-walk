import { campusWorld } from './ku-campus-layout'

export const fountain={u:-.6,v:43.2,radius:8.9,grade:24.8,lift:.22}
export const [fountainX,fountainZ]=campusWorld(fountain.u,fountain.v)
export const fountainBounds=[fountainX-16,fountainZ-16,fountainX+16,fountainZ+16] as const
export function fountainGrade(x:number,z:number,survey:(x:number,z:number)=>number){
  const rr=(x-fountainX)**2+(z-fountainZ)**2
  if(rr>=16**2)return
  if(rr<9.4**2)return fountain.grade
  const t=(Math.sqrt(rr)-9.4)/6.6
  return fountain.grade+(survey(x,z)-fountain.grade)*t*t*(3-2*t)
}

export const bollards=Array.from({length:12},(_,i)=>{
  const angle=i*Math.PI/6
  return {u:Math.sin(angle)*8.23,v:Math.cos(angle)*8.23}
})
export function fountainBlocks(u:number,v:number,radius:number,night:boolean){
  const x=u-fountain.u,y=v-fountain.v,r=Math.hypot(x,y)
  if(r>fountain.radius+radius)return false
  if(bollards.some(p=>(p.u-x)**2+(p.v-y)**2<(.31+radius)**2))return true
  if(!night)return false
  const angle=Math.atan2(x,y)-Math.PI/8,sector=Math.round(angle*4/Math.PI)
  const local=angle-sector*Math.PI/4
  const d=r*Math.cos(local)
  return d<1.3+radius || (d>6.92-radius && d<7.46+radius && Math.abs(r*Math.sin(local))<1.38+radius)
}
