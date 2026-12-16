import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { bukDiningRoom, bukSideEntry } from './naks-bukgyeong'
import { bukCeiling, bukEntry, bukFloor } from './naks-bukgyeong-layout'
import { catchingDuck, cheeseShop } from './naks-shop-layout'

const ceramic=new Color('#999177'), coral=new Color('#bf7765'), dark=new Color('#383735')
const soot=new Color('#625d4d'), sand=new Color('#ada89c'), glass=new Color('#566369')
const red=new Color('#9e241c'), plaster=new Color('#e6dfd8')
const teal=new Color('#44847e'), cream=new Color('#e1d6b3'), yellow=new Color('#d3ab40')
const white=new Color('#e9e3d5'), bronze=new Color('#aaa08c'), mauve=new Color('#a56a82')

const windows=[[.094,.261],[.421,.585],[.742,.911]] as const

function marketUpper(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  const {width:w,height:h}=wall
  const side=wall.normal[0]>.77
  const openings:(readonly [number,number,number,number])[]=[]
  if(front&&glazing) {
    openings.push([w*cheeseShop.left,w*cheeseShop.right,0,cheeseShop.soffit],
      [w*catchingDuck.left,w*catchingDuck.right,0,catchingDuck.soffit])
    for(const [a,b] of windows)openings.push([w*a+.051,w*b-.056,4.023,5.807])
  } else if(side&&glazing) {
    openings.push([bukEntry.left,bukEntry.right,0,bukEntry.lintel],[.73,1.78,4.10,5.63])
  }
  const divisions=[...new Set([0,w,...openings.flatMap(([a,b])=>[a,b])])].sort((a,b)=>a-b)
  for(let i=1;i<divisions.length;i++) {
    const a=divisions[i-1],b=divisions[i]
    let bottom=0
    for(const [l,r,low,high] of openings.filter(([l,r])=>a>=l&&b<=r).sort((a,b)=>a[2]-b[2])) {
      wall.surface(a,b,bottom,low,ceramic,0,23,2)
      bottom=high
    }
    wall.surface(a,b,bottom,h,ceramic,0,23,2)
  }
  if(!front) {
    const bays=w>8 ? [[.15,.31],[.46,.61],[.76,.91]] : [[.28,.56]]
    for(const [l,r] of bays)for(const [bottom,top] of [[4.14,5.68],[7.05,8.36],[9.91,11.05]]) {
      if(side&&glazing&&bottom<5&&l===.15)continue
      wall.panel(w*l,w*r,bottom,top,soot,.027)
      wall.glass(w*l+.052,w*r-.052,bottom+.064,top-.057,glass,1,.041,.48)
    }
    if(side) {
      const u=Math.min(1.08,w*.13)
      wall.fixture(u-.30,u+.29,4.85,7.59,.08,.69,bronze)
      wall.naksSign('naksBukgyeongSide',offset,u,6.24,.714)
      if(glazing) {
        for(const x of [.692,1.768])wall.fixture(x-.037,x+.037,4.069,5.665,-.082,.084,red)
        for(const y of [4.071,5.646])wall.fixture(.664,1.805,y-.039,y+.039,-.082,.084,red)
        wall.translucentPane(glazing,.733,1.767,4.102,5.629,glass,.019)
        bukSideEntry(wall,offset,glazing)
        bukDiningRoom(wall,offset)
      }
    }
    return
  }

  let edge=.13
  for(const [l,r] of windows) {
    wall.panel(edge,w*l,3.52,6.38,coral,.126,21)
    wall.panel(w*l,w*r,3.52,3.95,coral,.126,21)
    wall.panel(w*l,w*r,5.86,6.38,coral,.126,21)
    edge=w*r
  }
  wall.panel(edge,w-.16,3.52,6.38,coral,.126,21)
  for(const [i,[l,r]] of windows.entries()) {
    const a=w*l,b=w*r
    if(glazing) {
      for(const x of [a+.025,b-.027])wall.fixture(x-.030,x+.030,3.95,5.86,-.088,.193,red)
      for(const y of [3.986,5.831])wall.fixture(a,b,y-.033,y+.032,-.088,.193,red)
      wall.translucentPane(glazing,a+.051,b-.056,4.023,5.807,glass,.157)
    } else {
      wall.panel(a,b,3.95,5.86,dark,.152)
      wall.glass(a+.051,b-.056,4.023,5.807,glass,1,.179,.55)
    }
    if(i===0) {
      wall.panel(a-.013,a+.059,3.949,5.86,white,.201)
      wall.panel(b-.051,b+.012,3.949,5.86,white,.201)
      for(const y of [3.949,5.429,5.798])wall.panel(a,b,y,y+.060,white,.200)
      wall.panel((a+b)*.5-.031,(a+b)*.5+.037,4.007,5.85,white,.200)
    }
    if(i===2)wall.naksSign('naksBukgyeongPrices',offset,(a+b)*.5,4.93,.193)
    wall.panel(a-.075,b+.069,7.04,8.62,dark,.069)
    wall.surface(a+.042,b-.042,7.124,8.542,sand,.075,6)
    for(let y=7.18;y<8.51;y+=.055)wall.surface(a+.047,b-.047,y,y+.010,bronze,.078,6)

    const l4=w*(l-.036),r4=w*(r+.044),canopy=h-.78
    wall.face([[l4,canopy-.16],[r4,canopy-.16],[r4-.17,canopy],[l4+.18,canopy]],.035,soot)
    for(const x of [l4,r4-.095])wall.surface(x,x+.090,9.51,canopy-.148,soot,.036,6)
    wall.panel(a+.056,b-.071,9.63,11.01,dark,.076)
    wall.glass(a+.105,b-.128,9.68,10.964,glass,1,.086,.50)
    const mullion=a+(b-a)*.51
    wall.surface(mullion-.023,mullion+.026,9.663,10.978,dark,.101,6)
    if(i!==1)wall.fixture(a-.122,a-.100,8.64,h-.02,.083,.111,new Color('#b5a78b'))
  }
  if(glazing) {
    const lining=wall.segment([w,-.067],[0,-.067])
    let edge=.19
    for(const [l,r] of windows) {
      const a=w*l+.051,b=w*r-.056
      lining.surface(w-a,w-edge,bukFloor,bukCeiling,plaster,0,42)
      lining.surface(w-b,w-a,bukFloor,4.023,plaster,0,42)
      lining.surface(w-b,w-a,5.807,bukCeiling,plaster,0,42)
      edge=b
    }
    lining.surface(.16,w-edge,bukFloor,bukCeiling,plaster,0,42)
  }
  wall.panel(.20,w-.26,6.53,6.84,dark,.217)
  wall.naksSign('naksBukgyeongFront',offset,w*.500,6.69,.244)
  wall.panel(w*.157,w*.681,5.99,6.39,mauve,.170)
  wall.naksSign('naksBukgyeongBanner',offset,w*.419,6.194,.188)
  wall.surface(.18,w-.22,h-.117,h,soot,.041,23,2)
}

