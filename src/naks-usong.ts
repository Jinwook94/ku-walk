import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { usongMarket } from './naks-shop-layout'

const ivoryTile=new Color('#c6c4b7'), naksSilver=new Color('#999c9c'), aluminum=new Color('#afaeab')
const naksCharcoal=new Color('#343b3c'), naksPodiumGlass=new Color('#8da1a7'), lightPanel=new Color('#d6d6cc')
const naksYellow=new Color('#c49741'), naksTurquoise=new Color('#419487'), naksBlueAwning=new Color('#4b6d9b')
const blueCloth=new Color('#688bbc'), smokeGlass=new Color('#45585a')
const down:Normal=[0,-1,0]

export function uSongWall(wall:Wall,signOffset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.78 && w>6
  const finish=ivoryTile
  const gsLeft=w*usongMarket.left,gsRight=w*usongMarket.right,gsHeight=usongMarket.soffit
  if(front && glazing) {
    wall.surface(0,w,gsHeight,h,finish,0,23,.54)
    wall.surface(0,gsLeft,0,gsHeight,finish,0,23,.54)
    wall.surface(gsRight,w,0,gsHeight,finish,0,23,.54)
  } else wall.surface(0,w,0,h,finish,0,23,.54)
  const frontRows=[
    {sill:3.90,top:5.42,windows:[[.04,.356],[.395,.687],[.743,.956]]},
    {sill:6.62,top:8.10,windows:[[.053,.197],[.24,.403],[.456,.624],[.687,.837],[.865,.953]]},
    {sill:9.03,top:10.91,windows:[[.052,.285],[.329,.959]]},
  ]
  for(const {sill,top,windows} of frontRows) {
    for(const [l,r] of front ? windows : [[.052,.303],[.365,.659],[.716,.947]]) {
      const x=w*l,end=w*r
      const surround=front&&sill<4&&l>.7 ? naksSilver : naksCharcoal
      wall.surface(x-.071,end+.071,sill-.059,top+.071,surround,.046,6)
      wall.glass(x,end,sill,top,naksPodiumGlass,1,.054,1.08)
      wall.surface(x-.04,end+.048,sill-.085,sill-.044,aluminum,.087,6)
    }
  }
  if(!front)return
  wall.panel(w*.328,w*.957,8.70,8.84,naksCharcoal,.304)
  wall.panel(w*.328,w*.957,8.80,8.91,naksSilver,.346)
  wall.panel(w*.328,w*.957,9.20,9.268,naksCharcoal,.351)
  for(let x=w*.333;x<w*.954;x+=.16) wall.fixture(x,x+.022,8.79,9.228,.27,.340,naksCharcoal)
  wall.panel(w*.041,w*.645,8.34,8.56,new Color('#4a463e'),.115)
  wall.panel(w*.142,w*.436,5.65,5.80,naksCharcoal,.121)
  wall.panel(w*.403,w*.874,3.57,3.68,naksSilver,.172)
  if(glazing) marketRoom(wall,glazing,signOffset)
  wall.shopfront(w*.43,w-.16,.18,2.91,w*.66,1.15,naksSilver,new Color('#625d50'),.091)
  const blind=new Color('#8a794f')
  for(let y=.42;y<2.36;y+=.073) wall.surface(w*.46,w-.30,y,y+.019,blind,.102,20)
  wall.panel(.15,w*.40,3.10,3.59,naksCharcoal,.19)
  wall.panel(w*.279,w*.387,3.24,3.49,naksBlueAwning,.217)
  wall.panel(w*.43,w*.89,2.91,3.58,lightPanel,.15)
  wall.shopAwning(.15,w*.40,3.03,2.79,.59,blueCloth,naksBlueAwning)
  wall.shopAwning(w*.43,w*.89,2.94,2.72,.55,naksTurquoise,naksTurquoise)
  wall.panel(w*.396,w*.433,.16,3.59,finish,.18,21)
  wall.naksSign('naksMarket1937',signOffset,w*.148,3.35,.213)
  wall.naksSign('naksUsongBluePlate',signOffset,w*.328,3.36,.227)
  wall.naksSign('naksUsongAwning',signOffset,w*.292,2.749,.682)
  wall.naksSign('naksHair1937',signOffset,w*.663,3.24,.164)
  for(const u of [.512,.676,.819]) wall.naksSign('naksHairGlass1937',signOffset,w*u,1.44,.143)
  wall.panel(w*.896,w-.031,2.98,3.51,naksCharcoal,.147)
  wall.naksSign('naksUsongKaraoke',signOffset,w*.938,3.25,.160)
  wall.panel(w*.896,w*.928,.296,2.48,naksYellow,.139)
  wall.naksSign('naksUsongKaraokePillar',signOffset,w*.911,1.47,.154)
  wall.naksSign('naksYoga1937',signOffset,w*.276,5.83,.107)
  wall.naksSign('naksOffice1937',signOffset,w*.806,5.96,.107)
  wall.naksSign('naksClub1937',signOffset,w*.168,8.59,.104)
  wall.naksSign('naksTiger1937',signOffset,w*.412,8.54,.133)
  wall.naksSign('naksMeditation1937',signOffset,w*.103,4.55,.126)
  wall.naksSign('naksYogaGlass1937',signOffset,w*.185,4.55,.126)
  wall.naksSign('naksRecovery1937',signOffset,w*.258,4.55,.126)
  wall.naksSign('naksHealing1937',signOffset,w*.33,4.55,.126)
}


