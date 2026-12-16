import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { basementMens } from './naks-shop-layout'

const bronzeBrick=new Color('#815649')
const darkBrick=new Color('#694737')
const granite=new Color('#73737a')
const foundation=new Color('#a7a293')
const charcoal=new Color('#313435')
const darkGlass=new Color('#557584')
const steel=new Color('#a29e91')
const oak=new Color('#796a55')
const plaster=new Color('#d6d1c4')
const warmWhite=new Color('#e8ddc5')
const floorTint=new Color('#403e3a')
const shade=new Color('#4b4543')

function window(wall:Wall,left:number,right:number,bottom:number,top:number,edge:Color,depth=.081,tint=darkGlass) {
  wall.panel(left-.047,right+.048,bottom-.051,top+.056,edge,depth-.012)
  wall.glass(left,right,bottom,top,tint,1,depth,.69)
  const middle=(left+right)*.5
  wall.panel(middle-.019,middle+.022,bottom,top,edge,depth+.013)
}

export function solbatHouseFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.83 && w>5.8
  wall.surface(0,w,0,h-.28,front?bronzeBrick:darkBrick,0,23)
  wall.fixture(0,w,h-.423,h-.285,-.014,.232,bronzeBrick,23)
  wall.fixture(0,w,h-.300,h-.182,-.031,.321,foundation,21)
  wall.fixture(0,w,h-.195,h,-.11,.338,darkBrick,23)
  if(!front){
    if(w>4){
      window(wall,w*.41,w*.67,2.87,3.84,charcoal,.06)
      window(wall,w*.41,w*.67,5.81,6.67,charcoal,.072)
    }
    return
  }

  for (const y of [2.87,5.77]){
    const l=w*.566,r=w*.901
    wall.fixture(l-.10,r+.10,y-.068,y+.022,-.021,.222,foundation,21)
    wall.fixture(l-.11,r+.11,y+1.384,y+1.525,-.024,.257,foundation,21)
    window(wall,l,r,y+.038,y+1.371,charcoal,.096,new Color('#777a71'))
    wall.panel((l+r)*.5+.05,r-.04,y+.045,y+1.355,new Color('#7a766a'),.113)
    window(wall,w*.225,w*.341,y+.17,y+.86,charcoal,.071)
    for(let k=0;k<4;k++){
      wall.panel(w*.225,w*.342,y+.29+k*.142,y+.302+k*.142,steel,.095)
    }
  }
  wall.surface(w*.090,w*.237,0,1.79,charcoal,.016,6)
  wall.surface(w*.816,w*.973,0,1.83,charcoal,.019,6)

  // Lateral stair, landing and steel guard in front of the brick wall.
  const landingLeft=.13, landingRight=w*.328, end=w*.759
  const landing=2.19
  wall.fixture(landingLeft,landingRight,landing-.195,landing,.11,1.11,foundation,21)
  for(let i=0;i<10;i++){
    const a=landingRight+(end-landingRight)*i/10,b=landingRight+(end-landingRight)*(i+1)/10
    const y=landing-i*.198
    wall.fixture(a,b+.005,y-.214,y,.150,.906,foundation,21,.52)
    wall.fixture(a,b,y-.025,y+.006,.867,.939,steel)
  }
  for(let x=landingLeft+.075;x<=end;x+=.178){
    const level=landing-Math.max(0,(x-landingRight)/(end-landingRight))*1.98
    wall.fixture(x-.011,x+.011,level,level+.801,.923,.941,steel)
  }
  wall.fixture(landingLeft,landingRight,landing+.781,landing+.821,.902,.959,steel)
  wall.face([[landingRight,landing+.798],[end,landing-1.98+.798],
    [end,landing-1.98+.838],[landingRight,landing+.838]],.948,steel)
  wall.fixture(.44,w*.666,.036,.961,1.071,1.29,bronzeBrick,23)
  wall.fixture(.42,w*.668,.951,1.005,1.044,1.33,foundation,21)
  for (const p of [landingLeft,w*.779,w*.967]){
    wall.fixture(p-.107,p+.095,0,1.98,1.043,1.338,bronzeBrick,23)
  }
  wall.fixture(w*.766,w*.983,1.906,2.125,1.004,1.393,bronzeBrick,23)
  for(let x=w*.794;x<w*.958;x+=.087){
    wall.fixture(x,x+.017,.064,1.91,1.116,1.156,charcoal)
  }
  wall.fixture(w*.795,w*.959,.184,.217,1.103,1.166,charcoal)
  wall.fixture(w*.795,w*.959,1.650,1.681,1.105,1.166,charcoal)
  wall.naksSign('naksGateLane20',offset,w*.918,1.658,1.356)
}

