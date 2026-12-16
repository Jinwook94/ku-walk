import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'
import { drawFutureSunken } from './ku-future-sunken'
import { Wall } from './gwanak-facades'
import { futureApronHeight, futureGlass, futurePlazaFloor, futurePlazaPoint, futurePlazaWidth, futureRoofHeight, futureStairBase,
  futureStairRun, futureSteps } from './ku-future-front-layout'

const stone=new Color('#b4afa7'),cut=new Color('#cbc6ba'),cap=new Color('#d6d1c8')
const frame=new Color('#34373b'),blue=new Color('#40536a')
const glass=new Color('#66828a'),doorPane=new Color('#273236'),aluminium=new Color('#838b8d')
const basalt=new Color('#727476'),soffit=new Color('#575b5b'),stepStone=new Color('#b2a99e')
const rough=9.35

const reveal=new Color('#837e74'),inset=new Color('#a29c92'),shade=new Color('#625c54')
const orielEdges=[[23.25,0],[24.12,1.22],[28.08,1.22],[28.95,0]] as const

// Each opening has a recessed sash and a splayed stone reveal around the pointed head.
function lancet(face:Wall,left:number,right:number) {
  const u=(left+right)/2,half=(right-left)*.338
  const base=5.57,spring=11.33,peak=11.94
  const l=u-half,r=u+half
  face.surface(left,l-.066,base,spring,cut,0,21)
  face.surface(r+.066,right,base,spring,cut,0,21)
  face.fixture(l-.066,l,base,spring,-.105,.014,cap,21)
  face.fixture(r,r+.066,base,spring,-.105,.014,cap,21)
  face.surface(l,r,base,spring,blue,-.101,22,1.65)
  for(const x of [l,r-.039]) face.surface(x,x+.039,base,spring,reveal,-.01,21)
  face.fixture(l-.055,r+.055,base-.055,base-.009,-.02,.065,cap,21)
  face.deck(l,r,base,-.105,.042,cap,21)
  face.surface(l,r,base,base+.053,frame,-.087,6)
  const crown=(t:number)=>spring+(peak-spring)*(1-Math.abs(t)**1.42)**.64
  for(let i=0;i<12;i++) {
    const t=i/6-1,a=u+t*half,b=u+(t+1/6)*half
    const h=crown(t),k=crown(t+1/6)
    face.face([[a,spring],[b,spring],[b,k],[a,h]],-.101,blue,22,1.65)
    face.face([[a,h-.064],[b,k-.064],[b,k+.064],[a,h+.064]],-.075,frame)
    face.face([[a,h-.024],[b,k-.024],[b,k+.033],[a,h+.033]],-.011,reveal,21)
    face.face([[a,h],[b,k],[b,12.27],[a,12.27]],0,cut,21)
    face.face([[a,h],[b,k],[b,k+.055],[a,h+.055]],.012,cap,21)
  }
  face.surface(left,l,spring,12.27,cut,0,21)
  face.surface(r,right,spring,12.27,cut,0,21)
  face.surface(u-.023,u+.023,base,peak,frame,-.065,6)
  for(let i=1;i<=11;i++) {
    const h=base+i*(spring-base)/11
    face.surface(l,r,h,h+.049,frame,-.068,6)
  }
}

