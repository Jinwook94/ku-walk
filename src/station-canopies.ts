import { Color } from 'three'
import type { Geography, Point } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Site } from './sadang-landmarks'
import { canopyFront, canopyHead, canopyPortal, canopyRiser, canopySidePlaque, canopySignAlong, canopySignHalfHeight, canopySignHeight, naksExit4, type NaksFlatEntrance } from './station-canopy-specs'
import type { entranceFrame } from './stations'

const steel=new Color('#576264'), portal=new Color('#7b7c76'), lip=new Color('#a0a49e')
const granite=new Color('#363c3c'), paving=new Color('#9a9a91'), tactile=new Color('#c49a39')
const glass=new Color('#607f84'), signCase=new Color('#2b3332'), light=new Color('#e5eee8')
const up:Normal=[0,1,0], down:Normal=[0,-1,0]
const silver=new Color('#9c9f99'), stone8=new Color('#868783'), eightRoof=new Color('#b7b8b0')
const beltShadow=new Color('#4a514e'), pole8=new Color('#464d4c')
const planting8=new Color('#65744d'), leaves8=new Color('#3f5331'), newLeaves8=new Color('#5e7041')
const tiledPlinth=new Color('#9e9b91'), greenGlass=new Color('#5e7773')

export function naksExitFourCanopy(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,point:Point,frame:ReturnType<typeof entranceFrame>,
  pave:(polygon:[number,number][],height:number,color:Color,kind:number)=>void) {
  const {fx,fz,width,local}=frame
  const {front,roof,rear,sill,approachY,postAcross,postAlong,roofDepth}=naksExit4
  const back=-roofDepth, edge=width*.5+.075
  const site=new Site(batch,point[1],point[2],geo.rawHeight(point[1],point[2]),fz,-fx)
  const patch=(left:number,right:number,near:number,far:number):[number,number][]=>[
    site.ground(left,near),site.ground(right,near),site.ground(right,far),site.ground(left,far),
  ]
  pave(patch(-edge-.43,edge+.86,.18,5.37),.173,paving,36)
  pave(patch(-edge+.12,edge-.12,1.12,1.46),.202,tactile,9)
  pave(patch(.04,.37,1.45,3.02),.199,tactile,9)
  pave(patch(.04,edge+.73,3.02,3.36),.199,tactile,9)
  const curve=(v:number)=>rear+(roof-rear)*(1-Math.max(0,(front-v)/(front-back))**2.15)
  for (const s of [-1,1]) {
    const u=s*(edge-.025),a=Math.min(u,s*(edge-.13)),b=Math.max(u,s*(edge-.13))
    site.box(a,b,back,front-.11,-.16,sill,tiledPlinth,21)
    site.box(a-.024,b+.024,back,front-.11,sill-.012,sill+.024,silver)
    const near=s<0 ? front-.19 : front-.16
    site.box(u-.038,u+.038,near-.055,near+.080,sill,roof-.038,silver)
  }
  const panels=10
  for(let i=0;i<panels;i++) {
    const a=back+(front-back)*i/panels,b=back+(front-back)*(i+1)/panels
    const y=curve(a),y1=curve(b)
    const pitch=(y1-y)/(b-a), length=Math.hypot(pitch,1)
    const normal:Normal=[-fx*pitch/length,1/length,-fz*pitch/length]
    glazing.quad(local(-edge+.037,y,a+.009),local(edge-.037,y,a+.009),
      local(edge-.037,y1,b-.009),local(-edge+.037,y1,b-.009),greenGlass,normal,38,0,width,b-a)
    for(const side of [-1,1]) {
      const u=(edge-.031)*side
      const across=site.normal(side,0)
      glazing.quad(local(u,sill+.026,a+.018),local(u,sill+.026,b-.019),
        local(u,y1-.065,b-.019),local(u,y-.065,a+.018),greenGlass,across,38,0,b-a,y1-sill)
      batch.quad(local(u,y-.066,a),local(u,y1-.066,b),
        local(u,y1+.039,b),local(u,y+.039,a),silver,across,21,0,b-a,.105)
      site.box(u-.018,u+.018,a-.019,a+.019,sill+.022,y-.053,steel)
    }
    site.box(-edge+.017,edge-.017,a-.022,a+.029,y-.041,y+.016,silver)
  }
  site.box(-edge,edge,back-.026,back+.07,-.18,sill,tiledPlinth,21)
  glazing.quad(local(edge-.026,sill,back),local(-edge+.026,sill,back),
    local(-edge+.026,rear-.04,back),local(edge-.026,rear-.04,back),greenGlass,site.normal(0,-1),38)
  site.box(-edge,edge,front-.080,front+.027,roof-.137,roof+.028,silver,21)
  site.box(-1.29,1.29,front-.13,front-.061,2.35,2.73,signCase)
  site.box(-edge+.155,edge-.155,-.38,front+.13,-.06,approachY,paving,21)
  site.square(-edge+.21,edge-.21,.15,.44,approachY+.006,tactile,9)
  for(const [l,r] of [[-1.33,-.10],[.10,1.33]]) {
    site.face(local(l,approachY-.55,-.36),local(r,approachY-.55,-.36),
      local(r,-5.5,back),local(l,-5.5,back),beltShadow,up)
  }
  site.box(postAcross-.17,postAcross+.17,postAlong-.12,postAlong+.12,-.055,2.71,pole8,21)
  for(let i=0;i<8;i++) {
    const bar=postAcross+(i-3.5)*.036
    site.front(bar-.005,bar+.005,postAlong-.123,.176,.865,steel)
  }
  pave(patch(-edge-.49,-edge-.045,back-.18,.55),.189,planting8,10)
  pave(patch(-edge-.87,-edge-.29,2.92,5.28),.189,planting8,10)
}

