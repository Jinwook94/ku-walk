import {ExtrudeGeometry,Mesh,Shape,type Material} from 'three'
import type {RowKit} from './ku-anam138'

export function slab(k:RowKit,material:Material,outline:number[][],bottom:number,top:number){
  const shape=new Shape()
  outline.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y))
  shape.closePath()
  const geometry=new ExtrudeGeometry(shape,{depth:top-bottom,bevelEnabled:false})
  const mesh=new Mesh(geometry,material)
  mesh.rotation.x=-Math.PI/2
  mesh.position.y=bottom
  k.g.add(mesh)
  k.resources.push(geometry)
}
