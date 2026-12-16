import type {Point,Hall} from './ku-sci-a-layout'

// Keep the entrance and the A08 window grid on the same physical axis.
export const westBays=16
export const westDoorStart=4

type Ground=(x:number,z:number)=>number

// The canopies project into the court. Measure v from the glazing, not
// from the outer edge of the wall, so the threshold and railing agree.
export function entry(hall:Hall,edge:number,west:boolean){
  const [x,z,X,Z]=hall.ring.slice(edge*2)
  const length=Math.hypot(X-x,Z-z),dx=(X-x)/length,dz=(Z-z)/length
  const u=west?length*(westDoorStart+1.5)/westBays:edge===2?length-2:2
  const cx=x+dx*u,cz=z+dz*u
  const half=west?7:3
  const landing=hall.floor+.03
  const point=(a:number,v:number):Point=>[cx+dx*a-dz*v,cz+dz*a+dx*v]
  const local=(px:number,pz:number):Point=>[(px-cx)*dx+(pz-cz)*dz,(pz-cz)*dx-(px-cx)*dz]
  function height(v:number){
    const n=Math.max(0,Math.min(4,Math.ceil((v-3.33)/.34)))
    return landing-.15*n
  }
  function support(x:number,z:number,terrain:Ground){
    const [a,v]=local(x,z)
    if(Math.abs(a)<=half&&v>=0&&v<=4.69)return Math.max(height(v),terrain(x,z))
  }
  function blocked(x:number,z:number,r:number){
    const [a,v]=local(x,z)
    return Math.abs(Math.abs(a)-(half-.55))<.12+r&&Math.abs(v-2.95)<.12+r
  }
  return {point,local,dx,dz,cx,cz,half,height,support,blocked}
}