export function naksFlatCanopy(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,point:Point,frame:ReturnType<typeof entranceFrame>,spec:NaksFlatEntrance,
  pave:(polygon:[number,number][],height:number,color:Color,kind:number)=>void) {
  const {fx,fz,width,local}=frame
  const {front,roof,sill,approachY,postAcross,postAlong,roofDepth,raisedThreshold,lane,beltWidth}=spec
  const back=-roofDepth, edge=width*.5+.075
  const site=new Site(batch,point[1],point[2],geo.rawHeight(point[1],point[2]),fz,-fx)
  const ground=(l:number,r:number,a:number,b:number):[number,number][]=>[
    site.ground(l,a), site.ground(r,a), site.ground(r,b), site.ground(l,b),
  ]
  if(raisedThreshold) {
    pave(ground(-edge-.43,edge+.52,front+.08,4.38),.196,paving,36)
    pave(ground(-edge+.18,edge-.12,front+.39,front+.72),.214,tactile,9)
    pave(ground(-edge+.20,-edge+.53,front+.72,4.21),.214,tactile,9)
    pave(ground(edge-.04,edge+.42,back+.16,front-.04),.208,planting8,10)
    site.box(-edge+.075,edge-.058,-.34,front+.38,-.13,approachY,paving,21)
    site.box(-edge+.072,edge-.052,front+.38,front+.68,-.13,approachY-.13,paving,21)
    site.square(-edge+.22,edge-.22,.10,.38,approachY+.008,tactile,9)
    for(const u of [-edge+.22,edge-.22]) {
      for(const v of [front+.23,front-.40]) site.box(u-.022,u+.022,v-.025,v+.025,approachY,approachY+.89,silver)
      site.box(u-.025,u+.025,front-.43,front+.26,approachY+.86,approachY+.904,silver)
    }
    site.box(edge-.61,edge-.166,front-.408,front-.347,1.938,2.48,signCase)
  } else {
    pave(ground(-edge-.42,edge+.96,.09,3.85),.211,paving,36)
    pave(ground(-edge+.14,edge-.14,1.36,1.69),.232,tactile,9)
    pave(ground(-edge+.21,-edge+.56,1.69,3.68),.232,tactile,9)
  }
  if(!raisedThreshold) for (const [a,b] of [[-15.4,-9.66],[4.45,11.4]]) {
    pave(ground(-3.05,-2.28,a,b),.227,planting8,10)
    const profile=[[-.37,.23],[-.28,.51],[-.14,.66],[.09,.70],[.26,.57],[.36,.23]]
    const row=(v:number,scale:number):Vertex[]=>profile.map(([u,y])=>{
      const [x,z]=site.ground(-2.67+u,v)
      const irregularity=(.055*Math.sin(v*13.0+u*19.0)+.044*Math.sin(v*21.0-u*13.0))*scale
      return [x,geo.meshHeight(x,z)+.23+(y-.23+irregularity)*scale,z]
    })
    let prior=row(a,0)
    for(let v=a+.42;v<=b+.42;v+=.42) {
      const next=row(Math.min(v,b),v>=b ? 0 : 1)
      for(let i=1;i<profile.length;i++) {
        const [u,y]=profile[i-1], [r,h]=profile[i]
        const length=Math.hypot(r-u,h-y)
        const nx=(y-h)/length,ny=(r-u)/length
        batch.quad(prior[i-1],prior[i],next[i],next[i-1],
          ny>.58 ? newLeaves8 : leaves8,[nx*fz,ny,-nx*fx],28)
      }
      prior=next
    }
  }
  if(!raisedThreshold) pave(ground(-edge-.25,-edge+.012,back+.18,front-.44),.205,planting8,10)
  site.box(-edge,edge,back-.031,front+.16,roof-(raisedThreshold ? .23 : .148),roof,eightRoof,21)
  for (const s of [-1,1]) {
    const a=s<0 ? -edge : edge-.24,b=a+.24
    const u=s*(edge-.027)
    const normal=site.normal(s,0)
    site.box(a,b,front-.36,front+.035,-.18,roof-.051,silver,21)
    site.box(a,b,back,front-.35,-.29,sill,stone8,21)
    site.box(a-.012,b+.012,back,front-.35,sill,sill+.039,silver)
    const paneTop=roof-(raisedThreshold ? .238 : .16)
    const panes=7
    const paneLength=(front-.35-back)/panes
    for(let i=0;i<panes;i++) {
      const near=front-.35-paneLength*i,far=near-paneLength
      glazing.quad(local(u,sill+.045,near-.012),local(u,sill+.045,far+.012),
        local(u,paneTop,far+.012),local(u,paneTop,near-.012),glass,normal,38,0,paneLength,roof-sill)
      site.box(u-.013,u+.013,far-.021,far+.019,sill+.039,paneTop+.040,silver)
      if(raisedThreshold) {
        site.front(a+.025,b-.025,far+.02,.13,sill-.025,steel)
        site.box(u-.019,u+.019,far+.013,near-.012,sill+.49,sill+.519,silver)
      }
    }
  }
  site.box(-edge,edge,back-.028,back+.09,-.30,sill,stone8,21)
  glazing.quad(local(edge-.055,sill,back),local(-edge+.055,sill,back),
    local(-edge+.055,roof-.16,back),local(edge-.055,roof-.16,back),glass,site.normal(0,-1),38)
  site.box(-.027,.027,back-.036,back+.056,sill,roof-.14,silver)
  if(!raisedThreshold) {
    site.box(-edge+.18,edge-.18,-.38,front+.07,-.048,approachY,paving,21)
    site.square(-edge+.23,edge-.23,.07,.36,approachY+.006,tactile,9)
  }
  for(const v of [-.62,-2.68,-4.74,-6.82]) {
    const bar=roof-(raisedThreshold ? .28 : .194)
    site.box(-edge+.09,edge-.09,v-.027,v+.027,bar,bar+.047,silver)
    site.face(local(-.39,bar-.002,v-.052),local(.39,bar-.002,v-.052),
      local(.39,bar-.002,v+.033),local(-.39,bar-.002,v+.033),light,down,14)
  }
  // Low-detail trusses cover the opening from a street-only render.
  for (const side of [-1,1]) {
    const l=side*lane-beltWidth*.5,r=side*lane+beltWidth*.5
    site.face(local(l,approachY-.43,-.25),local(r,approachY-.43,-.25),
      local(r,-5.9,back),local(l,-5.9,back),beltShadow,up,6)
  }
  const u=postAcross,v=postAlong
  site.box(u-.181,u+.181,v-.131,v+.131,-.06,2.69,pole8,21)
  for(let i=0;i<8;i++) {
    const bar=u+(i-3.5)*.039
    site.front(bar-.005,bar+.005,v-.133,.19,.87,steel)
  }
}

