import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { entranceFrame } from './stations'
import type { Geography } from './geo'
import { tube } from './traffic-fixtures'
import { kuCrossingPavers,kuRoadPaint,kuTactileDots,kuTactileGuide } from './ku-street-materials'
import { exit2Point,exit2Rail,exit2Steps,exit2Walks,kuAnamExit2 } from './ku-anam-exit2-layout'

const metal=new Color('#aeb4a9')
const darkMetal=new Color('#555b55')
const glassTint=new Color('#a7c2b8')
const up:Normal=[0,1,0]

// Anam Exit 2 has a single shallow curved canopy that descends to the west.
// The two elevations are intentionally kept distinct from the generic barrel canopy.
export function kuAnamExit2Canopy(batch:GeometryBatch,glazing:GeometryBatch,frame:ReturnType<typeof entranceFrame>) {
  const {local,fx,fz,width}=frame
  const half=width*.5
  const front:Normal=[fx,0,fz]
  const across:Normal=[fz,0,-fx]
  const roof=(v:number)=>.94+1.86*Math.pow((v+kuAnamExit2.depth)/(kuAnamExit2.depth+.46),1.08)
  const cap=.46
  const bays=[-kuAnamExit2.depth,-9.16,-8.09,-6.98,-5.86,-4.69,-3.52,-2.32,-1.11,.03,cap]
  const beam=(a:Vertex,b:Vertex,c:Vertex,d:Vertex,normal:Normal)=>
    batch.quad(a,b,c,d,metal,normal,6)
  for(let i=0;i<bays.length-1;i++) {
    const a=bays[i],b=bays[i+1]
    const near=roof(a),far=roof(b)
    glazing.quad(local(-half-.051,near,a),local(half+.051,near,a),local(half+.051,far,b),local(-half-.051,far,b),
      glassTint,up,13)
    for(const side of [-1,1]) {
      const u=side*half
      const normal:Normal=[side*across[0],0,side*across[2]]
      if (b<=.04) glazing.quad(local(u,.72,a),local(u,.72,b),local(u,far-.05,b),local(u,near-.05,a),
        glassTint,normal,13)
      beam(local(u,near-.083,a),local(u,far-.083,b),local(u,far+.012,b),local(u,near+.012,a),normal)
      beam(local(u-.048,near+.012,a),local(u+.048,near+.012,a),local(u+.048,far+.012,b),local(u-.048,far+.012,b),up)
      beam(local(u,.70,a),local(u,.70,b),local(u,.767,b),local(u,.767,a),normal)
      beam(local(u,.72,a),local(u,.72,a+.043),local(u,roof(a+.043),a+.043),local(u,near,a),normal)
    }
    beam(local(-half-.05,near-.033,a),local(half+.05,near-.033,a),local(half+.05,near+.037,a),local(-half-.05,near+.037,a),front)
  }
  for(const {end,y} of exit2Steps){
    const start=end===exit2Steps[0].end?.269:exit2Steps[0].end
    const h=y-kuAnamExit2.apron,w=half+.08
    const granite=new Color('#b4aaa0')
    batch.quad(local(-w,h,start),local(w,h,start),local(w,h,end),local(-w,h,end),granite,up,8)
    batch.quad(local(-w,h,end),local(w,h,end),local(w,h-.16,end),local(-w,h-.16,end),granite,front,6)
    for(const side of [-1,1]){
      const n:Normal=[side*fz,0,-side*fx]
      batch.quad(local(side*w,h,start),local(side*w,h,end),local(side*w,-.24,end),local(side*w,-.24,start),granite,n,6)
    }
    for(const t of [.034,.065])tube(batch,local(-w,h,end-t),local(w,h,end-t),.009,darkMetal,.009,5)
  }
  const rise=roof(cap)
  beam(local(-half-.08,rise-.147,cap),local(half+.08,rise-.147,cap),local(half+.08,rise+.015,cap),local(-half-.08,rise+.015,cap),front)
  for(const side of [-1,1]) {
    const u=side*half
    beam(local(u-.044,.09,.018),local(u+.044,.09,.018),local(u+.044,roof(.018),.018),local(u-.044,roof(.018),.018),front)
    const normal:Normal=[side*across[0],0,side*across[2]]
    beam(local(u,.10,-.06),local(u,.10,.044),local(u,roof(.044),.044),local(u,roof(-.06),-.06),normal)
    for(let j=0;j<14;j++){
      const v=-j*kuAnamExit2.depth/14,w=v-kuAnamExit2.depth/14+.009
      const outside=u+.121*side
      const granite=new Color(['#a69f95','#aaa69f','#bab4a9','#b1aea6'][j%4])
      batch.quad(local(outside,-.45,v),local(outside,-.45,w),local(outside,.712,w),local(outside,.712,v),granite,normal,6)
    }
    for(const v of bays.slice(0,-1))tube(batch,local(u,.71,v),local(u,roof(v),v),.037,metal,.037,6)
    tube(batch,local(u,.72,.034),local(u,.72,-kuAnamExit2.depth),.047,metal,.047,7)
    // Curved roof bracket at the open mouth.
    const ankle=u-side*.065
    beam(local(ankle,2.03,.014),local(ankle-side*.49,2.68,.014),local(ankle-side*.49,2.73,.014),local(ankle,2.13,.014),front)
  }
  const {postAcross:u,postAlong:v,postHalfWidth:a,postHalfDepth:b,postHeight:h}=kuAnamExit2
  const p=(du:number,dv:number,y:number)=>local(u+du,y===0?-.24:y,v+dv)
  batch.quad(p(-a,b,0),p(a,b,0),p(a,b,h),p(-a,b,h),darkMetal,front,6)
  batch.quad(p(a,-b,0),p(-a,-b,0),p(-a,-b,h),p(a,-b,h),darkMetal,[-fx,0,-fz],6)
  batch.quad(p(a,b,0),p(a,-b,0),p(a,-b,h),p(a,b,h),darkMetal,across,6)
  batch.quad(p(-a,-b,0),p(-a,b,0),p(-a,b,h),p(-a,-b,h),darkMetal,[-fz,0,fx],6)
  batch.quad(p(-a,-b,h),p(a,-b,h),p(a,b,h),p(-a,b,h),metal,up,6)
}