function cheeseInterior(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,soffit,depth,counter,seats,landing}=cheeseShop
  const l=left*w,r=right*w,a=doorLeft*w,b=doorRight*w
  const displayYellow=new Color('#d9a429'), oak=new Color('#806044'), gray=new Color('#81746a')
  const floorTile=new Color('#ada18c'), curtain=new Color('#a1998d'), down:Normal=[0,-1,0]
  wall.surface(l,r,0,floor,gray,0,21)
  wall.deck(l,r,floor,-depth,landing.depth,floorTile,20)
  wall.ramp(a-.10,b+.10,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,floorTile)
  wall.deck(l,r,soffit-.013,-depth,0,white,42,down)
  wall.side(l,floor,soffit,-depth,0,1,displayYellow,42)
  wall.side(r,floor,soffit,-depth,0,-1,displayYellow,42)
  wall.surface(l,r,floor,soffit,displayYellow,-depth,42)
  for(const at of [l,a,b,r])wall.fixture(at-.032,at+.032,floor,soffit,-.035,.070,displayYellow)
  wall.fixture(l,r,2.45,2.53,-.025,.072,displayYellow)
  wall.translucentPane(glazing,l+.028,r-.025,2.54,soffit-.035,glass,.012)
  for(const [start,end] of [[l,a],[b,r]]) {
    wall.translucentPane(glazing,start+.026,end-.027,floor+.093,2.446,glass,.014)
    wall.fixture(start,end,floor+.020,floor+.095,-.026,.052,displayYellow)
  }
  const leaf=wall.segment([a+.030,.031],[a+.119,-.961])
  leaf.translucentPane(glazing,.036,leaf.width-.034,floor+.105,2.427,glass,0)
  for(const at of [.020,leaf.width-.021])leaf.fixture(at-.022,at+.022,floor,2.453,-.021,.021,displayYellow)
  for(const y of [floor+.055,2.432])leaf.fixture(0,leaf.width,y-.044,y+.025,-.021,.021,displayYellow)
  leaf.fixture(leaf.width-.101,leaf.width-.074,floor+.81,floor+1.18,-.057,.056,bronze)

  const cl=w*counter.left,cr=w*counter.right,d=-counter.near
  wall.fixture(cl,cr,floor,floor+.92,-counter.far,d,oak,42)
  wall.fixture(cl-.043,cr+.028,floor+.901,floor+.956,-counter.far-.038,d+.055,oak,42)
  wall.fixture(cl+.09,cl+.66,floor+.948,floor+.976,d-.60,d-.11,sand,42)
  for(let i=0;i<6;i++) {
    const x=cl+.157+(i%3)*.154,z=d-.217-Math.floor(i/3)*.222
    wall.round(x,z,floor+.975,floor+1.066,.071,.069,cream,yellow,42)
  }
  wall.fixture(cr-.63,cr-.23,floor+.95,floor+1.276,d-.63,d-.48,dark,42)
  wall.surface(cr-.589,cr-.268,floor+1.016,floor+1.234,glass,d-.476,34)
  for(let i=0;i<3;i++) {
    const z=-(seats.near+.245+i*.48),x=w*.620
    wall.round(x,z,floor+.405,floor+.465,.165,.159,oak,oak,42)
    for(const u of [-.091,.084])for(const v of [-.092,.088]) {
      wall.fixture(x+u-.015,x+u+.015,floor,floor+.411,z+v-.016,z+v+.016,dark,42)
    }
  }
  wall.fixture(l+.10,r-.10,2.36,2.51,-5.54,-5.24,yellow,42)
  wall.surface(l+.114,r-.111,floor+.12,2.42,curtain,-5.535,42)
  for(let x=l+.14;x<r-.11;x+=.075) {
    wall.surface(x,x+.025,floor+.12,2.42,gray,-5.524+(Math.floor(x*100)%2)*.008,42)
  }
  wall.naksSign('naksCheeseInside',offset,(l+r)*.5,2.433,-5.237)
  const menuWall=wall.segment([l+.027,-2.84],[l+.027,-.75])
  menuWall.fixture(.074,2.007,1.72,2.32,-.026,.034,dark,42)
  menuWall.naksSign('naksCheeseMenu',offset,1.038,2.020,.037)
  for(const z of [-.61,-1.68,-2.72,-4.03]) {
    wall.deck(l+.19,l+.225,soffit-.044,z-.34,z+.34,white,34,down)
    wall.deck(r-.225,r-.19,soffit-.044,z-.34,z+.34,white,34,down)
    wall.ceilingRing((l+r)*.5,z,soffit-.047,.083,.082,white,34)
  }
}

