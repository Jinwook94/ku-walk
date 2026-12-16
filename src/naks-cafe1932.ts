import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { gamsungCafe as cafe } from './naks-shop-layout'

const tint=(value:string)=>new Color(value)
const down:Normal=[0,-1,0]
const indoorFinish=42
const porcelain=tint('#d5d8d4'), trim=tint('#9a9c95'), glass=tint('#8d948d'), aluminum=tint('#8b918d')
const red=tint('#ad2937'), wine=tint('#7b3444'), cloth=tint('#c23e48'), coffee=tint('#796450')
const white=tint('#eee8da'), rib=tint('#b5a99a'), warm=tint('#ffdf9c'), black=tint('#2f3432')
const grayFloor=tint('#484641'), terra=tint('#aaa397'), wood=tint('#876b50'), paper=tint('#d7c7b2')
const plaster=tint('#d6cbb8'), ceiling=tint('#c3baa7'), baseboard=tint('#756858')

export function gamsungMainFacade(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const l=w*cafe.left,r=w*cafe.right,a=w*cafe.doorLeft,b=w*cafe.doorRight
  const {floor,soffit}=cafe
  const pier=r-.67, sashEnd=l+w*.104
  wall.surface(l,r,0,floor,trim,0,20)
  wall.fixture(l,r,floor-.14,floor,.006,.19,aluminum)
  wall.surface(l,r,soffit,3.62,porcelain,.121,21)
  wall.fixture(pier,r,floor,soffit,-.05,.138,porcelain)
  wall.fixture(sashEnd,a-.027,floor,soffit,-.048,.104,porcelain)
  wall.surface(l,sashEnd,floor,1.247,red,.118,21)
  wall.fixture(l-.01,sashEnd+.012,1.23,1.291,-.09,.181,aluminum)
  wall.translucentPane(glazing,l+.035,sashEnd-.026,1.30,2.672,glass,.097)
  wall.fixture(l-.02,sashEnd+.015,2.667,2.715,-.11,.124,white)
  wall.fixture(l-.015,l+.031,1.29,2.72,-.08,.117,white)
  wall.fixture(sashEnd-.38,sashEnd-.34,1.289,2.72,-.047,.127,aluminum)

  wall.fixture(a-.04,a+.029,floor,2.779,-.08,.152,red)
  wall.fixture(b-.035,b+.04,floor,2.779,-.077,.152,red)
  wall.fixture(a,pier,2.739,2.785,-.077,.144,red)
  wall.translucentPane(glazing,b+.039,pier-.018,floor+.046,2.734,glass,.080)
  const division=b+(pier-b)*.46
  wall.fixture(division-.017,division+.016,floor,2.74,-.048,.104,aluminum)
  wall.fixture(b,pier,floor,floor+.049,-.034,.108,aluminum)
  // The red-framed entrance leaf rests against the right jamb in the open position.
  wall.side(b+.042,floor+.047,2.698,-.84,-.014,-1,glass,22,.39)
  wall.side(b+.048,floor+.047,2.698,-.84,-.014,1,glass,22,.39)
  for(const y of [floor+.028,2.715]) wall.fixture(b+.026,b+.067,y-.022,y+.023,-.86,.005,red)
  for(const v of [-.842,-.019]) wall.fixture(b+.022,b+.073,floor,2.747,v-.022,v+.022,red)
  wall.fixture(b+.020,b+.092,1.167,1.838,-.769,-.737,aluminum)

  wall.shopAwning(l-.057,pier+.078,2.934,2.754,.77,cloth,red)
  wall.naksSign('naksCafeWordmark',offset,(l+r)*.5+.20,3.252,.149)
  wall.naksSign('naksCafeWindowType',offset,b+(pier-b)*.45,2.26,.100)
  wall.naksSign('naksCafePoster',offset,sashEnd-.18,1.62,.22)
  wall.fixture(sashEnd-.36,sashEnd+.03,floor-.086,floor-.032,.12,.36,black)
  wall.fixture(pier+.18,pier+.43,1.74,1.835,.137,.191,porcelain)
}

