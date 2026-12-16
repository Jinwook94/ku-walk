import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { orinaldakName } from './anam-shop-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

const brick = new Color('#855248')
const frame = new Color('#b95724')
const baseTile = new Color('#413c38')
const glass = new Color('#4e5853')
const timber = new Color('#795541')
const dark = new Color('#312b24')
const plaster = new Color('#c3c3b4')
const light = new Color('#fff0c6')
const white = new Color('#fff')

export function orinaldakFrontage(batch:GeometryBatch,glazing:GeometryBatch|undefined,geo:Geography,
                                 front:ShopFront,bottom:number,roof:number) {
  const {ax,az,width,base,plan} = front
  const start:Vertex = [front.x,base,front.z]
  const end:Vertex = [front.x+width*ax,base,front.z+width*az]
  const outward:Normal = [-az,0,ax]
  const face = new Wall(batch,start,end,outward,roof-base)
  const {depth,floor,soffit,obstacles} = plan
  const left = width*plan.left, right = width*plan.right
  const doorLeft = width*plan.doorLeft, doorRight = width*plan.doorRight
  const sign = geo.data.storefronts?.findIndex(row=>row[7]===orinaldakName) ?? -1

  face.surface(0,width,soffit,roof-base,brick,0,21,.35)
  face.surface(0,left,bottom-base,soffit,brick,0,21,.63)
  face.surface(right,width,bottom-base,soffit,brick,0,21,.63)
  face.surface(left,right,bottom-base,floor,baseTile,0,20)
  face.panel(left,right,2.74,2.96,frame,.22)
  for (const jamb of [left,doorLeft,doorRight,right]) face.panel(jamb-.039,jamb+.039,floor,2.74,frame,.115)
  face.surface(left,doorLeft,floor,.66,timber,.034,21,.64)
  face.surface(doorRight,right,floor,.66,timber,.034,21,.64)
  const windows = glazing ? new Wall(glazing,start,end,outward,roof-base) : face
  windows.surface(left+.05,doorLeft-.05,.66,2.74,glass,.047,13)
  windows.surface(doorRight+.05,right-.05,.66,2.74,glass,.047,13)
  if (sign>=0) {
    const signPoint = (u:number,y:number):Vertex => [front.x+ax*u+outward[0]*.128,base+y,front.z+az*u+outward[2]*.128]
    batch.quad(signPoint(left,3),signPoint(right,3),signPoint(right,3.77),signPoint(left,3.77),white,outward,15,sign,1,1)
  }
  face.surface(left,right,4.06,4.27,plaster,.033,6)
  face.surface(left,right,4.27,5.54,glass,.032,17)
  face.surface(left,right,5.54,6.12,plaster,.044,21,.83)

  face.deck(left,right,floor,-depth,.14,baseTile,8)
  face.deck(left,right,soffit,-depth,0,dark,6,[0,-1,0])
  face.surface(left,right,floor,soffit,timber,-depth,21,.55)
  face.segment([left,0],[left,-depth]).surface(0,depth,floor,soffit,timber,0,21,.55)
  face.segment([right,-depth],[right,0]).surface(0,depth,floor,soffit,timber,0,21,.55)
  for (const table of obstacles) {
    const a = table.left*width, b = table.right*width
    face.deck(a,b,floor+.73,-table.far,-table.near,timber,20)
    face.surface(a+.08,b-.08,floor+.1,floor+.71,dark,-table.near-.16,6)
    face.deck(a+.2,b-.2,soffit-.025,-table.far,-table.near,light,14,[0,-1,0])
  }
}
