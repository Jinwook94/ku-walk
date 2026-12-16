import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  kuJongamCoffeeCounter, kuJongamCoffeeDisplay, kuJongamCoffeeDoorHalf, kuJongamCoffeeFloor,
  kuJongamCoffeePoint, kuJongamCoffeeStairs, kuJongamCoffeeUpper, kuJongamDrivePath,
  kuJongamStairY, kuJongamTables, kuJongamTablesUpper,
} from './ku-jongam-coffee-layout'

const concrete = new Color('#c4c1b6')
const granite = new Color('#848783')
const pavement = new Color('#9d9a93')
const dark = new Color('#2b3030')
const fasciaJoint = new Color('#343739')
const glazing = new Color('#3e5154')
const upperGlass = new Color('#577275')
const roofRail = new Color('#454947')
const white = new Color('#f4efdf')
const green = new Color('#286249')
const oak = new Color('#8b5c3a')
const slat = new Color('#795940')
const counterTop = new Color('#b2a58b')
const floorTile = new Color('#75746d')
const ceiling = new Color('#30322f')
const alloy = new Color('#a6a8a0')
const driveway = new Color('#666668')
const redPaving = new Color('#a4655e')
const tactile = new Color('#c7a13e')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function kuJongamCoffeeWall(wall:Wall,x:number,z:number,bottom:number,index:number) {
  const {width:w,height:h,normal}=wall
  const lower=kuJongamCoffeeFloor-bottom
  const split=kuJongamCoffeeUpper-bottom
  const front=normal[0]>.94 && w>25
  const south=normal[2]>.85 && z>-231
  const topGlass=h-.75
  const upperSill=split+.40
  const topBand = .63
  wall.surface(0,w,h-topBand,h,concrete,0,21,1)
  if(front) {
    const entrance = 13.44
    const stallEnd = 18.65
    const fascia = lower+2.69
    wall.surface(0,stallEnd,0,lower,granite,0,21,1)
    wall.surface(0,w,split-.47,upperSill,concrete,0,21,1)
    wall.surface(0,w,topGlass,h,concrete,0,21,1)
    for (const [l,r] of [[0,.43],[w-.67,w]]) wall.surface(l,r,upperSill,topGlass,concrete,0,21,1)
    for(let i=0;i<16;i++) {
      const l=.43+i*(w-1.1)/16,r=.43+(i+1)*(w-1.1)/16
      wall.glass(l+.014,r-.014,upperSill,topGlass,upperGlass,1,.024,.57)
      wall.fixture(l-.017,l+.016,upperSill,topGlass,-.024,.067,dark)
    }
    wall.fixture(.15,stallEnd,fascia,split-.45,-.036,.086,dark)
    for (let y=fascia+.065;y<split-.48;y+=.13) wall.surface(.17,stallEnd-.012,y,y+.014,fasciaJoint,.101,6)
    for (const [l,r] of [[.42,entrance-1.40],[entrance+1.49,stallEnd-1.20]]) {
      wall.glass(l,r,lower+.08,fascia,glazing,1,.023,.41)
      for (let u=l;u<r;u+=1.28) wall.fixture(u-.023,u+.023,lower+.03,fascia,-.024,.053,dark)
      wall.fixture(l,r,lower+1.04,lower+1.09,-.02,.056,dark)
    }
    wall.shopfront(entrance-1.47,entrance+1.51,lower,fascia,entrance,kuJongamCoffeeDoorHalf*2,dark,glazing,.025,true)
    const leaf=wall.segment([entrance+kuJongamCoffeeDoorHalf,.07],[entrance+kuJongamCoffeeDoorHalf,-1.02],lower)
    leaf.glass(.018,leaf.width-.018,.08,2.29,glazing,1,.025,.15)
    leaf.fixture(.01,.046,0,2.33,-.035,.05,dark)
    wall.fixture(0,.41,lower,fascia,-.1,.17,granite,21)
    wall.fixture(stallEnd-1.23,stallEnd+.13,0,split-.47,-.16,.17,granite,21)
    wall.round(w-.45,-.77,lower-.09,split-.45,.235,.235,concrete)
    wall.signFace(index,5.27,.57,8.62,fascia+.21,.110)
    wall.signFace(index+2,1.64,.33,w-3.35,split-.68,-1.46)
    wall.fixture(.42,.51,topGlass-.04,h-.50,.09,.79,dark)
    const badge=wall.segment([.49,.70],[.49,1.89],topGlass-.87)
    badge.round(.64,0,.13,.22,.59,.59,dark)
    renderCoffeeBadge(badge,.64,.60,.063)
    wall.signFace(index+1,1.20,.31,1.12,topGlass-.82,.176)
    renderCoffeeBadge(wall,w-3.35,upperSill+(topGlass-upperSill)*.59,.074)
  } else if (south) {
    wall.surface(0,w,split-.38,h,concrete,0,21,1)
    wall.surface(0,1.18,0,split-.38,granite,0,21,1)
    wall.surface(6.55,w,0,split-.38,granite,0,21,1)
    wall.deck(1.18,6.55,split-.38,-.88,.035,ceiling,6,down)
    const l=1.10,r=6.62
    wall.fixture(l,r,upperSill-.10,topGlass+.12,-.04,.28,dark)
    wall.glass(l+.09,r-.09,upperSill,topGlass,glazing,2,.297,.45)
    wall.fixture((l+r)/2-.033,(l+r)/2+.033,upperSill,topGlass,.25,.34,dark)
  } else {
    const opening = x<44 && z< -249.6
    wall.surface(0,w,split-.44,h,concrete,0,21,1)
    if (!opening) wall.surface(0,w,0,split-.44,granite,0,21,1)
    if (normal[0]<-.75 && w>9) {
      wall.fixture(w*.53,w*.70,lower+.86,lower+1.96,-.03,.047,dark)
      wall.glass(w*.54,w*.69,lower+.90,lower+1.89,glazing,2,.074,.73)
    }
  }
  for (const [low,high] of [[h+.10,h+.12],[h+.37,h+.39],[h+.63,h+.67]]) {
    wall.fixture(.04,w-.04,low,high,-.084,-.053,roofRail)
  }
  const posts=Math.ceil(w/1.74)
  for(let i=0;i<=posts;i++) {
    const u=Math.min(w-.036,Math.max(.037,w*i/posts))
    wall.fixture(u-.018,u+.018,h-.035,h+.695,-.107,-.061,roofRail)
  }
}