export function gamsungSideFacade(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width, {floor,soffit,sideGlass}=cafe
  wall.surface(0,w,soffit,3.62,porcelain,.093,21)
  wall.surface(0,1.12,0,soffit,porcelain,.107,21)
  wall.surface(sideGlass,w,0,soffit,porcelain,0,21)
  wall.surface(1.12,sideGlass,0,floor,aluminum,.143,20)
  for(const [left,right] of [[1.13,4.98],[5.44,sideGlass-.95]]) {
    wall.translucentPane(glazing,left+.026,right-.028,floor+.069,2.70,glass,.067)
    const jamb=(left+right)*.50
    wall.fixture(jamb-.024,jamb+.024,floor,2.72,-.099,.103,porcelain)
    wall.fixture(left,right,floor,floor+.073,-.092,.127,aluminum)
    wall.fixture(left,right,2.691,2.742,-.09,.116,porcelain)
    for(const u of [left,right]) wall.fixture(u-.030,u+.032,floor,2.742,-.09,.115,porcelain)
  }
  for(const [left,right] of [[4.98,5.44],[sideGlass-.95,sideGlass]]) {
    wall.fixture(left,right,0,soffit,-.035,.105,porcelain)
  }
  wall.shopAwning(1.07,sideGlass+.17,2.913,2.711,.68,cloth,red)
  wall.naksSign('naksCafeSideText',offset,4.80,3.293,.107)
  for(const u of [.39,.80]) wall.fixture(u-.076,u+.076,1.59,1.818,.107,.166,white)
  for(let y=.51;y<=1.71;y+=.59) {
    wall.fixture(sideGlass-.61,sideGlass-.083,y,y+.51,.092,.355,aluminum)
    for(let v=y+.065;v<y+.473;v+=.062) wall.surface(sideGlass-.56,sideGlass-.142,v,v+.023,black,.361,6)
  }
}

