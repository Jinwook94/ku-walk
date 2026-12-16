import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { solbatBonjuk } from './naks-shop-layout'

const brick=new Color('#755349')
const sill=new Color('#c3b9a4')
const frame=new Color('#292b2a')
const glass=new Color('#486267')
const green=new Color('#76aa23')
const lightGreen=new Color('#8aa53c')
const gray=new Color('#777574')
const oak=new Color('#9d693e')
const plaster=new Color('#dedacf')
const shade=new Color('#254d54')
const yellow=new Color('#c9ab43')
const light=new Color('#fbefd2')
const down=[0,-1,0] as const

function brickwork(wall:Wall,from:number){
  wall.surface(0,wall.width,from,wall.height,brick,.007,23)
}

function sash(wall:Wall,left:number,right:number,bottom:number,top:number,projection:number,trim:Color){
  wall.fixture(left-.06,right+.06,bottom-.051,top+.055,.013,projection,trim,20)
  wall.glass(left+.044,right-.043,bottom+.042,top-.05,glass,1,projection+.006,.69)
  const span=right-left
  for(const f of [.26,.72])wall.panel(left+span*f-.018,left+span*f+.018,bottom+.022,top-.034,trim,projection+.019)
  wall.fixture(left-.093,right+.088,bottom-.158,bottom+.015,.045,projection+.097,sill,20)
}

function condenser(wall:Wall,center:number,bottom:number){
  wall.fixture(center-.29,center+.29,bottom,bottom+.44,.04,.265,plaster,20)
  wall.disc(center+.052,bottom+.22,.278,.116,frame)
  for(let j=0;j<4;j++){
    const x=center-.21+j*.035
    wall.panel(x-.007,x+.007,bottom+.11,bottom+.34,gray,.280)
  }
}

function upper(wall:Wall,offset:number,facade:'street'|'corner'|'side'){
  const {width:w,height}=wall
  brickwork(wall,2.99)
  if(w<3) return
  const widths=facade==='street' ? [[.065,.400],[.502,.880]] : [[.045,.315],[.390,.670],[.759,.945]]
  for(let floor=0;floor<3;floor++){
    const y=[4.20,7.20,10.03][floor]
    for(const [l,r] of widths){
      sash(wall,l*w,r*w,y,y+(floor===2?1.40:1.27),floor===0?.073:floor===1?.22:.31,floor===0?frame:sill)
    }
  }
  if(facade!=='side'){
    wall.fixture(w*.047,w*.936,5.69,6.44,.022,.225,frame,20)
    wall.naksSign('solbatMaeji',offset,w*.491,6.08,.239)
  }
  if(facade==='street'){
    const enclosure=w*.163
    wall.fixture(.012,enclosure,8.79,height-.40,.052,.384,frame)
    wall.glass(.056,enclosure-.052,8.89,height-.50,new Color('#117c82'),2,.398,.95)
    for(const y of [9.57,10.34,11.10])wall.panel(.055,enclosure-.051,y-.019,y+.019,frame,.422)
    wall.panel(enclosure*.53-.018,enclosure*.53+.018,8.88,height-.49,frame,.423)
    const returnWall=wall.segment([.011,.386],[.011,-.475])
    returnWall.panel(0,returnWall.width,8.79,height-.40,frame,.023)
    returnWall.glass(.083,returnWall.width-.057,8.90,height-.51,new Color('#157974'),2,.046,.91)
    for(const y of [9.57,10.34,11.10])returnWall.panel(.062,returnWall.width-.042,y-.020,y+.020,frame,.062)
  } else {
    condenser(wall,w*.78,3.29)
    wall.fixture(w*.772,w*.803,1.94,3.35,.10,.16,plaster)
  }
  wall.fixture(-.09,w+.09,height-.36,height-.137,.02,.305,sill,20)
  wall.panel(0,w,height-.13,height-.058,plaster,.268)
}

function blackWindow(wall:Wall,glazing:GeometryBatch,left:number,right:number,floor:number,top:number){
  wall.fixture(left,right,floor,floor+.087,-.051,.086,frame,20)
  wall.fixture(left,right,top-.044,top,-.025,.095,frame,20)
  for(const x of [left+.017,right-.017])wall.fixture(x-.023,x+.023,floor,top,-.022,.093,frame)
  wall.translucentPane(glazing,left+.043,right-.043,floor+.092,top-.049,glass,.053)
}