function renderCoffeeBadge(wall:Wall,u:number,y:number,depth:number) {
  const d=.40
  const half = Math.PI/14
  for(let i=0;i<28;i++) {
    const a=i*half,b=(i+1)*half
    wall.face([[u,y],[u+Math.cos(a)*d,y+Math.sin(a)*d],[u+Math.cos(b)*d,y+Math.sin(b)*d],[u,y]],depth,green)
  }
  wall.face([[u-.115,y-.11],[u+.115,y-.11],[u+.085,y+.155],[u-.085,y+.155]],depth+.011,white)
  wall.face([[u-.210,y+.11],[u+.210,y+.11],[u+.139,y+.247],[u-.139,y+.247]],depth+.010,white)
  for (const side of [-1,1]) {
    for (let i=0;i<3;i++) {
      const x=u+side*(.15+i*.041)
      wall.face([[x-side*.017,y-.252],[x+side*.016,y-.249],[x+side*.055,y+.079],[x+side*.021,y+.092]],depth+.012,white)
    }
  }
  wall.face([[u-.10,y+.08],[u+.1,y+.08],[u+.065,y-.082],[u-.065,y-.082]],depth+.015,green)
  wall.face([[u-.062,y+.067],[u+.063,y+.067],[u+.044,y-.064],[u-.044,y-.064]],depth+.018,white)
}