const violet=new Color('#7150a1'), ruby=new Color('#9a5147'), lilac=new Color('#cb9ef7')
const orangeLight=new Color('#ff9f7e'), plush=[cream,new Color('#b8a5bc'),new Color('#9aa96b'),new Color('#d39f9c')]
const steel=new Color('#a7a5a2')

function prizeCabinets(wall:Wall,offset:number,glazing:GeometryBatch,cabinetDepth:number,firstIndex:number) {
  const floor=catchingDuck.floor, count=Math.round(wall.width/.96), bay=wall.width/count
  for(let i=0;i<count;i++) {
    const l=i*bay+.019,r=(i+1)*bay-.022,u=(l+r)*.50
    const red=(i+firstIndex)%4===2, paint=red?ruby:violet, lamp=red?orangeLight:lilac
    wall.fixture(l,r,floor,floor+2.16,-cabinetDepth,-cabinetDepth+.06,dark,42)
    for(const x of [l,r-.043])wall.fixture(x,x+.043,floor,floor+2.16,-cabinetDepth,0,paint,42)
    for(const y of [floor+.30,floor+1.186]) {
      wall.fixture(l,r,y-.24,y,-cabinetDepth,.012,paint,42)
      wall.fixture(l+.082,r-.086,y-.163,y-.094,.014,.078,lamp,42)
      wall.surface(l+.097,r-.214,y-.224,y-.161,dark,.079,42)
      wall.surface(r-.191,r-.091,y-.149,y-.113,dark,.081,42)
      wall.round(r-.128,.083,y-.196,y-.148,.023,.025,orangeLight,orangeLight,34)
      wall.fixture(l+.041,r-.044,y+.655,y+.704,-cabinetDepth,.009,paint,42)
      wall.surface(l+.059,r-.058,y+.637,y+.659,lamp,.012,34)
      wall.translucentPane(glazing,l+.046,r-.048,y+.022,y+.633,glass,.010)
      wall.fixture(u-.013,u+.012,y+.422,y+.655,-cabinetDepth*.52-.014,-cabinetDepth*.52+.012,steel,42)
      wall.fixture(u-.071,u+.081,y+.426,y+.450,-cabinetDepth*.52-.048,-cabinetDepth*.52+.049,steel,42)
      wall.fixture(u-.080,u-.055,y+.371,y+.440,-cabinetDepth*.52-.019,-cabinetDepth*.52+.022,steel,42)
      wall.fixture(u+.053,u+.078,y+.371,y+.440,-cabinetDepth*.52-.019,-cabinetDepth*.52+.022,steel,42)
      for(let j=0;j<5;j++) {
        const x=l+.106+(r-l-.22)*(j%3)*.49,d=-.19-(j>=3?.28:0)
        const toy=plush[(i+j+firstIndex)%plush.length]
        wall.round(x,d,y+.026,y+.19,.062,.073,toy,toy,42)
        wall.round(x,d,y+.15,y+.28,.073,.058,toy,toy,42)
        for(const dx of [-.044,.045])wall.round(x+dx,d,y+.257,y+.317,.023,.014,toy,toy,42)
      }
    }
    wall.fixture(l,r,floor+2.04,floor+2.19,-cabinetDepth,.019,paint,42)
    wall.naksSign('naksDuckCabinet',offset,u,floor+2.112,.022)
  }
}

