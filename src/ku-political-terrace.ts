import { Color, ShapeUtils, Vector2 } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { politicalParkingPoint as point } from './ku-political-parking-layout'
import {
  politicalTerraceBedTop, politicalTerraceBeds, politicalTerraceDatum, politicalTerraceFloor,
  politicalTerraceLamp, politicalTerraceLanding, politicalTerraceRail, politicalTerraceShrubs,
  politicalTerraceStairs, politicalTerraceTreads,
} from './ku-political-terrace-layout'

const stone=new Color('#a4a8a7')
const riser=new Color('#929795')
const trim=new Color('#b4b5ae')
const seam=new Color('#858a85')
const soil=new Color('#686051')
const rail=new Color('#a0a5a2')
const railShadow=new Color('#777d7a')
const sculptureMetal=new Color('#b3b9bb')
const sculptureEdge=new Color('#7b858a')
const foliage=['#435138','#52623d','#637147','#586846','#3b4934','#6d754e'].map(value=>new Color(value))
const up:Normal=[0,1,0]

const [ox,oz]=point(0,0)
const [ux,uz]=point(1,0)
const [dx,dz]=point(0,1)
const front:Normal=[ox-dx,0,oz-dz]
const leftFace:Normal=[ox-ux,0,oz-uz]
const rightFace:Normal=[ux-ox,0,uz-oz]
const at=(u:number,d:number,y:number):Vertex=>{
  const [x,z]=point(u,d)
  return [x,y,z]
}

function top(batch:GeometryBatch,left:number,right:number,near:number,far:number,low:number,high:number,tint:Color,kind=21) {
  batch.quad(at(left,near,low),at(right,near,low),at(right,far,high),at(left,far,high),
    tint,up,kind,1,right-left,Math.hypot(far-near,high-low))
}

function face(batch:GeometryBatch,left:number,right:number,d:number,low:number,high:number,tint:Color) {
  batch.quad(at(left,d,low),at(right,d,low),at(right,d,high),at(left,d,high),tint,front,21,1,right-left,high-low)
}

function side(batch:GeometryBatch,u:number,near:number,far:number,low:number,nearTop:number,farTop:number,tint:Color,outer:number) {
  if (outer<0) {
    batch.quad(at(u,far,low),at(u,near,low),at(u,near,nearTop),at(u,far,farTop),tint,leftFace,21,1,far-near,nearTop-low,farTop-low)
  } else {
    batch.quad(at(u,near,low),at(u,far,low),at(u,far,farTop),at(u,near,nearTop),tint,rightFace,21,1,far-near,farTop-low,nearTop-low)
  }
}

export function drawPoliticalTerrace(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const {left,right,end}=politicalTerraceStairs
  const datum=politicalTerraceDatum(terrain)
  const landing=politicalTerraceLanding
  const stairBase=(d:number)=>politicalTerraceFloor(d,terrain)
  let previous=datum
  for(const {near,far,rise} of politicalTerraceTreads) {
    const y=datum+rise
    top(batch,left,right,near,far,y,y,stone)
    face(batch,left,right,near,previous-.02,y,riser)
    face(batch,left,right,near-.006,y-.027,y,trim)
    for(let u=left+.7;u<right-.16;u+=.82) top(batch,u,u+.009,near+.019,far-.006,y+.004,y+.004,seam,6)
    for(const [edge,outer] of [[left,-1],[right,1]] as const) {
      const wall=edge+outer*.16
      const cap=y+.23
      const bottom=Math.min(terrain(...point(wall,near)),previous)-.08
      top(batch,Math.min(edge,wall),Math.max(edge,wall),near,far,cap,cap,trim)
      side(batch,edge,near,far,y,cap,cap,stone,-outer)
      side(batch,wall,near,far,bottom,cap,cap,riser,outer)
      face(batch,Math.min(edge,wall),Math.max(edge,wall),near,bottom,cap,stone)
    }
    previous=y
  }
  const upper=datum+landing.rise
  const rear=terrain(...point(politicalTerraceStairs.center,end))
  face(batch,left,right,landing.near,previous-.015,upper,riser)
  top(batch,left,right,landing.near,12.6,upper,upper,stone,8)
  top(batch,left,right,12.6,end,upper,rear,stone,8)
  for(const [edge,outer] of [[left,-1],[right,1]] as const) {
    const verge=Math.min(terrain(...point(edge,landing.near)),terrain(...point(edge,end)))-.07
    side(batch,edge,landing.near,12.6,verge,upper,upper,stone,outer)
    side(batch,edge,12.6,end,verge,upper,rear,stone,outer)
  }

  const {u,start:low,end:high}=politicalTerraceRail
  for(const d of [low+.12,9.17,10.36,high-.18]) {
    const h=stairBase(d)
    tube(batch,at(u,d,h),at(u,d,h+.07),.071,railShadow,.064)
    tube(batch,at(u,d,h+.03),at(u,d,h+1.035),.029,rail)
  }
  for(const h of [.77,1.033]) {
    const a=stairBase(low)+h,b=stairBase(high)+h
    tube(batch,at(u,low-.14,a-.17),at(u,low,a),.022,rail)
    tube(batch,at(u,low,a),at(u,high,b),.022,rail)
    tube(batch,at(u,high,b),at(u,high+.19,b-.09),.022,rail)
  }

  for(const bed of politicalTerraceBeds) {
    const {left,right,start:near,end:far}=bed
    const y=politicalTerraceBedTop(bed,terrain)
    const foot=Math.min(terrain(...point(left,near)),terrain(...point(right,near)))-.06
    const span=right-left,columns=Math.ceil(span/.94)
    top(batch,left,right,near,far,y-.029,y-.029,soil,4)
    for(let col=0;col<columns;col++) {
      const a=left+span*col/columns,b=left+span*(col+1)/columns
      face(batch,a+.005,b-.005,near,foot,y-.045,stone)
      top(batch,a,b,near-.022,near+.14,y,y,trim)
    }
    side(batch,left,near,far,foot,y,y,stone,-1)
    side(batch,right,near,far,foot,y,y,stone,1)
    top(batch,left,left+.13,near,far,y,y,trim)
    top(batch,right-.13,right,near,far,y,y,trim)
  }

  for (const [u,d,height] of politicalTerraceShrubs) {
    const bed=politicalTerraceBeds.find(b=>u>b.left && u<b.right && d>b.start && d<b.end)
    const y=Math.max(terrain(...point(u,d)),bed ? politicalTerraceBedTop(bed,terrain)-.065 : 0)
    shrub(batch,u,d,y,height)
  }

  const sculptureU=-16.35,sculptureDepth=13.68
  const sculptureBase=Math.max(terrain(...point(sculptureU,sculptureDepth)),
    politicalTerraceBedTop(politicalTerraceBeds[1],terrain))
  drawTerraceSculpture(batch,sculptureU,sculptureDepth,sculptureBase)

  const [lampU,lampD,height]=politicalTerraceLamp
  const base=terrain(...point(lampU,lampD))+.055
  const pole=(y:number)=>at(lampU,lampD,base+y)
  tube(batch,pole(0),pole(.17),.09,railShadow,.075)
  tube(batch,pole(.12),pole(height),.049,rail,.036)
  tube(batch,pole(height-.12),pole(height+.005),.11,rail,.30,16)
  tube(batch,pole(height+.005),pole(height+.046),.30,trim,.27,16)
}

