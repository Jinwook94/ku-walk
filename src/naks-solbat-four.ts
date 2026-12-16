import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { solbatMara, solbatSioldon } from './naks-shop-layout'

const tile=new Color('#bbc1bf')
const pale=new Color('#d5d7d0')
const grout=new Color('#8b9694')
const teal=new Color('#456a6d')
const darkTeal=new Color('#3b5356')
const aluminum=new Color('#83908e')
const ink=new Color('#292928')
const wood=new Color('#87502c')
const oak=new Color('#b18450')
const stone=new Color('#a5a098')
const white=new Color('#e0ddd1')
const red=new Color('#8c3029')
const brushed=new Color('#a0a9a8')
const warmLight=new Color('#f0d9aa')
const down=[0,-1,0] as const

function tiledWall(wall:Wall,low:number){
  wall.surface(0,wall.width,low,wall.height,tile,.011,36)
  const courses=Math.ceil((wall.height-low)/.56)
  for(let i=1;i<courses;i++){
    const y=low+i*(wall.height-low)/courses
    wall.panel(0,wall.width,y-.012,y+.012,grout,.017)
  }
  const divisions=Math.max(1,Math.round(wall.width/.95))
  for(let i=1;i<divisions;i++){
    const x=i*wall.width/divisions
    wall.panel(x-.013,x+.013,low,wall.height,grout,.018)
  }
}

function window(wall:Wall,l:number,r:number,b:number,t:number,middle=false){
  wall.panel(l-.048,r+.048,b-.052,t+.052,ink,.065)
  wall.glass(l,r,b,t,teal,1,.077,.58)
  wall.panel(l-.08,r+.08,b-.084,b-.049,aluminum,.106)
  if(middle)wall.panel((l+r)*.5-.014,(l+r)*.5+.014,b,t,aluminum,.102)
}

function streetWindows(wall:Wall,offset:number){
  const w=wall.width
  const upper=[3.78,6.50,9.22,11.93,wall.height-.29]
  for(let i=0;i<upper.length-1;i++){
    const bottom=upper[i],top=upper[i+1]
    window(wall,w*.443,w*.625,bottom+.035,top-.043)
    wall.panel(w*.440,w*.629,bottom-.064,bottom+.018,grout,.109)
    const radius=i===3?.285:.34
    const y=bottom+(top-bottom)*.60
    wall.disc(w*.296,y,.085,radius+.061,ink)
    wall.disc(w*.296,y,.098,radius,teal)
    wall.panel(w*.296-radius+.008,w*.296+radius-.008,y-.021,y+.021,aluminum,.112)
    window(wall,w*.835,w*.908,bottom+.72,bottom+1.72,true)
  }
  wall.fixture(w*.054,w*.133,10.68,13.30,.058,.24,white)
  const blade=wall.segment([w*.095,.26],[w*.095,1.10])
  blade.panel(0,blade.width,10.83,13.18,pale,.026)
  for(const y of [11.20,12.16])blade.naksSign('solbatStay',offset,blade.width*.5,y,.038)
}

function shopShell(wall:Wall,glazing:GeometryBatch,shop:typeof solbatMara|typeof solbatSioldon,frame:Color,inside:Color,finish:Color){
  const {left,right,doorLeft,doorRight,floor,soffit,depth,landing}=shop
  const w=wall.width,l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,floor,-depth,landing.depth,finish,shop===solbatSioldon?20:36)
  wall.deck(l,r,soffit,-depth,.035,white,6,[...down])
  wall.surface(l,r,floor,soffit,inside,-depth,20)
  wall.side(l,floor,soffit,-depth,.031,1,inside,20)
  wall.side(r,floor,soffit,-depth,.031,-1,inside,20)
  wall.fixture(l,r,.035,floor,-.022,landing.depth,stone,20)
  for(const [lft,rgt] of [[l,a],[b,r]]) {
    wall.fixture(lft,rgt,floor-.25,floor-.12,0,landing.depth+.18,stone,36)
  }
  if('run' in landing) {
    wall.ramp(a,b,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  } else {
    for(let n=1;n<=landing.steps;n++){
      const start=landing.depth+(n-1)*landing.tread,end=start+landing.tread
      const height=floor-n*landing.riser
      wall.fixture(a,b,height-.125,height,start,end,stone,20)
      wall.panel(a,b,height,height+.021,pale,end+.008)
    }
  }
  wall.fixture(l,r,soffit-.18,soffit+.06,-.035,.095,frame)
  const sill=shop===solbatSioldon?1.40:floor+.21
  for(const [leftEdge,rightEdge] of [[l,a],[b,r]]){
    if(rightEdge-leftEdge<.095)continue
    wall.panel(leftEdge,rightEdge,floor,sill,frame,.071)
    wall.translucentPane(glazing,leftEdge+.033,rightEdge-.034,sill,soffit-.195,darkTeal,.045)
  }
  for(const x of [l,a,b,r])wall.fixture(x-.030,x+.030,floor,soffit-.143,-.041,.085,frame)
  const leaf=wall.segment([b-.021,.021],[b-.021,a-b+.042])
  const leafSill=shop===solbatSioldon?floor+1.03:floor+.10
  leaf.translucentPane(glazing,.047,leaf.width-.045,leafSill,soffit-.23,darkTeal,.017)
  if(shop===solbatSioldon)leaf.fixture(.021,leaf.width-.021,floor+.05,leafSill,-.019,.037,wood,21,.55)
  for(const x of [.035,leaf.width-.035])leaf.fixture(x-.027,x+.027,floor,soffit-.18,-.007,.043,frame)
  for(const y of [floor+.075,soffit-.207])leaf.fixture(.04,leaf.width-.039,y-.027,y+.027,-.008,.047,frame)
  leaf.fixture(leaf.width-.134,leaf.width-.111,floor+.92,floor+1.21,.025,.064,brushed)
}

