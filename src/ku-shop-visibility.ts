import {
  Box3, BoxGeometry, Frustum, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  MeshStandardMaterial, Sphere, StaticDrawUsage, Vector3, type Group, type Object3D, type PerspectiveCamera,
} from 'three'
import {indexCampusBlocks} from './ku-campus-blocks'
import {tabletView} from './render-capacity'
import {opaqueTileFaces} from './mesh-transfer'
import {createPanelBatches} from './ku-panel-batches'
import {clusterInstances} from './ku-shop-clusters'
import {sameView} from './ku-shop-facing'

// A conservative screen depth buffer for closed, opaque shop boxes. Mark a
// cell only when *all four corners* are covered by one projected solid. Use
// its farthest depth and the target's nearest depth. Thin gaps stay visible.
type Solid={points:Float32Array,sphere:Sphere}
const outline=[0,1,1,2,2,3,3,0]
const boxEdges=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7]
function collect(mesh:InstancedMesh,solids:Solid[]) {
  const m=mesh.material,g=mesh.geometry
  if(!(g instanceof BoxGeometry) || g.parameters.width!==1 || g.parameters.height!==1 || g.parameters.depth!==1 ||
    !(m instanceof MeshLambertMaterial||m instanceof MeshBasicMaterial||m instanceof MeshStandardMaterial) ||
    m.transparent||!m.visible||!m.depthWrite||!m.depthTest||m.alphaTest||m.alphaHash||m.clippingPlanes||('displacementMap' in m && m.displacementMap)||
    !mesh.visible||!mesh.layers.isEnabled(0))return
  const local=new Matrix4(),world=new Matrix4(),p=new Vector3()
  for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,local)
    const a=local.elements
    const w=a[0]**2+a[1]**2+a[2]**2,h=a[4]**2+a[5]**2+a[6]**2,d=a[8]**2+a[9]**2+a[10]**2
    if(Math.max(w*h,h*d,w*d)<6.25)continue
    world.multiplyMatrices(mesh.matrixWorld,local)
    if(world.determinant()<=0)continue
    const points=new Float32Array(24)
    const center=new Vector3().setFromMatrixPosition(world)
    let radius=0
    for(let j=0;j<8;j++){
      p.set(j&1 ? .5:-.5,j&2 ? .5:-.5,j&4 ? .5:-.5).applyMatrix4(world).toArray(points,j*3)
      radius=Math.max(radius,p.distanceToSquared(center))
    }
    solids.push({points,sphere:new Sphere(center,Math.sqrt(radius))})
  }
}

