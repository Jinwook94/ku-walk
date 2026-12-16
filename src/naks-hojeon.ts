import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { hojeonLobby, hojeonPizza } from './naks-shop-layout'

const stone=new Color('#b0aeaa'), silver=new Color('#acb2b6'), seam=new Color('#777b7b')
const blue=new Color('#335d80'), deep=new Color('#203d58'), black=new Color('#252d35')
const aqua=new Color('#548391'), light=new Color('#ddd7ca'), cream=new Color('#e0d6ba')
const orange=new Color('#d77f3f'), painted=new Color('#e19b55'), floorColor=new Color('#69645e')
const oak=new Color('#cbad80'), steel=new Color('#a4a39a'), white=new Color('#ede8df')
const down:Normal=[0,-1,0]

const floors=[4.53,6.39,8.27,10.14,12.04,13.92,15.82,17.73,19.64,21.53,23.42,25.30,27.18,29.06,30.96,32.81]
const ventPositions=new Set(['2:4','3:2','5:0','6:2','8:4','10:1','12:4','13:1'])
const westLightPanes=new Set([0,2,3,5,7,9,11,13,14])
const tints=['#376887','#2e5374','#416d8c','#355d7f','#3c6889','#2c4e6a','#477795'].map(color=>new Color(color))

function towerFront(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  wall.surface(.005,w-.005,floors[0],h,black,.004,6)
  const tops=[...floors.slice(1),h-.71]
  const bands=[.0,.177,.352,.519,.688,.845,1]
  for(let row=0;row<floors.length;row++) {
    const bottom=floors[row],top=tops[row]
    for(let bay=0;bay<bands.length-1;bay++) {
      const l=w*bands[bay]+.018,r=w*bands[bay+1]-.018
      const tint=row<3 ? tints[(row*2+bay+3)%7] : tints[(row*6+bay*3)%7]
      wall.surface(l,r,bottom+.017,top-.018,tint,.049+(bay%2)*.003,22,row<3?.96:2.18)
      if(ventPositions.has(`${row}:${bay}`)) {
        wall.surface(l+.055,r-.055,bottom+.035,bottom+.51,deep,.072,22,2.16)
        wall.ramp(l+.058,r-.057,.085,.229,bottom+.43,bottom+.078,blue)
      }
    }
  }
  wall.panel(0,w,h-.73,h-.09,silver,.137,21)
  wall.panel(.014,w-.014,h-.094,h+.044,seam,.172)
  wall.naksSign('naksHojun1925',offset,w*.72,h-.39,.154)
  for(const x of [w*.07,w*.14,w*.214,w*.282,w*.348]) {
    wall.fixture(x-.035,x+.035,h-.054,h+.70,-.46,-.39,steel)
  }
  wall.fixture(w*.065,w*.352,h+.48,h+.522,-.46,-.39,steel)
  wall.fixture(w*.021,w*.055,h-.014,h+1.08,-.59,-.53,steel)
  wall.fixture(w*.026,w*.21,h+.78,h+.819,-.59,-.539,steel)

  wall.panel(w*.023,w*.346,3.61,4.18,stone,.188)
  wall.panel(w*.023,w*.346,4.22,4.81,stone,.178)
  wall.naksSign('naksHojeonDental',offset,w*.185,3.91,.202)
  wall.naksSign('naksHojeonSkin',offset,w*.185,4.50,.194)
  wall.panel(w*.349,w-.019,4.46,4.69,deep,.172)
  wall.naksSign('naksHojeonHair',offset,w*.671,4.78,.191)
  wall.panel(w*.076,w*.444,7.87,8.01,deep,.122)
  wall.naksSign('naksHojeonClimbing',offset,w*.258,8.09,.142)
}

function towerSide(wall:Wall,west:boolean,offset:number) {
  const {width:w,height:h}=wall
  const wrap=Math.min(w*.38,6.34)
  const l=west?w-wrap:0,r=west?w:wrap
  wall.surface(0,w,0,h,stone,0,21,.27)
  wall.panel(l,r,4.53,h-.74,black,.031)
  const tops=[...floors.slice(1),h-.71]
  for(const [i,level] of floors.entries()) {
    const top=tops[i]
    for(let j=0;j<3;j++) {
      const from=l+wrap*j/3+.022,to=l+wrap*(j+1)/3-.024
      const isStripe=west&&j===2&&westLightPanes.has(i)
      wall.surface(from,to,level+.022,top-.027,isStripe?silver:tints[(i*5+j*2)%7],.059,isStripe?21:22,2.18)
      if(west&&j===1&&i%3===1)wall.panel(from+.042,to-.048,top-.51,top-.075,deep,.103)
    }
  }
  const lo=west?w*.057:wrap+.18, hi=west?l-.047:w*.944
  for(const y of [5.1,8.51,11.91,15.18,18.48,21.80,25.28,28.61]) {
    wall.panel(lo,hi,y,y+1.16,seam,.025)
    wall.glass(lo+.041,hi-.042,y+.042,y+1.104,aqua,1,.046,.46)
  }
  wall.panel(.019,w-.024,h-.699,h-.092,silver,.106,21)
  if(west)for(const [i,key] of (['naksHojeonMedicine','naksHojeonSideDental','naksHojeonSideSkin'] as const).entries()) {
    const y=5.02+i*.91
    const u=w-.32
    wall.fixture(u-.22,u+.22,y-.29,y+.29,.06,.52,silver)
    const projecting=wall.segment([u,.51],[u,.10])
    projecting.naksSign(key,offset,.205,y,.017)
    projecting.naksSign(key,offset,.205,y,-.021,false,true)
  }
}

