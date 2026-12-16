import { Color } from 'three'
import type { GeometryBatch, Normal } from './meshes'
import type { Wall } from './gwanak-facades'
import { ahnmill, ahnmillBuilding, socratesBuilding, socratesPorch, spaghettiStory, spaghettiStoryBuilding } from './naks-shop-layout'

const brick=new Color('#8e5040'), brickShade=new Color('#754839')
const cream=new Color('#c8b99b'), stone=new Color('#a29c8f'), paleStone=new Color('#b4aba0')
const metal=new Color('#5e6565'), tar=new Color('#292a28'), charcoal=new Color('#424542')
const teal=new Color('#456b73'), glass=new Color('#577d82'), trim=new Color('#bdb8a5')
const pine=new Color('#95623f'), darkPine=new Color('#60432e'), cafeWood=new Color('#63584b')
const cafeGray=new Color('#66655e'), linen=new Color('#d5cabe'), green=new Color('#465b40')
const warmLight=new Color('#e8c390'), down:Normal=[0,-1,0]

function windows(wall:Wall,l:number,r:number,low:number,high:number,divisions:number,
                 frame:Color,ink:Color,depth=.073,horizontal?:number) {
  wall.glass(l,r,low,high,ink,1,depth,.78)
  for(let i=0;i<=divisions;i++){
    const at=l+(r-l)*i/divisions
    wall.panel(at-.028,at+.029,low,high,frame,depth+.02)
  }
  for(const y of [low,high]){
    wall.panel(l,r,y-.033,y+.035,frame,depth+.021)
  }
  if(horizontal!==undefined) wall.panel(l,r,horizontal-.027,horizontal+.028,frame,depth+.020)
}

function openLeaf(wall:Wall,glazing:GeometryBatch,hinge:number,y:number,span:number,
                  height:number,tint:Color,frame:Color,woodBase=0) {
  const open=wall.segment([hinge,.145],[hinge+.042,-span])
  open.translucentPane(glazing,.050,span-.040,y+woodBase+.028,height-.036,tint,.022)
  if(woodBase)open.fixture(.032,span-.026,y+.04,y+woodBase,0,.060,frame,21)
  for(const x of [.030,span-.030])open.fixture(x-.022,x+.022,y,height,.010,.053,frame)
  for(const h of [y+.029,y+woodBase+.027,height-.027]){
    open.fixture(.012,span-.011,h-.023,h+.025,.012,.055,frame)
  }
  open.fixture(span-.103,span-.078,y+.86,y+1.03,.052,.096,trim)
}

function room(wall:Wall,plan:{left:number;right:number;floor:number;soffit:number;depth:number},
              side:Color,floor:Color,ceiling:Color) {
  const {width:w}=wall,{left,right,soffit,depth}=plan,y=plan.floor
  const l=w*left,r=w*right
  wall.deck(l,r,y,-depth,.025,floor,20)
  wall.deck(l,r,soffit,-depth,.025,ceiling,6,down)
  wall.surface(l,r,y,soffit,side,-depth,21,.49)
  wall.side(l,y,soffit,-depth,0,1,side)
  wall.side(r,y,soffit,-depth,0,-1,side)
}

function diningFurniture(wall:Wall,l:number,r:number,near:number,far:number,y:number) {
  const center=(l+r)*.5,depth=(near+far)*.5
  wall.fixture(l,r,y+.667,y+.725,-far,-near,pine,21,.37)
  wall.fixture(l+.035,r-.035,y+.724,y+.73,-far+.078,-near-.077,cream)
  wall.round(center,-depth,y+.018,y+.62,.048,.053,tar)
  wall.fixture(center-.21,center+.21,y+.015,y+.048,-depth-.19,-depth+.19,tar)
  for(const [back,face] of [[-near+.14,-near+.30],[-far-.30,-far-.14]]){
    wall.fixture(center-.18,center+.18,y+.375,y+.427,back,face,pine)
    wall.fixture(center-.179,center+.179,y+.43,y+.74,back-.034,back+.022,pine)
    for(const x of [center-.14,center+.14])wall.fixture(x-.021,x+.023,y,y+.377,back+.01,face-.01,tar)
  }
}

