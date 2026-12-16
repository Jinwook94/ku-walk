import { BufferAttribute, BufferGeometry, MeshStandardMaterial } from 'three'
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js'

export type Vec = readonly [x:number,y:number,z:number]
export type Field = (x:number,y:number,z:number)=>number

function blend(a:number,b:number,radius:number) {
  const h=Math.max(0,radius-Math.abs(a-b))/radius
  return Math.min(a,b)-h*h*radius*.25
}

export function ellipsoid([cx,cy,cz]:Vec,[rx,ry,rz]:Vec,angle=0):Field {
  const c=Math.cos(angle),s=Math.sin(angle),scale=Math.min(rx,ry,rz)
  return (x,y,z)=>{
    const dx=x-cx,dy=y-cy
    const u=(c*dx+s*dy)/rx,v=(c*dy-s*dx)/ry,w=(z-cz)/rz
    return (Math.sqrt(u*u+v*v+w*w)-1)*scale
  }
}

export function segment(a:Vec,b:Vec,start:number,end=start):Field {
  const [ax,ay,az]=a
  const dx=b[0]-ax,dy=b[1]-ay,dz=b[2]-az,n=dx*dx+dy*dy+dz*dz
  return (x,y,z)=>{
    const px=x-ax,py=y-ay,pz=z-az
    const t=Math.max(0,Math.min(1,(px*dx+py*dy+pz*dz)/n))
    const u=px-t*dx,v=py-t*dy,w=pz-t*dz
    return Math.sqrt(u*u+v*v+w*w)-start-(end-start)*t
  }
}

export function sculpt(parts:Field[],carvings:Field[],smooth:number):Field {
  return (x,y,z)=>{
    let surface=parts[0](x,y,z)
    for (let i=1;i<parts.length;i++) surface=blend(surface,parts[i](x,y,z),smooth)
    if (surface<.024) for (const cut of carvings) surface=Math.max(surface,-cut(x,y,z))
    return surface
  }
}

export function sculptGeometry(field:Field,center:Vec,extent:Vec,size:number,material:MeshStandardMaterial) {
  const capacity=36000
  const volume=new MarchingCubes(size,material,false,false,capacity)
  volume.isolation=1
  const half=size/2
  const sample=(i:number,d:number)=>center[d]+(i/half-1)*extent[d]
  for (let k=0;k<size;k++) for (let j=0;j<size;j++) for (let i=0;i<size;i++) {
    volume.setCell(i,j,k,1-field(sample(i,0),sample(j,1),sample(k,2)))
  }
  volume.update()
  if (volume.count>capacity*3) {
    volume.geometry.dispose()
    return sculptGeometry(field,center,extent,size-6,material)
  }
  const geometry=new BufferGeometry()
  for (const name of ['position','normal']) {
    const vertices=volume.geometry.getAttribute(name).array as Float32Array
    geometry.setAttribute(name,new BufferAttribute(vertices.slice(0,volume.count*3),3))
  }
  volume.geometry.dispose()
  return geometry.scale(...extent).translate(...center)
}

export function graniteMaterial(color='#999284'){
  const granite=new MeshStandardMaterial({color,roughness:.99})
  granite.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 vStone;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvStone=position;')
    shader.fragmentShader='varying vec3 vStone;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 grainCell=floor(vStone*190.0);
        float fleck=fract(sin(dot(grainCell,vec3(47.21,21.71,67.98)))*31871.17)-.5;
        float deposit=sin(vStone.x*19.2+vStone.z*18.4)*cos(vStone.y*24.3-vStone.z*14.1);
        diffuseColor.rgb*=1.0+fleck*.25+deposit*.07;
      `)
  }
  return granite
}
