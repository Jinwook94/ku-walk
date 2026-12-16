import {Color} from 'three'
import type {Vertex} from './meshes'
import type {ScienceContext} from './ku-sci-types'
import {level,normal,world,contains,pad,type Point,type Rect} from './ku-sci-e-layout'

const colors=new Map<string,Color>()
export function color(hex:string){
  let c=colors.get(hex)
  if(!c){c=new Color(hex);colors.set(hex,c)}
  return c
}
export function vertex(u:number,v:number,y:number):Vertex{
  const [x,z]=world(u,v)
  return [x,y,z]
}
export const stone='#d2d1c9',trim='#adada8',steel='#656a70',black='#252c34',blue='#557a92'
export function ground(ctx:ScienceContext,u:number,v:number){
  const base=ctx.geo.meshHeight(...world(u,v))
  return contains(pad,u,v)?level(u,v,base):base
}

// Distance along a facade, absolute elevation and outward setback in metres.
export function wall(ctx:ScienceContext,[u,v]:Point,[x,z]:Point){
  const w=Math.hypot(x-u,z-v),a=(x-u)/w,b=(z-v)/w
  const point=(s:number,y:number,d:number)=>vertex(u+a*s+b*d,v+b*s-a*d,y)
  const front=normal(b,-a)
  const face=(left:number,right:number,lo:number,hi:number,tint:string,d=0,kind=6,style=0)=>{
    // Reuse the campus shader's large, close-jointed panels.
    if(kind===6&&tint===stone&&hi-lo>1&&right-left>1){kind=21;style=8.52}
    const batch=ctx.tile(...world(u+a*(left+right)/2+b*d,v+b*(left+right)/2-a*d))
    batch.quad(point(left,lo,d),point(left,hi,d),point(right,hi,d),point(right,lo,d),
      color(tint),front,kind,style,hi-lo,right-left)
  }
  const panel=(left:number,right:number,lo:number,hi:number,tint:string,d:number,start=0)=>{
    face(left,right,lo,hi,tint,d)
    const batch=ctx.tile(...world(u+a*(left+right)/2,v+b*(left+right)/2))
    for(const t of [left,right]){
      const loD=t===left?start:d,hiD=t===left?d:start
      batch.quad(point(t,lo,loD),point(t,hi,loD),point(t,hi,hiD),point(t,lo,hiD),
        color(tint),t===left?normal(-a,-b):normal(a,b),6)
    }
    for(const y of [lo,hi]){
      const L=y===hi?left:right,R=y===hi?right:left
      batch.quad(point(L,y,start),point(R,y,start),point(R,y,d),point(L,y,d),
        color(tint),[0,y===hi?1:-1,0],6)
    }
  }
  const grid=(l:number,r:number,lo:number,hi:number,n:number,m:number,d:number,pane=blue,bar=steel,g=.055)=>{
    face(l,r,lo,hi,pane,d,22,2.9)
    for(let i=0;i<=n;i++){
      const s=l+(r-l)*i/n
      face(s-g/2,s+g/2,lo,hi,bar,d+.035)
    }
    for(let j=0;j<=m;j++){
      const y=lo+(hi-lo)*j/m
      face(l,r,y-g/2,y+g/2,bar,d+.049)
    }
  }
  // UV counts drive the shared window shader, including sill, transom,
  // reflected street and lit rooms. Keep a physical reveal at either end.
  const course=(lo:number,hi:number,columns:number,rows:number)=>{
    ctx.tile(...world((u+x)/2,(v+z)/2)).quad(point(w,lo,0),point(0,lo,0),
      point(0,hi,0),point(w,hi,0),color(stone),front,1,1,columns,rows)
  }
  return {point,tile:ctx.tile,w,face,panel,grid,course}
}
export type Wall=ReturnType<typeof wall>
export function sides(ctx:ScienceContext,[a,b,g,h]:Rect){
  return [wall(ctx,[b,g],[b,h]),wall(ctx,[b,h],[a,h]),wall(ctx,[a,h],[a,g]),wall(ctx,[a,g],[b,g])]
}
export function lid(ctx:ScienceContext,[a,b,g,h]:Rect,y:number,tint:string,down=false,luminous=false){
  const [l,r]=down?[b,a]:[a,b]
  ctx.tile(...world((a+b)/2,(g+h)/2)).quad(vertex(l,g,y),vertex(l,h,y),vertex(r,h,y),vertex(r,g,y),
    color(tint),[0,down?-1:1,0],luminous?34:6,luminous ? .93 : 0)
}
export function box(ctx:ScienceContext,q:Rect,lo:number,hi:number,tint:string,soffit=false){
  for(const side of sides(ctx,q))side.face(0,side.w,lo,hi,tint)
  lid(ctx,q,hi,tint)
  if(soffit)lid(ctx,q,lo,tint,true)
}
