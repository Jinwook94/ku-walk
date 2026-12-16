import { anamSign } from './anam-signs'
import { Color } from 'three'
import type { Building, Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { westHallAlong, westHallLocal, westHallOut, westHallPoint, westHallPortal, westHallSideDoor, westHallSpan, westRearSteps } from './ku-liberal-arts-layout'

const ashlar = new Color('#a5a39a')
const dressed = new Color('#c0beb3')
const trimShadow = new Color('#85847b')
const slate = new Color('#3d5057')
const trim = new Color('#acaa9f')
const metal = new Color('#353a38')
const windowGlass = new Color('#425965')
const dial = new Color('#eee9d7')
const clockInk = new Color('#292c2b')
const up:Normal = [0,1,0]

const towerStart = westHallSpan-12
const frontEaves = 13.1
const towerEaves = 22.55
const backOfFront = -15.36
type Local = readonly [u:number,v:number]
type PointAt = (p:Local,height:number)=>Vertex

function stoneWindow(wall:Wall,center:number,low:number,high:number,half:number,arch=false) {
  const spring=arch ? high-.46 : high
  wall.surface(center-half-.10,center+half+.10,low-.075,spring+.08,dressed,.048,21,.18)
  wall.surface(center-half,center+half,low,spring,metal,.057,6)
  wall.glass(center-half+.045,center+half-.045,low+.055,spring-.035,windowGlass,2,.069,2.4)
  if (arch) {
    wall.face([[center-half-.10,spring],[center+half+.10,spring],[center,high+.15],[center,high+.15]],.047,dressed,21)
    wall.face([[center-half,spring],[center+half,spring],[center,high],[center,high]],.063,metal)
    wall.face([[center-half+.065,spring],[center+half-.065,spring],[center,high-.083],[center,high-.083]],.075,windowGlass,22,2.4)
  }
  wall.fixture(center-half-.14,center+half+.14,low-.098,low-.035,.02,.155,trim,21)
}

function floorWindows(wall:Wall,eaves:number,floors:number,front:boolean,door?:number) {
  const pitch=(eaves-.52)/floors
  const bays=Math.max(1,Math.round(wall.width/(front ? 5.20 : 3.48)))
  const span=wall.width/bays
  const half=Math.min(.52,span*.14)
  for (let level=0;level<floors;level++) {
    const sill=level*pitch+.82,lintel=(level+1)*pitch-.43
    for (let i=0;i<bays;i++) {
      const u=span*(i+.5)
      if (door!==undefined && level===0 && Math.abs(u-door)<2.2) continue
      for (const delta of [-half-.064,half+.064]) {
        const center=u+delta
        stoneWindow(wall,center,sill,lintel,half,(!front && level===floors-1 && bays<=3))
        if(!front && level===0){
          for(let bar=-2;bar<=2;bar++){
            const x=center+bar*half*.34
            wall.surface(x-.013,x+.013,sill,lintel,metal,.135,6)
          }
          for(const y of [sill+.42,lintel-.42])wall.surface(center-half,center+half,y,y+.036,metal,.139,6)
        }
      }
    }
  }
}

function towerFaçade(wall:Wall,front:boolean) {
  const w=wall.width
  wall.surface(0,w,-2,towerEaves,ashlar,0,21,9.07)
  wall.fixture(0,w,4.45,4.70,0,.19,dressed,21)
  wall.fixture(0,w,21.12,21.30,0,.15,trim,21)
  // Three pairs of windows between projecting stone piers. Only the top row is arched.
  const center=front ? westHallSpan-westHallPortal.center : w/2
  const pitch=1.07
  for(let i=-3;i<=3;i++){
    const x=center+i*pitch,major=(i+3)%2===0
    const half=major ? .115 : .065
    wall.fixture(x-half,x+half,4.72,major ? towerEaves+.44 : 21.14,0,major ? .32 : .18,dressed,21)
    wall.surface(x-half,x-half+.045,4.72,21.14,trimShadow,major ? .324 : .184,6)
    if (major) wall.fixture(x-.09,x+.09,towerEaves+.44,towerEaves+.62,0,.24,trim,21)
    if(i===3)continue
    const u=x+pitch/2
    wall.surface(x,x+pitch,4.70,21.12,dressed,.02,21,.35)
    for(let row=0;row<4;row++){
      const sill=6.03+row*3.9
      stoneWindow(wall,u,sill,sill+2.68,.443,row===3)
      for(const h of [.58,1.49,1.99])wall.surface(u-.43,u+.43,sill+h,sill+h+.043,metal,.098,6)
      wall.surface(u-.023,u+.023,sill,sill+2.22,metal,.097,6)
    }
  }
  if (!front) for (const u of [w*.31,w*.63]) stoneWindow(wall,u,1.03,3.65,.73)
  const small=Math.max(1,Math.round((w-.66)/.46))
  for (let i=0;i<small;i++) {
    const u=.33+(w-.66)*(i+.5)/small
    wall.face([[u-.08,21.56],[u+.08,21.56],[u,21.93],[u,21.93]],.069,trimShadow,21)
    wall.surface(u-.08,u+.08,21.43,21.57,trimShadow,.07,21)
  }
  wall.fixture(0,w,22.09,22.25,0,.13,dressed,21)
}

function archPorch(wall:Wall,center:number,half:number,depth:number) {
  const left=center-half,right=center+half
  const openingHalf=half*.56, spring=2.67,rise=1.65
  const cap=4.82
  wall.fixture(left,center-openingHalf,0,spring,0,depth,ashlar,21)
  wall.fixture(center+openingHalf,right,0,spring,0,depth,ashlar,21)
  for(const a of [left,right-.16]) wall.fixture(a,a+.16,spring,cap-.31,0,depth,ashlar,21)
  wall.fixture(left,right,cap-.32,cap,0,depth+.16,dressed,21)
  wall.fixture(left-.13,right+.13,cap,cap+.13,0,depth+.22,trim,21)
  wall.surface(left,center-openingHalf,spring,cap-.29,ashlar,depth,21,9.15)
  wall.surface(center+openingHalf,right,spring,cap-.29,ashlar,depth,21,9.15)
  const roof=cap-.30
  const arch=(u:number)=>{
    const r=Math.abs(u/openingHalf)
    return spring+rise*Math.sqrt(Math.max(0,1-r*(r+.8)/1.8))
  }
  for (let i=0;i<20;i++) {
    const a=-openingHalf+2*openingHalf*i/20,b=-openingHalf+2*openingHalf*(i+1)/20
    const ya=arch(a),yb=arch(b)
    wall.face([[center+a,spring],[center+b,spring],[center+b,yb],[center+a,ya]],depth-.01,metal)
    wall.face([[center+a,ya],[center+b,yb],[center+b,roof],[center+a,roof]],depth,ashlar,21,9.15)
    for(const [offset,tint] of [[.085,dressed],[.20,trimShadow],[.24,dressed]] as const){
      const x=center+a*(1+offset/openingHalf),z=center+b*(1+offset/openingHalf)
      const l=ya+offset*(ya-spring)/rise,h=yb+offset*(yb-spring)/rise
      wall.face([[x,l],[z,h],[z,h+.09],[x,l+.09]],depth+.03+offset*.1,tint,21)
    }
  }
  for (const sign of [-1,1]) {
    const edge=center+sign*openingHalf
    wall.fixture(edge+(sign<0 ? -.20 : 0),edge+(sign<0 ? 0 : .20),.12,spring,depth-.03,depth+.04,dressed,21)
  }
  wall.surface(center-openingHalf,center+openingHalf,.13,4.29,metal,.018,6)
  wall.surface(center-openingHalf,center+openingHalf,2.65,spring,metal,depth-.01,6)
  for(const sign of [-1,1]){
    const handle=center+sign*.112
    wall.fixture(handle-.021,handle+.021,1.04,1.68,.06,.133,dressed)
  }
  for(let i=-2;i<=2;i++){
    const u=center+i*openingHalf*.34
    wall.surface(u-.019,u+.019,2.78,3.62,trimShadow,.067,6)
  }
  wall.glass(center-openingHalf+.16,center+openingHalf-.16,.45,2.76,windowGlass,2,.026,1.7)
}

function rearEntrance(wall:Wall,ground:number){
  const s=westRearSteps,c=wall.width/2,y=ground+s.count*s.rise
  for(let i=0;i<s.count;i++){
    const start=i?1+i*s.run:0
    wall.fixture(c-s.half,c+s.half,ground-.45,y-i*s.rise-.046,start,1+(i+1)*s.run,trimShadow,21)
    wall.fixture(c-s.half,c+s.half,y-i*s.rise-.046,y-i*s.rise,start,1.03+(i+1)*s.run,dressed,21)
  }
  for(const h of [y,4.64]){
    wall.surface(c-.84,c+.84,h,h+2.46,metal,.08,6)
    wall.glass(c-.76,c+.76,h+.23,h+2.31,windowGlass,2,.11,2.4)
    for(const x of [c-.09,c+.09])wall.fixture(x-.015,x+.015,h+.83,h+1.28,.115,.17,trim)
  }
  wall.fixture(c-1.22,c+1.22,y+2.48,y+2.63,0,1.32,dressed,21)
  wall.fixture(c-1.31,c+1.31,4.45,4.65,0,1.21,dressed,21)
  for(const u of [c-1.31,c+1.22])wall.fixture(u,u+.09,4.65,5.59,0,1.21,dressed)
  for(let i=-8;i<=8;i++)wall.fixture(c+i*.148-.014,c+i*.148+.014,4.65,5.59,1.14,1.18,metal)
  wall.fixture(c-1.31,c+1.31,5.56,5.62,1.12,1.23,metal)
}

function addClock(batch:GeometryBatch,at:PointAt) {
  // The clock turret sits at the southeast corner of the six-storey stair tower.
  const u=westHallSpan-2.02,v=-1.97
  const outline:Local[]=[[-1.14,-1.02],[-.79,-1.39],[.79,-1.39],[1.14,-1.02],
    [1.14,1.02],[.79,1.39],[-.79,1.39],[-1.14,1.02]]
  const footprint=outline.map(([x,z])=>[x*1.48,z*1.15] as const)
  const base=towerEaves-.10,height=5.23
  for (const [i,[x,z]] of footprint.entries()) {
    const [qx,qz]=footprint[(i+1)%footprint.length]
    const a=at([u+x,v+z],base),b=at([u+qx,v+qz],base)
    const width=Math.hypot(b[0]-a[0],b[2]-a[2])
    const normal:Normal=[(b[2]-a[2])/width,0,(a[0]-b[0])/width]
    const wall=new Wall(batch,a,b,normal,height)
    wall.surface(0,width,0,height,dressed,0,21,.21)
    for (const [lo,hi,depth] of [[.19,.32,.11],[1.76,1.91,.14],[4.32,4.45,.16],[5.10,5.23,.13]]) {
      wall.fixture(-.05,width+.05,lo,hi,0,depth,trim,21)
    }
    if (width>1.50) {
      const face=width*.5,y=3.12
      wall.surface(.015,width-.015,1.94,4.31,dial,.012,6)
      for (const x of [.15,width-.15]) wall.fixture(x-.09,x+.09,.32,1.87,0,.23,dressed,21)
      for (const x of [face-.32,face+.32]) wall.surface(x-.24,x+.24,.41,1.68,slate,.04,6)
      for (let n=0;n<5;n++) {
        const x=width*(n+.5)/5
        wall.face([[x-.14,4.56],[x+.14,4.56],[x+.14,4.87],[x-.14,4.87]],.02,trimShadow)
        wall.face([[x-.14,4.87],[x+.14,4.87],[x,5.03],[x,5.03]],.02,trimShadow)
      }
      const radial=(angle:number,r:number):[number,number]=>[face+Math.sin(angle)*r,y+Math.cos(angle)*r]
      const hand=(angle:number,start:number,end:number,half:number)=>{
        const [sx,sy]=radial(angle,start),[ex,ey]=radial(angle,end)
        const dx=Math.cos(angle)*half,dy=-Math.sin(angle)*half
        wall.face([[sx-dx,sy-dy],[ex-dx,ey-dy],[ex+dx,ey+dy],[sx+dx,sy+dy]],.019,clockInk)
      }
      const radius=1.11
      for (let tick=0;tick<12;tick++) {
        hand(tick*Math.PI/6,radius-.31,radius-.04,tick%3===0 ? .068 : .047)
      }
      hand(-.98,-.12,.62,.08)
      hand(1.40,-.12,.89,.059)
      wall.fixture(face-.057,face+.057,y-.055,y+.055,.014,.038,clockInk)
    }
    const roofBase=base+height
    // Taper the octagonal roof above the cornice so the silhouette reads from the slope.
    const rim=(scale:number,h:number)=>at([u+x*scale,v+z*scale],roofBase+h)
    const next=(scale:number,h:number)=>at([u+qx*scale,v+qz*scale],roofBase+h)
    batch.quad(rim(1,0),next(1,0),next(.56,1.27),rim(.56,1.27),slate,normal,6)
    batch.tri(rim(.56,1.27),next(.56,1.27),at([u,v],roofBase+2.05),slate,up,6)
    batch.quad(rim(.035,2),next(.035,2),next(.035,2.98),rim(.035,2.98),metal,normal,6)
  }
}

export function kuLiberalArtsBuilding(batch:GeometryBatch,geo:Geography,building:Building) {
  const base=geo.rawHeight(...westHallPoint(28,-8))-.20
  const at:PointAt=([u,v],y)=>{
    const [x,z]=westHallPoint(u,v)
    return [x,base+y,z]
  }
  const wall=(a:Local,b:Local,height:number)=>{
    const from=at(a,0),to=at(b,0)
    const width=Math.hypot(to[0]-from[0],to[2]-from[2])
    return new Wall(batch,from,to,[(to[2]-from[2])/width,0,(from[0]-to[0])/width],height)
  }
  const wingTop=(u:number)=>u<15 ? 13.1 : u<41 ? 7.90 : 10.18
  const long=wall([towerStart,0],[0,0],frontEaves)
  long.surface(0,long.width,-2,frontEaves,ashlar,0,21,9.07)
  const sideEntrance=towerStart-westHallSideDoor.center
  floorWindows(long,frontEaves,4,true,sideEntrance)
  for (const y of [.36,6.77,frontEaves-.31]) long.fixture(0,long.width,y,y+.15,0,.14,dressed,21)
  archPorch(long,sideEntrance,westHallSideDoor.half,westHallSideDoor.depth)
  const frontTower=wall([westHallSpan,0],[towerStart,0],towerEaves)
  towerFaçade(frontTower,true)
  archPorch(frontTower,westHallSpan-westHallPortal.center,westHallPortal.half,westHallPortal.depth)
  const count=geo.data.storefronts?.length ?? 0
  const portal=westHallSpan-westHallPortal.center
  for(const [i,key] of (['westAnniversaryKo','westAnniversaryEn'] as const).entries()){
    const x=portal+(i===0 ? 2.99 : -2.99)
    frontTower.signFace(anamSign(key,count),3.88,1.44,x,2.44,westHallPortal.depth+.044,true)
    for(const y of [.49,4.39])frontTower.fixture(x-.74,x+.74,y-.025,y+.025,westHallPortal.depth+.01,westHallPortal.depth+.08,metal)
  }
  const sideTower=wall([westHallSpan,-12.2],[westHallSpan,0],towerEaves)
  towerFaçade(sideTower,false)
  for (const [a,b] of [
    [[towerStart,-12.2],[westHallSpan,-12.2]],
    [[towerStart,0],[towerStart,-12.2]],
  ] as [Local,Local][]) {
    towerFaçade(wall(a,b,towerEaves),false)
  }
  batch.quad(at([towerStart,0],towerEaves),at([westHallSpan,0],towerEaves),
    at([westHallSpan,-12.2],towerEaves),at([towerStart,-12.2],towerEaves),slate,up,6)

  const [ring]=building[5]
  const local=Array.from({length:ring.length/2},(_,i)=>westHallLocal(ring[i*2],ring[i*2+1]))
  for (let i=1;i<local.length;i++) {
    let a=local[i],b=local[(i+1)%local.length]
    if (i===1) a=[westHallSpan,-12.2]
    if (i===local.length-1) b=[0,0]
    const u=(a[0]+b[0])/2
    const eaves=(i===1||i===2||i===3||i===4) ? 10.18 : wingTop(u)
    const facade=wall(b,a,eaves)
    facade.surface(0,facade.width,-2.6,eaves,ashlar,0,21,9.15)
    if(i===6){
      const s=westRearSteps
      rearEntrance(facade,geo.meshHeight(...westHallPoint(s.center,s.face-1-s.count*s.run))-base)
    }else floorWindows(facade,eaves,eaves>12 ? 4 : eaves>9 ? 3 : 2,false)
    if(facade.width>8){
      facade.fixture(.32,.43,-.52,eaves-.10,.02,.15,metal)
      for(let y=.64;y<eaves;y+=2.3)facade.fixture(.29,.46,y,y+.07,.01,.18,trim)
    }
    facade.fixture(0,facade.width,eaves-.31,eaves-.16,0,.13,dressed,21)
  }

  const rectangle=(u0:number,u1:number,v0:number,v1:number,h:number,roof:Color)=>{
    batch.quad(at([u0,v0],h),at([u0,v1],h),at([u1,v1],h),at([u1,v0],h),roof,up,6)
  }
  rectangle(-.06,14.97,-39.76,backOfFront,13.10,slate)
  rectangle(26.73,40.68,-34.05,backOfFront,7.90,slate)
  const copper=new Color('#729e90'),seam=new Color('#516e68')
  const roofPoint=(u:number,v:number,h=0)=>at([u,v],10.18+(7.96-Math.abs(u-57.48))*.33+h)
  for(const sign of [-1,1]){
    const edge=57.48+sign*7.96
    const n:Normal=[westHallAlong[0]*sign*.313,.95,westHallAlong[1]*sign*.313]
    batch.quad(roofPoint(edge,-63.2),roofPoint(edge,-12.2),roofPoint(57.48,-12.2),roofPoint(57.48,-63.2),copper,n,20)
    for(let v=-63;v< -12.3;v+=.66)batch.quad(roofPoint(edge,v,.025),roofPoint(edge,v+.036,.025),
      roofPoint(57.48,v+.036,.025),roofPoint(57.48,v,.025),seam,n,6)
  }
  batch.tri(roofPoint(49.52,-63.2),roofPoint(65.44,-63.2),roofPoint(57.48,-63.2),ashlar,[-westHallOut[0],0,-westHallOut[1]],21)
  rectangle(14.97,26.73,-15.35,-13.05,13.1,slate)
  rectangle(40.68,49.61,-16.07,-13.05,13.1,slate)
  rectangle(0,towerStart,-13.05,-12.2,13.1,slate)

  const ridge=frontEaves+2.52,frontRidge=-6.1
  const roofUp:Normal=[westHallOut[0]*.35,.936,westHallOut[1]*.35]
  const roofBack:Normal=[-westHallOut[0]*.35,.936,-westHallOut[1]*.35]
  batch.quad(at([0,0],frontEaves),at([towerStart,0],frontEaves),at([towerStart,frontRidge],ridge),at([0,frontRidge],ridge),slate,roofUp,20)
  batch.quad(at([0,frontRidge],ridge),at([towerStart,frontRidge],ridge),at([towerStart,backOfFront],frontEaves),at([0,backOfFront],frontEaves),slate,roofBack,20)
  batch.tri(at([0,backOfFront],frontEaves),at([0,frontRidge],ridge),at([0,0],frontEaves),ashlar,[-westHallAlong[0],0,-westHallAlong[1]],21)
  // Close the rear wall below the raised spine where the wings meet it.
  const backWall=wall([0,backOfFront],[towerStart,backOfFront],frontEaves)
  backWall.surface(0,towerStart,7.79,frontEaves,ashlar,0,21,9.15)
  addClock(batch,at)
}
