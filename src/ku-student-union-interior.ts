import { studentUnionDiningMesh } from './ku-student-union-dining'
import { studentUnionDiningInset, studentUnionStairs } from './ku-student-union-dining-layout'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { routineCounter, routineTables, studentUnionInteriorPoint } from './ku-student-union-interior-layout'
import { democracyPlazaLabels } from './ku-democracy-plaza-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

const plaster = new Color('#e7e3d9')
const limestone = new Color('#b1a797')
const greenTile = new Color('#6b7b65')
const counterWood = new Color('#b8aa90')
const graphite = new Color('#313534')
const steel = new Color('#929895')
const machine = new Color('#3b3d3b')
const chair = new Color('#d6d3cb')
const tableTop = new Color('#dad1bf')
const light = new Color('#fff1d4')
const dark = new Color('#242b27')
const up: Normal = [0,1,0]
const down: Normal = [0,-1,0]

export function studentUnionInteriorMesh(batch: GeometryBatch, front: ShopFront, signOffset: number) {
  const {x,z,ax,az,base,plan} = front
  const outward: Normal = [-az,0,ax]
  const wall = new Wall(batch,[x,base,z],[x+ax,base,z+az],outward,plan.soffit)
  const {left,right,depth,floor,soffit} = plan
  const stairLeft=-studentUnionStairs.right,stairRight=-studentUnionStairs.left
  const entrance=studentUnionStairs.entrance+studentUnionDiningInset
  wall.deck(left,right,floor,-depth,0,limestone,45)
  wall.deck(left,right,soffit,-entrance,0,plaster,6,down)
  wall.deck(left,stairLeft,soffit,-depth,-entrance,plaster,6,down)
  wall.deck(stairRight,right,soffit,-depth,-entrance,plaster,6,down)
  wall.surface(left,right,floor,soffit,plaster,-depth,21)
  wall.segment([left,0],[left,-depth]).surface(0,depth,floor,soffit,plaster,0,21)
  wall.segment([right,-depth],[right,0]).surface(0,depth,floor,soffit,plaster,0,21)
  const block=(l:number,r:number,low:number,high:number,near:number,far:number,color:Color,kind=20,style=0)=>
    wall.fixture(l,r,low,high,-far,-near,color,kind,style)
  const point=(u:number,d:number,y:number):Vertex=>{
    const [px,pz]=studentUnionInteriorPoint(u,d)
    return [px,base+y,pz]
  }
  function disc(u:number,d:number,y:number,radius:number,color:Color,normal:Normal=up,kind=20) {
    const center=point(u,d,y)
    for (let i=0;i<20;i++) {
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      batch.tri(center,point(u+radius*Math.cos(a),d+radius*Math.sin(a),y),
        point(u+radius*Math.cos(b),d+radius*Math.sin(b),y),color,normal,kind)
    }
  }

  for (const d of [1.8,4.65,7.9,10.9]) {
    for (const u of [-8.82,-5.75,-3.05,-.05,3.0]) disc(u,d,soffit-.015,.065,light,down,14)
  }
  block(-6.85,-1.71,floor,soffit,8.15,8.27,greenTile,23,2)
  block(-6.85,-6.64,floor,soffit,3.34,8.16,greenTile,23,2)
  block(-1.82,-1.59,floor,soffit,5.15,6.12,greenTile,23,2)
  block(-6.90,-6.85,floor,soffit,0,10.10,plaster)
  block(-6.63,-6.36,floor,soffit,5.68,6.2,greenTile,23,2)

  const {left:l,right:r,near,far} = routineCounter
  block(l,r,floor,1.00,near,far,counterWood)
  block(l-.04,r+.04,1.00,1.07,near-.04,far+.04,steel)
  block(l,r,floor,floor+.105,near-.012,near+.02,steel)
  for (let u=l+.62;u<r;u+=.62) block(u-.007,u+.007,.13,.97,near-.017,near+.005,graphite)

  // Green square tile, pale millwork, stainless espresso equipment and white hanging lightbox.
  block(-4.77,-3.45,1.07,1.69,6.34,6.92,machine)
  block(-4.68,-3.53,1.13,1.58,6.32,6.37,steel)
  block(-4.48,-3.74,1.60,1.72,6.36,6.79,steel)
  for (let u=-4.64;u<-3.54;u+=.17) {
    block(u,u+.09,1.72,1.79,6.49,6.59,plaster)
  }
  for (const [u,h] of [[-3.22,1.67],[-2.87,1.61],[-2.53,1.56]]) {
    block(u,u+.19,1.08,h-.22,6.51,6.83,machine)
    block(u+.012,u+.18,h-.24,h,6.53,6.77,steel)
  }
  block(-6.06,-5.67,1.07,1.42,6.38,6.67,graphite)
  block(-5.98,-5.73,1.19,1.38,6.36,6.39,plaster)
  block(-2.38,-1.73,1.06,1.53,6.16,6.81,steel)
  wall.glass(-2.32,-1.79,1.11,1.49,plaster,2,-6.15,1.9)
  for (const u of [-4.4,-3.32]) {
    block(u,u+.97,1.93,2.36,8.0,8.12,dark)
    const menu=democracyPlazaLabels[3]
    wall.signFace(signOffset+3,menu.width,menu.height,u+.485,2.145,-7.981)
  }
  block(-5.72,-3.5,2.42,2.82,5.93,6.11,plaster,14)
  for (const u of [-5.6,-3.69]) block(u,u+.027,2.82,soffit,6.01,6.04,steel)
  const label=democracyPlazaLabels[2]
  wall.signFace(signOffset+2,label.width,label.height,-4.61,2.615,-5.918)

  for (const [i,u] of [-4.80,-4.08,-3.36].entries()) {
    const poster=democracyPlazaLabels[4+i]
    wall.signFace(signOffset+4+i,poster.width,poster.height,u,.55,-near+.025)
  }
  const pickup=democracyPlazaLabels[7]
  wall.signFace(signOffset+7,pickup.width,pickup.height,-2.55,.91,-near+.025)

  for (const {u,depth:d,radius} of routineTables) {
    disc(u,d,.76,radius,tableTop)
    disc(u,d,.725,radius,tableTop,down)
    block(u-.035,u+.035,floor,.74,d-.035,d+.035,graphite)
    disc(u,d,.047,.25,steel)
    // The chairs tuck under the table and share its obstruction footprint.
    for (const side of [-1,1]) {
      const v=d+side*(radius-.13)
      block(u-.18,u+.18,.43,.49,v-.15,v+.15,chair)
      block(u-.18,u+.18,.49,.72,v+side*.104-.035,v+side*.104+.035,chair)
      for (const w of [u-.143,u+.143]) block(w-.024,w+.024,.03,.43,v-.115,v+.117,chair)
    }
  }
  const [diningX,diningZ]=studentUnionInteriorPoint(0,studentUnionDiningInset)
  const diningWall=new Wall(batch,[diningX,base,diningZ],[diningX-ax,base,diningZ-az],outward,soffit)
  studentUnionDiningMesh(diningWall,floor,soffit,signOffset)
}