export function gamsungInterior(wall:Wall,offset:number) {
  const w=wall.width
  const {left,right,floor,soffit,depth,takeout,counter,terminal,display,beamColumns,benches,tables,stools,backRoom}=cafe
  const l=w*left,r=w*right
  wall.deck(l,r,floor,-depth,0,grayFloor,indoorFinish)
  wall.deck(l,r,floor+.007,-depth,-5.06,terra,indoorFinish)
  for(let d=-.60;d>-depth;d-=.60) {
    wall.deck(l,r,floor+(d<-5.06?.012:.004),d-.006,d+.006,d<-5.06?paper:black,6)
  }
  for(let u=l+.60;u<r;u+=.60) {
    wall.deck(u-.006,u+.006,floor+.004,-5.06,0,black,6)
    wall.deck(u-.006,u+.006,floor+.012,-depth,-5.06,paper,6)
  }
  wall.deck(l,r,soffit,-depth,0,ceiling,indoorFinish,down)
  wall.side(l+.009,floor,soffit,-depth,0,1,plaster,indoorFinish)
  wall.side(r-.016,floor,soffit,-depth,-cafe.sideGlass,-1,plaster,indoorFinish)
  wall.surface(l,r,floor,soffit,plaster,-depth,indoorFinish)
  wall.side(l+.018,floor,floor+.123,-depth,0,1,baseboard,indoorFinish)
  wall.side(r-.024,floor,floor+.123,-depth,-cafe.sideGlass,-1,baseboard,indoorFinish)
  wall.surface(l,r,floor,floor+.123,baseboard,-depth+.012,indoorFinish)
  wall.surface(w*.725,r,floor+.35,floor+.91,terra,-depth+.016,indoorFinish)
  const lettering=w*.855
  wall.surface(lettering-1.53,lettering+1.53,1.84,2.491,tint('#9f9a8f'),-depth+.022,indoorFinish)
  wall.naksSign('naksCafeWallType',offset,lettering,2.158,-depth+.026)
  for(const y of [1.865,2.465]) {
    wall.surface(lettering-1.43,lettering+1.43,y,y+.014,white,-depth+.030,34,.89)
  }
  for(const d of [-2.91,-5.34,-8.12]) {
    wall.fixture(l,r,2.618,soffit,d-.155,d+.151,plaster)
    wall.deck(l,r,2.616,d-.154,d+.15,ceiling,indoorFinish,down)
  }
  for(const u of [.696,.834,.949]) for(const [i,d] of [-.89,-2.15,-3.73,-5.94,-8.76].entries()) {
    const length=.236+(i%3)*.084
    wall.round(w*u,d,soffit-length,soffit,.006,.006,aluminum)
    wall.round(w*u,d,soffit-length-.195,soffit-length,.014,.014,warm,warm,34)
  }
  wall.round(w*.868,-6.98,2.802,soffit,.519,.493,black)
  wall.round(w*.868,-6.98,2.767,2.804,.487,.521,white)
  wall.round(w*.868,-6.98,2.762,2.767,.307,.309,aluminum)

  for(const [i,column] of beamColumns.entries()) {
    const a=w*column.left,b=w*column.right,near=-column.near,far=-column.far
    wall.fixture(a,b,floor,soffit,far,near,plaster)
    for(let u=a+.027;u<b-.018;u+=.036) wall.surface(u,u+.008,floor+.06,2.21,rib,near+.007,6)
    for(let v=far+.026;v<near-.013;v+=.036) wall.side(b+.007,floor+.06,2.21,v,v+.008,1,rib,6)
    wall.fixture(a+.071,b-.076,1.927,1.972,near+.009,near+.048,warm)
    wall.fixture(a-.017,b+.018,floor+.81,floor+.955,far-.018,near+.019,i===0?wine:coffee)
  }
  for(const [i,bench] of benches.entries()) {
    const {left,right,near,far}=bench
    wall.fixture(w*left,w*right,floor,floor+.367,-far,-near,i===2?terra:white)
    wall.fixture(w*left-.027,w*right+.029,floor+.363,floor+.459,-far,-near,i===1?coffee:wine)
  }
  for(const [i,table] of tables.entries()) {
    const u=w*(table.left+table.right)*.5,d=-(table.near+table.far)*.5
    const top=floor+.70
    wall.round(u,d,floor,floor+.061,.184,.177,white)
    wall.round(u,d,floor+.058,top,.032,.027,white)
    if(i<3) {
      wall.fixture(u-.262,u+.262,top,top+.036,d-.125,d+.122,white)
      for(const end of [d-.124,d+.122]) wall.round(u,end,top,top+.037,.261,.261,white)
    } else {
      wall.fixture(u-.366,u+.366,top,top+.041,d-.31,d+.31,wood)
    }
  }
  for(const [i,stool] of stools.entries()) {
    const u=w*(stool.left+stool.right)*.5,d=-(stool.near+stool.far)*.5
    const upholstery=i%2===0?wine:coffee
    wall.round(u,d,floor+.011,floor+.431,.193,.234,upholstery)
  }
  wall.fixture(w*backRoom.left,w*backRoom.right,floor,soffit,-backRoom.far,-backRoom.near,plaster)

  for(const bay of [takeout,counter]) {
    const a=w*bay.left,r=w*bay.right
    wall.fixture(a,r,floor+.063,1.529,-bay.far,-bay.near,red)
    wall.fixture(a-.035,r+.041,1.528,1.590,-bay.far-.043,-bay.near+.039,white)
    wall.side(r+.006,floor+.067,floor+.097,-bay.far,-bay.near,1,warm,34)
  }
  wall.fixture(w*counter.left+.08,w*counter.right-.26,1.59,1.993,-3.79,-3.12,aluminum)
  wall.surface(w*counter.left+.16,w*counter.right-.35,1.722,1.935,black,-3.105,6)
  wall.fixture(w*.666,w*.772,2.219,2.663,-4.690,-4.638,black)
  for(let i=0;i<3;i++) {
    const u=w*.677+i*.161
    wall.round(u,-2.71,1.59,1.819,.034,.051,paper)
    wall.round(u,-2.71,1.823,1.836,.056,.057,white)
    wall.naksSign('naksCafeMenu',offset,w*.679+i*.652,2.436,-4.627)
  }
  wall.fixture(w*terminal.left,w*terminal.right,floor,2.144,-terminal.far,-terminal.near,white)
  wall.fixture(w*terminal.left+.053,w*terminal.right-.052,1.49,2.111,-terminal.near,-terminal.near+.034,black)
  wall.naksSign('naksCafeKiosk',offset,w*(terminal.left+terminal.right)*.5,1.798,-terminal.near+.039)
  wall.fixture(w*display.left,w*display.right,floor,1.542,-display.far,-display.near,white)
  for(let i=0;i<4;i++) {
    const u=w*display.left+.10+i*.16
    wall.fixture(u,u+.11,1.543,1.74,-display.far+.027,-display.near-.049,[paper,wine,warm,coffee][i])
  }
}
