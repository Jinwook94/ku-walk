import {FrontSide,Frustum,Mesh,Plane,PlaneGeometry,Vector3} from 'three'

// Only opt in flat, consistently wound panels. Curved awnings and two-sided
// glass stay under Three's regular culling rules.
export function panelPlane(mesh:Mesh) {
  const geometry=mesh.geometry
  if(!(geometry instanceof PlaneGeometry)||Array.isArray(mesh.material)||mesh.material.side!==FrontSide||!geometry.index)return
  const p=geometry.attributes.position,index=geometry.index
  for(let i=0;i<p.count;i++)if(p.getZ(i)!==0)return
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2)
    if((p.getX(b)-p.getX(a))*(p.getY(c)-p.getY(a)) <=
       (p.getY(b)-p.getY(a))*(p.getX(c)-p.getX(a)))return
  }
  return new Plane(new Vector3(0,0,1),0).applyMatrix4(mesh.matrixWorld)
}

// Other cameras (including mirrors) may see the opposite side of the panel.
// Compare all six planes exactly before applying a main-camera decision.
export function sameView(a:Frustum,b:Frustum) {
  for(let i=0;i<6;i++)if(!a.planes[i].equals(b.planes[i]))return false
  return true
}
