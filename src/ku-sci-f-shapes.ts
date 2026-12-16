import { scienceFace } from './ku-sci-signs'
import {Color} from 'three'
import {Wall} from './gwanak-facades'
import {tube} from './traffic-fixtures'
import type {GeometryBatch,Vertex} from './meshes'
import type {Point} from './ku-sci-f-layout'

export const stone=new Color('#c5c2b9'),joint=new Color('#86857f'),metal=new Color('#52565b')
export const white=new Color('#e2e1da'),cream=new Color('#ddd3bd'),glass=new Color('#527682')
export const black=new Color('#252d32'),red=new Color('#ab343b'),yellow=new Color('#f6bc40')
export const asphalt=new Color('#79787b'),brick=new Color('#ad7568'),silver=new Color('#b3b7ba')

export function frame(batch:GeometryBatch,at:(u:number,d:number)=>Point,base:number){
  const vertex=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=at(u,d)
    return [x,base+h,z]
  }
  const face=(a:number,b:number,c:number,d:number)=>{
    const v=vertex(a,b,0),w=vertex(c,d,0),l=Math.hypot(v[0]-w[0],v[2]-w[2])
    return new Wall(batch,v,w,[(v[2]-w[2])/l,0,(w[0]-v[0])/l],18)
  }
  const front=face(0,0,1,0)
  function box(l:number,r:number,near:number,far:number,y:number,h:number,tint:Color,kind=6,style=0){
    front.fixture(l,r,y,h,-far,-near,tint,kind,style)
  }
  function bar(a:Vertex,b:Vertex,r:number,tint:Color){
    tube(batch,a,b,r,tint,r,6)
  }
  return {batch,vertex,face,front,box,bar}
}

export function lettering(f:ReturnType<typeof frame>,text:string,u:number,d:number,y:number,size:number,tint:Color,reverse=false){
  const pitch=size*1.05*(reverse?-1:1)
  for(const word of text.split(' ')){
    const end=u+pitch*word.length
    const bottom=y-size*.06
    scienceFace(f.batch,word,'#'+tint.getHexString(),f.vertex(u,d,bottom),f.vertex(end,d,bottom),size*1.12)
    u=end+pitch
  }
}