function marketRoom(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit,depth}=usongMarket
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const floorTile=new Color('#b8b7ae'), joints=new Color('#9f9e96'), liner=new Color('#dad8cc')
  const white=new Color('#e3e2d8'), chillGlass=new Color('#51696f'), basketBlue=new Color('#508ab4')
  wall.deck(l,r,floor,-depth,.035,floorTile,42)
  for(let u=l+.43;u<r;u+=.43) wall.deck(u-.005,u+.005,floor+.004,-depth,.025,joints,6)
  for(let d=-.43;d>-depth;d-=.43) wall.deck(l,r,floor+.004,d-.005,d+.005,joints,6)
  wall.deck(l,r,soffit,-depth,0,white,42,down)
  wall.side(l,floor,soffit,-depth,0,1,liner,42)
  wall.side(r,floor,soffit,-depth,0,-1,liner,42)
  wall.surface(l,r,floor,soffit,liner,-depth,42)
  for(const [u,d] of [[.117,-1.27],[.303,-1.27],[.117,-3.20],[.303,-3.20]]) {
    wall.deck(w*u-.083,w*u+.083,soffit-.024,d-.48,d+.49,white,34,down)
  }
  for(const [from,to] of [[l,a],[b,r]]) {
    wall.translucentPane(glazing,from+.035,to-.030,floor+.105,2.35,smokeGlass,.038)
    wall.fixture(from,to,floor,floor+.103,-.05,.074,naksCharcoal)
  }
  wall.translucentPane(glazing,l,r,2.375,soffit-.052,smokeGlass,.038)
  wall.fixture(l,r,2.323,2.374,-.054,.081,naksCharcoal)
  for(const u of [l,a,b,r]) wall.fixture(u-.026,u+.026,floor,soffit,-.065,.072,naksCharcoal)
  wall.surface(l,r,0,floor,aluminum,.090,20)

  // Open glass leaf folds back inside the left jamb.
  wall.side(a-.038,floor+.04,2.30,-.892,-.025,-1,smokeGlass,22,.48)
  for(const y of [floor+.029,2.309]) wall.fixture(a-.063,a-.019,y-.021,y+.021,-.90,-.022,naksCharcoal)
  for(const d of [-.891,-.042]) wall.fixture(a-.068,a-.018,floor,2.322,d-.020,d+.019,naksCharcoal)
  wall.fixture(a-.075,a-.037,1.04,1.63,-.845,-.820,aluminum)

  const freezer=usongMarket.freezer
  const fl=w*freezer.left,fr=w*freezer.right
  wall.fixture(fl,fr,floor,.887,-freezer.far,-freezer.near,white,42)
  wall.fixture(fl-.031,fr+.031,.877,.972,-freezer.far-.013,-freezer.near+.015,chillGlass,22,.72)
  wall.surface(fl+.047,fr-.042,.782,.847,basketBlue,-freezer.near+.022,6)
  const baskets=usongMarket.baskets
  for(let y=.17;y<.76;y+=.108) {
    wall.fixture(w*baskets.left,w*baskets.right,y,y+.088,-baskets.far,-baskets.near,basketBlue)
    wall.surface(w*baskets.left+.031,w*baskets.right-.031,y+.025,y+.039,naksCharcoal,-baskets.near+.004,6)
  }

  for(const {left,right,near,far} of [usongMarket.leftShelving,usongMarket.rightShelving,usongMarket.gondola]) {
    stockShelves(wall,w*left,w*right,near,far)
  }
  const back=usongMarket.cooler, cl=w*back.left,cr=w*back.right
  wall.fixture(cl,cr,floor,2.294,-back.far,-back.near,white,42)
  for(let i=0;i<4;i++) {
    const a=cl+(cr-cl)*i/4,b=cl+(cr-cl)*(i+1)/4
    stockShelves(wall,a+.019,b-.017,back.near-.018,back.near+.013)
    wall.translucentPane(glazing,a+.021,b-.021,.41,2.14,chillGlass,-back.near+.073)
    wall.fixture(a-.014,a+.017,.38,2.170,-back.near+.045,-back.near+.091,aluminum)
  }
  wall.naksSign('naksUsongCooler',offset,(cl+cr)*.5,2.225,-back.near+.012)
}

export function stockShelves(wall:Wall,l:number,r:number,near:number,far:number) {
  const shelves=[.48,.81,1.15,1.48]
  const packages=['#c59a6c','#b15a51','#e3d9b6','#588994','#688765'].map(value=>new Color(value))
  wall.fixture(l,r,.13,.42,-far,-near,naksCharcoal,42)
  wall.fixture(l,l+.028,.39,1.85,-far,-near,naksSilver,42)
  wall.fixture(r-.028,r,.39,1.85,-far,-near,naksSilver,42)
  for(const [row,y] of shelves.entries()) {
    wall.fixture(l,r,y-.033,y,-far,-near,lightPanel,42)
    for(let u=l+.042,i=0;u<r-.070;u+=.081+(i%3)*.019,i++) {
      wall.fixture(u,u+.047,y,y+.108+(i%2)*.056,-near-.025,-near+.007,packages[(i+row*3)%5],42)
    }
    for(let d=near+.10,i=0;d<far-.047;d+=.17,i++) {
      const x=i%2 ? r-.09 : l+.025
      wall.fixture(x,x+.053,y,y+.14,-d-.050,-d,packages[(i+row)%5],42)
    }
  }
}
