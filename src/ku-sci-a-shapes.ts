import {Color} from 'three'
import type {GeometryBatch} from './meshes'
import type {Point} from './ku-sci-a-layout'

type Vec=[number,number,number]
const colors=new Map<string,Color>()
export function pigment(hex:string){
  let color=colors.get(hex)
  if(!color){color=new Color(hex);colors.set(hex,color)}
  return color
}
export function panel(batch:GeometryBatch,hex:string,a:Vec,b:Vec,c:Vec,d:Vec,kind=6){
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=d[0]-a[0],v=d[1]-a[1],w=d[2]-a[2]
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,l=Math.hypot(nx,ny,nz)
  if(l>.00001)batch.quad(a,b,c,d,pigment(hex),[nx/l,ny/l,nz/l],kind,0,Math.hypot(x,y,z),Math.hypot(u,v,w))
}
// Local horizontal offsets are measured along a facade and out from its glazing.
export function frame(batch:GeometryBatch,x:number,z:number,dx=1,dz=0){
  const point=(u:number,v:number):Point=>[x+dx*u-dz*v,z+dz*u+dx*v]
  const at=(u:number,v:number,h:number):Vec=>[x+dx*u-dz*v,h,z+dz*u+dx*v]
  function face(tint:string,u:number,v:number,h:number,width:number,height:number,kind=6){
    const a=u-width/2,b=u+width/2
    panel(batch,tint,at(a,v,h),at(b,v,h),at(b,v,h+height),at(a,v,h+height),kind)
  }
  function box(tint:string,u:number,v:number,h:number,width:number,depth:number,height:number){
    const a=u-width/2,b=u+width/2,l=v-depth/2,r=v+depth/2,top=h+height
    const A=at(a,l,h),B=at(b,l,h),C=at(b,r,h),D=at(a,r,h)
    const E=at(a,l,top),F=at(b,l,top),G=at(b,r,top),H=at(a,r,top)
    panel(batch,tint,D,C,G,H);panel(batch,tint,B,A,E,F)
    panel(batch,tint,A,D,H,E);panel(batch,tint,C,B,F,G)
    panel(batch,tint,E,H,G,F);panel(batch,tint,A,B,C,D)
  }
  function stroke(tint:string,v:number,x:number,y:number,X:number,Y:number,width:number){
    const dx=X-x,dy=Y-y,scale=width*.5/(Math.hypot(dx,dy)||1)
    if(!dx&&!dy)return face(tint,x,v,y-width/2,width,width)
    const a=scale*dx,b=scale*dy
    panel(batch,tint,at(x-a+b,v,y-b-a),at(X+a+b,v,Y+b-a),
      at(X+a-b,v,Y+b+a),at(x-a-b,v,y-b+a))
  }
  return {batch,point,at,box,face,stroke}
}