// Three forward lights and one on each return. Wall.segment expects the
// opposite winding to the south-west elevation's increasing station values.
function drawOriel(wall:Wall,top:number,batch:GeometryBatch,floor:number) {
  for(let i=1;i<orielEdges.length;i++) {
    const face=wall.segment(orielEdges[i],orielEdges[i-1])
    const w=face.width,count=i===2 ? 3 : 1
    face.surface(0,w,4.48,5.57,cut,0,21)
    face.surface(0,w,12.27,12.96,cut,0,21)
    face.surface(0,w,12.68,12.79,inset,.008,21)
    face.surface(0,w,5.23,5.30,inset,.008,21)
    for(let j=0;j<count;j++) lancet(face,w*j/count,w*(j+1)/count)
    for(const [y,h,d] of [[4.48,.12,.08],[4.60,.09,.14],[5.30,.07,.13],[5.37,.09,.2],
      [12.27,.08,.13],[12.79,.095,.14],[12.885,.075,.2]]) {
      face.fixture(-d*.35,w+d*.35,y,y+h,-.03,d,cap,21)
      face.deck(-d*.35,w+d*.35,y,-.03,d,reveal,21,[0,-1,0])
    }
    for(let j=0;j<count*3;j++) {
      const x=(j+.5)*w/(count*3)
      const diamond=(h:number,r:number,d:number,tint:Color)=>
        face.face([[x-r,h],[x,h-r],[x+r,h],[x,h+r]],d,tint,21)
      diamond(12.52,.183,.012,shade)
      diamond(12.555,.143,.033,cap)
      face.fixture(x-.195,x+.195,4.76,5.24,0,.023,reveal,21)
      face.fixture(x-.158,x+.158,4.79,5.23,.023,.046,cut,21)
      face.face([[x-.132,5.11],[x,4.84],[x+.132,5.11],[x,5.18]],.055,inset,21)
      face.face([[x-.115,5.12],[x,4.9],[x+.115,5.12],[x,5.19]],.069,cap,21)
    }
    const blocks=i===2 ? 5 : 2
    for(let j=0;j<blocks;j++) {
      const x=w*(j+.5)/blocks
      face.fixture(x-.213,x+.213,12.96,13.24,-.12,.105,cut,21)
      face.fixture(x-.237,x+.237,13.24,13.31,-.14,.14,cap,21)
      face.surface(x-.145,x+.145,12.97,13.21,reveal,.11,21)
    }
  }
  // Close the underside and roof along the two chamfers.
  for(const [h,sign] of [[4.48,-1],[12.96,1]] as const) {
    const [a,b,c,d]=orielEdges.map(([u,depth]):Vertex=>{
      const [x,z]=futurePlazaPoint(u,depth)
      return [x,floor+h,z]
    })
    batch.quad(a,b,c,d,sign<0 ? reveal : stone,[0,sign,0],21,0,5.7,1.22)
  }
  for(const [y,d] of [[4.14,.36],[4.25,.65],[4.36,.93]])
    wall.fixture(23.75,28.45,y,y+.12,0,d,cut,21)
  wall.fixture(24.55,27.65,12.95,15.39,0,.074,cut,21)
  wall.surface(24.71,27.49,13,15.25,shade,.082,21)
  for(const u of [25.19,26.1,27.01]) wall.glass(u-.393,u+.393,13,15.18,blue,4,.09,1.6)
  for(const side of [-1,1]) {
    const x=26.1+side*3.75
    wall.face([[26.1,top-.16],[x,top-.16],[x,top],[26.1,top+.67]],.015,stone,21,rough)
    wall.face([[26.1,top+.64],[x,top-.03],[x,top+.06],[26.1,top+.73]],.09,cap,21)
  }
}