function salonInterior(wall:Wall,glazing:GeometryBatch) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor:y,soffit,depth}=basementMens
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,y,-depth,.021,floorTint,21)
  wall.deck(l,r,soffit,-depth,.024,plaster,6,[0,-1,0])
  wall.surface(l,r,y,soffit,plaster,-depth,21,.61)
  wall.side(l,y,soffit,-depth,0,1,plaster)
  wall.side(r,y,soffit,-depth,0,-1,plaster)
  wall.ramp(a-.022,b+.028,-.021,.55,y,y-.105,foundation)
  wall.translucentPane(glazing,b+.103,r-.011,y+.31,2.21,darkGlass,.055)
  wall.panel(b+.025,r,y,y+.31,charcoal,.061)
  wall.panel(l,a,y,2.23,charcoal,.077)
  wall.panel(l,r,2.205,2.31,charcoal,.084)
  for(const u of [a,b,b+(r-b)*.33,b+(r-b)*.66,r]){
    wall.fixture(u-.022,u+.026,y,2.23,-.026,.092,charcoal)
  }
  const open=wall.segment([a+.041,.066],[a+.041,-(b-a)+.072])
  open.translucentPane(glazing,.037,open.width-.039,y+.074,2.188,darkGlass,.02)
  for(const x of [.026,open.width-.032])open.fixture(x-.018,x+.018,y,2.22,.010,.049,charcoal)
  open.fixture(.018,open.width-.014,2.185,2.225,.005,.054,charcoal)
  open.fixture(open.width-.114,open.width-.088,y+.86,y+1.112,.046,.079,steel)

  // The shop photos show illuminated mirrors beside three low black chairs.
  for(const desk of basementMens.stations){
    const pos=(desk.near+desk.far)*.5
    const mirror=wall.segment([r-.017,-pos+.41],[r-.017,-pos-.41])
    mirror.fixture(.00,mirror.width,y+.75,y+2.23,.01,.066,oak)
    mirror.surface(.028,mirror.width-.032,y+.776,y+2.202,new Color('#9da6a0'),.070,17,1)
    for(const x of [.025,mirror.width-.028]){
      mirror.panel(x-.010,x+.010,y+.775,y+2.19,warmWhite,.076,42)
    }
    wall.fixture(r-.33,r-.022,y+.72,y+.772,-pos-.47,-pos+.47,oak,21)
    const a=w*desk.left,b=w*desk.right,mid=(a+b)*.5
    wall.round(mid,-pos,y+.01,y+.417,.13,.065,steel)
    wall.round(mid,-pos,y+.008,y+.028,.274,.274,steel)
    wall.fixture(a,b,y+.398,y+.573,-desk.far,-desk.near,charcoal)
    wall.fixture(a-.034,a+.101,y+.53,y+.971,-desk.far+.014,-desk.near-.013,charcoal)
    for(const d of [-desk.far,-desk.near]){
      wall.fixture(a+.05,b+.027,y+.571,y+.732,d-.034,d+.037,charcoal)
    }
    wall.fixture(b-.021,b+.221,y+.19,y+.220,-pos-.208,-pos+.208,steel)
  }
  const {waiting,display,shampoo}=basementMens
  wall.fixture(w*waiting.left,w*waiting.right,y+.046,y+.48,-waiting.far,-waiting.near,charcoal)
  wall.fixture(w*waiting.left,w*waiting.right,y+.46,y+.83,-waiting.near-.06,-waiting.near+ .006,charcoal)
  wall.fixture(w*shampoo.left,w*shampoo.right,y+.11,y+.69,-shampoo.far,-shampoo.near,charcoal)
  wall.round(w*.483,-6.49,y+.696,y+.888,.282,.239,charcoal)
  for(const h of [y+.17,y+.498,y+.863]){
    wall.fixture(w*display.left,w*display.right,h,h+.038,-display.far,-display.near,steel)
  }
  for(const d of [-2.18,-4.51])wall.fixture(w*display.left,w*display.left+.026,y+.05,y+.898,d-.026,d,steel)
  for(let i=0;i<11;i++){
    const d=-2.22-i*.188
    wall.fixture(w*.376,w*.419,y+.541,y+.705+Math.sin(i*1.81)*.05,d-.041,d+.039,
      [plaster,oak,shade,darkGlass][i%4])
  }
  wall.round(w*.388,-3.55,y+.90,y+1.08,.102,.082,oak)
  wall.leaves(w*.388,-3.55,y+1.04,.28,.24)
  for(const x of [w*.501,w*.758])for(const d of [1.12,2.7,4.2,5.85]){
    wall.round(x,-d,soffit-.017,soffit-.0005,.036,.04,warmWhite,warmWhite,42)
  }
}

export function paichichiFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.85 && w>9.2
  const east=normal[0]>.83
  wall.surface(0,w,front?2.59:0,h,granite,0,23,4)
  wall.fixture(0,w,h-.162,h,-.053,.083,granite,23,4)
  if(!front){
    if(w>3.5)for(const y of [3.83,7.08,10.32,13.62]){
      const x=w*(east?.22:.41)
      window(wall,x-.68,x+.68,y,y+1.11,charcoal)
    }
    if(normal[0]<-.85 && w>7){
      wall.fixture(w*.132,w*.202,.85,1.53,.015,.060,steel)
      for(let i=0;i<4;i++)wall.panel(w*.138,w*.196,.91+i*.133,.939+i*.133,charcoal,.075)
    }
    return
  }

  const l=w*basementMens.left,r=w*basementMens.right
  wall.surface(0,l,0,2.59,granite,0,23,4)
  wall.surface(r,w,0,2.59,granite,0,23,4)
  wall.surface(l,r,2.27,2.59,granite,0,23,4)
  const x=w*.484
  wall.panel(x-.45,x+.41,2.71,h-.42,charcoal,.037)
  for(const [lo,hi] of [[2.73,4.28],[4.35,6.36],[6.42,8.64],[8.70,10.91],[10.99,13.41],[13.48,16.5]]){
    wall.glass(x-.417,x+.382,lo,hi,darkGlass,1,.064,.78)
    wall.panel(x-.426,x+.394,hi-.024,hi+.045,charcoal,.083)
  }
  for(const y of [4.00,7.28,10.49,13.77]){
    window(wall,w*.654,w*.847,y,y+1.20,charcoal)
    wall.fixture(w*.905,w*.914,y+.28,y+.49,.02,.085,steel)
  }
  wall.fixture(w*.102,w*.276,2.47,3.10,-.012,.133,shade)
  wall.naksSign('naksPaichichi',offset,w*.189,2.79,.136)
  wall.shopAwning(l,r,2.83,2.32,.68,shade,charcoal)
  wall.naksSign('naksBasementMens',offset,w*.670,2.40,.691)
  if(glazing)salonInterior(wall,glazing)
}
