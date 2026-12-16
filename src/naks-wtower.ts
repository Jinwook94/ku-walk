import { Color } from 'three'
import type { Normal, GeometryBatch } from './meshes'
import type { Wall } from './gwanak-facades'
import { starbucksCafe as cafe } from './naks-shop-layout'
import type { naksLabels } from './neighborhood-labels'

const tint=(value:string)=>new Color(value)
const facade=tint('#28343c'), steel=tint('#818c90'), black=tint('#2a2d2c'), blueGlass=tint('#607e99')
const navy=tint('#273a55'), band=tint('#404357'), gold=tint('#bd9c49'), silver=tint('#bbc4c4')
const clear=tint('#a0a7a0'), gray=tint('#777771'), stone=tint('#b0ad9f'), plaster=tint('#d1c9b9')
const oak=tint('#987046'), marble=tint('#4d4c47'), charcoal=tint('#393d3d'), teal=tint('#3b758c')
const olive=tint('#716f54'), tan=tint('#b08b68'), artWall=tint('#2f4952'), cream=tint('#ead9b9')
const indoor=42
const down:Normal=[0,-1,0]

type Label = keyof typeof naksLabels

export function wTower(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.80 && w>18
  const shopSide=normal[0]>.76 && w>9
  wall.surface(0,w,front||shopSide?cafe.soffit:0,h,facade,0,21,.69)
  if (!front && !shopSide) {
    if(w>7) wall.glass(w*.20,w*.83,4.41,h-.62,blueGlass,12,.049,.75)
    return
  }
  curtainWall(wall,offset,shopSide)
  if(!glazing) return
  if(front) storeFront(wall,glazing,offset)
  else sideWindows(wall,glazing,offset)
}

function curtainWall(wall:Wall,offset:number,side:boolean) {
  const {width:w,height:h}=wall
  wall.glass(.105,w-.127,4.18,h-.15,blueGlass,19,.067,.88)
  wall.panel(.06,w-.08,4.15,9.27,navy,.115,21)
  for(const x of [.154,.318,.484,.655,.828]) {
    wall.surface(w*x-.012,w*x+.012,4.16,9.28,band,.124,6)
  }
  for(const y of [5.08,6.18,7.84]) wall.surface(.06,w-.08,y,y+.029,band,.125,6)
  wall.panel(.06,w-.08,9.27,10.36,band,.167,21)
  wall.panel(.06,w-.08,10.36,12.94,navy,.141,21)
  wall.face([[w*.45,10.44],[w-.075,10.44],[w-.075,12.88],[w*.52,12.88]],.149,silver,21)
  wall.panel(.076,w-.084,12.95,13.054,gold,.168)
  wall.panel(.055,.115,4.16,13.06,gold,.170)
  wall.panel(w-.122,w-.058,4.16,13.06,gold,.170)
  wall.panel(.079,w*.43,9.37,9.45,gold,.184)
  wall.face([[w*.43,9.37],[w*.505,10.21],[w*.505,10.32],[w*.43,9.48]],.185,gold)
  wall.panel(w*.505,w-.063,10.21,10.32,gold,.184)
  if(side) {
    wall.naksSign('naksWtowerPainSide',offset,w*.526,7.24,.131)
    wall.naksSign('naksWtowerHoursSide',offset,w*.402,5.80,.131)
    wall.naksSign('naksWtowerPCSide',offset,w*.172,9.95,.182)
    wall.naksSign('naksWtowerMedicineSide',offset,w*.462,15.21,.092)
    for(const y of [14.14,15.37,16.56]) wall.panel(.046,w-.07,y,y+.078,black,.136)
    return
  }
  const words=[
    'naksWtowerSpine','naksWtowerJoint','naksWtowerPain','naksWtowerManual','naksWtowerPhysio','naksWtowerNonSurgical',
  ] satisfies Label[]
  for(const [index,key] of words.entries()) wall.naksSign(key,offset,w*(.208+index*.141),6.86,.133)
  wall.naksSign('naksWtowerFloors',offset,w*.341,5.53,.137)
  wall.naksSign('naksWtowerPhone',offset,w*.802,5.54,.137)
  wall.naksSign('naksWtowerClinicEn',offset,w*.493,4.60,.138)
  wall.naksSign('naksWtowerClinic',offset,w*.743,9.77,.185)
  wall.naksSign('naksComma1933',offset,w*.342,9.90,.187)
  wall.naksSign('naksWtowerSpecialties',offset,w*.244,11.31,.151)
  wall.naksSign('naksWtowerHours',offset,w*.736,11.76,.155)
  wall.naksSign('naksWtowerMedicine',offset,w*.484,14.99,.102)
  for(const y of [13.61,16.42,20.73,24.11,27.61,31.44]) wall.panel(.094,w-.109,y,y+.072,black,.128)
}