// Naver qES_J1lObpJ0cRgGznWzKw, looking north across the crossing.
// The projecting oriel and glazed pavilion belong to the same south-west wall.
export function drawFuturePlaza(batch:GeometryBatch,terrain:(x:number,z:number)=>number,
  roof:number,letters:number,plaque:number) {
  const floor=futurePlazaFloor(terrain),top=roof-floor,width=futurePlazaWidth
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=futurePlazaPoint(u,d)
    return [x,floor,z]
  }
  const [x,,z]=at(0,0),[a,,b]=at(0,1)
  const wall=new Wall(batch,at(0,0),at(width,0),[a-x,0,b-z],top)
  wall.surface(0,30.7,-2,top,stone,0,21,rough)
  wall.surface(30.7,34.61,4.44,top,stone,0,21,rough)
  wall.surface(34.61,width,-2,top,stone,0,21,rough)
  for(const [l,r] of [[0,22.35],[29.79,width]]) wall.fixture(l,r,top-.35,top-.16,0,.23,cut,21)
  for(let i=0;i<9;i++) {
    const u=1.18+i*1.91
    wall.surface(u-.65,u+.65,7.01,top-1.02,cut,.06,21)
    wall.glass(u-.53,u+.53,7.16,top-1.17,blue,5,.095,1.65)
    wall.fixture(u-.71,u+.71,7,7.18,.06,.32,cap,21)
  }
  for(const u of [17.92,22.35,29.79,35.24]) {
    wall.fixture(u-.44,u+.44,-1.5,top+.36,-.02,.51,stone,21,rough)
    for(const h of [4.46,8.17,11.6,top-.62]) wall.fixture(u-.48,u+.48,h,h+.12,0,.57,cut,21)
    wall.fixture(u-.31,u+.31,top+.36,top+1.1,.02,.46,cut,21)
    for(let j=0;j<5;j++) {
      const w=.285-.055*j
      wall.fixture(u-w,u+w,top+1.1+j*.12,top+1.22+j*.12,.25-w*.7,.25+w*.7,cap,21)
    }
  }
  for(const u of [20.13,32.46]) {
    wall.fixture(u-1.49,u+1.49,5.18,top-.84,0,.16,cut,21)
    for(const side of [-1,1]) {
      const center=u+side*.592
      wall.surface(center-.49,center+.49,8.12,8.53,inset,.166,21)
      wall.fixture(center-.51,center+.51,8.52,8.62,.16,.235,cap,21)
      for(const [lo,hi,rows] of [[5.59,8.03,4],[8.65,top-1.36,11]]) {
        wall.surface(center-.54,center+.54,lo-.05,hi+.08,shade,.175,21)
        wall.fixture(center-.55,center+.55,hi,hi+.058,.18,.29,reveal,21)
        wall.glass(center-.51,center+.51,lo,hi,blue,rows,.18,1.62)
        wall.fixture(center-.55,center-.49,lo,hi,.17,.24,frame)
      }
    }
    wall.fixture(u-1.66,u+1.66,5.07,5.34,0,.56,cut,21)
    for(let i=-2;i<=2;i++) wall.fixture(u+i*.61-.205,u+i*.61+.205,top-.14,top+.29,0,.21,stone,21)
  }
  // Recessed lower passage and three-sided stone bay.
  wall.fixture(30.45,34.85,4.44,5.08,0,.66,cut,21)
  wall.fixture(23.41,28.79,-1.26,4.14,0,.07,cut,21)
  for(const u of [24.14,25.12,26.1,27.08,28.06]) wall.glass(u-.426,u+.426,-.42,3.91,blue,4,.085,1.6)
  drawOriel(wall,top,batch,floor)
  drawFutureSunken(batch,terrain)

  const {end,front,portal,door,wing}=futureGlass
  const roofline=futureRoofHeight
  wall.fixture(0,end,4.94,roofline,0,front+.36,basalt,21)
  wall.deck(0,end,4.932,0,front+.36,soffit,6,[0,-1,0])
  wall.fixture(0,end+.05,roofline,roofline+.135,0,front+.42,frame)
  wall.surface(wing,end,-.77,4.94,glass,front,22,1.65)
  wall.side(end,-.77,4.94,0,front,1,glass,22,1.65)
  for(let i=0;i<=7;i++) {
    const u=wing+(end-wing)*i/7
    wall.fixture(u-.034,u+.034,-.58,4.94,front,front+.085,frame)
  }
  for(let i=0;i<=11;i++) {
    const d=front*i/11
    wall.fixture(end,end+.084,-.77,4.94,d-.036,d+.036,frame)
  }
  for(const h of [.08,1.27,2.64,3.85,4.83]) {
    wall.fixture(wing,end,h,h+.071,front,front+.096,frame)
    wall.fixture(end,end+.096,h,h+.071,0,front,frame)
  }
  wall.fixture(0,wing,-.48,3.29,0,futureSteps.back,basalt,21)
  wall.surface(0,wing,3.29,4.94,soffit,front,6)
  for(const side of [-1,1]) {
    const u=door+side*1.63
    wall.fixture(u-.25,u+.25,-.36,2.96,front,portal,basalt,21)
  }
  wall.fixture(door-1.88,door+1.88,2.41,2.97,front,portal,basalt,21)
  wall.signFace(letters,2.61,.244,door,2.69,portal+.015)
  wall.surface(door-1.38,door+1.38,0,2.41,doorPane,front+.111,22,.56)
  for(const offset of [-1.34,-.91,0,.91,1.34]) {
    wall.fixture(door+offset-.027,door+offset+.027,0,2.41,front+.12,front+.19,frame)
  }
  for(const offset of [-.115,.115]) wall.fixture(door+offset-.018,door+offset+.018,.72,1.34,front+.185,front+.25,aluminium)
  const apron=(u:number,d:number):Vertex=>{
    const [x,z]=futurePlazaPoint(u,d)
    return [x,futureApronHeight(u,d,terrain),z]
  }
  const spans=[wing,12,12.8,14,15.6,end,17.16,18,19,20]
  const rows=[front,10.4,11.08,12,13,14,15,15.7]
  for(let i=1;i<spans.length;i++) for(let j=1;j<rows.length;j++) {
    const l=spans[i-1],r=spans[i],near=rows[j-1],far=rows[j]
    batch.quad(apron(l,near),apron(l,far),apron(r,far),apron(r,near),stepStone,[0,1,0],49)
  }
  wall.fixture(16.06,16.99,0,.79,front+.33,front+.72,cut,21)
  wall.signFace(plaque,.88,.12,16.525,.46,front+.738)
  for(const h of [roofline,roofline+.93]) {
    wall.fixture(.06,end,h,h+.05,front+.11,front+.17,aluminium)
    wall.fixture(end-.17,end-.11,h,h+.05,.06,front+.11,aluminium)
  }
  for(let u=.12;u<end;u+=.31) wall.fixture(u,u+.024,roofline,roofline+.93,front+.12,front+.16,aluminium)
  for(let d=.12;d<front;d+=.31) wall.fixture(end-.16,end-.12,roofline,roofline+.93,d,d+.024,aluminium)

  wall.fixture(4.37,16.22,roofline,roofline+.41,5.6,8.15,stone,21)
  wall.deck(4.49,16.1,roofline+.42,5.72,8.03,new Color('#51553b'),6)
  // Fold-out notice below the lintel. Lettering on the poster is indistinct.
  const stand=futureApronHeight(11.79,10.71,terrain)-floor
  for(const side of [-1,1]) {
    const board=(u:number,h:number):Vertex=>{
      const [x,z]=futurePlazaPoint(u,10.71+side*.32*(1-h/1.14))
      return [x,floor+stand+h,z]
    }
    batch.quad(board(11.48,0),board(12.1,0),board(12.1,1.14),board(11.48,1.14),cap,[a-x,0,b-z],6)
  }
  wall.surface(11.54,12.04,stand+.38,stand+1.04,new Color('#38486b'),10.934,6)
  for(const h of [.52,.58,.9]) wall.surface(11.62,11.96,stand+h,stand+h+.026,cap,10.939,6)

  const stair=futureSteps,base=futureStairBase(terrain)-floor
  for(let i=0;i<stair.count;i++) {
    const u=stair.low-(i+1)*futureStairRun,y=base+(i+1)*stair.rise
    wall.deck(u,u+futureStairRun,y,stair.back,stair.front,stepStone,21)
    wall.side(u+futureStairRun,y-stair.rise,y,stair.back,stair.front,1,stepStone,21)
    wall.surface(u,u+futureStairRun,base-.38,y,stepStone,stair.front+.006,6)
    wall.fixture(u+futureStairRun-.038,u+futureStairRun,y-.022,y+.003,stair.back,stair.front,cap)
  }
  wall.fixture(0,stair.high,base-.38,base+stair.count*stair.rise,stair.back,stair.front,stepStone,21)
}
