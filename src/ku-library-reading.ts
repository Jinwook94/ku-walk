import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { libraryEntryFloor, libraryEntryNormal, libraryEntryPoint } from './ku-library-entry-layout'
import { forestBanks, forestPitch, forestRoom, libraryReadingHeight, libraryReadingLabels,
  oceanPcPitch, oceanPcRows, oceanPitch, oceanRoom, oceanRows, oceanTierRail, oceanTiers, oceanTierSeats } from './ku-library-reading-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const walls = [new Color('#c7d0ad'),new Color('#d5e1e6')]
const pillars = [new Color('#64a441'),new Color('#3999ca')]
const floorColors = [new Color('#87958a'),new Color('#356785')]
const seatColors = [new Color('#79924d'),new Color('#446b87')]
const paintedMetal = new Color('#9ba7a7')
const steel = new Color('#b8b9b5')
const ceiling = new Color('#bac2bc')
const laminate = new Color('#e7e3d8')
const pale = new Color('#eeebe5')
const blinds = new Color('#ddded8')
const light = new Color('#fffef5')
const softLight = new Color('#d7d5bf')
const floorTrim = new Color('#535d5c')
const dark = new Color('#252d32')
const oak = new Color('#ae9471')
const frosted = new Color('#c5d1cb')
const transparent = new Color('#a8c3c6')
const screens = new Color('#58829a')
const up:Normal=[0,1,0],down:Normal=[0,-1,0]
const interiorLighting=57

