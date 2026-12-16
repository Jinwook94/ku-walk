import {PlaneGeometry,Vector3,type Mesh,type MeshBasicMaterial,type PerspectiveCamera} from 'three'
import type {Transition} from './ku-shop-sources'

// Bound projected *texel* size rather than using an arbitrary distance.
// Include warped signs by checking the UV Jacobian of every triangle. If
// anything about the mapping is unknown, leave the full mip chain intact.
export function panelFootprint(mesh:Mesh,[width,height]:Transition,atlas=false) {
  const g=mesh.geometry
  if((!atlas && !(g instanceof PlaneGeometry))||!g.index||!g.attributes.uv||Array.isArray(mesh.material)||(mesh.material as MeshBasicMaterial).map?.matrixAutoUpdate===false)return
  const map=(mesh.material as MeshBasicMaterial).map
  if(!map||map.repeat.x!==1||map.repeat.y!==1||map.rotation!==0)return
  const p=g.attributes.position,uv=g.attributes.uv
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  let step=0
  for(let i=0;i<g.index.count;i+=3){
    const j=g.index.getX(i),k=g.index.getX(i+1),l=g.index.getX(i+2)
    a.fromBufferAttribute(p,j).applyMatrix4(mesh.matrixWorld)
    b.fromBufferAttribute(p,k).applyMatrix4(mesh.matrixWorld).sub(a)
    c.fromBufferAttribute(p,l).applyMatrix4(mesh.matrixWorld).sub(a)
    const u=(uv.getX(k)-uv.getX(j))*width,v=(uv.getY(k)-uv.getY(j))*height
    const s=(uv.getX(l)-uv.getX(j))*width,t=(uv.getY(l)-uv.getY(j))*height
    const det=u*t-s*v
    if(!det)return
    // Largest singular value of the mapping from texels to world metres.
    a.copy(b).multiplyScalar(t).addScaledVector(c,-v).divideScalar(det)
    b.multiplyScalar(-s).addScaledVector(c,u).divideScalar(det)
    const x=a.lengthSq(),y=b.lengthSq(),z=a.dot(b)
    step=Math.max(step,Math.sqrt((x+y+Math.hypot(x-y,2*z))*.5))
  }
  if(!Number.isFinite(step)||step<=0)return
  if(!g.boundingSphere)g.computeBoundingSphere()
  return {bounds:g.boundingSphere!.clone().applyMatrix4(mesh.matrixWorld),step,width,height}
}

export type Footprint=NonNullable<ReturnType<typeof panelFootprint>>
export function mipLevel(panel:Footprint,camera:PerspectiveCamera,screenHeight:number,allDirections=false) {
  const {bounds:{center,radius},step,width,height}=panel
  const e=camera.matrixWorldInverse.elements,p=camera.projectionMatrix.elements
  const edge=Math.hypot(1,1/p[0],1/p[5])
  // Lower bound on depth over all rotations for a point inside the lens.
  // Keep a stable mip while panning instead of promoting off-axis signs.
  const depth=allDirections ? (center.distanceTo(camera.position)-radius)/edge :
    -(e[2]*center.x+e[6]*center.y+e[10]*center.z+e[14])-radius
  if(depth<=0)return 0
  const focal=screenHeight*p[5]*.5
  // Always keep at least two source samples per output pixel, even at the
  // nearest corner. No change to the original painter or encoded WebP.
  const ratio=Math.min(16,depth/(2*focal*step*edge),width/8,height/8)
  return Math.max(0,Math.floor(Math.log2(ratio)))
}

export function paintMip(draw:()=>HTMLCanvasElement,level:number){
  const image=draw()
  if(!level)return image
  const mip=document.createElement('canvas')
  mip.width=image.width>>level
  mip.height=image.height>>level
  const ctx=mip.getContext('2d')
  if(!ctx)return image
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(image,0,0,mip.width,mip.height)
  image.width=0
  return mip
}
