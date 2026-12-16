import {Box3,Group,Mesh} from 'three'
import {createWalkLoops} from '../src/pedestrian-paths'
import {Geography} from '../src/geo'
import {addGateRow} from '../src/ku-gate-row'
import {storefrontSigns} from '../src/storefront-signs'
import {surveyTextureSize} from '../src/storefront-layout'
import {collectShopPanels} from '../src/ku-shop-panels'
import {beginShopRun,sources} from '../src/ku-shop-sources'
import {cellAt,type ShopCatalog,type Sheet,type StreetBlock} from '../src/ku-shop-catalog'

declare global {
  interface Window {
    savePaths:(paths:string)=>Promise<string>
    savePack:(images:string[])=>Promise<{file:string,sizes:number[]}>
  }
}
export async function bake(version:string) {
  const data=await (await fetch('/world/korea-university.json')).json()
  const world=new Group()
  const run=beginShopRun(world)
  const geo=new Geography(data)
  const paths=await createWalkLoops(geo)
  if(!paths.length)throw Error('No campus pedestrian routes')
  const file=await window.savePaths(JSON.stringify(paths,(_,v)=>v instanceof Float32Array?Array.from(v):v))
  // Record painter offsets and the entire geometry, including projecting
  // signs, so sections can be generated out of order without changing IDs.
  const blocks:StreetBlock[]=[]
  const row=addGateRow(world,geo,sections=>sections.map(build=>{
    const first=run.index,from=world.children.length
    const resource=build(world)
    const bounds=new Box3()
    for(const child of world.children.slice(from))bounds.expandByObject(child)
    // A tenant sharing the adjoining shop's shell may only add an empty
    // transform. Keep its ordinal and anchor without inventing any facade.
    if(bounds.isEmpty() && run.index===first){
      for(const child of world.children.slice(from))bounds.expandByPoint(child.position)
    }
    if(bounds.isEmpty())throw Error('Missing bounds for street section '+blocks.length)
    blocks.push([first,run.index,bounds.min.x,bounds.min.z,bounds.max.x,bounds.max.z])
    return resource
  }))
  // Include transparent and shared surfaces. Their original painter can now
  // be replayed on first use without allocating every canvas during startup.
  const seeds=new Map()
  world.traverse(node=>{
    if(!(node instanceof Mesh))return
    const source=sources.get(node.material.map)
    if(source)seeds.set(source.id,source.transition)
  })
  const clusters=collectShopPanels(world)
  const signage=storefrontSigns(data.storefronts??[],surveyTextureSize,'korea-university')
  if(!signage)throw Error('No KU storefront atlas')
  const image=signage.texture.image as HTMLCanvasElement
  const atlas=await window.savePack([encode(image)])
  const signs={file:atlas.file,width:image.width,height:image.height,rows:signage.rows}
  image.width=0
  signage.texture.dispose()
  const catalog:ShopCatalog={version,blocks,seeds:[...seeds],sheets:[],singles:[],paths:file,signs}
  // Encoded images stay independent. This preserves pixel dimensions,
  // padding, anisotropy, and each original sign's own mip chain.
  function encode(image:HTMLCanvasElement) {
    const encoded=image.toDataURL('image/png').split(',')[1]
    if(!encoded)throw Error('Could not encode shop surface')
    return encoded
  }
  const cells=new Map<string,number[]>()
  const far:string[]=[]
  for(const [i,{worldBounds:{center,radius},panels,far:mesh}] of clusters.entries()) {
    const encoded=encode(mesh.material.map!.image as HTMLCanvasElement)
    far.push(encoded)
    const cell=cellAt(center.x,center.z)
    const indexes=cells.get(cell)??[]
    indexes.push(i)
    cells.set(cell,indexes)
    const sheet:Sheet={ids:[],far:'',farStart:0,bounds:[center.x,center.z,radius],
      width:mesh.material.map!.image.width,height:mesh.material.map!.image.height,farBytes:0,file:'',start:0,sizes:[]}
    for(const panel of panels) {
      const source=sources.get(panel.material.map!)!
      if(!source || source.id<0)throw Error('Unregistered shop panel')
      sheet.ids.push(source.id)
    }
    catalog.sheets.push(sheet)
  }
  if(!far.length)throw Error('Empty campus')
  for(const indexes of cells.values()){
    const distant=await window.savePack(indexes.map(i=>far[i]))
    let from=0
    for(const [j,i] of indexes.entries()) {
      const sheet=catalog.sheets[i]
      sheet.far=distant.file
      sheet.farStart=from
      sheet.farBytes=distant.sizes[j]
      from+=sheet.farBytes
    }
    const images=indexes.flatMap(i=>clusters[i].panels.map(panel=>encode(panel.material.map!.image as HTMLCanvasElement)))
    const {file,sizes}=await window.savePack(images)
    let offset=0,cursor=0
    for(const i of indexes) {
      const sheet=catalog.sheets[i]
      sheet.start=offset
      sheet.file=file
      sheet.sizes=sizes.slice(cursor,cursor+sheet.ids.length)
      cursor+=sheet.ids.length
      for(const size of sheet.sizes)offset+=size
    }
  }
  // Glass, shared and irregular panels cannot be merged into opaque
  // atlases. Keep their own alpha and dimensions and pack them by location.
  const seen=new Set(catalog.sheets.flatMap(s=>s.ids))
  const singles=new Map<string,{id:number,image:HTMLCanvasElement}[]>()
  world.traverse(node=>{
    if(!(node instanceof Mesh))return
    const source=sources.get(node.material.map)
    if(!source||seen.has(source.id))return
    seen.add(source.id)
    const pos=node.matrixWorld.elements
    const cell=cellAt(pos[12],pos[14])
    let list=singles.get(cell)
    if(!list)singles.set(cell,list=[])
    list.push({id:source.id,image:node.material.map.image})
  })
  for(const list of singles.values()){
    const {file,sizes}=await window.savePack(list.map(item=>encode(item.image)))
    catalog.singles.push({file,ids:list.map(item=>item.id),sizes})
  }
  if(seen.size!==seeds.size)throw Error('Incomplete shop texture coverage')
  row.dispose()
  return catalog
}