export function drawLibraryReadingRooms(batch:GeometryBatch,terrain:(x:number,z:number)=>number,sign:number) {
  const y=libraryEntryFloor(terrain)
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,d)
    return [x,y+h,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(1,0,0),[...libraryEntryNormal],libraryReadingHeight)
  const block=(a:number,b:number,n:number,f:number,lo:number,hi:number,tint:Color,kind=6)=>
    wall.fixture(a,b,lo,hi,f,n,tint,kind)
  const slab=(a:number,b:number,n:number,f:number,h:number,tint:Color,normal:Normal=up,kind=6)=>
    wall.deck(a,b,h,f,n,tint,kind,normal)
  const height=libraryReadingHeight

  for(const [index,room] of [forestRoom,oceanRoom].entries()) {
    const {left,right,near,far,doorNear,doorFar}=room
    const forest=room===forestRoom
    const common=forest ? left : right
    const outside=forest ? right : left
    const tint=walls[index], color=pillars[index]
    slab(left,right,near,far,0,floorColors[index],up,20)
    slab(left,right,near,far,height,ceiling,down)
    block(left,right,far,far-.12,0,height,tint)
    block(outside-.065,outside+.065,near,far,0,height,tint)
    block(left,right,near+.10,near,0,height,tint)
    block(left,right,near-.014,near-.062,0,.105,floorTrim)
    block(common-.066,common+.066,near,doorNear,0,height,pale)
    block(common-.066,common+.066,doorFar,far,0,height,pale)

    const door=wall.segment([common,forest ? doorNear : doorFar],[common,forest ? doorFar : doorNear])
    const width=door.width
    door.fixture(0,width,2.30,height,-.075,.075,tint)
    door.fixture(0,width,2.25,2.31,-.11,.11,steel)
    for(const u of [.026,.56,width-.027]) door.fixture(u-.026,u+.026,.008,2.25,-.078,.097,steel)
    door.surface(.034,.527,.018,1.23,frosted,.015,13)
    door.surface(.034,.527,1.23,2.252,transparent,.015,13)
    const label=libraryReadingLabels[index]
    const title=wall.segment([common,forest ? doorNear+.80 : doorFar-.80],[common,forest ? doorNear : doorFar])
    title.signFace(sign+index,label.width,label.height,title.width/2,1.92,.073)
    // Both glazed leaves are fixed open against the jambs in the walkable model.
    const roomSide=forest ? 1 : -1
    for(const d of [doorNear-.12,doorFar+.12]) {
      const leaf=wall.segment([common,d],[common+roomSide*.82,d])
      leaf.surface(.04,.78,.04,1.19,frosted,.012,13)
      leaf.surface(.04,.78,1.19,2.22,transparent,.012,13)
      for(const u of [.026,.796]) leaf.fixture(u-.022,u+.022,.023,2.25,-.02,.028,steel)
      leaf.fixture(.025,.82,2.22,2.257,-.025,.029,steel)
      leaf.fixture(.025,.82,.021,.056,-.025,.029,steel)
      leaf.fixture(.69,.723,.84,1.79,-.061,.067,dark)
    }

    for(let u=left+.46;u+2.04<right;u+=3.34) {
      block(u,u+.53,near-.018,near-.183,.0,height,color)
      wall.surface(u+.70,u+2.84,.94,3.10,steel,near-.043,6)
      wall.surface(u+.75,u+2.79,1.005,3.045,blinds,near-.066,interiorLighting)
      for(let h=1.18;h<3;h+=.24) wall.surface(u+.75,u+2.79,h,h+.009,softLight,near-.071,6)
      block(u+.71,u+2.86,near-.022,near-.25,.91,1.007,pale)
    }

    for(let u=left+.95;u<right-.78;u+=2.24) {
      for(let d=near-1.27;d>far+1.78;d-=3.54) {
        slab(u,u+.155,d,d-1.74,height-.010,steel,down)
        slab(u+.016,u+.139,d-.025,d-1.711,height-.023,light,down,interiorLighting)
      }
    }
    if(!forest) {
      for(const d of [-9.01,-14.23,-18.57]) {
        block(right-.54,right-.104,d+.30,d-.30,0,height,color)
        block(left+.105,left+.54,d+.30,d-.30,0,height,color)
      }
    }
  }

  const chair=(u:number,d:number,facing:1|-1,color:Color,sideways=false)=>{
    const base = sideways ? wall.segment([u,d],[u,d-1]) : wall.segment([u,d],[u+1,d])
    const position=(side:number,depth:number,h:number)=>sideways ? at(u-depth,d-side,h) : at(u+side,d+depth,h)
    const box=(a:number,b:number,n:number,f:number,lo:number,hi:number,paint:Color,kind=6)=>
      base.fixture(a,b,lo,hi,f,n,paint,kind)
    const back=.197*facing
    box(-.20,.20,.178,-.178,.423,.492,dark)
    box(-.20,.20,back+.026,back-.026,.50,.867,color,20)
    box(-.214,-.180,back+.032,back-.032,.482,.881,dark)
    box(.180,.214,back+.032,back-.032,.482,.881,dark)
    tube(batch,position(0,0,.065),position(0,0,.44),.046,paintedMetal,.036,8)
    for(const [du,dd] of [[-.19,.12],[.19,.12],[0,-.19]]) {
      tube(batch,position(0,0,.112),position(du,dd,.062),.019,dark,.016,5)
      tube(batch,position(du,dd,.019),position(du,dd,.069),.027,dark,.027,6)
    }
  }
  const top=(a:number,b:number,d:number,half:number,h=0)=>{
    block(a,b,d+half,d-half,h+.731,h+.782,laminate)
    for(const u of [a+.115,b-.15]) for(const q of [d-half+.08,d+half-.08])
      block(u-.026,u+.026,q+.029,q-.029,h+.019,h+.734,paintedMetal)
  }
  for(const {u,d,count} of forestBanks) {
    const end=u+(count-1)*forestPitch
    top(u-.602,end+.607,d,.586)
    for(let i=0;i<count;i++) {
      const x=u+i*forestPitch
      chair(x,d+.77,1,seatColors[0])
      chair(x,d-.77,-1,seatColors[0])
      slab(x-.104,x+.104,d+.093,d-.09,.785,floorTrim)
      if(i%2===0) {
        tube(batch,at(x,d,.783),at(x,d,1.117),.018,paintedMetal,.017,6)
        block(x-.105,x+.105,d+.085,d-.085,1.098,1.355,softLight,interiorLighting)
      }
    }
  }
  for(const {u,d,count} of oceanRows) {
    for(let seat=0;seat<count;seat++) {
      const x=u+seat*oceanPitch
      const adjusted=(d===oceanRows[0].d && seat<3) ? .070 : 0
      top(x-.397,x+.397,d,.391,adjusted)
      chair(x,d+.58,1,seatColors[1])
      slab(x-.099,x+.099,d-.03,d-.162,.786+adjusted,floorTrim)
    }
  }
  for(const {u,d,count} of oceanPcRows) {
    for(let i=0;i<count;i++) {
      const z=d-i*oceanPcPitch
      top(u-.405,u+.335,z,.404)
      chair(u-.67,z,1,seatColors[1],true)
      block(u+.216,u+.266,z+.269,z-.269,.835,1.20,dark)
      const screen=wall.segment([u+.21,z+.243],[u+.21,z-.243])
      screen.surface(.008,screen.width-.008,.858,1.178,screens,.012,interiorLighting)
      block(u+.13,u+.30,z+.093,z-.093,.787,.833,steel)
      block(u-.22,u+.035,z+.18,z-.18,.781,.802,dark)
    }
  }

  const tiers=oceanTiers
  for(let i=0;i<tiers.rows;i++) {
    const d=tiers.near-i*tiers.pitch
    const h=(i+1)*tiers.rise
    block(tiers.left,tiers.right,d,d-tiers.pitch,h-tiers.rise,h,oak)
    slab(tiers.left+.03,tiers.right-.03,d-.031,d-.078,h+.003,floorTrim)
    for(const [u,seatDepth] of oceanTierSeats.slice(i*tiers.placesPerRow,(i+1)*tiers.placesPerRow)) {
      block(u-.45,u+.45,seatDepth+.186,seatDepth-.186,h+.018,h+.125,seatColors[1])
    }
  }
  slab(tiers.left,tiers.right,tiers.near-tiers.rows*tiers.pitch,tiers.far,tiers.rows*tiers.rise,oak)
  // Keep the clear aisle on the lobby side of the tiers next to the handrail.
  const rail=oceanTierRail
  tube(batch,at(rail,tiers.near,.973),at(rail,tiers.far,tiers.rows*tiers.rise+.86),.035,oak,.035,10)
  for(const row of [0,2,4,6]){
    const depth=tiers.near-row*tiers.pitch
    const base=Math.min(row+1,tiers.rows)*tiers.rise
    tube(batch,at(rail,depth,base),at(rail,depth,base+.83),.026,steel,.026,8)
  }
}