export function stationCanopy(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,point:Point,frame:ReturnType<typeof entranceFrame>) {
  const {standard,local,depth,fx,fz,width}=frame
  if (!standard || depth===undefined) return
  const base=geo.rawHeight(point[1],point[2])
  const site=new Site(batch,point[1],point[2],base,fz,-fx)
  const edge=standard.width*.5
  const back=-depth, inner=width*.5
  const eave=(v:number)=>standard.rearHeight+(canopyHead-standard.rearHeight)*(v-back)/(canopyFront-back)
  const l=canopyFront-canopyPortal
  const rail=standard.sill+.022
  const outward:Normal=[fx,0,fz]
  const slope=(canopyHead-standard.rearHeight)/(canopyFront-back)
  const normalLength=Math.hypot(1,slope)
  const pitch:Normal=[-fx*slope/normalLength,1/normalLength,-fz*slope/normalLength]
  const roof=(a:number,b:number,near:number,far:number,lift:number,tint:Color,kind:number) => {
    const surface = kind===38 ? glazing : batch
    surface.quad(local(a,eave(near)+lift,near),local(b,eave(near)+lift,near),
      local(b,eave(far)+lift,far),local(a,eave(far)+lift,far),tint,pitch,kind,0,b-a,near-far)
  }
  // The folded portal surrounds the opening on three sides and overhangs the first bay.
  for (const side of [-1,1]) {
    const a=side<0 ? -edge : edge-.198, b=side<0 ? -edge+.198 : edge
    site.box(a,b,l,canopyFront,-.18,canopyHead-.15,portal)
    site.box(a+.032,b-.028,l-.062,l+.035,-.19,3.50,steel)
    site.box(a,b,canopyFront-.024,canopyFront+.018,3.61,canopyHead-.013,lip)
  }
  site.box(-edge,edge,l,canopyFront,3.57,canopyHead,portal)
  site.box(-edge+.023,edge-.023,l-.025,canopyFront,3.552,3.579,lip)
  const signHalf=edge-.177
  site.box(-signHalf,signHalf,canopySignAlong-.27,canopySignAlong+.025,
    canopySignHeight-canopySignHalfHeight-.015,canopySignHeight+canopySignHalfHeight+.015,signCase)
  batch.quad(local(-.29,3.54,canopyFront-.385),local(.29,3.54,canopyFront-.385),
    local(.29,3.54,canopyFront-.46),local(-.29,3.54,canopyFront-.46),light,down,14)

  const joints=[l]
  for(const bay of standard.bays) joints.push(joints[joints.length-1]-bay)
  for(const side of [-1,1]) {
    const glassU=(edge-.066)*side, frameU=(edge-.071)*side
    const across:Normal=[fz*side,0,-fx*side]
    const a=Math.min(inner*side,glassU), b=Math.max(inner*side,glassU)
    // A black stone base carries the side panes. Its plinth follows the sidewalk.
    site.box(a,b,back,l,-.28,standard.sill,granite,21)
    site.box(a-.008,b+.008,back,l,standard.sill,rail,lip)
    for (let i=1;i<joints.length;i++) {
      const near=joints[i-1],far=joints[i]
      const top=eave(near)-.09,bottom=eave(far)-.09
      glazing.quad(local(glassU,rail,near-.019),local(glassU,rail,far+.019),
        local(glassU,bottom,far+.019),local(glassU,top,near-.019),glass,across,38,0,near-far,top-rail)
      site.box(frameU-.027,frameU+.027,far-.023,far+.023,rail,bottom+.051,steel)
      const a0=local(frameU,eave(near)-.107,near), b0=local(frameU,eave(far)-.107,far)
      batch.quad(a0,b0,local(frameU,eave(far)+.018,far),local(frameU,eave(near)+.018,near),steel,across,6)
      site.box(a,b,far-.010,far+.009,.032,standard.sill-.042,steel)
    }
    site.box(a-.013,b+.010,l-.055,l+.015,rail,eave(l)-.065,steel)
  }
  const plaque=canopySidePlaque(standard)
  for(const side of [-1,1]) {
    const u=plaque.across*side
    site.box(u-.014,u+.014,plaque.far,plaque.near,plaque.low,plaque.high,signCase)
  }
  for(let i=1;i<joints.length;i++) {
    const near=joints[i-1],far=joints[i]
    roof(-edge+.064,-.021,near-.025,far+.025,-.033,glass,38)
    roof(.021,edge-.064,near-.025,far+.025,-.033,glass,38)
    roof(-edge+.028,edge-.028,far+.040,far-.032,.009,steel,6)
    const y=eave(far)-.047
    site.box(-edge+.063,edge-.063,far-.033,far+.039,y-.078,y,steel)
  }
  roof(-.036,.036,l,back,.004,steel,6)
  for(const side of [-1,1]) {
    const a=Math.min(edge*side,(edge-.075)*side),b=Math.max(edge*side,(edge-.075)*side)
    roof(a,b,l,back,.019,lip,6)
  }
  site.box(-edge+.021,edge-.021,back-.026,back+.079,-.25,rail,granite,21)
  for (const [u0,u1] of [[-edge+.077,-.023],[.023,edge-.077]]) {
    glazing.quad(local(u0,rail,back),local(u1,rail,back),local(u1,eave(back)-.062,back),
      local(u0,eave(back)-.062,back),glass,[-fx,0,-fz],38)
  }
  site.box(-.028,.028,back-.022,back+.036,rail,standard.rearHeight-.069,steel)
  if (standard.rearVents) {
    const high=standard.rearHeight-.105, low=high-.38
    for (const [a,b] of [[-edge+.083,-.044],[.044,edge-.083]]) {
      site.box(a,b,back-.045,back+.026,low,high,steel)
      site.box(a+.028,b-.028,back-.049,back-.045,low+.034,high-.029,signCase)
      for (let y=low+.064; y<high-.047; y+=.047) {
        site.box(a+.029,b-.029,back-.060,back-.049,y,y+.014,lip)
      }
      site.box(a,b,back-.061,back-.048,low,low+.028,lip)
      site.box(a,b,back-.061,back-.048,high-.025,high,lip)
    }
  }

  const topStep=standard.steps*canopyRiser
  site.box(-inner,inner,-.007,canopyFront+.12,-.18,canopyRiser,paving,20)
  if(standard.steps===2) site.box(-inner,inner,-.007,canopyFront-.30,canopyRiser,topStep,paving,20)
  site.square(-inner+.09,inner-.09,.12,.38,topStep+.004,tactile,9)
  batch.quad(local(-inner+.12,.166,canopyFront+.042),local(inner-.12,.166,canopyFront+.042),
    local(inner-.12,.166,canopyFront+.068),local(-inner+.12,.166,canopyFront+.068),steel,up,5)
  for(const side of [-1,1]) {
    const u=side*(inner-.085)
    site.box(u-.027,u+.027,.6,1.28,topStep+.74,topStep+.785,lip)
    site.box(u-.027,u+.027,1.22,1.27,topStep+.17,topStep+.75,lip)
  }
  const markHalf=standard.sill+.085
  for(const v of [l-.93,back+.70]) {
    const y=eave(v)-.08
    site.box(-.52,.52,v-.035,v+.035,y-.07,y,steel)
    batch.quad(local(-.48,y-.072,v-.027),local(.48,y-.072,v-.027),
      local(.48,y-.072,v+.027),local(-.48,y-.072,v+.027),light,down,14)
  }
  batch.quad(local(-edge+.14,markHalf,canopyFront+.02),local(-edge+.24,markHalf,canopyFront+.02),
    local(-edge+.24,markHalf+.13,canopyFront+.02),local(-edge+.14,markHalf+.13,canopyFront+.02),lip,outward,6)
}
