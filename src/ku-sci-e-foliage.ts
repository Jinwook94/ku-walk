import type {Color} from 'three'
import type {GeometryBatch,Normal,Vertex} from './meshes'
import {gardenRandom} from './ku-forest-layout'

// Pair the triangles at each pole. Each cap covers the full crown without
// the zero-area faces of a latitude ring collapsed to a single point.
export function crown(batch:GeometryBatch,[x,y,z]:Vertex,w:number,h:number,d:number,tint:Color,seed:number){
  const rand=gardenRandom(seed),yaw=rand()*Math.PI*2
  const ring=(sign:number)=>Array.from({length:6},(_,i)=>{
    const a=yaw+i*Math.PI/3,r=.77+rand()*.26
    const nx=Math.cos(a),nz=Math.sin(a)
    const p:Vertex=[x+w*nx*r,y+sign*h*(.43+rand()*.16),z+d*nz*r]
    const n:Normal=[nx*Math.sqrt(.75),sign*.5,nz*Math.sqrt(.75)]
    return {p,n}
  })
  const bottom=ring(-1),top=ring(1)
  for(let i=0;i<6;i++){
    const j=(i+1)%6,k=(i+2)%6
    batch.quad(bottom[i].p,top[i].p,top[j].p,bottom[j].p,tint,
      [bottom[i].n,top[i].n,top[j].n,bottom[j].n],81,1.41)
    if(i%2)continue
    batch.quad([x,y+h,z],top[k].p,top[j].p,top[i].p,tint,
      [[0,1,0],top[k].n,top[j].n,top[i].n],81,1.41)
    batch.quad([x,y-h,z],bottom[i].p,bottom[j].p,bottom[k].p,tint,
      [[0,-1,0],bottom[i].n,bottom[j].n,bottom[k].n],81,1.41)
  }
}