function storeFront(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit}=cafe
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.surface(0,l,0,soffit,facade,0,21,.69)
  wall.surface(l,r,0,floor,gray,0,21,.61)
  wall.surface(r,w,0,soffit,facade,0,21,.62)
  const pharmacy=w*.271
  wall.shopfront(w*.065,pharmacy,.20,2.66,w*.175,1.20,tint('#bc9b38'),clear,.137)
  wall.panel(w*.068,pharmacy,2.66,3.59,black,.147)
  wall.naksSign('naksVitamin',offset,w*.168,3.17,.162)
  wall.naksSign('naksWtowerDrug',offset,w*.239,1.96,.168)
  wall.shopfront(pharmacy+.055,l-.05,.23,2.71,w*.325,1.15,steel,clear,.121)
  wall.panel(pharmacy+.05,l-.035,2.71,3.56,black,.134)
  wall.naksSign('naksWtowerAddress',offset,l-.174,2.08,.159)

  const joints=[l,w*.419,w*.520,a,b,w*.710,w*.802,w*.889,r]
  for(let i=0;i<joints.length-1;i++) {
    const [from,to]=joints.slice(i,i+2)
    if(from!==a) wall.translucentPane(glazing,from+.024,to-.024,floor+.061,soffit-.033,clear,.084)
    else wall.translucentPane(glazing,from+.03,to-.03,2.627,soffit-.031,clear,.083)
  }
  for(const u of joints) wall.fixture(u-.020,u+.020,floor,soffit,-.058,.113,steel)
  for(const y of [floor+.041,2.626,3.748]) wall.fixture(l,r,y,y+.043,-.052,.101,steel)
  wall.fixture(a,b,floor-.039,floor+.005,-.15,.203,steel)
  wall.deck(a-.04,b+.04,floor-.037,.004,.28,gray,20)
  wall.deck(a+.22,b-.20,floor-.053,.36,.57,gold,9)
  wall.fixture(a-.09,b+.12,2.657,2.826,.035,1.02,black)
  wall.deck(a-.084,b+.11,2.652,.034,1.013,black,6,down)
  wall.deck((a+b)*.5-.108,(a+b)*.5+.108,2.648,.41,.61,cream,34,down)
  wall.naksSign('naksCoffee',offset,(a+b)*.5-.153,3.569,.124)
  for(const [u,swing] of [[a+.014,1],[b-.014,-1]]) {
    wall.side(u,floor+.051,2.586,-.89,.074,swing,clear,22,.36)
    for(const y of [floor+.030,2.593]) wall.fixture(u-.02,u+.024,y,y+.036,-.902,.081,black)
    for(const d of [-.886,.061]) wall.fixture(u-.021,u+.025,floor,2.615,d-.014,d+.016,black)
    wall.fixture(u-.046,u+.049,1.073,1.668,-.821,-.78,steel)
  }
  storeInterior(wall,offset)
}

