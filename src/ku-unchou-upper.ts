import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { unchouUpper, unchouUpperCourtHeight, unchouUpperPoint } from './ku-unchou-upper-layout'
import { kuCampusBlockPavers,kuTactileDots,kuTactileGuide } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point=[number,number]

const stone=new Color('#aaa8a0')
const fascia=new Color('#a6acaf')
const pale=new Color('#c4c3b8')
const plinth=new Color('#6e7779')
const frame=new Color('#373e40')
const glass=new Color('#3a4f56')
const shade=new Color('#555b57')
const roof=new Color('#b8b8b0')
const grayTile=new Color('#969a9b')
const grayStripe=new Color('#6d7880')
const sidewalk=new Color('#a3a49f')
const yellow=new Color('#c1a564')
const plaque=new Color('#76414a')
const recess=new Color('#666663')
const cap=new Color('#464c4e')
const stoneKind=66
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const e=unchouUpper

export function drawUnchouUpperWall(wall:Wall,start:Point,bottom:number,storefrontCount:number) {
  const {width:w,height:h}=wall
  const isLong=start[0]===-116.1
  const porticoWidth=isLong?16.42:w
  const startU=isLong?0:Math.hypot(start[0]+116.1,start[1]+173.6)
  const roofLevel=e.soffit-bottom
  const floor=e.floor-bottom
  const columns=isLong?e.eastColumns:e.westColumns
  for(const c of columns) {
    const station=isLong?c:startU-c
    if(station<-.45||station>w+.45) continue
    const a=Math.max(0,station-.36),b=Math.min(w,station+.36)
    wall.fixture(a,b,floor-.115,floor+.80,-.58,.095,plinth,65)
    const pitch=.66
    for(let y=floor+.80;y<roofLevel;y+=pitch){
      const next=Math.min(y+pitch,roofLevel)
      wall.fixture(a,b,y,next-.013,-.58,.082,fascia,65)
    }
  }
  wall.surface(0,porticoWidth,0,floor,plinth,0,65)
  if(isLong) {
    wall.surface(porticoWidth,w,0,floor,stone,0,stoneKind)
    const count=Math.max(1,Math.round((w-porticoWidth)/3.89))
    const bay=(w-porticoWidth)/count
    for(let row=0;row<2;row++) {
      const low=floor+(roofLevel-floor)*row*.5
      const high=low+(roofLevel-floor)*.5
      const sill=low+.69,head=high-.61
      wall.surface(porticoWidth,w,low,sill,stone,0,stoneKind)
      wall.surface(porticoWidth,w,head,high,stone,0,stoneKind)
      let prev=porticoWidth
      for(let i=0;i<count;i++) {
        const center=porticoWidth+(i+.5)*bay
        const a=center-.593,b=center+.593
        wall.surface(prev,a,sill,head,stone,0,stoneKind)
        wall.entrance(a,b,sill,head,.248,recess,fascia)
        wall.glass(a+.081,b-.081,sill+.11,head-.067,glass,2,-.207,1.2)
        prev=b
      }
      wall.surface(prev,w,sill,head,stone,0,stoneKind)
    }
  }
  const apron=roofLevel+.74
  wall.fixture(0,porticoWidth,roofLevel-.13,apron,-.22,.112,fascia,65)
  if(isLong) wall.surface(porticoWidth,w,roofLevel,apron,stone,0,stoneKind)
  if(!isLong && startU>20) {
    const center=startU-14.64
    wall.signFace(anamSign('unchouMainName',storefrontCount),3.62,.37,center,roofLevel+.246,.122)
  }

  const count=isLong?20:Math.max(2,Math.round(w/3.9))
  const avail=Math.max(4.1,h-apron-.25)
  const head=apron+avail
  for(let row=0;row<2;row++){
    const level=apron+avail*row/2
    const y=level+avail*.085
    const top=level+avail*.350
    wall.surface(0,w,level,y,stone,0,stoneKind)
    wall.surface(0,w,top,level+avail*.50,stone,0,stoneKind)
    let stop=0
    for(let i=0;i<count;i++){
      const c=(i+.48)*w/count
      const a=Math.max(0,c-.73),b=Math.min(w,c+.73)
      wall.surface(stop,a,y,top,stone,0,stoneKind)
      wall.entrance(a,b,y,top,.283,recess,fascia)
      if(!isLong && startU>20 && i===2) wall.surface(a+.04,b-.04,y+.06,top-.04,shade,-.270,6)
      else {
        wall.glass(a+.083,b-.088,y+.114,top-.095,glass,2,-.233,2.2)
        wall.fixture(c-.043,c+.043,y+.091,top-.071,-.25,-.195,frame)
        wall.fixture(a-.039,b+.039,y-.083,y+.024,-.16,.035,fascia,stoneKind)
      }
      stop=b
    }
    wall.surface(stop,w,y,top,stone,0,stoneKind)
  }
  wall.surface(0,w,head,h,stone,0,stoneKind)
  wall.fixture(0,w,h-.088,h+.009,-.11,.045,fascia,65)
}