function pastaDining(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor:y,soffit,depth,display,tables}=spaghettiStory
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  room(wall,spaghettiStory,cream,stone,cream)
  wall.ramp(a-.062,b+.064,-.026,.55,y,y-.13,stone)
  wall.panel(l,r,soffit-.08,3.22,green,.168)
  wall.naksSign('naksSpaghettiStory',offset,w*.614,2.97,.184)
  wall.surface(l-.029,a,y,2.47,cream,.137,21)
  wall.panel(b,r,y,2.47,cream,.12,21)
  for(let h=y+.045;h<2.41;h+=.074)wall.panel(b+.099,r-.09,h,h+.013,trim,.137)
  const dl=w*display.left,dr=w*display.right
  wall.fixture(dl-.045,dr+.035,y+.08,2.09,-.13,.158,darkPine)
  wall.translucentPane(glazing,dl,dr,y+.195,2.031,glass,.182)
  for(let j=0;j<3;j++){
    const h=y+.26+j*.45
    wall.fixture(dl,dr,h,h+.044,-.56,.156,darkPine)
    wall.fixture(dl,dr,h+.36,h+.382,.062,.151,warmLight,42)
    for(let i=0;i<4;i++){
      const x=dl+(dr-dl)*(i+.5)/4
      wall.round(x,-.018,h+.055,h+.164,.088,.051,new Color(j===1?'#c1995d':'#d3be91'))
    }
  }
  for(const span of [a,b])wall.fixture(span-.031,span+.030,y,2.49,.048,.175,darkPine)
  wall.panel(a,b,2.46,2.52,darkPine,.157)
  openLeaf(wall,glazing,a+.045,y,b-a-.09,2.47,glass,darkPine,1.09)
  const wallTrim=y+.93
  wall.side(l+.016,wallTrim,wallTrim+.18,-depth,.013,1,green)
  wall.side(r-.016,wallTrim,wallTrim+.18,-depth,.013,-1,green)
  wall.panel(l,r,wallTrim,wallTrim+.18,green,-depth+.022)
  const west=wall.segment([l+.018,-7.44],[l+.018,-.33])
  const east=wall.segment([r-.019,-.33],[r-.019,-7.44])
  for(const edge of [west,east]) {
    edge.surface(.04,edge.width-.06,2.34,soffit,green,.014,21,.22)
    for(const at of [1.29,3.72,6.04]){
      edge.fixture(at-.022,at+.023,y,2.36,.026,.065,darkPine)
    }
  }
  west.naksSign('naksPastaMural',offset,3.11,1.49,.030)
  east.naksSign('naksPastaMural',offset,2.75,1.60,.030)
  for(const table of tables.slice(0,-1)) {
    diningFurniture(wall,w*table.left,w*table.right,table.near,table.far,y)
  }
  wall.fixture(w*.625,w*.938,y,y+1.04,-8.60,-7.91,darkPine,21)
  wall.fixture(w*.610,w*.945,y+1.02,y+1.073,-8.62,-7.86,pine)
  for(const d of [1.79,4.23,6.54]){
    wall.round(w*.59,-d,1.995,2.073,.207,.198,warmLight,new Color('#ce7c34'),42)
    wall.round(w*.59,-d,2.072,2.167,.198,.154,new Color('#c77f43'),warmLight,42)
    wall.round(w*.59,-d,2.166,2.224,.155,.062,warmLight,new Color('#a15037'),42)
    wall.round(w*.59,-d,2.221,soffit,.012,.013,tar)
  }
}