function sideWindows(wall:Wall,glazing:GeometryBatch,offset:number) {
  const {width:w}=wall
  const {floor,soffit}=cafe
  wall.surface(0,w,0,floor,gray,0,21,.53)
  const bays=8
  for(let i=0;i<bays;i++) {
    const l=w*i/bays,r=w*(i+1)/bays
    wall.translucentPane(glazing,l+.026,r-.026,floor+.056,soffit-.06,clear,.077)
    wall.fixture(l-.022,l+.022,floor,soffit,-.045,.104,steel)
  }
  for(const y of [floor+.043,2.63,3.75]) wall.fixture(.053,w-.038,y,y+.042,-.041,.101,steel)
  wall.naksSign('naksWtowerSideRound',offset,w*.299,2.28,.113)
}

function storeInterior(wall:Wall,offset:number) {
  const w=wall.width
  const {left,right,soffit,floor,depth,slats,service,stockroom,case:display,bench,sharedTable,pillars,tables}=cafe
  const l=w*left,r=w*right
  wall.deck(l,r,floor,-depth,0,marble,indoor)
  wall.deck(l,r,soffit,-depth,0,plaster,indoor,down)
  wall.side(l+.016,floor,soffit,-depth,0,1,plaster,indoor)
  wall.surface(l,r,floor,soffit,artWall,-depth,indoor)
  for(let u=l+.62;u<r;u+=.62) wall.deck(u-.006,u+.006,floor+.003,-depth,0,gray,6)
  for(let d=-.62;d>-depth;d-=.62) wall.deck(l,r,floor+.003,d-.006,d+.006,gray,6)

  for(let u=w*slats.left;u<w*slats.right;u+=.126) wall.fixture(u,u+.046,floor+.018,3.818,-slats.far,-slats.near,oak,indoor)
  for(const pillar of pillars) wall.fixture(w*pillar.left,w*pillar.right,floor,soffit,-pillar.far,-pillar.near,stone,indoor)
  for(const d of [-1.79,-5.43,-9.52]) {
    wall.fixture(l,r,soffit-.27,soffit,d-.153,d+.150,plaster,indoor)
    wall.deck(l,r,soffit-.270,d-.153,d+.15,plaster,indoor,down)
  }
  for(const u of [w*.522,w*.807]) {
    wall.fixture(u-.022,u+.022,3.808,3.865,-11.06,-.28,charcoal,indoor)
    for(const d of [-1.03,-3.37,-6.61,-8.33,-10.09]) {
      wall.round(u,d,3.485,3.821,.012,.012,charcoal)
      wall.round(u,d,3.371,3.486,.055,.042,cream,charcoal,34)
    }
  }
  wall.round(w*.781,-3.70,3.954,4.163,.37,.42,plaster,gray,indoor)
  for(const x of [-.194,-.097,0,.097,.194]) wall.deck(w*.781+x-.025,w*.781+x+.026,3.951,-3.954,-3.446,gray,6,down)

  const barR=w*service.right
  wall.fixture(l,w*stockroom.right,floor,soffit,-stockroom.far,-stockroom.near,stone,indoor)
  wall.fixture(l,barR,floor,1.39,-service.far,-service.near,teal,indoor)
  wall.fixture(l-.012,barR+.053,1.363,1.428,-service.far-.004,-service.near+.057,marble,indoor)
  for(let d=-service.near-.04;d>-service.far;d-=.043) wall.side(barR+.005,floor+.041,1.368,d-.011,d+.003,1,artWall,indoor)
  const glassLeft=w*display.left,glassRight=w*display.right
  wall.fixture(glassLeft,glassRight,floor,1.004,-display.far,-display.near,charcoal,indoor)
  wall.fixture(glassLeft,glassRight,1.829,1.875,-display.far,-display.near,charcoal,indoor)
  for(const d of [-display.far,-display.near]) wall.fixture(glassLeft,glassRight,1.005,1.831,d-.018,d+.018,charcoal)
  wall.side(glassRight+.003,1.014,1.825,-display.far,-display.near,1,clear,22,.26)
  for(const y of [1.032,1.247,1.47]) {
    wall.fixture(glassLeft,glassRight,y,y+.029,-display.far,-display.near,cream,indoor)
    for(const d of [-2.36,-2.61,-2.93,-3.22]) wall.round(glassRight-.137,d,y+.033,y+.098,.10,.079,tan,cream,indoor)
  }
  for(const d of [-4.31,-5.29,-6.24]) {
    wall.fixture(barR-.607,barR-.104,1.43,1.847,d-.178,d+.177,steel,indoor)
    wall.fixture(barR-.467,barR-.112,1.562,1.724,d-.173,d+.176,black,indoor)
    wall.round(barR-.148,d+.218,1.429,1.546,.049,.056,cream,tan,indoor)
  }
  for(const u of [w*.400,w*.476]) wall.naksSign('naksWtowerCafeMenu',offset,u,2.473,-service.far+.042)

  wall.fixture(w*bench.left,w*bench.right,floor,.946,-bench.far,-bench.near,tan,indoor)
  wall.fixture(w*bench.left,w*bench.right,.948,1.54,-bench.far,-bench.far+.167,tan,indoor)
  for(const [u,y,key] of [[.573,2.44,'naksWtowerHarvest'],[.646,2.74,'naksWtowerCoffeeArt'],
    [.722,2.26,'naksWtowerHarvest'],[.792,2.67,'naksWtowerCoffeeArt'],[.873,2.47,'naksWtowerHarvest']] as const) {
    const x=w*u
    wall.fixture(x-.62,x+.62,y-.347,y+.347,-depth+.013,-depth+.036,oak,indoor)
    wall.naksSign(key,offset,x,y,-depth+.045)
  }
  for(const table of tables) {
    const center=w*(table.left+table.right)*.5,d=-(table.near+table.far)*.5
    wall.round(center,d,floor,floor+.70,.095,.046,black,black,indoor)
    wall.round(center,d,floor+.70,floor+.748,.278,.272,oak,tan,indoor)
    chair(wall,center,d+.43,1)
    if(table.far<9) chair(wall,center,d-.43,-1)
  }
  const surfaceLeft=w*sharedTable.left,surfaceRight=w*sharedTable.right
  const center=(surfaceLeft+surfaceRight)*.5
  wall.fixture(surfaceLeft+.48,surfaceRight-.48,floor+.722,floor+.772,-sharedTable.far+.17,-sharedTable.near-.178,oak,indoor)
  for(const d of [-5.91,-7.22,-8.44]) {
    wall.fixture(center-.21,center+.21,floor,floor+.729,d-.043,d+.043,charcoal,indoor)
    for(const side of [-1,1]) chair(wall,center+side*.78,d,side)
    wall.fixture(center-.014,center+.014,floor+.775,floor+1.231,d-.016,d+.018,charcoal,indoor)
    wall.fixture(center-.42,center+.42,floor+1.229,floor+1.277,d-.048,d+.044,black,indoor)
    wall.deck(center-.40,center+.40,floor+1.227,d-.035,d+.035,cream,34,down)
  }
}

function chair(wall:Wall,u:number,d:number,facing:number) {
  const {floor}=cafe
  wall.round(u,d,floor+.379,floor+.464,.185,.225,olive,olive,indoor)
  for(const x of [u-.139,u+.139]) for(const depth of [d-.115,d+.115]) {
    wall.fixture(x-.017,x+.017,floor,floor+.425,depth-.017,depth+.017,oak,indoor)
  }
  const back=d+.156*facing
  wall.fixture(u-.194,u+.194,floor+.413,floor+.869,back-.041,back+.042,olive,indoor)
  for(const x of [u-.17,u+.17]) wall.round(x,back,floor+.467,floor+.815,.052,.029,olive,olive,indoor)
}