type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void
export function paveAnamExit2(batch:GeometryBatch,geo:Geography,pave:Pave){
  const {curb,lift}=kuAnamExit2
  const stone=new Color('#bab6b0'),joint=new Color('#7a7672'),gold=new Color('#dda839')
  const strip=(a:number,b:number,d:number,e:number,h:number,c:Color,m:number)=>
    pave([exit2Point(a,d),exit2Point(b,d),exit2Point(b,e),exit2Point(a,e)],h,c,m)
  // The terrain clipper preserves the descending stair opening in every strip.
  for(const [start,end] of exit2Walks){
    strip(start,end,curb,4.6,lift,stone,kuCrossingPavers)
    strip(start,end,curb,curb+.24,lift+.009,stone,6)
    strip(start,end,curb-.144,curb,.181,joint,6)
    strip(start,end,curb-.31,curb-.19,.206,gold,kuRoadPaint)
    for(let j=0;j<end-start;j++){
      const a=start+j,b=Math.min(a+1,end)
      const p=(u:number,h:number):Vertex=>{
        const [x,z]=exit2Point(u,curb)
        return [x,geo.meshHeight(x,z)+h,z]
      }
      batch.quad(p(a,.073),p(b,.073),p(b,lift+.01),p(a,lift+.01),stone,[.0195,0,.9998],6)
      strip(a,a+.012,curb,curb+.24,lift+.012,joint,6)
      if(j%9===3)for(let n=0;n<9;n++)strip(a+n*.052,a+n*.052+.03,curb-.148,curb-.018,.192,darkMetal,6)
    }
  }
  strip(1.36,1.66,-1.69,1.69,lift+.013,gold,kuTactileDots)
  strip(-20.27,22.45,2.57,2.87,lift+.012,gold,kuTactileGuide)
  strip(1.36,1.66,1.69,2.57,lift+.012,gold,kuTactileGuide)
  strip(1.21,1.81,2.43,3.03,lift+.018,gold,kuTactileDots)
  strip(22.45,34.92,2.57,2.87,lift+.012,gold,kuTactileGuide)
  strip(42.81,62.57,1.09,1.39,lift+.012,gold,kuTactileGuide)
  const {start,end,d}=exit2Rail
  const v=(u:number,h:number):Vertex=>{
    const [x,z]=exit2Point(u,d)
    return [x,geo.meshHeight(x,z)+lift+h,z]
  }
  for(let j=0;j<=8;j++){
    const u=start+(end-start)*j/8
    tube(batch,v(u,0),v(u,.983),.043,metal,.043,7)
    tube(batch,v(u,0),v(u,.061),.096,darkMetal,.096,9)
    if(j<8)for(const h of [.217,.578,.933])tube(batch,v(u,h),v(u+(end-start)/8,h),.033,metal,.033,8)
  }
}
