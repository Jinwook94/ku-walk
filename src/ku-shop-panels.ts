import {streamShops} from './ku-shop-stream'
import type {PreparedShops} from './ku-shop-catalog'
import {sources} from './ku-shop-sources'
import {
  CanvasTexture, FrontSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Sphere, SRGBColorSpace,
  type BufferGeometry,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Static panels only. Some shops warp the vertices or rotate a sign after
// creation, so bake the final transforms once the whole street is assembled.
export class ShopPanel extends Mesh<PlaneGeometry,MeshBasicMaterial> {}

const pageSize=1024, gutter=6, texelsPerMeter=24
type Rect={panel:ShopPanel,x:number,y:number,w:number,h:number}
type Page={items:Rect[],width:number,height:number}
export type Cluster={bytes:number,near:Group,far:Mesh<BufferGeometry,MeshBasicMaterial>,worldBounds:Sphere,draw:()=>HTMLCanvasElement,panels:ShopPanel[]}

function pages(panels:ShopPanel[]) {
  const rectangles:Rect[]=[]
  for(const panel of panels) {
    const m=panel.material, map=m.map
    if(!panel.visible || m.transparent || !m.depthWrite || m.side!==FrontSide ||
       !(map instanceof CanvasTexture) || (!sources.has(map) && !(map.image instanceof HTMLCanvasElement))) continue
    const {width,height}=panel.geometry.parameters
    const w=Math.ceil(width*Math.abs(panel.scale.x)*texelsPerMeter)
    const h=Math.ceil(height*Math.abs(panel.scale.y)*texelsPerMeter)
    if(w<1 || h<1 || Math.max(w,h)>pageSize-2*gutter) continue
    const uv=panel.geometry.getAttribute('uv')
    if(uv.array.some(v=>v<0 || v>1)) continue
    rectangles.push({panel,w,h,x:0,y:0})
  }
  const result:Page[]=[]
  let page:Page={items:[],width:0,height:0}
  let x=0,y=0
  for(const item of rectangles.sort((a,b)=>b.h-a.h)) {
    const w=item.w+2*gutter,h=item.h+2*gutter
    if(x+w>pageSize){x=0;y=page.height}
    if(y+h>pageSize){
      result.push(page)
      page={items:[],width:0,height:0}
      x=y=0
    }
    item.x=x+gutter
    item.y=y+gutter
    x+=w
    page.width=Math.max(page.width,x)
    page.height=Math.max(page.height,y+h)
    page.items.push(item)
  }
  result.push(page)
  return result.filter(p=>p.items.length>=3)
}

// Extrude the edge pixels so bilinear sampling and mipmaps don't pick up
// adjacent signs. Keep the original canvas and UVs untouched for close-ups.
function blit(ctx:CanvasRenderingContext2D,{panel,x,y,w,h}:Rect) {
  const map=panel.material.map!
  const original=map.image as HTMLCanvasElement|null
  const image=original??sources.get(map)!.draw()
  ctx.drawImage(image,x,y,w,h)
  // Sample the source directly. Copying from the destination back into
  // itself can force a full canvas snapshot for every edge of every panel.
  const g=gutter,iw=image.width,ih=image.height
  for(const [sx,dx] of [[0,x-g],[iw-1,x+w]]) {
    ctx.drawImage(image,sx,0,1,ih,dx,y,g,h)
    for(const [sy,dy] of [[0,y-g],[ih-1,y+h]]) ctx.drawImage(image,sx,sy,1,1,dx,dy,g,g)
  }
  ctx.drawImage(image,0,0,iw,1,x,y-g,w,g)
  ctx.drawImage(image,0,ih-1,iw,1,x,y+h,w,g)
  if(!original)image.width=0
}

function atlas(page:Page) {
  const canvas=document.createElement('canvas')
  canvas.width=page.width
  canvas.height=page.height
  const ctx=canvas.getContext('2d')
  if(!ctx) throw Error('Could not create shop atlas')
  for(const item of page.items)blit(ctx,item)
  return canvas
}

function bake(group:Group,page:Page,deferred:boolean):Cluster | undefined {
  const canvas=deferred?undefined:atlas(page)
  const parts=page.items.map(item=>{
    const {panel,x,y,w,h}=item
    panel.updateMatrix()
    const part=panel.geometry.clone().applyMatrix4(panel.matrix)
    const uv=part.getAttribute('uv')
    for(let i=0;i<uv.count;i++) {
      uv.setXY(i,(x+uv.getX(i)*w)/page.width,1-(y+(1-uv.getY(i))*h)/page.height)
    }
    return part
  })
  const geometry=mergeGeometries(parts)
  for(const part of parts) part.dispose()
  if(!geometry) return
  geometry.computeBoundingSphere()
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const material=new MeshBasicMaterial({map})
  const far=new Mesh(geometry,material)
  far.name='Shop panels · distant'
  far.visible=false
  const near=new Group()
  for(const {panel} of page.items) near.add(panel)
  group.add(near,far)
  const worldBounds=geometry.boundingSphere!.clone().applyMatrix4(group.matrixWorld)
  return {bytes:page.width*page.height*4,near,far,worldBounds,draw:()=>atlas(page),panels:page.items.map(i=>i.panel)}
}

export function collectShopPanels(world:Group,assets?:PreparedShops,deferred=!!assets) {
  const groups=new Map<Group,ShopPanel[]>()
  world.updateWorldMatrix(true,true)
  world.traverse(node=>{
    if(!(node instanceof ShopPanel) || !(node.parent instanceof Group)) return
    let list=groups.get(node.parent)
    if(!list) groups.set(node.parent,list=[])
    list.push(node)
  })
  const work=Array.from(groups,([group,panels])=>pages(panels).map(page=>({group,page}))).flat()
  if(assets) {
    const {catalog}=assets
    if(work.length!==catalog.sheets.length || work.some(({page},i)=>{
      const {ids,sizes,width,height}=catalog.sheets[i]
      return page.width!==width || page.height!==height ||
        ids.length!==page.items.length || sizes.length!==ids.length ||
        page.items.some(({panel},j)=>sources.get(panel.material.map!)?.id!==ids[j])
    }))return []
  }
  const clusters:Cluster[]=[]
  for(const {group,page} of work) {
    const cluster=bake(group,page,deferred)
    if(cluster)clusters.push(cluster)
  }
  return clusters
}

export function createShopDetails(world:Group,assets?:PreparedShops,sections=false) {
  let clusters=collectShopPanels(world,assets,true)
  if(assets && !sections && !clusters.length) {
    // Never bind a stale page to a new building, even during development.
    assets.dispose()
    assets=undefined
    clusters=collectShopPanels(world,undefined,true)
  }
  const stream=streamShops(world,clusters,assets)
  return {
    ...stream,
    attach(root:Group){
      const more=collectShopPanels(root,undefined,true)
      clusters.push(...more)
      stream.extend(root,more)
    },
    get sourceBytes(){return stream.sourceBytes},
    dispose() {
      stream.dispose()
      for(const {far} of clusters) {
        const material=far.material as MeshBasicMaterial
        material.map?.dispose()
        material.dispose()
      }
      clusters.length=0
    },
  }
}