function diningTables(wall:Wall,shop:typeof solbatMara|typeof solbatSioldon,finish:Color){
  const {width:w}=wall,{floor}=shop
  for(const {left,right,near,far} of shop.tables){
    const l=w*left,r=w*right
    wall.fixture(l,r,floor+.70,floor+.759,-far+.17,-near-.13,finish,21,.52)
    for(const x of [l+.09,r-.09]){
      for(const z of [-near-.22,-far+.24])wall.fixture(x-.025,x+.025,floor,floor+.71,z-.027,z+.027,ink)
    }
    for(const z of [-near-.011,-far+.01]){
      const u=(l+r)*.5
      wall.fixture(u-.185,u+.185,floor+.42,floor+.47,z-.15,z+.15,ink)
      for(const x of [u-.151,u+.151])wall.fixture(x-.018,x+.018,floor,floor+.99,z-.151,z-.113,finish,21,.52)
      wall.fixture(u-.167,u+.167,floor+.78,floor+.85,z-.133,z-.101,finish,21,.52)
    }
  }
}

function maraDining(wall:Wall,glazing:GeometryBatch,offset:number){
  const shop=solbatMara,w=wall.width
  shopShell(wall,glazing,shop,red,white,new Color('#7e8481'))
  const l=w*shop.left,r=w*shop.right
  wall.fixture(l-.022,r+.011,2.89,3.61,-.014,.275,ink,20)
  wall.naksSign('solbatMara',offset,(l+r)*.5,3.26,.286)
  wall.naksSign('solbatMaraMenu',offset,w*.289,1.15,.061)
  diningTables(wall,shop,new Color('#6b706d'))
  const {toppingCase,service,floor}=shop
  const x=w*toppingCase.left,b=w*toppingCase.right
  wall.fixture(x,b,floor,floor+.82,-toppingCase.far,-toppingCase.near,wood,21,.56)
  const trays=['#b45d3d','#e6bd68','#6f7f3e','#ddc8a0','#766448'].map(color=>new Color(color))
  for(const y of [floor+.85,floor+1.10,floor+1.36]){
    wall.fixture(x,b,y-.023,y+.025,-toppingCase.far,-toppingCase.near,brushed,20)
    for(let d=toppingCase.near+.14,index=0;d<toppingCase.far-.16;d+=.25,index++){
      wall.fixture(x+.035,b-.048,y+.025,y+.065,-d-.17,-d,trays[index%trays.length],6)
    }
  }
  wall.fixture(w*service.left,w*service.right,floor,floor+.93,-service.far,-service.near,wood,21,.52)
  const menuDepth=-shop.depth+.051
  wall.panel(l+.26,r-.22,1.69,2.74,ink,menuDepth)
  wall.naksSign('solbatMaraBoard',offset,(l+r)*.50,2.41,menuDepth+.015)
  for(let n=0;n<3;n++){
    const top=2.05-n*.103
    wall.panel(l+.42,r-.39-.22*n,top-.014,top,warmLight,menuDepth+.014)
  }
  const fridgeLeft=r-.81,fridgeRight=r-.069,fridgeFront=-shop.depth+.59
  wall.fixture(fridgeLeft,fridgeRight,floor,2.41,-shop.depth,fridgeFront,brushed,20)
  wall.panel(fridgeLeft+.05,fridgeRight-.052,floor+.16,2.29,white,fridgeFront+.008,42)
  for(const h of [floor+.39,floor+.70,floor+1.05,floor+1.36]){
    wall.panel(fridgeLeft+.053,fridgeRight-.055,h-.021,h,ink,fridgeFront+.017)
    for(let n=0;n<7;n++){
      const x=fridgeLeft+.105+n*.079
      wall.panel(x-.024,x+.025,h+.009,h+.13,trays[n%trays.length],fridgeFront+.024)
    }
  }
}