export function streetVisibility(street:Group) {
  const tablet=tabletView()
  const eye=new Vector3()
  let compactView=false,reach=Infinity
  const width=tablet?96:144,height=tablet?68:104
  const batches=createPanelBatches()
  const projection=new Matrix4()
  const blockers:Float32Array[]=[]
  const nearby:Solid[]=[]
  const origin=new Vector3(Infinity,0,0)
  let revision=0,knownSolids=-1
  // Three reuses a Frustum between passes. Only memoize the comparison
  // inside the main pass, and never reuse it for a different camera.
  let primary:Frustum|undefined,maskedPass=false
  function mainView(f:Frustum){
    if(primary===f)return true
    if(!sameView(f,view))return false
    if(maskedPass)primary=f
    return true
  }
  const view=new Frustum(),matrix=new Matrix4()
  const depth=new Float32Array(width*height)
  const px=new Float64Array(8),py=new Float64Array(8)
  const left=new Float64Array(height+1),right=new Float64Array(height+1)
  const solids:Solid[]=[]
  let active=false,hidden=0,drawn=0,instances=0
  function rasterize(points:Float32Array,offset=0,wall=false) {
    const edges=wall?outline:boxEdges
    const e=matrix.elements
    let far=0,lo=height,hi=0,x0=width,x1=0
    for(let j=0,n=wall?4:8;j<n;j++){
      const i=offset+j*3,x=points[i],y=points[i+1],z=points[i+2]
      const w=e[3]*x+e[7]*y+e[11]*z+e[15]
      if(w<.35)return
      far=Math.max(far,w)
      px[j]=(.5+.5*(e[0]*x+e[4]*y+e[8]*z+e[12])/w)*width
      x0=Math.min(x0,px[j]);x1=Math.max(x1,px[j])
      const v=py[j]=(.5+.5*(e[1]*x+e[5]*y+e[9]*z+e[13])/w)*height
      lo=Math.min(lo,v)
      hi=Math.max(hi,v)
    }
    const start=Math.max(0,Math.ceil(lo+.015)),end=Math.min(height,Math.floor(hi-.015))
    if(end<=start||x1-x0<1||x0>=width||x1<=0)return
    if(wall){
      // The two triangles may be non-planar. Only their *projected* union
      // matters. Reject folds, concave silhouettes and near-edge views.
      let sign=0
      for(let j=0;j<4;j++){
        const b=(j+1)&3,c=(j+2)&3
        const cross=(px[b]-px[j])*(py[c]-py[j])-(px[c]-px[j])*(py[b]-py[j])
        if(Math.abs(cross)<.1||cross*sign<0)return
        sign=cross
      }
    }
    left.fill(width,start,end+1)
    right.fill(0,start,end+1)
    // Intersect each edge with the horizontal grid lines. Convexity
    // guarantees the segment between the most extreme points is filled.
    for(let j=0;j<edges.length;j+=2){
      const a=edges[j],b=edges[j+1],ya=py[a],yb=py[b]
      if(Math.abs(yb-ya)<1e-6)continue
      const from=Math.max(start,Math.ceil(Math.min(ya,yb))),to=Math.min(end,Math.floor(Math.max(ya,yb)))
      const slope=(px[b]-px[a])/(yb-ya)
      for(let row=from;row<=to;row++){
        const u=px[a]+(row-ya)*slope
        left[row]=Math.min(left[row],u)
        right[row]=Math.max(right[row],u)
      }
    }
    drawn++
    const conservative=far+.05+far*far*1e-6
    for(let row=start;row<end;row++){
      const begin=Math.max(0,Math.ceil(Math.max(left[row],left[row+1])+.025))
      const finish=Math.min(width,Math.floor(Math.min(right[row],right[row+1])-.025))
      for(let j=row*width+begin;j<row*width+finish;j++)depth[j]=Math.min(depth[j],conservative)
    }
  }
  function occluded({min,max}:Box3) {
    const e=matrix.elements
    let x0=width,x1=0,y0=height,y1=0,near=Infinity
    for(let j=0;j<8;j++){
      const x=j&1?max.x:min.x,y=j&2?max.y:min.y,z=j&4?max.z:min.z
      const w=e[3]*x+e[7]*y+e[11]*z+e[15]
      if(w<.35)return false
      near=Math.min(near,w)
      const u=(.5+.5*(e[0]*x+e[4]*y+e[8]*z+e[12])/w)*width
      const v=(.5+.5*(e[1]*x+e[5]*y+e[9]*z+e[13])/w)*height
      // A visible corner proves the full rectangle test must fail. Most
      // nearby panels need just one projection instead of eight.
      if(u>=0 && u<width && v>=0 && v<height && depth[Math.floor(v)*width+Math.floor(u)]>=w)return false
      x0=Math.min(x0,u);x1=Math.max(x1,u)
      y0=Math.min(y0,v);y1=Math.max(y1,v)
    }
    const l=Math.max(0,Math.floor(x0-.02)),r=Math.min(width,Math.ceil(x1+.02))
    const top=Math.max(0,Math.floor(y0-.02)),bottom=Math.min(height,Math.ceil(y1+.02))
    if(l>=r||top>=bottom)return false
    for(let y=top;y<bottom;y++)for(let i=y*width+l;i<y*width+r;i++)if(depth[i]>=near)return false
    return true
  }
  // Three traverses every child of a visible Group. Cache one conservative
  // bound per building so a rejected branch costs just a single box test.
  const blocks=new Map<Object3D,Box3>()
  const masked:Object3D[]=[]
  const omitted:Object3D[]=[]
  function bind(group:Group,shops:boolean) {
    group.updateWorldMatrix(true,true)
    group.traverse(node=>{
      // All transforms in addGateRow are static. Do this after atlas reparenting.
      node.matrixAutoUpdate=false
      node.matrixWorldAutoUpdate=false
      if(!(node instanceof Mesh))return
      if(shops && node instanceof InstancedMesh)collect(node,solids)
      else if(shops)batches.register(node)
      // Use larger spatial cells on tablets. This changes only the
      // granularity of rejection, never the source instance matrices.
      const compact=!tablet && node instanceof InstancedMesh?clusterInstances(node):undefined
      const shape=node instanceof InstancedMesh?node:node.geometry
      if(!shape.boundingBox){
        if(tablet && node instanceof InstancedMesh && shape.boundingSphere)shape.boundingBox=shape.boundingSphere.getBoundingBox(new Box3())
        else shape.computeBoundingBox()
      }
      const box=shape.boundingBox!.clone().applyMatrix4(node.matrixWorld).expandByScalar(.003)
      let root:Object3D=node
      while(root.parent && root.parent!==street && root!==group)root=root.parent
      let block=blocks.get(root)
      if(!block)blocks.set(root,block=new Box3())
      block.union(box)
      const intersects=node.intersectsFrustum
      const custom=intersects!==Mesh.prototype.intersectsFrustum
      let lastRevision=-1,rejected=false
      node.intersectsFrustum=function(frustum) {
        if(!(frustum instanceof Frustum))return intersects.call(this,frustum)
        if(compactView && maskedPass && box.distanceToPoint(eye)>(node instanceof InstancedMesh?reach*.6:reach))return false
        if(!frustum.intersectsBox(box) || (custom&&!intersects.call(this,frustum)))return false
        // Keep the independent frusta used by mirrors and the look-ahead loader.
        const main=active&&mainView(frustum)
        if(main){
          if(lastRevision!==revision){
            rejected=occluded(box)
            lastRevision=revision
          }
          if(rejected){hidden++;return false}
        }
        if(compact){
          instances+=compact(main?view:undefined,occluded)
          if((node as InstancedMesh).count===0)return false
        }
        return true
      }
    })
  }
  const decorations=[street]
  bind(street,true)
  // The root and its ancestors use identity transforms. All child matrices
  // were finalized by bind. Visibility and instance attributes still update
  // every frame, without a recursive world-matrix walk for each render pass.
  street.updateMatrixWorld=()=>{}
  return {
    batches,
    // Both effect cameras select only the sky and survey tile layers.
    // Three still visits children when a parent fails the layer test.
    hideDecorations(){
      for(const root of decorations)if(root.visible){root.visible=false;omitted.push(root)}
    },
    restoreDecorations(){
      for(const root of omitted)root.visible=true
      omitted.length=0
    },
    // Surface bounds are in world space. Only the main camera can use
    // this grid, never a shadow map, cube face or reflected camera.
    hidesSurface(frustum:Frustum,box:Box3){
      return active && mainView(frustum) && occluded(box)
    },
    includeStreet(root:Group){bind(root,true)},
    includeParkedCar(car:Group){bind(car,false)},
    includeCampus(group:Group){
      // This root contains no travelling cab (it has its own Scene).
      // The fountain changes visibility and uniforms, the escalator only
      // changes instance matrices. Neither needs the static tree walked.
      group.updateWorldMatrix(true,true)
      if(tablet)indexCampusBlocks(group,blocks)
      decorations.push(group)
      group.updateMatrixWorld=()=>{}
      group.traverse(node=>{
        if(!(node instanceof Mesh)||'isSkinnedMesh' in node||node.morphTargetInfluences)return
        const m=node.material
        if(!(m instanceof MeshBasicMaterial||m instanceof MeshLambertMaterial||m instanceof MeshStandardMaterial)||
          ('displacementMap' in m && m.displacementMap)||!m.depthTest||m.polygonOffset)return
        // Campus box batches span whole corridors. Keep their original
        // bounds while the visible instances change. Moving stair treads and
        // nonstandard instances stay on the existing dynamic path.
        const compact=tablet && node instanceof InstancedMesh && node.geometry instanceof BoxGeometry &&
          node.instanceMatrix.usage===StaticDrawUsage ? clusterInstances(node,4) : undefined
        const shape=node instanceof InstancedMesh?node:node.geometry
        const intersects=node.intersectsFrustum
        const bounds=new Box3()
        let version=-1,lastRevision=-1,rejected=false
        node.intersectsFrustum=function(frustum){
          if(!intersects.call(this,frustum))return false
          if((!active && !compactView)||!(frustum instanceof Frustum)||!mainView(frustum)){
            compact?.(undefined,occluded)
            return true
          }
          const current=compact?0:node instanceof InstancedMesh?node.instanceMatrix.version:node.geometry.attributes.position.version
          if(version!==current){
            if(version!==-1 || !shape.boundingBox)shape.computeBoundingBox()
            version=current
            bounds.copy(shape.boundingBox!).applyMatrix4(node.matrixWorld).expandByScalar(.005)
            lastRevision=-1
          }
          if(lastRevision!==revision){
            rejected=(compactView && bounds.distanceToPoint(eye)>reach*1.4)||!view.intersectsBox(bounds)||(active && occluded(bounds))
            lastRevision=revision
          }
          if(rejected){hidden++;return false}
          if(compact){
            instances+=compact(view,occluded)
            if((node as InstancedMesh).count===0)return false
          }
          return true
        }
      })
      return ()=>{
        const index=decorations.indexOf(group)
        if(index>=0)decorations.splice(index,1)
        group.traverse(node=>blocks.delete(node))
      }
    },
    update(camera:PerspectiveCamera,surfaces?:Group,compact=false){
      eye.copy(camera.position)
      const range=compact?88*camera.zoom:Infinity
      if(reach!==range)knownSolids=-1
      compactView=compact
      reach=range
      camera.updateWorldMatrix(true,false)
      projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      const changed=!revision || !projection.equals(matrix) || knownSolids!==solids.length
      // The 16 m margin keeps every solid in the original 95 m set until
      // the next spatial lookup. Turning in place never scans the whole map.
      if(knownSolids!==solids.length || origin.distanceToSquared(camera.position)>16*16){
        origin.copy(camera.position)
        knownSolids=solids.length
        nearby.length=0
        for(const solid of solids)if(solid.sphere.distanceToPoint(origin)<=111)nearby.push(solid)
      }
      hidden=instances=0
      if(changed)view.setFromProjectionMatrix(matrix.copy(projection))
      // Track the actual participating faces. An arrival, hide, replacement
      // or layer change invalidates a stationary view just like camera motion.
      let count=0,dirty=changed
      if(surfaces?.visible)for(const mesh of surfaces.children){
        if(!(mesh instanceof Mesh)||!mesh.visible||!mesh.material.visible||!mesh.layers.test(camera.layers))continue
        const faces=opaqueTileFaces.get(mesh)
        if(!faces || !view.intersectsSphere(mesh.geometry.boundingSphere) || !view.intersectsBox(mesh.geometry.boundingBox))continue
        // Distant walls are optional occluders. Skipping one only submits
        // more original geometry. Never use a stale depth grid during a pan.
        if(tablet && mesh.geometry.boundingBox.distanceToPoint(camera.position)>(compact?85:255))continue
        if(blockers[count]!==faces){blockers[count]=faces;dirty=true}
        count++
      }
      if(!dirty && count===blockers.length)return
      blockers.length=count
      revision++
      drawn=0
      depth.fill(Infinity)
      for(const solid of nearby){
        const distance=solid.sphere.distanceToPoint(camera.position)
        if(distance>(compact?44:95) || (tablet && distance>solid.sphere.radius*12) || !view.intersectsSphere(solid.sphere))continue
        rasterize(solid.points)
      }
      for(const faces of blockers)for(let i=0;i<faces.length;i+=12)rasterize(faces,i,true)
      active=drawn>0
    },
    maskOutsideView(){
      maskedPass=true
      for(const [root,box] of blocks){
        if(!root.visible||((!compactView||box.distanceToPoint(eye)<=reach*1.4) && view.intersectsBox(box)&&(!active||!occluded(box))))continue
        root.visible=false
        masked.push(root)
      }
    },
    unmask(){
      maskedPass=false
      primary=undefined
      for(const root of masked)root.visible=true
      masked.length=0
    },
    snapshot:()=>({hidden,drawn,instances,revision,nearby:nearby.length,batched:batches.saved(),depthDraws:batches.depthDraws(),solids:solids.length,blocks:blocks.size}),
  }
}