export function drawUnchouUpperCourt(batch:GeometryBatch,geo:Geography,storefrontCount:number) {
  const pos=(u:number,v:number,y:number):Vertex=>{
    const [x,z]=unchouUpperPoint(u,v)
    return [x,y,z]
  }
  const surface=(u:number,v:number,lift=0):Vertex=>{
    const [x,z]=unchouUpperPoint(u,v)
    const y=unchouUpperCourtHeight(x,z,e.floor,(a,b)=>geo.meshHeight(a,b))??geo.meshHeight(x,z)+.13
    return [x,y+lift,z]
  }
  const horizontal=(a:number,b:number,c:number,d:number,y:number,pigment:Color,kind:number,normal:Normal=up)=>
    batch.quad(pos(a,c,y),pos(b,c,y),pos(b,d,y),pos(a,d,y),pigment,normal,kind)
  const surfaceStrip=(a:number,b:number,c:number,d:number,lift:number,pigment:Color,kind:number)=>
    batch.quad(surface(a,c,lift),surface(b,c,lift),surface(b,d,lift),surface(a,d,lift),pigment,up,kind)
  const edge=(a:number,b:number,c:number,d:number,y:number=e.floor,facing=-1):Wall=>{
    const p=pos(a,b,y),q=pos(c,d,y)
    const span=Math.hypot(q[0]-p[0],q[2]-p[2])
    return new Wall(batch,p,q,[facing*(q[2]-p[2])/span,0,facing*(p[0]-q[0])/span],e.soffit-e.floor)
  }

  // Striped pavement wraps around both arms of the stone colonnade.
  horizontal(-.45,27.56,-.46,e.glassInset,e.floor,grayTile,65)
  horizontal(-.45,e.glassInset,e.glassInset,16.42,e.floor,grayTile,65)
  horizontal(e.foyer.left,e.foyer.right,e.glassInset,e.foyer.back,e.floor,grayTile,65)
  for(let u=.33;u<27.46;u+=.91){
    horizontal(u,u+.122,-.44,e.glassInset,e.floor+.010,grayStripe,6)
  }
  for(let v=e.glassInset+.28;v<16.37;v+=.91){
    horizontal(-.44,e.glassInset,v,v+.124,e.floor+.010,grayStripe,6)
  }
  horizontal(0,27.06,0,e.glassInset+.02,e.soffit,roof,65,down)
  horizontal(0,e.glassInset, e.glassInset+.02,16.37,e.soffit,roof,65,down)
  horizontal(e.foyer.left,e.foyer.right,e.glassInset+.02,e.foyer.back,e.floor+3.04,roof,65,down)
  for(let u=1.34;u<26.66;u+=3.15) {
    tube(batch,pos(u,1.55,e.soffit-.026),pos(u,1.55,e.soffit+.027),.083,cap,.083,8)
    tube(batch,pos(u,1.55,e.soffit-.030),pos(u,1.55,e.soffit-.024),.049,pale,.049,8)
  }
  for (let v=4.22;v<16.1;v+=3.18) {
    tube(batch,pos(1.46,v,e.soffit-.025),pos(1.46,v,e.soffit+.024),.083,cap,.083,8)
    tube(batch,pos(1.46,v,e.soffit-.030),pos(1.46,v,e.soffit-.023),.049,pale,.049,8)
  }

  const west=edge(27.50,e.glassInset,e.glassInset,e.glassInset)
  const station=(u:number)=>(27.50-u)*west.width/(27.50-e.glassInset)
  const portal=station((e.entry[0]+e.entry[1])/2)
  const doorLeft=station(e.entry[1]),doorRight=station(e.entry[0])
  const height=e.soffit-e.floor
  west.glass(.055,west.width-.027,2.51,height-.102,glass,4,.014,1.67)
  west.glass(.055,doorLeft-.009,.135,2.438,glass,1,.015,1.37)
  west.glass(doorRight+.013,west.width-.027,.137,2.438,glass,1,.015,1.37)
  west.fixture(.04,doorLeft-.017,.017,.152,-.043,.03,frame)
  west.fixture(doorRight+.018,west.width-.008,.017,.152,-.043,.03,frame)
  west.shopfront(doorLeft-.105,doorRight+.104,.009,2.47,portal,doorRight-doorLeft,frame,glass,.048,true)
  for(const [u,v] of [[e.entry[0],e.entry[0]+.10],[e.entry[1],e.entry[1]-.10]]) {
    const leaf=edge(u,e.glassInset+.012,v,e.glassInset+.69,e.floor,1)
    leaf.fixture(0,.039,.025,2.16,-.025,.033,frame)
    leaf.fixture(leaf.width-.046,leaf.width,.025,2.16,-.025,.033,frame)
    leaf.fixture(0,leaf.width,.027,.082,-.023,.025,frame)
    leaf.fixture(0,leaf.width,2.09,2.153,-.023,.025,frame)
    leaf.glass(.044,leaf.width-.047,.084,2.09,glass,1,.015,.57)
    leaf.fixture(leaf.width-.105,leaf.width-.080,.96,1.35,.019,.048,fascia)
  }
  west.fixture(.021,west.width-.006,2.43,2.55,-.148,.089,frame)
  const right=edge(e.glassInset,e.glassInset,e.glassInset,16.38)
  right.glass(.021,right.width-.041,.151,height-.107,glass,5,.024,2.04)
  right.fixture(.01,right.width-.011,.009,.172,-.033,.052,frame)
  right.fixture(.01,right.width-.011,2.46,2.54,-.137,.077,frame)
  const lining=edge(e.foyer.left,e.foyer.back,e.foyer.right,e.foyer.back,e.floor,1)
  lining.surface(0,lining.width,0,3.07,recess,-.009,65)
  lining.glass(.19,lining.width-.15,.076,2.49,glass,2,.029,1.25)
  lining.fixture(.12,lining.width-.13,2.47,2.59,-.01,.061,frame)
  const left=edge(e.foyer.left,e.glassInset,e.foyer.left,e.foyer.back,e.floor,1),rightFoyer=edge(e.foyer.right,e.foyer.back,e.foyer.right,e.glassInset,e.floor,1)
  left.surface(0,left.width,0,3.06,pale,0,65)
  rightFoyer.surface(0,rightFoyer.width,0,3.06,pale,0,65)

  const sign=edge(5.18,2.10,4.65,2.10)
  sign.fixture(0,sign.width,0,1.31,-.17,.11,pale,65)
  sign.fixture(.032,sign.width-.033,.505,1.222,.106,.156,plaque)
  sign.signFace(anamSign('unchouUpperNotice',storefrontCount),.43,.44,sign.width*.5,.892,.164)

  // Main approach and the short leg toward the campus road outside the façade.
  for(let u=-5.40;u<28.93;u+=.59){
    const b=Math.min(28.93,u+.59)
    for(let v=-10.9;v<-.459;v+=.63) {
      surfaceStrip(u,b,v,Math.min(-.46,v+.63),0,sidewalk,kuCampusBlockPavers)
    }
  }
  for(let v=-.46;v<17.18;v+=.66){
    const b=Math.min(17.18,v+.66)
    for(let u=-5.40;u<-.449;u+=.62) {
      surfaceStrip(u,Math.min(-.45,u+.62),v,b,0,sidewalk,kuCampusBlockPavers)
    }
  }
  const face=edge(-.45,-.46,27.56,-.46,e.floor-.15,1)
  face.fixture(0,face.width,0,.15,-.033,.016,fascia,65)
  const returnFace=edge(-.45,16.42,-.45,-.46,e.floor-.15,1)
  returnFace.fixture(0,returnFace.width,0,.15,-.033,.016,fascia,65)
  for(let u=-3.84;u<14.75;u+=.33) {
    surfaceStrip(u,u+.33,-6.21,-5.94,.014,yellow,kuTactileGuide)
  }
  surfaceStrip(-4.12,-3.84,-6.21,-5.94,.016,yellow,kuTactileDots)
  for(let v=-5.94;v<-2.96;v+=.33) surfaceStrip(-4.12,-3.84,v,v+.33,.014,yellow,kuTactileGuide)
  for(const [u,v] of [[-.91,-1.71],[5.32,-5.16],[-3.14,-4.94]]) {
    surfaceStrip(u-.29,u+.29,v-.233,v+.233,.013,shade,6)
    for(let a=u-.254;a<u+.254;a+=.079) surfaceStrip(a,a+.012,v-.22,v+.22,.017,cap,6)
  }
}
