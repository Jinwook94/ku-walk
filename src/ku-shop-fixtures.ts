import {
  Color, CylinderGeometry, FrontSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial, type Material,
} from 'three'
import { MetroFixtures, type MetroBox } from './metro-fixtures'
import { partitionFloorBoxes } from './ku-floor-boxes'

// Only the unmodified unit primitives produced by this kit can share
// geometry across stores. Custom shop models keep their original materials.
export const shopSolids=new WeakSet<InstancedMesh>()

type Post = [x:number,y:number,z:number,radius:number,height:number,color?:Color]

// Only paint created by the shop kit opts into instance colors. Custom shaders,
// two-sided panels, glass and emissive materials retain their own draw order.
export class ShopPaint extends MeshLambertMaterial {}
export class ShopLamp extends MeshBasicMaterial {}

function solid(m:Material):m is ShopPaint {
  return m instanceof ShopPaint && !m.transparent && m.side===FrontSide && !m.map &&
    m.depthWrite && m.emissive.getHex()===0 && m.opacity===1
}

export class ShopFixtures extends MetroFixtures {
  private readonly posts = new Map<Material,Post[]>()
  private readonly resources:{dispose():void}[]=[]

  constructor() {
    const paint=new MeshLambertMaterial()
    super(batches=>{
      // The floor partitioner needs the original material boundaries.
      partitionFloorBoxes(batches)
      const colors=new Map<MetroBox,Color>()
      const boxes:MetroBox[]=[]
      for(const [material,items] of batches) {
        if(!solid(material)) continue
        for(const box of items) {
          colors.set(box,material.color)
          boxes.push(box)
        }
        batches.delete(material)
      }
      if(boxes.length) batches.set(paint,boxes)
      return colors
    })
    this.paint=paint
    this.resources.push(paint)
  }

  private readonly paint:MeshLambertMaterial

  round(group:Group,m:Material,x:number,y:number,z:number,r:number,h:number) {
    if(m.transparent) {
      const mesh=new Mesh(new CylinderGeometry(r,r*1.05,h,14),m)
      mesh.position.set(x,y,z)
      group.add(mesh)
      this.resources.push(mesh.geometry)
      return
    }
    const color=solid(m)?m.color:undefined
    const material=color?this.paint:m
    let posts=this.posts.get(material)
    if(!posts) this.posts.set(material,posts=[])
    posts.push([x,y,z,r,h,color])
  }

  override attach(group:Group) {
    const start=group.children.length
    super.attach(group)
    for(let i=start;i<group.children.length;i++){
      const mesh=group.children[i]
      if(mesh instanceof InstancedMesh && this.mergeable(mesh.material))shopSolids.add(mesh)
    }
    if(!this.posts.size) return
    const geometry=new CylinderGeometry(1,1.05,1,14)
    this.resources.push(geometry)
    const matrix=new Matrix4()
    for(const [material,posts] of this.posts) {
      const mesh=new InstancedMesh(geometry,material,posts.length)
      posts.forEach(([x,y,z,r,h,color],i)=>{
        mesh.setMatrixAt(i,matrix.makeScale(r,h,r).setPosition(x,y,z))
        if(color) mesh.setColorAt(i,color)
      })
      if(this.mergeable(material))shopSolids.add(mesh)
      mesh.computeBoundingSphere()
      group.add(mesh)
      this.resources.push(mesh)
    }
    this.posts.clear()
  }

  private mergeable(material:Material){
    return material===this.paint || (material instanceof ShopLamp &&
      material.side===FrontSide && !material.transparent && !material.map && material.depthWrite && material.opacity===1)
  }

  override dispose() {
    super.dispose()
    for(const resource of this.resources) resource.dispose()
    this.resources.length=0
    this.posts.clear()
  }
}
