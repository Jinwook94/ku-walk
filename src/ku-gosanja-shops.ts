import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  gosanjaFloor, gosanjaFrontage, gosanjaMartDoor, gosanjaMartFixtures,
  gosanjaPoint, gosanjaShoeBench, gosanjaShoeDoor, gosanjaShopsFront,
} from './ku-gosanja-shops-layout'

const siding = new Color('#b3b3a8')
const concrete = new Color('#a2a39b')
const flashing = new Color('#42698a')
const aubergine = new Color('#575062')
const rib = new Color('#60586a')
const rust = new Color('#805855')
const dark = new Color('#333537')
const anodized = new Color('#999c95')
const glass = new Color('#546361')
const mint = new Color('#9caea1')
const yellow = new Color('#e3c52c')
const casing = new Color('#655542')
const entranceTile = new Color('#9a8c7c')
const sidewalk = new Color('#8c7977')
const curbPavers = new Color('#8b8a83')
const tactile = new Color('#c2a052')
const insideTile = new Color('#b2a496')
const cream = new Color('#ddd9bc')
const lamp = new Color('#fff4ce')
const displayWood = new Color('#744538')
const packaging = ['#c73f2b','#dda72a','#455b32','#d6c89a','#214c88','#c36938','#5b2c38'].map(value=>new Color(value))
const up:Normal=[0,1,0]