function bonjukRoom(wall:Wall,glazing:GeometryBatch,offset:number){
  const w=wall.width,{left,right,doorLeft,doorRight,floor,soffit,depth,landing,leftSeats,rightSeats,counter}=solbatBonjuk
  const l=left*w,r=right*w,a=doorLeft*w,b=doorRight*w
  wall.deck(l,r,floor,-depth,landing.depth,gray,20)
  wall.deck(l,r,soffit,-depth,.024,plaster,6,[...down])
  wall.deck(l,r,soffit-.015,-3.4,.013,lightGreen,6,[...down])
  wall.deck(l+.60,r-.55,soffit-.03,-2.83,-.40,shade,6,[...down])
  wall.surface(l,r,floor,soffit,plaster,-depth,20)
  wall.side(l,floor,soffit,-depth,.027,1,oak,21,.52)
  wall.side(r,floor,soffit,-depth,-3.60,-1,plaster,20)

  wall.fixture(0,l,0,2.99,-.02,.24,green,20)
  wall.fixture(r,w,0,2.99,-.02,.24,green,20)
  wall.fixture(b,b+.42,floor,2.88,-.023,.222,green,20)
  for(const [start,end] of [[l,a],[b+.42,r]])blackWindow(wall,glazing,start,end,floor,2.53)
  wall.fixture(a,b,2.49,2.55,-.027,.095,frame,20)
  const leaf=wall.segment([a+.018,.024],[a+.018,a-b+.041])
  blackWindow(leaf,glazing,.011,leaf.width-.012,floor+.022,2.51)
  leaf.fixture(leaf.width-.139,leaf.width-.111,floor+.91,floor+1.26,.060,.093,sill)

  wall.fixture(l,r,0,floor-.015,-.04,landing.depth,gray,20)
  for(let n=1;n<=landing.steps;n++){
    const start=landing.depth+(n-1)*landing.tread,end=start+landing.tread
    const height=floor-n*landing.riser
    wall.fixture(l,r,height-.11,height,start,end,gray,20)
    wall.panel(l,r,height-.011,height+.013,sill,end+.008)
  }
  wall.naksSign('solbatBonjukHours',offset,a-.31,1.58,.068)
  wall.naksSign('solbatBonjukNumber',offset,w*.972,1.33,.251)
  for(const {left,right,near,far} of [leftSeats,rightSeats]){
    const start=w*left,end=w*right
    for(let depth=near+.22;depth<far-.38;depth+=1.17){
      wall.fixture(start,end,floor+.685,floor+.739,-depth-.38,-depth+.295,oak,21,.53)
      const x=(start+end)*.50
      wall.fixture(x-.047,x+.047,floor,floor+.686,-depth-.059,-depth+.062,frame,20)
      for(const d of [-depth-.48,-depth+.428]){
        wall.fixture(x-.19,x+.19,floor+.416,floor+.474,d-.136,d+.143,gray,20)
        for(const u of [x-.154,x+.154])wall.fixture(u-.023,u+.023,floor,floor+.94,d-.149,d-.109,oak,21,.53)
        wall.fixture(x-.166,x+.166,floor+.75,floor+.887,d-.156,d-.108,oak,21,.53)
      }
      wall.fixture(x-.07,x+.07,floor+.741,floor+.87,-depth+.035,-depth+.15,plaster)
    }
  }
  wall.fixture(w*counter.left,w*counter.right,floor,floor+1.09,-counter.far,-counter.near,oak,21,.54)
  wall.fixture(w*counter.left,w*counter.right,floor+1.07,floor+1.14,-counter.far-.03,-counter.near+.04,frame,20)
  const ac=w*.56
  wall.fixture(ac-.39,ac+.39,soffit-.113,soffit-.033,-1.96,-1.22,plaster,20)
  for(let i=0;i<7;i++){
    const x=ac-.283+i*.087
    wall.fixture(x-.014,x+.014,soffit-.120,soffit-.111,-1.82,-1.37,gray)
  }
  for(const x of [l+.28,r-.30]){
    for(const d of [.58,1.58,2.56])wall.ceilingRing(x,-d,soffit-.029,.053,.025,light,42)
  }
}

export function solbatTwoFacade(wall:Wall,offset:number,glazing?:GeometryBatch){
  const {width:w,normal}=wall
  const street=normal[0]<-.82&&normal[2]<-.33&&w>6.8
  const corner=normal[2]>.80&&normal[0]<-.29&&w>5.5
  upper(wall,offset,street?'street':corner?'corner':'side')
  if(street || corner){
    const end=street?w:w*.70
    wall.fixture(0,end,2.45,3.09,-.022,.255,green,20)
    wall.fixture(end*.055,end*.945,2.62,2.96,.238,.309,new Color('#674842'),20)
    wall.naksSign(street?'solbatBonjuk':'solbatBonjukSide',offset,end*.50,2.80,.322)
    if(street){
      const blade=wall.segment([w*.933,.254],[w*.933,.895])
      blade.naksSign('solbatBonjukBlade',offset,blade.width*.5,3.68,.022)
      if(glazing)bonjukRoom(wall,glazing,offset)
      else wall.surface(0,w,0,2.57,green,.018,20)
      return
    }
    wall.surface(end,w,0,3.23,brick,.016,23)
    wall.fixture(0,.31,0,2.57,.012,.22,green)
    wall.fixture(end-.28,end,0,2.57,.012,.22,green)
    wall.fixture(.25,end-.23,.03,.42,.012,.232,gray)
    if(glazing){
      blackWindow(wall,glazing,.31,end-.28,.41,2.45)
      wall.panel(.39,end-.37,.62,1.55,new Color('#8da29a'),.066)
    }else wall.glass(.31,end-.28,.42,2.45,glass,1,.06,.74)
    wall.fixture(end+.16,w-.19,.11,2.58,.016,.112,frame,20)
    wall.glass(end+.23,w-.25,.17,2.49,glass,1,.122,.69)
    return
  }
  wall.surface(0,w,0,3.00,brick,.010,23)
  if(normal[2]<-.75&&w>5){
    wall.fixture(.29,1.35,.22,2.59,.025,.167,yellow,20)
    for(let n=0;n<4;n++) {
      const y=.68+n*.47
      wall.panel(.42,1.24,y-.119,y+.10,sill,.176)
      wall.disc(.83,y,.184,.085,frame)
    }
    const board=wall.segment([.10,.13],[.10,1.23])
    board.panel(.025,board.width-.027,2.17,3.52,plaster,.033)
    board.naksSign('solbatGugakName',offset,board.width*.5,3.25,.049)
    board.naksSign('solbatGugakMusic',offset,board.width*.5,2.89,.049)
    board.naksSign('solbatGugakSchool',offset,board.width*.5,2.53,.049)
  }
}