function spaghetti(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.75 && w>7 && !!glazing
  if(!front){
    wall.surface(0,w,-.05,h,brickShade,0,23)
    for(const y of [4.02,7.38,10.62]){
      if(w>6)windows(wall,w*.29,w*.61,y,y+1.15,2,trim,teal)
    }
    return
  }
  wall.surface(0,w,3.19,h,brick,0,23)
  wall.surface(0,w*.232,-.02,3.19,stone,0,21,.27)
  wall.shopfront(w*.029,w*.198,.145,2.50,w*.107,.87,darkPine,teal,.094)
  wall.panel(.02,w*.224,2.51,2.72,paleStone,.091,21)
  for(const [i,y] of [4.14,7.62,11.07].entries()){
    for(const [l,r] of [[.269,.525],[.609,.897]]){
      windows(wall,w*l,w*r,y,y+1.42,2,trim,teal)
      wall.panel(w*l-.042,w*r+.053,y-.085,y-.029,stone,.146)
    }
    windows(wall,w*.034,w*.109,y-.32,y+1.57,1,darkPine,teal)
    wall.naksSign((['naksPastaClinic','naksPastaMusic','naksPastaChurch'] as const)[i],offset,w*.581,y+1.82,.144)
  }
  wall.panel(w*.773,w*.984,.19,3.22,stone,.055)
  pastaDining(wall,glazing,offset)
}

function cafeInterior(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,revealLeft,doorRight,floor:y,soffit,bench,communal,coffeeBar}=ahnmill
  const l=w*left,r=w*right,a=w*revealLeft,b=w*doorRight
  room(wall,ahnmill,cafeGray,paleStone,charcoal)
  wall.ramp(a-.061,b+.061,-.021,.54,y,y-.075,stone)
  wall.surface(l,a,0,soffit,cafeGray,.071,21,.64)
  wall.surface(b,r,0,soffit,cafeGray,.071,21,.64)
  wall.surface(a,b,2.64,soffit,cafeGray,.071,21,.64)
  wall.naksSign('naksAhnmill',offset,w*.327,1.72,.090)
  wall.fixture(a-.075,a+.035,y,2.68,-.141,.089,charcoal)
  wall.fixture(b-.035,b+.075,y,2.68,-.141,.089,charcoal)
  wall.fixture(a-.075,b+.075,2.645,2.73,-.141,.093,charcoal)
  // A wide recessed glazing bay and a frameless door beside its fixed pane.
  wall.translucentPane(glazing,a+.046,a+.31,y+.015,2.63,glass,-.055)
  wall.fixture(a+.286,a+.323,y,2.66,-.083,-.037,tar)
  openLeaf(wall,glazing,a+.337,y,b-a-.395,2.64,glass,tar)
  wall.fixture(w*bench.left,w*bench.right,y+.025,y+.464,-bench.far,-bench.near,cafeWood)
  wall.fixture(w*communal.left,w*communal.right,y+.686,y+.735,-communal.far,-communal.near,charcoal)
  for(const d of [2.31,3.38,4.45,5.50]){
    wall.fixture(w*.226,w*.318,y+.396,y+.44,-d-.17,-d+.16,cafeWood)
    wall.fixture(w*.238,w*.304,y,y+.397,-d-.128,-d+.137,tar)
    wall.fixture(w*.598,w*.684,y+.396,y+.44,-d-.17,-d+.16,cafeWood)
    wall.fixture(w*.609,w*.670,y,y+.397,-d-.127,-d+.137,tar)
  }
  wall.fixture(w*coffeeBar.left,w*coffeeBar.right,y+.015,y+.906,-coffeeBar.far,-coffeeBar.near,charcoal)
  wall.fixture(w*.135,w*.807,y+.894,y+.951,-9.056,-8.183,cafeWood,21,.34)
  wall.fixture(w*.594,w*.735,y+.94,y+1.33,-8.94,-8.55,metal)
  wall.fixture(w*.607,w*.726,y+1.05,y+1.31,-8.55,-8.52,tar)
  for(const d of [9.68,10.34,11.27,12.38]){
    wall.round(w*.694,-d,y+.05,y+.69,.036,.041,tar)
    wall.round(w*.694,-d,y+.683,y+.72,.277,.277,cafeWood)
  }
  for(const u of [.123,.776]){
    wall.fixture(w*u-.017,w*u+.017,soffit-.078,soffit-.058,-8.06,-1.17,warmLight,42)
  }
  for(let d=-6.69;d<-2.11;d+=.119) {
    const folded=.032+Math.cos(d*28)*.022
    wall.fixture(l+.016,l+.061+folded,1.02,2.57,d,d+.092,linen,21,.23)
  }
  wall.fixture(l+.015,l+.11,2.56,2.598,-6.77,-2.07,cafeWood)
  for(const [u,d] of [[.29,1.03],[.675,1.03],[.29,4.41],[.675,4.41],[.29,7.37],[.675,7.37],[.29,10.22],[.675,10.22]]){
    wall.round(w*u,-d,soffit-.019,soffit-.002,.044,.052,warmLight,warmLight,42)
  }
  for(const [u,d] of [[.24,8.72],[.27,8.68],[.31,8.78],[.45,8.65],[.48,8.70]]){
    wall.round(w*u,-d,y+.95,y+1.077,.057,.066,linen)
  }
  wall.round(w*.49,-6.71,y,y+.39,.17,.194,tar)
  wall.round(w*.49,-6.71,y+.376,y+1.34,.025,.014,darkPine)
  wall.leaves(w*.49,-6.71,y+.94,.45,.36)
}

function ahnFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.75 && w>7 && w<10 && !!glazing
  if(!front){
    wall.surface(0,w,-.05,h,brickShade,0,23)
    if(w>4)for(let row=0;row<7;row++){
      const y=1.30+row*(h-1.23)/7
      windows(wall,w*.34,w*.53,y,Math.min(h-.09,y+.96),2,stone,teal)
    }
    return
  }
  wall.surface(0,w,3.13,h,paleStone,0,21,.66)
  wall.panel(w*.022,w*.103,2.91,h-.68,metal,.16,21)
  const shaft=w*.80
  wall.fixture(shaft,w-.05,0,h-.33,-.037,.385,tar)
  for(let y=.35;y<h-1.5;y+=1.48){
    windows(wall,shaft+.108,w-.181,y,Math.min(y+1.41,h-.93),1,metal,teal,.397)
  }
  wall.fixture(shaft-.08,w+.046,h-.52,h-.23,-.196,.611,stone,21)
  wall.fixture(shaft-.11,w+.083,h-.242,h-.113,-.242,.668,paleStone,21)
  wall.shopfront(shaft+.14,w-.116,.14,2.59,(w+shaft)*.5,.89,metal,teal,.435)
  for(let row=0;row<6;row++){
    const low=3.87+row*(h-4.84)/6,high=low+1.56
    const l=w*.141,r=w*.749
    windows(wall,l,r,low,high,4,metal,glass,.105,low+.38)
    for(let i=0;i<4;i++) {
      const a=l+(r-l)*i/4+.035,b=l+(r-l)*(i+1)/4-.034
      if((i+row)%3!==1)wall.ramp(a,b,.117,.269,low+.333,low+.126,teal,-1)
      wall.fixture(a+.16,a+.228,low-.215,low-.056,.004,.18,metal)
    }
    wall.panel(l-.086,r+.057,low-.102,low-.053,stone,.18)
    if(row===0)wall.naksSign('naksAhnScalp',offset,w*.434,high+.32,.154)
    if(row===1)wall.naksSign('naksAhnPilates',offset,w*.433,high+.35,.154)
  }
  for(const [y,inset] of [[h-.94,.11],[h-.66,.21],[h-.55,.28]]) {
    wall.panel(w*.08,w*.788,y,y+.111,stone,inset,21)
  }
  wall.fixture(w*.022,w*.13,0,3.20,-.036,.067,cafeGray,21)
  cafeInterior(wall,offset,glazing)
}