export function gosanjaShopsMesh(batch:GeometryBatch,footprint:number[],label:number) {
  const front=gosanjaShopsFront()
  const v=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=gosanjaPoint(u,d)
    return [x,y+gosanjaFloor,z]
  }
  const face = new Wall(batch,v(0,0,0),v(1,0,0),[-front.az,0,front.ax],3.68)
  const width=gosanjaFrontage
  const box=(left:number,right:number,near:number,far:number,bottom:number,top:number,color:Color,kind=6)=>
    face.fixture(left,right,bottom,top,-far,-near,color,kind)
  const deck=(left:number,right:number,near:number,far:number,y:number,color:Color,kind=6)=>
    face.deck(left,right,y,-far,-near,color,kind,up)

  for(let i=0;i<footprint.length;i+=2) {
    const next=(i+2)%footprint.length
    const x=footprint[i],z=footprint[i+1],qx=footprint[next],qz=footprint[next+1]
    if(x<89 && qx<89) continue
    const length=Math.hypot(qx-x,qz-z)
    const wall=new Wall(batch,[x,gosanjaFloor,z],[qx,gosanjaFloor,qz],[-(qz-z)/length,0,(qx-x)/length],3.68)
    wall.surface(0,length,-.67,3.55,siding,0,21)
    wall.fixture(0,length,3.45,3.66,-.22,.13,flashing)
    if(length>15) {
      for(const u of [4.55,6.64,15.79,17.68]) wall.fixture(u,u+.43,.49,1.10,0,.17,anodized)
    }
  }
  face.fixture(0,width,3.43,3.64,-.24,.47,flashing)
  for(const [l,r] of [[0,.31],[6.25,6.49],[9.25,9.72],[13.79,width]]) {
    face.fixture(l,r,-.31,3.49,-.22,.055,siding,21)
  }
  face.surface(.30,13.79,2.61,3.46,siding,.018,21)
  face.signFace(label,5.62,1.04,3.28,2.91,.19)
  face.signFace(label+1,3.88,.94,11.75,2.89,.19)
  face.signFace(label+3,.43,.31,7.85,2.38,.093)
  face.shopfront(.40,6.21,0,2.58,gosanjaMartDoor,1.32,anodized,glass,.025,true)
  face.panel(.43,4.385,.16,.77,mint,.057)
  for(const u of [1.41,2.46,3.47]) face.panel(u-.021,u+.021,.72,2.18,anodized,.063)
  const roundSign=face.segment([6.33,.03],[6.33,.52],2.81)
  roundSign.round(.255,0,-.09,.08,.245,.245,cream)
  face.shopfront(9.73,13.74,0,2.53,gosanjaShoeDoor,1.14,anodized,glass,.025,true)
  face.panel(9.77,12.03,.08,.57,yellow,.063)
  face.signFace(label+2,1.90,.64,10.85,1.88,.078)
  face.fixture(6.47,9.34,-.10,2.55,-.15,.034,concrete,21)
  face.fixture(6.80,8.88,0,2.12,.038,.064,dark)
  face.fixture(7.85,8.85,.04,2.08,.065,.081,casing,20)
  for(let u=7.94;u<8.84;u+=.128) face.surface(u,u+.025,.05,2.07,anodized,.091,6)
  for(const [u,d] of [[gosanjaMartDoor+.66,.96],[gosanjaShoeDoor+.57,.85]]) {
    const leaf=face.segment([u,0],[u,-d])
    leaf.glass(.048,d-.04,.09,2.12,glass,1,.014,.30)
    leaf.fixture(0,.043,0,2.19,-.025,.027,anodized)
    leaf.fixture(d-.037,d,0,2.19,-.025,.027,anodized)
    leaf.fixture(0,d,0,.073,-.025,.027,anodized)
    leaf.fixture(0,d,2.11,2.19,-.025,.027,anodized)
    leaf.fixture(d-.18,d-.14,.87,1.09,-.071,.072,anodized)
  }
  face.ramp(.48,6.10,.11,.99,2.59,2.38,rust)
  face.fixture(.48,6.10,2.32,2.39,.96,1.01,rust)
  const doorRooms=[[.30,6.22,6.77,gosanjaMartDoor,.66],[9.72,13.79,4.35,gosanjaShoeDoor,.57]]
  for (const [l,r,depth,door,half] of doorRooms) {
    deck(l,r,-.30,depth,0,insideTile,45)
    face.ramp(door-half,door+half,.30,.92,0,-.17,entranceTile)
    box(l,l+.058,0,depth,0,2.57,siding)
    box(r-.058,r,0,depth,0,2.57,cream)
    box(l,r,depth-.07,depth,0,2.56,cream)
    box(l,r,0,depth,2.56,2.64,cream)
    for(let d=1.07;d<depth;d+=1.70) box((l+r)*.5-.58,(l+r)*.5+.58,d,d+.105,2.537,2.56,lamp,14)
  }

  deck(0,width,0,20.24,3.57,siding,21)
  // The tall dark house is set back from the low shops and has a narrow glazed roof volume.
  const left=3.83,right=12.35,near=8.33,far=18.85
  box(left,right,near,far,3.55,6.36,aubergine)
  const high=7.72
  face.face([[left,6.35],[right,6.35],[right-1.17,high],[left+1.55,high]],-near+.01,aubergine)
  face.face([[right,6.35],[left,6.35],[left+1.55,high],[right-1.17,high]],-far,rib)
  for(let u=left+.09;u<right;u+=.135) {
    const height=Math.min(high,6.35+(u-left)*.87,6.35+(right-u)*1.10)
    face.fixture(u,u+.017,3.59,height,-near+.006,-near+.017,rib)
  }
  const a=v(left,near,6.35),b=v(left+1.55,near,high),c=v(left+1.55,far,high),d=v(left,far,6.35)
  batch.quad(a,b,c,d,aubergine,[0,.76,-.65],6)
  batch.quad(v(right,far,6.35),v(right-1.17,far,high),v(right-1.17,near,high),v(right,near,6.35),aubergine,[0,.66,.75],6)
  deck(left+1.55,right-1.17,near,far,high,rib)
  for(const u of [left+.43,right-.74]) {
    face.glass(u,u+.48,4.97,6.03,glass,2,-near+.035,.83)
    face.fixture(u-.02,u+.51,5.47,5.50,-near+.017,-near+.067,anodized)
  }
  box(7.03,10.90,10.10,13.97,high,9.32,dark)
  face.glass(7.17,10.76,high+.10,9.27,glass,2,-10.085,.79)
  face.fixture(8.44,8.50,high+.10,9.26,-10.09,-10.05,dark)
  face.fixture(9.62,9.69,high+.10,9.26,-10.09,-10.05,dark)
  box(6.83,11.02,9.89,14.12,9.29,9.43,dark)

  const {cooler,display,shelf,back}=gosanjaMartFixtures
  box(cooler.left,cooler.right,cooler.near,cooler.far,0,2.27,cream)
  const refrigerator=face.segment([cooler.right+.009,-cooler.near],[cooler.right+.009,-cooler.far])
  for(let d=.05;d<refrigerator.width-.45;d+=.93) {
    refrigerator.surface(d,d+.86,.16,2.09,dark,.011,6)
    for(let y=.31;y<2.02;y+=.34) {
      refrigerator.fixture(d+.022,d+.84,y-.025,y,.013,.043,anodized)
      for(let u=d+.08,j=0;u<d+.75;u+=.138,j++) {
        refrigerator.fixture(u,u+.082,y,y+.16,.018,.066,packaging[j%packaging.length])
      }
    }
    refrigerator.glass(d+.02,d+.84,.18,2.04,glass,1,.080,.31)
    refrigerator.fixture(d,d+.038,.16,2.08,.078,.10,anodized)
  }
  box(display.left,display.right,display.near,display.far,0,.82,displayWood)
  box(display.left,display.right,display.near,display.far,.81,1.24,anodized)
  face.glass(display.left+.035,display.right-.035,.86,1.19,glass,1,-display.near+.002,.25)
  for(let i=0;i<9;i++) {
    const u=display.left+.08+i*.16
    box(u,u+.11,display.near+.13,display.near+.34,.846,.91,packaging[(i+1)%packaging.length])
  }
  for (const fixture of [shelf,back]) {
    for(let tier=0;tier<5;tier++) {
      const y=.29+tier*.39
      const {left:l,right:r,near,far}=fixture
      box(l,r,near,far,y-.04,y,cream)
      const rows=Math.ceil((far-near)/.29)
      const columns=Math.ceil((r-l)/.24)
      for(let row=0;row<rows;row++) for(let col=0;col<columns;col++) {
        const u=l+col*(r-l)/columns,d=near+row*(far-near)/rows
        if((fixture===back && row>0) || (fixture===shelf && col>0)) continue
        const tall=.14+.034*((row+col+tier)%4)
        const dye=packaging[(row+col+tier*3)%packaging.length]
        box(u+.018,u+.145,d+.019,d+.20,y,y+tall,dye)
        if(fixture===back) face.surface(u+.034,u+.128,y+tall*.31,y+tall*.67,cream,-d-.016,6)
        else box(u+.015,u+.021,d+.041,d+.17,y+tall*.22,y+tall*.38,cream)
      }
    }
  }
  const shoe=gosanjaShoeBench
  box(shoe.left,shoe.right,shoe.near,shoe.far,0,.83,casing,20)
  for(let i=0;i<4;i++) {
    const d=shoe.near+.19+i*.33
    box(shoe.left+.17,shoe.left+.61,d,d+.15,.83,.95,dark)
  }
}

type Pave = (outline:[number,number][],lift:number,tint:Color,kind:number)=>void
export function gosanjaShopSidewalk(pave:Pave) {
  const strip=(left:number,right:number,near:number,far:number,lift:number,tint:Color,kind:number)=>
    pave([gosanjaPoint(left,near),gosanjaPoint(right,near),gosanjaPoint(right,far),gosanjaPoint(left,far)],lift,tint,kind)
  strip(-.45,14.75,-3.26,-.08,.147,sidewalk,44)
  strip(-.45,14.75,-3.65,-3.26,.149,curbPavers,44)
  strip(-.45,14.75,-2.07,-1.76,.176,tactile,8)
}