function lobby(wall:Wall,offset:number) {
  const w=wall.width,{left,right,floor,height,depth}=hojeonLobby,l=left*w,r=right*w
  const granite=new Color('#777169'), shade=new Color('#34312f')
  wall.entrance(l,r,floor,height,depth,granite,floorColor)
  wall.surface(l+.06,r-.058,floor+.04,height-.06,shade,-depth+.022,42)
  wall.ramp(l+.145,r-.36,-depth+.08,-.39,2.09,2.60,stone,-1)
  wall.fixture(r-.22,r-.173,floor+.88,floor+.932,-depth+.10,-.32,steel)
  for(const d of [.31,.74,1.17,1.60,2.03,2.48])wall.fixture(r-.215,r-.176,floor,floor+.91,-d-.021,-d+.021,steel)
  for(const x of [l,r])wall.fixture(x-.042,x+.049,.08,height,-.08,.128,silver)
  wall.panel(w*.038,w*.341,2.91,3.60,new Color('#24589e'),.200)
  wall.naksSign('naksHojunDoor',offset,w*.189,3.25,.221)
  wall.naksSign('naksHojeonAddress',offset,w*.057,2.56,.132)
  wall.naksSign('naksHojeonLobbyHair',offset,w*.324,1.63,.148)
  wall.round(l+.27,-depth+.37,floor,floor+.59,.167,.052,orange,painted,42)
  wall.round(l+.27,-depth+.37,floor+.335,floor+.415,.089,.071,white,white,42)
}

function pharmacy(wall:Wall,offset:number) {
  const {width:w}=wall
  const l=w*.349,r=w*.638
  wall.panel(l,r,2.96,3.65,new Color('#475b7e'),.165)
  wall.panel(l+.05,r-.032,3.014,3.569,silver,.188)
  wall.naksSign('naksHojeonPharmacy',offset,(l+r)*.5,3.29,.207)
  wall.shopfront(l+.025,r-.016,.15,2.81,w*.421,.87,silver,new Color('#688a91'),.084)
  wall.panel(w*.456,w*.627,.214,.91,new Color('#344d84'),.128)
  wall.panel(w*.358,w*.431,.29,.75,new Color('#ae83db'),.137)
  wall.naksSign('naksHojeonMedicine',offset,w*.553,1.62,.129)
  for(const y of [1.03,1.27,1.51,1.74,1.97,2.20]) {
    wall.surface(w*.555,w*.623,y,y+.025,silver,.103,6)
  }
}

