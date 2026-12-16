import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { drawClippedCrown, drawClippedEvergreen } from './ku-library-walk'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { kuSidewalkPavers } from './ku-street-materials'
import {
  newLawFlights, newLawMarker, newLawMarkerPose, newLawRailFoot, newLawStairDatum, newLawStairEnd, newLawStairHalf,
  newLawStairPoint, newLawStepRise, newLawUpperWalkY, newLawWalkEnd,
} from './ku-new-law-stairs-layout'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,pigment:Color,kind:number)=>void

const granite = new Color('#a4a294')
const nose = new Color('#b8b5a5')
const grout = new Color('#636055')
const riser = new Color('#777568')
const steel = new Color('#aeb4b5')
const pavers = new Color('#9b9c9a')
const mulch = new Color('#514935')
const stoneSign = new Color('#d5d4c8')
const up:Normal = [0,1,0]

export function drawNewLawStairs(batch:GeometryBatch,geo:Geography,pave:Pave,sign:number) {
  const ground = (x:number,z:number)=>geo.meshHeight(x,z)
  const base = newLawStairDatum(ground)
  const world = (u:number,d:number,y:number):Vertex => {
    const [x,z]=newLawStairPoint(u,d)
    return [x,y,z]
  }
  const [x,z]=newLawStairPoint(0,0),[fx,fz]=newLawStairPoint(0,1)
  const outward:Normal = [x-fx,0,z-fz]
  const frame = new Wall(batch,world(0,0,base),world(1,0,base),outward,7)
  const half = newLawStairHalf
  const pad = (l:number,r:number,a:number,b:number) =>
    [newLawStairPoint(l,a),newLawStairPoint(r,a),newLawStairPoint(r,b),newLawStairPoint(l,b)]
  // The approach already paves the full sidewalk. Keep the beds behind it.
  pave(pad(half+.31,7.8,2.28,9.6),.18,mulch,6)
  pave(pad(-6.2,-half-.31,2.28,9.6),.18,mulch,6)

  const course = (near:number,far:number,y:number,stair=false) => {
    frame.fixture(-half,half,-.77,y,-far,-near,granite,21,1)
    if (stair) {
      frame.surface(-half,half,y-.145,y-.038,riser,-near+.003,21,1)
      frame.surface(-half,half,y-.038,y,nose,-near+.004,6)
      for (let u=-half+.79;u<half;u+=.91) frame.deck(u-.007,u+.007,y+.003,-far,-near,grout,6)
    }
  }

  course(newLawRailFoot,newLawFlights[0].start,0)
  for (const [i,flight] of newLawFlights.entries()) {
    const tread = (flight.end-flight.start)/flight.count
    for (let step=0;step<flight.count;step++) {
      const near=flight.start+step*tread,far=near+tread
      course(near,far,newLawStepRise((near+far)*.5),true)
    }
    course(flight.end,newLawFlights[i+1]?.start ?? newLawStairEnd,newLawStepRise(flight.end))
  }

  const walk = (u:number,d:number)=>world(u,d,newLawUpperWalkY(u,d,ground))
  for (let near=newLawStairEnd; near<newLawWalkEnd;near+=.85) {
    const far=Math.min(newLawWalkEnd,near+.85)
    batch.quad(walk(-half,near),walk(half,near),walk(half,far),walk(-half,far),pavers,up,kuSidewalkPavers)
  }

  const railProfile = [newLawRailFoot,newLawFlights[0].start,newLawFlights[0].end,newLawFlights[1].start,
    newLawFlights[1].end,newLawStairEnd,13.02]
  const railY = (d:number) => d<=newLawStairEnd ? base+newLawStepRise(d) : newLawUpperWalkY(0,d,ground)
  for (const side of [-1,1]) {
    const edge=side*half, outer=edge+side*.31
    const low=Math.min(edge,outer),high=Math.max(edge,outer)
    const sideNormal:Normal = [side*outward[2],0,-side*outward[0]]
    frame.fixture(low,high,-.13,.13,-newLawRailFoot-.34,-newLawRailFoot,granite,21,1)
    for (let i=1;i<railProfile.length;i++) {
      const a=railProfile[i-1],b=railProfile[i],y=railY(a),top=railY(b)
      for (const level of [.33,.57,.83]) {
        tube(batch,world(edge,a,y+level),world(edge,b,top+level),level===.83 ? .026 : .017,steel,.022,8)
      }
      batch.quad(world(low,a,y+.095),world(high,a,y+.095),world(high,b,top+.095),world(low,b,top+.095),nose,up,21,1)
      batch.quad(world(edge,a,y-.11),world(edge,b,top-.11),world(edge,b,top+.095),world(edge,a,y+.095),granite,sideNormal,21,1)
      const stoneBottomA=Math.min(ground(...newLawStairPoint(outer,a))-.19,y-.32)
      const stoneBottomB=Math.min(ground(...newLawStairPoint(outer,b))-.19,top-.32)
      batch.quad(world(outer,a,stoneBottomA),world(outer,b,stoneBottomB),world(outer,b,top+.095),
        world(outer,a,y+.095),granite,[-sideNormal[0],0,-sideNormal[2]],21,1)
      const posts=Math.ceil((b-a)/1.45)
      for (let j=0;j<posts;j++) {
        const t=j/posts,d=a+t*(b-a),start=y+t*(top-y)
        tube(batch,world(edge,d,start+.09),world(edge,d,start+.85),.025,steel,.025,8)
      }
    }
    tube(batch,world(edge,13.02,railY(13.02)+.09),world(edge,13.02,railY(13.02)+.85),.025,steel,.025,8)
  }

  // 7MqjOmz01aCwWAq4QWi9FQ, looking across the barrier. The bed rises
  // with the first flight, with a much lower planting under the pines.
  const rock = new Color('#635f50'), trunk = new Color('#554434')
  const bed=(u:number,d:number,h:number)=>world(u,d,Math.max(ground(...newLawStairPoint(u,d)),railY(d)-.26)+h)
  for (let i=0;i<9;i++) {
    const u=2.69+i*.66
    const level=bed(u,2.13,0)[1]-base
    frame.round(u,-2.19,level-.22,level+.26+.09*Math.sin(i*3.77),.44,.31,rock,grout,21)
    drawClippedCrown(batch,bed(u+.25,2.95,1.04+.14*Math.sin(i*1.69)),.91,1.01+.13*Math.cos(i*2.7),i+11)
    drawClippedCrown(batch,bed(u+.29,4.00,1.32+.19*Math.cos(i*2.4)),1.03,1.20,i+22)
  }
  for(let i=0;i<7;i++) {
    const d=3.44+i*1.14
    drawClippedCrown(batch,bed(3.28,d,.89),.96,1.06+.21*Math.sin(i*4.4),i+40)
    drawClippedCrown(batch,bed(-3.08,d+.6,.63),.78,.66+.17*Math.cos(i*2.89),i+49)
  }
  drawClippedEvergreen(batch,bed(4.32,3.54,0),5.11,1.02,37)
  drawClippedEvergreen(batch,bed(6.31,4.22,0),4.90,1.13,39)
  for (const [i,u] of [-4.89,-6.53].entries()) {
    const d=3.51+i*1.82
    const root=bed(u,d,-.10)
    const axis=(h:number)=>world(u+.09*h,d+.08*h,root[1]+h)
    tube(batch,root,axis(4.73),.145,trunk,.06,8)
    for(let j=0;j<9;j++) {
      const h=2.41+j*.31, a=j*2.4+i, r=1.44-j*.10
      const tip=world(u+r*Math.cos(a),d+r*Math.sin(a),root[1]+h)
      tube(batch,axis(h-.68),tip,.06,trunk,.018,6)
      drawClippedCrown(batch,tip,1.28-j*.035,.56+.11*Math.cos(j),j+i*11)
    }
  }

  const {u:middle,d,width}=newLawMarker
  const signDepth=-d
  const signLeft=middle-width/2,signRight=middle+width/2
  const signY=newLawMarkerPose(ground).centerY-base
  frame.fixture(signLeft+.13,signRight-.13,signY-1.48,signY-.43,signDepth-.29,signDepth-.08,rock,21,1)
  for(let i=0;i<5;i++) drawClippedCrown(batch,bed(-2.83-i*.48,2.56,.23),.46,.31,61+i)
  frame.fixture(signLeft,signRight,signY-.5,signY+.39,signDepth-.2,signDepth,stoneSign,21,1)
  frame.surface(middle-.148,middle+.148,signY+.089,signY+.39,new Color('#742536'),signDepth+.007,6)
  frame.signFace(sign,1.65,.455,middle,signY-.158,signDepth+.012)

}