function sioldonDining(wall:Wall,glazing:GeometryBatch,offset:number){
  const shop=solbatSioldon,w=wall.width
  shopShell(wall,glazing,shop,wood,pale,stone)
  const l=w*shop.left,r=w*shop.right
  wall.fixture(l-.028,r+.014,2.78,3.76,-.044,.20,wood,21,.62)
  for(let x=l+.09;x<r-.03;x+=.16)wall.panel(x-.012,x+.012,3.60,3.72,oak,.212)
  wall.naksSign('solbatSioldon',offset,(l+r)*.50,3.20,.224)
  wall.naksSign('solbatFourNumber',offset,w*.782,2.50,.103)
  wall.panel(w*.745,w*.795,1.16,2.28,ink,.087)
  wall.fixture(l+.17,r-.18,2.741,2.81,-.017,.177,wood,21,.52)
  for(const f of [.12,.36,.60,.87])wall.ceilingRing(l+(r-l)*f,.093,2.73,.055,.013,ink,6)

  const {floor,counter,kiosk,kitchen}=shop
  const side=wall.segment([r-.025,-.19],[r-.025,-shop.depth+.2])
  side.surface(0,side.width,floor+.15,floor+1.13,oak,.018,21,.50)
  side.panel(.06,side.width-.06,2.56,2.80,wood,.045)
  for(let i=0;i<6;i++){
    const x=.93+i*.93
    side.panel(x-.26,x+.26,1.53,2.29,ink,.082)
    side.panel(x-.239,x+.239,1.552,2.268,white,.094)
    side.disc(x,1.91,.104,.13,new Color(i%2?'#a15735':'#776549'))
  }
  wall.fixture(w*counter.left,w*counter.right,floor+.82,floor+.884,-counter.far,-counter.near,oak,21,.55)
  for(let d=1.67;d<counter.far;d+=.69){
    const x=w*counter.left-.13
    wall.fixture(x-.16,x+.15,floor+.45,floor+.49,-d-.142,-d+.14,wood)
    wall.fixture(x-.16,x+.15,floor+.49,floor+.90,-d-.16,-d-.13,wood)
  }
  diningTables(wall,shop,oak)
  wall.fixture(w*kiosk.left,w*kiosk.right,floor,floor+1.18,-kiosk.far,-kiosk.near,ink)
  wall.surface(w*kiosk.left+.04,w*kiosk.right-.04,floor+.82,floor+1.13,new Color('#a1b7b3'),-kiosk.near+.015,22)
  wall.fixture(w*kitchen.left,w*kitchen.right,floor,floor+1.11,-kitchen.far,-kitchen.near,wood,21,.54)
  wall.panel(w*kitchen.left,w*kitchen.right,1.91,2.70,brushed,-kitchen.far+.16,20)
  const track=w*.749
  wall.fixture(track-.025,track+.025,2.84,2.89,-7.60,-.28,ink)
  for(let d=.76;d<7.63;d+=1.18){
    wall.fixture(track-.028,track+.028,2.71,2.84,-d-.029,-d+.026,ink)
    wall.fixture(track-.037,track+.033,2.689,2.729,-d-.052,-d+.045,warmLight,42)
  }
  const ac=w*.58
  wall.fixture(ac-.28,ac+.28,2.84,shop.soffit,-4.67,-4.17,pale,20)
  for(let j=0;j<6;j++){
    const z=-4.59+j*.061
    wall.fixture(ac-.21,ac+.21,2.829,2.84,z-.011,z+.009,aluminum)
  }
  for(const [x,d] of [[w*.50,1.88],[w*.59,4.23],[w*.57,6.17]]){
    wall.fixture(x-.02,x+.02,2.54,shop.soffit,-d-.02,-d+.02,ink)
    wall.fixture(x-.17,x+.17,2.48,2.54,-d-.15,-d+.15,warmLight,42)
  }
}

export function solbatFourFacade(wall:Wall,offset:number,glazing?:GeometryBatch){
  const {width:w,normal,height}=wall
  const street=normal[0]<-.83&&normal[2]<-.32&&w>10
  if(!street){
    tiledWall(wall,0)
    if(w>4.7){
      const positions=normal[2]>.6?[.23,.68]:[.31,.73]
      for(const y of [1.08,4.17,6.93,9.67,12.42]){
        for(const f of positions)window(wall,w*f-.42,w*f+.42,y,y+1.31,true)
      }
    }
    return
  }
  tiledWall(wall,3.66)
  streetWindows(wall,offset)
  // Solid mullions and the separately entered stairwell frame the shop openings.
  for(const [l,r] of [[0,solbatMara.left],[solbatMara.right,solbatSioldon.left],[solbatSioldon.right,.825],[.974,1]]){
    wall.surface(w*l,w*r,.01,3.71,tile,.023,36)
  }
  const a=w*.825,b=w*.974,c=(a+b)*.5
  wall.fixture(a,b,.024,.33,.018,.46,stone,36)
  wall.surface(a,b,.33,2.89,ink,.019,20)
  window(wall,a+.12,b-.12,.39,2.72,true)
  wall.fixture(a-.035,b+.035,2.74,3.62,.025,.18,ink)
  wall.naksSign('solbatDaeseung',offset,c,2.99,.194)
  wall.naksSign('solbatKongDark',offset,c,3.68,.202)
  wall.panel(0,w,height-.28,height-.09,aluminum,.045)
  if(!glazing){
    wall.surface(0,w,0,3.64,ink,-.025,20)
    return
  }
  maraDining(wall,glazing,offset)
  sioldonDining(wall,glazing,offset)
}