function pizzaRoom(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,soffit,depth,landing,bench,tables,service,backCounter,fridge}=hojeonPizza
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.fixture(l-.022,r+.099,3.035,4.48,.036,.263,light,21)
  wall.fixture(l-.04,r+.112,2.83,3.02,.046,.38,orange)
  wall.naksSign('naksHojeonPizza',offset,(l+r)*.5,3.75,.278)
  wall.fixture(l-.038,a+.023,.14,2.85,-.06,.17,orange)
  wall.fixture(b-.025,b+.028,floor,2.84,-.075,.166,orange)
  wall.fixture(r-.049,r+.055,.16,2.86,-.089,.192,orange)
  wall.fixture(a,r,2.80,2.93,-.073,.168,orange)
  wall.fixture(b,r,floor+.01,floor+.13,-.066,.173,painted)
  wall.translucentPane(glazing,b+.036,r-.04,floor+.14,2.80,aqua,.122)
  wall.translucentPane(glazing,a+.028,r-.039,2.93,soffit-.01,aqua,.106)
  wall.surface(b+.04,r-.045,2.82,2.96,orange,.166,6)
  wall.naksSign('naksHojeonPizzaWindow',offset,(b+r)*.5,1.16,.137)
  wall.naksSign('naksHojeonPizzaMenu',offset,r-.184,2.04,.204)
  const leaf=wall.segment([a+.036,.094],[a+.132,-1.19])
  for(const u of [0,leaf.width-.036])wall.fixture(u,u+.032,floor,2.77,-.021,.019,orange)
  for(const y of [floor+ .030,1.34,2.751])wall.fixture(0,leaf.width,y-.023,y+.023,-.018,.022,orange)
  leaf.translucentPane(glazing,.032,leaf.width-.034,floor+.065,1.317,aqua,.005)
  leaf.translucentPane(glazing,.032,leaf.width-.034,1.366,2.728,aqua,.005)
  leaf.fixture(leaf.width-.10,leaf.width-.078,1.09,1.39,.02,.057,steel)

  wall.deck(l,r,floor,-depth,landing.depth,floorColor,20)
  wall.ramp(a-.06,b+.064,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,floorColor)
  wall.deck(l,r,soffit,-depth,0,cream,42,down)
  wall.surface(l,r,floor,soffit,light,-depth,42)
  for(const [u,facing] of [[l,1],[r,-1]]) {
    wall.side(u,floor,soffit,-depth,0,facing,light,42)
    wall.side(u+facing*.009,floor,floor+.97,-depth,.004,facing,white,21)
    wall.side(u+facing*.036,floor+1.004,floor+1.067,-depth,.004,facing,orange,42)
    wall.side(u+facing*.045,floor+.988,floor+1.006,-depth,.004,facing,cream,34)
  }
  wall.fixture(bench.left*w,bench.right*w,floor,floor+.48,-bench.far,-bench.near,oak,42)
  wall.fixture(bench.left*w,bench.right*w,floor+.449,floor+.509,-bench.far,-bench.near,cream,42)
  for(const {left,right,near,far} of tables) {
    wall.fixture(left*w,right*w,floor+.726,floor+.762,-far,-near,cream,42)
    for(const u of [left*w+.06,right*w-.069])for(const d of [near+.064,far-.07])wall.fixture(u-.019,u+.019,floor,floor+.726,-d-.021,-d+.021,oak,42)
    wall.fixture(left*w+.13,left*w+.245,floor+.763,floor+.867,-far+.21,-far+.337,steel,42)
  }
  for(const {left,right,near,far,height,paint} of [
    {...service,height:1.024,paint:white},{...fridge,height:2.09,paint:deep},{...backCounter,height:.96,paint:steel},
  ])wall.fixture(w*left,w*right,floor,floor+height,-far,-near,paint,42)
  wall.surface(w*service.left+.06,w*service.right-.06,floor+.27,floor+.90,white,-service.near+.022,21)
  wall.naksSign('naksHojeonPizzaInterior',offset,w*.721,floor+.62,-service.near+.038)
  for(const [x,y,d] of [[w*.672,2.62,6.26],[w*.77,2.65,6.27],[w*.90,2.49,7.95]]) {
    wall.fixture(x-.447,x+.446,y-.25,y+.25,-d-.07,-d+.02,black,42)
    wall.naksSign('naksHojeonPizzaScreen',offset,x,y,-d+.03)
  }
  const poster=wall.segment([r-.013,-2.30],[r-.013,-4.62])
  poster.fixture(.069,2.22,floor+1.36,floor+2.39,-.016,.024,orange,42)
  poster.naksSign('naksHojeonPizzaPoster',offset,1.152,floor+1.87,.035)
  for(const [x,d,count] of [[w*.912,7.25,14],[w*.919,7.86,10]]) {
    for(let j=0;j<count;j++) {
      const y=floor+.967+j*.032
      wall.fixture(x-.180,x+.178,y,y+.026,-d-.180,-d+.182,oak,42)
    }
  }
  for(const [x,near] of [[r-.15,.34],[r-.43,.27]]) {
    wall.round(x,near,.10,.42,.115,.15,floorColor,steel)
    wall.leaves(x,near,.41,.55,.18)
  }
  wall.fixture(w*.84,w*.957,soffit-.268,soffit-.036,-2.90,-2.23,steel,42)
  wall.deck(w*.852,w*.946,soffit-.273,-2.83,-2.30,deep,6,down)
  for(const [x,start,end] of [[w*.755,.37,6.33],[w*.932,.48,5.60]]) {
    wall.fixture(x-.017,x+.015,soffit-.089,soffit-.054,-end,-start,steel,42)
    for(let d=start+.24;d<end-.21;d+=.82)wall.round(x,-d,soffit-.201,soffit-.074,.071,.056,warmLight,warmLight,34)
  }
}

const warmLight=new Color('#fff0cb')

export function hojeonFacade(wall:Wall,offset:number,front:boolean,glazing?:GeometryBatch) {
  const {width:w,height:h}=wall
  if(!front) {
    if(Math.abs(wall.normal[0])>.78)towerSide(wall,wall.normal[0]<0,offset)
    else {
      wall.surface(0,w,0,h,stone,0,21)
      for(let y=4.98;y<h-.70;y+=3.38)wall.glass(w*.075,w*.925,y,Math.min(h-.6,y+1.35),aqua,1,.054,.53)
    }
    return
  }
  const l=w*hojeonLobby.left,r=w*hojeonLobby.right,p=w*hojeonPizza.left,q=w*hojeonPizza.right
  wall.surface(0,w,hojeonPizza.soffit,floors[0],stone,0,21)
  wall.surface(0,l,0,hojeonPizza.soffit,stone,0,21)
  wall.surface(l,r,hojeonLobby.height,hojeonPizza.soffit,stone,0,21)
  wall.surface(r,p,0,hojeonPizza.soffit,stone,0,21)
  wall.surface(q,w,0,hojeonPizza.soffit,stone,0,21)
  towerFront(wall,offset)
  lobby(wall,offset)
  pharmacy(wall,offset)
  if(glazing)pizzaRoom(wall,offset,glazing)
}