export function kuJongamCoffeeInterior(batch:GeometryBatch,index:number) {
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuJongamCoffeePoint(u,d)
    return [x,y,z]
  }
  const wall=new Wall(batch,point(0,0,0),point(1,0,0),[.99997064,0,.00766261],32)
  const box=(l:number,r:number,near:number,far:number,lo:number,hi:number,tint:Color,kind=6)=>
    wall.fixture(l,r,lo,hi,-far,-near,tint,kind)
  const deck=(l:number,r:number,near:number,far:number,y:number,tint:Color,kind:number,normal:Normal=up)=>
    wall.deck(l,r,y,-far,-near,tint,kind,normal)
  const lower=kuJongamCoffeeFloor, upper=kuJongamCoffeeUpper
  const stair=kuJongamCoffeeStairs
  deck(-12.93,5.95,0,5.49,lower,floorTile,45)
  box(-12.93,5.95,5.45,5.54,lower,upper-.1,granite,21)
  box(-12.93,-12.82,0,5.47,lower,upper-.13,concrete,21)
  box(5.84,5.95,0,5.47,lower,upper-.13,granite,21)
  for (const [l,r,near,far] of [
    [-12.77,11.65,2.39,6.38],[-12.77,-10.4,.18,2.39],[-3.68,11.65,.18,2.39],[-10.4,-3.68,.18,.76],
  ]) {
    deck(l,r,near,far,upper,floorTile,45)
    deck(l,r,near,far,upper-.22,ceiling,6,down)
  }
  deck(5.95,12.0,.07,9.55,upper-.36,ceiling,6,down)
  deck(-13.3,11.55,5.52,9.43,upper-.28,ceiling,6,down)
  box(-12.77,11.65,6.36,6.49,upper,upper+3.16,granite,21)
  box(11.51,11.65,.20,6.37,upper,upper+3.16,concrete,21)
  deck(-12.77,11.65,.18,6.49,upper+3.16,ceiling,6,down)
  for(let i=0;i<stair.treads;i++) {
    const a=stair.left+i*(stair.right-stair.left)/stair.treads
    const b=stair.left+(i+1)*(stair.right-stair.left)/stair.treads
    const y=kuJongamStairY((a+b)/2)
    deck(a,b,stair.near,stair.far,y,oak,20)
    box(a,a+.036,stair.near,stair.far,kuJongamStairY(a-.013),y,slat)
    for (const d of [stair.near,stair.far]) {
      if(i%2===0) box(a,a+.04,d-.033,d+.031,y,y+1.01,roofRail)
      batch.quad(point(a,d,y+.98),point(b,d,y+1.16),point(b,d,y+1.21),point(a,d,y+1.03),roofRail,[0,0,1],6)
    }
  }
  for(const d of [stair.near,stair.far]) {
    box(stair.left,stair.right,d-.036,d+.037,upper+.98,upper+1.029,dark)
    for(let u=stair.left;u<stair.right;u+=.41) box(u,u+.022,d-.026,d+.024,upper,upper+.98,roofRail)
  }
  for(let d=2.61;d<6.18;d+=.22) box(-12.57,11.50,d,d+.066,upper+3.005,upper+3.12,slat)
  for(const level of [lower,upper]) {
    const ceilingY=level===lower ? upper-.32 : upper+2.94
    for(const u of [-10.8,-7.5,-4.35,-.8,2.50,5.7,8.6,11.1]) {
      for(const d of [2.78,4.96]) box(u-.037,u+.037,d-.040,d+.041,ceilingY-.078,ceilingY-.022,white,14)
    }
  }
  const c=kuJongamCoffeeCounter, display=kuJongamCoffeeDisplay
  for (const {left,right,near,far} of [c,display]) {
    box(left,right,near,far,lower,lower+1.01,oak,20)
    box(left-.026,right+.026,near-.035,far+.029,lower+1.01,lower+1.073,counterTop,20)
  }
  box(c.left+.34,c.right-.46,4.64,5.12,lower+1.074,lower+1.68,dark)
  box(-2.73,-1.60,3.97,4.79,lower+1.073,lower+1.62,alloy)
  wall.glass(-2.69,-1.65,lower+1.15,lower+1.56,glazing,2,-3.956,1.38)
  for(let i=0;i<3;i++) wall.signFace(index+3+i,1.05,.50,1.43+i*1.17,lower+2.51,-5.415)
  for (const y of [lower+.35,lower+.58]) {
    box(-2.67,-1.67,4.12,4.73,y+.76,y+.79,alloy)
    for (let u=-2.56;u<-1.74;u+=.22) box(u,u+.117,4.38,4.54,y+.79,y+.84,counterTop)
  }
  for (const u of [1.68,2.05,2.42]) {
    box(u,u+.125,4.70,4.93,lower+1.68,lower+1.79,white)
    box(u,u+.16,4.67,4.96,lower+1.785,lower+1.817,white)
  }

  for (const [tables,level] of [[kuJongamTables,lower],[kuJongamTablesUpper,upper]] as const) {
    for (const {u,d} of tables) {
      box(u-.61,u+.61,d-.35,d+.35,level+.73,level+.785,oak,20)
      for(const x of [u-.52,u+.52]) {
        for(const z of [d-.28,d+.28]) box(x-.024,x+.024,z-.021,z+.021,level,level+.75,dark)
      }
      for(const side of [-1,1]) {
        const x=u+side*.65
        box(x-.17,x+.17,d-.20,d+.20,level+.43,level+.49,dark)
        for(const z of [d-.16,d+.16]) {
          box(x+side*.14-.019,x+side*.14+.019,z-.019,z+.019,level,level+.88,roofRail)
          box(x-side*.14-.014,x-side*.14+.014,z-.018,z+.02,level,level+.46,dark)
        }
        for(let t=-.13;t<.16;t+=.064) box(x+side*.14-.016,x+side*.14+.016,d+t,d+t+.019,level+.48,level+.85,dark)
      }
    }
  }
}

type Pave=(outline:[number,number][],lift:number,tint:Color,kind:number)=>void
export function kuJongamCoffeeStreet(pave:Pave) {
  for(let i=1;i<kuJongamDrivePath.length;i++) {
    const [x,z]=kuJongamDrivePath[i-1], [u,v]=kuJongamDrivePath[i]
    const dx=u-x,dz=v-z,n=2.07/Math.hypot(dx,dz)
    const a=-dz*n,b=dx*n
    pave([[x+a,z+b],[u+a,v+b],[u-a,v-b],[x-a,z-b]],.192,driveway,4)
  }
  function forecourt(l:number,r:number,a:number,b:number,y:number,tint:Color,kind:number) {
    pave([[l,a],[r,a],[r,b],[l,b]].map(([u,d])=>kuJongamCoffeePoint(u,d)),y,tint,kind)
  }
  forecourt(-12.44,6.00,-10.60,-.11,.199,pavement,44)
  forecourt(-9.05,-6.63,-9.01,-6.83,.219,concrete,21)
  forecourt(-8.92,-6.76,-8.86,-6.98,.228,driveway,4)
  forecourt(-12.40,6.00,-4.74,-4.44,.222,tactile,8)
  for (const [a,b] of [[-17.24,-13.2],[8.54,13.36]]) {
    forecourt(a,b,-6.21,-3.14,.222,redPaving,4)
    for(let i=0;i<5;i++){
      const u=a+.16+i*(b-a-.18)/5
      forecourt(u,u+.29,-6.02,-3.32,.251,white,5)
    }
  }
}