function shrub(batch:GeometryBatch,u:number,d:number,y:number,height:number) {
  const rings=[[.23,.53],[.49,.63],[.76,.49],[.92,.31],[1,.04]]
  const tips=9
  const anchor=(row:number,sector:number):Vertex=>{
    const [h,r]=rings[row]
    const angle=(sector%tips)*Math.PI*2/tips+row*.24
    const width=height*r*(.88+.18*Math.sin(sector%tips*2.29+row+u*d))
    return at(u+Math.cos(angle)*width,d+Math.sin(angle)*width,y+(h+.04*Math.sin(sector%tips*3.44+row))*height)
  }
  for(let row=1;row<rings.length;row++) {
    for(let sector=0;sector<tips;sector++) {
      const a=anchor(row-1,sector),b=anchor(row-1,sector+1),c=anchor(row,sector+1),e=anchor(row,sector)
      const tint=foliage[(sector*7+row+Math.floor(u*d+500))%foliage.length]
      batch.tri(a,b,e,tint,up,4)
      batch.tri(b,c,e,foliage[(sector+row)%foliage.length],up,4)
    }
  }
}


function drawTerraceSculpture(batch:GeometryBatch,u:number,d:number,base:number) {
  const outline=[
    [-.31,0],[-.24,.59],[-.38,.78],[-.48,1.08],[-.48,2.30],[-.39,2.29],
    [-.34,1.68],[-.27,1.58],[-.08,1.70],[-.035,1.65],[-.22,1.51],[-.26,1.40],
    [-.13,1.30],[.04,1.32],[.02,1.44],[-.025,1.53],[.035,1.56],[.105,1.42],[.18,1.33],
    [.28,1.41],[.32,1.56],[.28,2.11],[.37,2.13],[.45,1.87],[.47,1.56],[.41,1.26],
    [.29,1.04],[.14,.85],[.13,.61],[.22,0],[-.005,0],[-.075,.66],[-.14,.64],[-.17,0],
  ].map(([x,y])=>new Vector2(x,y))
  const cutout=[
    [-.30,1.24],[-.23,1.30],[-.12,1.29],[.04,1.24],[.14,1.16],[.11,1.05],
    [-.015,.97],[-.155,.98],[-.25,1.07],
  ].map(([x,y])=>new Vector2(x,y))
  const vertices=[...outline,...cutout]
  const wallVertex=({x,y}:Vector2,back:number)=>at(u+x*1.02,d+back+.07*x+.025*y,base+y)
  const back:Normal=[-front[0],0,-front[2]]
  for(const [a,b,c] of ShapeUtils.triangulateShape(outline,[cutout])) {
    batch.tri(wallVertex(vertices[a],-.065),wallVertex(vertices[b],-.065),
      wallVertex(vertices[c],-.065),sculptureMetal,front,7)
    batch.tri(wallVertex(vertices[c],.065),wallVertex(vertices[b],.065),
      wallVertex(vertices[a],.065),sculptureEdge,back,7)
  }
  for(const ring of [outline,cutout]) for(const [i,a] of ring.entries()) {
    const b=ring[(i+1)%ring.length]
    const normal:Normal=Math.abs(a.y-b.y)<Math.abs(a.x-b.x) ? up : leftFace
    batch.quad(wallVertex(b,-.065),wallVertex(a,-.065),wallVertex(a,.065),wallVertex(b,.065),
      sculptureEdge,normal,7)
  }
}