function duckInterior(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,soffit,depth,landing,leftRow,rightRow,backRow}=catchingDuck
  const l=left*w,r=right*w,a=doorLeft*w,b=doorRight*w
  const enamel=new Color('#d6b324'), tiles=new Color('#c1bcaa'), down:Normal=[0,-1,0]
  wall.surface(l,r,0,floor,steel,0,21)
  wall.deck(l,r,floor,-depth,landing.depth,tiles,20)
  wall.ramp(a-.10,b+.10,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,steel)
  wall.side(l,floor,soffit,-depth,0,1,enamel,42)
  wall.side(r,floor,soffit,-depth,0,-1,enamel,42)
  wall.surface(l,r,floor,soffit,enamel,-depth,42)
  wall.deck(l,r,soffit,-depth,0,enamel,42,down)
  wall.fixture(l,r,2.408,2.49,-.045,.051,enamel)
  wall.translucentPane(glazing,l+.05,r-.05,2.503,soffit-.03,glass,.016)
  for(const [start,end] of [[l,a],[b,r]]) {
    wall.translucentPane(glazing,start+.045,end-.028,floor+.079,2.405,glass,.019)
    for(const x of [start+.026,end-.024])wall.fixture(x-.030,x+.029,floor,2.43,-.022,.056,enamel)
    wall.fixture(start,end,floor+.021,floor+.083,-.038,.058,enamel)
  }
  for(const x of [a-.119,b+.119])wall.fixture(x-.015,x+.019,1.08,1.51,.015,.059,steel)
  const leftWall=wall.segment([w*leftRow.right,-leftRow.far],[w*leftRow.right,-leftRow.near])
  const rightWall=wall.segment([w*rightRow.left,-rightRow.near],[w*rightRow.left,-rightRow.far])
  const backWall=wall.segment([w*backRow.right,-backRow.near],[w*backRow.left,-backRow.near])
  prizeCabinets(leftWall,offset,glazing,w*(leftRow.right-leftRow.left),0)
  prizeCabinets(rightWall,offset,glazing,w*(rightRow.right-rightRow.left),1)
  prizeCabinets(backWall,offset,glazing,backRow.far-backRow.near,0)
  for(const [x,z,radius] of [[w*.806,-1.14,.59],[w*.893,-2.28,.35],[w*.819,-3.37,.46],[w*.884,-4.71,.52]]) {
    wall.ceilingRing(x,z,soffit-.046,radius,.041,white,34)
  }
}

export function exitFiveMarketFacade(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  marketUpper(wall,offset,front,glazing)
  if(!front)return
  const w=wall.width
  const bays=[
    {left:.018,right:.32,frame:teal,fascia:teal,awning:teal,label:'naksJoeun'},
    {left:.337,right:.655,frame:yellow,fascia:cream,awning:yellow,label:'naksCheese'},
    {left:.676,right:.995,frame:yellow,fascia:dark,awning:dark,label:'naksCatchingDuck'},
  ] as const
  for(const {left,right,frame,fascia,awning,label} of bays) {
    if(label==='naksJoeun'||!glazing)wall.shopfront(w*left+.11,w*right-.10,.16,2.89,w*(left+right)*.5,1.14,frame,glass,.095)
    wall.panel(w*left,w*right,2.84,3.62,fascia,.22)
    wall.panel(w*left,w*right,2.71,2.83,awning,label==='naksCatchingDuck'?.27:.76)
    wall.panel(w*left,w*left+.08,.16,3.61,frame,.23)
    const signU=label==='naksCatchingDuck'? left+.089 : (left+right)*.5
    wall.naksSign(label,offset,w*signU,label==='naksCatchingDuck'?2.927:3.23,.240)
  }
  wall.naksSign('naksJoeunWindow',offset,w*.16,2.14,.163)
  wall.naksSign('naksCheeseBoard',offset,w*.588,1.31,.285)
  if(glazing) {
    cheeseInterior(wall,offset,glazing)
    duckInterior(wall,offset,glazing)
  }
}