function socrates(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,paleStone,0,21,.63)
  if(normal[2]<.75 || w<12){
    wall.panel(0,.17,.03,h-.12,stone,.061,21)
    if(w>5)for(const y of [4.63,7.75,10.88,14.0,17.26]){
      windows(wall,w*.24,w*.60,y,Math.min(y+1.45,h-.14),3,metal,teal)
    }
    return
  }
  const bandBottom=h-3.76
  windows(wall,w*.175,w*.96,bandBottom,h-1.33,15,metal,teal,.067,bandBottom+.67)
  for(const y of [.34,1.28,1.9])wall.panel(w*.176,w*.959,bandBottom+y,bandBottom+y+.043,charcoal,.094)
  for(const y of [3.24,6.36,9.48,12.61]){
    windows(wall,.18,w*.138,y+.91,y+2.31,3,metal,glass)
    for(const [l,r] of [[.239,.363],[.409,.534],[.586,.719],[.782,.921]]){
      windows(wall,w*l,w*r,y+.36,y+2.07,2,metal,glass,.081,y+.78)
      wall.panel(w*l-.041,w*r+.047,y+.287,y+.34,stone,.139)
    }
  }
  wall.fixture(w*.141,w*.173,3.04,h-.68,.013,.130,metal,21)
  wall.naksSign('naksSocratesLab',offset,w*.604,h-.73,.109)
  wall.disc(w*.210,h-.74,.113,.29,new Color('#ba6439'))
  wall.disc(w*.210,h-.74,.121,.208,new Color('#de9160'))
  wall.naksSign('naksSocratesCalm',offset,w*.569,12.24,.138)
  wall.naksSign('naksSocratesHearing',offset,w*.611,6.01,.151)
  wall.panel(.092,w*.563,2.62,3.26,tar,.114)
  wall.panel(w*.567,w-.09,2.62,3.26,new Color('#d8aea0'),.112)
  wall.naksSign('naksSocratesPub',offset,w*.31,2.95,.134)
  wall.naksSign('naksSocratesFurniture',offset,w*.775,2.95,.132)
  const {left,right,doorLeft,doorRight,floor,landing}=socratesPorch
  const a=w*left,b=w*right,stepsLeft=w*(doorLeft-.035),stepsRight=w*(doorRight+.035)
  const grayStep=new Color('#83786a')
  wall.shopfront(.10,w*.559,floor,2.62,w*.341,1.21,tar,teal,.085)
  wall.fixture(a,b,.075,floor,.008,landing.depth,grayStep,21)
  for(let i=1;i<=landing.steps;i++){
    const near=landing.depth+(i-1)*landing.tread
    const current=floor-i*landing.riser
    wall.fixture(stepsLeft,stepsRight,.045,current,near-.006,near+landing.tread,grayStep,21,.30)
    wall.fixture(stepsLeft,stepsRight,current-.021,current,near+landing.tread-.014,near+landing.tread+.013,metal)
  }
  for(const u of [stepsLeft+.052,stepsRight-.051]){
    wall.stairRail(u,landing.depth,1.41,floor+.85,.935,metal)
    for(const [d,y] of [[.23,floor],[.73,floor-.27],[1.31,.085]]) {
      wall.fixture(u-.019,u+.020,y,y+.84,d-.026,d+.026,metal)
    }
  }
  wall.shopfront(w*.571,w-.108,.24,2.62,w*.807,1.27,darkPine,teal,.086)
  wall.shopAwning(.08,w*.562,2.64,2.31,.94,tar,metal)
  wall.shopAwning(w*.564,w-.09,2.63,2.27,.90,new Color('#984e49'),new Color('#b67464'))
}

export function exitEightEast(wall:Wall,name:string,offset:number,glazing?:GeometryBatch) {
  if(name===spaghettiStoryBuilding)spaghetti(wall,offset,glazing)
  else if(name===ahnmillBuilding)ahnFacade(wall,offset,glazing)
  else if(name===socratesBuilding)socrates(wall,offset)
}
