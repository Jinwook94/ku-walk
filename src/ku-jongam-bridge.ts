import { Color, ShapeUtils, Vector2 } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuJongamRoadHeight } from './ku-road-elevations'
import { kuBridgeConcrete, kuRoadPaint } from './ku-street-materials'
import {
  jongamBridgeAxis, jongamBridgeBarrier, jongamBridgeCurb, jongamBridgeOuter,
  jongamBridgeRail, jongamBridgeWalkLift, jongamBridgeWalks,
} from './ku-jongam-bridge-layout'

const curb = new Color('#aaa397')
const fascia = new Color('#8b8980')
const walk = new Color('#53665d')
const joints = new Color('#383e3f')
const jointMetal = new Color('#999b97')
const innerRail = new Color('#7c9290')
const innerPost = new Color('#969d95')
const topRail = new Color('#a0aaa8')
const balusters = new Color('#a9acab')
const handrail = new Color('#9d8072')
const reflector = new Color('#e2ce40')
const yellow = new Color('#d0a52e')
const white = new Color('#cfcec2')
const up: Normal = [0,1,0]
const paintHeight=.105

function point(x:number,cross:number,lift:number):Vertex {
  return [x,kuJongamRoadHeight(x)+lift,jongamBridgeAxis(x)+cross]
}

function strip(batch:GeometryBatch,a:number,b:number,left:number,right:number,lift:number,tint:Color,kind:number) {
  batch.quad(point(a,left,lift),point(b,left,lift),point(b,right,lift),point(a,right,lift),
    tint,up,kind)
}

function beam(batch:GeometryBatch,a:number,b:number,cross:number,depth:number,bottom:number,top:number,tint:Color,kind=6) {
  const near=cross-depth*.5,far=cross+depth*.5
  batch.quad(point(a,near,bottom),point(b,near,bottom),point(b,near,top),point(a,near,top),
    tint,[0,0,-1],kind)
  batch.quad(point(a,far,bottom),point(b,far,bottom),point(b,far,top),point(a,far,top),
    tint,[0,0,1],kind)
  strip(batch,a,b,near,far,top,tint,kind)
  batch.quad(point(a,near,bottom),point(b,near,bottom),point(b,far,bottom),point(a,far,bottom),
    tint,[0,-1,0],kind)
  for (const [x,normal] of [[a,[-1,0,0]],[b,[1,0,0]]] as const) {
    batch.quad(point(x,near,bottom),point(x,far,bottom),point(x,far,top),point(x,near,top),
      tint,[...normal],kind)
  }
}

function sidewalk(batch:GeometryBatch,{side,start,end,innerStart,innerEnd}:typeof jongamBridgeWalks[number]) {
  const inner=side*jongamBridgeCurb,outer=side*jongamBridgeOuter
  const [left,right]=side<0 ? [outer,inner] : [inner,outer]
  beam(batch,start,end,(inner+outer)*.5,right-left,-.64,.177,fascia,kuBridgeConcrete)
  strip(batch,start,end,left+.18,right-.18,jongamBridgeWalkLift,walk,4)
  beam(batch,start,end,inner+side*.09,.18,.06,jongamBridgeWalkLift,curb)
  beam(batch,start,end,outer-side*.13,.26,.16,.315,curb)

  const roadRail=side*jongamBridgeBarrier
  for (let x=innerStart+.22;x<innerEnd-.13;x+=2.05) {
    beam(batch,x-.105,x+.105,roadRail,.30,.13,.20,innerPost)
    beam(batch,x-.048,x+.048,roadRail,.132,.18,.91,innerPost)
  }
  for (const lift of [.315,.53,.744]) {
    beam(batch,innerStart,innerEnd,roadRail-side*.064,.102,lift,lift+.104,innerRail)
  }
  tube(batch,point(innerStart,roadRail,.883),point(innerEnd,roadRail,.883),.038,topRail,.038,8)
  for (const x of [innerStart+.145,innerEnd-.145]) {
    beam(batch,x-.135,x+.135,roadRail,.22,.292,.904,innerPost)
    for (const y of [.37,.57,.77]) {
      strip(batch,x-.09,x+.09,roadRail-.10,roadRail+.10,y+.07,reflector,6)
    }
  }

  const riverRail=side*jongamBridgeRail
  beam(batch,start,end,riverRail,.085,.42,.46,balusters)
  beam(batch,start,end,riverRail,.079,1.372,1.445,handrail)
  for (let x=start+.14;x<end;x+=.147) {
    beam(batch,x-.015,x+.015,riverRail,.028,.435,1.395,balusters)
  }
  for (let x=start+.15;x<end;x+=2.02) {
    beam(batch,x-.038,x+.038,riverRail,.068,.27,1.398,topRail)
  }
}

// Flattened numeral outlines as seen in the two westbound lanes.
const five = [[.40,1.34],[-.33,1.34],[-.42,.05],[.16,.05],[.25,-.28],[.25,-.76],
  [.17,-1.05],[-.15,-1.05],[-.24,-.86],[-.43,-.86],[-.30,-1.33],[.31,-1.33],
  [.44,-.92],[.44,-.11],[.32,.32],[-.19,.32],[-.15,1.04],[.40,1.04]] as const
const zeroOuter = [[-.28,1.34],[.29,1.34],[.43,.97],[.43,-.95],[.29,-1.33],
  [-.28,-1.33],[-.43,-.95],[-.43,.97]] as const
const zeroInner = [[-.14,1.02],[.14,1.02],[.23,.83],[.23,-.80],[.14,-1.01],
  [-.14,-1.01],[-.23,-.80],[-.23,.83]] as const

const fiveFaces=ShapeUtils.triangulateShape(five.map(([u,v])=>new Vector2(u,v)),[])

function drawSpeedLimit(batch:GeometryBatch,x:number,lane:number) {
  const p=([u,v]:readonly [number,number],offset:number) => point(x-v,lane-u+offset,paintHeight)
  for (const [a,b,c] of fiveFaces) {
    batch.tri(p(five[a],.46),p(five[b],.46),p(five[c],.46),white,up,kuRoadPaint)
  }
  for (let i=0;i<zeroOuter.length;i++) {
    const j=(i+1)%zeroOuter.length
    batch.quad(p(zeroOuter[i],-.51),p(zeroOuter[j],-.51),p(zeroInner[j],-.51),p(zeroInner[i],-.51),
      white,up,kuRoadPaint)
  }
}

function trafficPaint(batch:GeometryBatch) {
  const start=264.3,end=328.29
  // The hatched island ends at the first in-span joint. Double yellow
  // continues east; both transitions are visible from camera x=281.2 and 286.2.
  const median = [[start,-.18,.17],[267.6,-.50,.82],[269.1,-.52,1.76],
    [281.2,-.40,1.78],[283.3,-.26,.96],[285.2,-.16,.15],[end,-.16,.15]] as const
  for (const edge of [1,2] as const) {
    for (let i=1;i<median.length;i++) {
      const a=median[i-1],b=median[i]
      batch.quad(point(a[0],a[edge]-.071,paintHeight),point(b[0],b[edge]-.071,paintHeight),
        point(b[0],b[edge]+.071,paintHeight),point(a[0],a[edge]+.071,paintHeight),yellow,up,kuRoadPaint)
    }
  }
  for (const side of [-1,1]) {
    for (let x=start+1.4;x<end;x+=6.8) {
      strip(batch,x,Math.min(x+3,end),side*4.42-.072,side*4.42+.072,paintHeight,white,kuRoadPaint)
    }
    strip(batch,start,end,side*7.81-.069,side*7.81+.069,paintHeight,yellow,kuRoadPaint)
  }
  for (let x=269.2;x<282.1;x+=1.84) {
    batch.quad(point(x,-.43,paintHeight),point(x+.145,-.43,paintHeight),
      point(x+.93,1.75,paintHeight),point(x+.785,1.75,paintHeight),yellow,up,kuRoadPaint)
  }

  // Registered from the September 2026 road-level views. The pale seat
  // carries a narrow dark slot that runs through both traffic directions.
  for (const x of [269.9,285.8]) {
    strip(batch,x-.21,x+.21,-7.95,7.95,.112,jointMetal,6)
    strip(batch,x-.024,x+.025,-7.95,7.95,.115,joints,6)
  }
  for (const [x,cross,direction] of [[277.3,-2.73,-1],[277.3,-5.93,-1],[293.4,2.98,1],[293.4,6.06,1]]) {
    const head=x+direction*1.21,tip=x+direction*2.36
    strip(batch,Math.min(x,head),Math.max(x,head),cross-.107,cross+.107,paintHeight,white,kuRoadPaint)
    batch.tri(point(head,cross-.37,paintHeight),point(head,cross+.37,paintHeight),
      point(tip,cross,paintHeight),white,up,kuRoadPaint)
  }
  for (const lane of [-2.64,-5.92]) drawSpeedLimit(batch,291.9,lane)
}

export function drawJongamBridge(batch:GeometryBatch) {
  for (const section of jongamBridgeWalks) sidewalk(batch,section)
  trafficPaint(batch)
}
