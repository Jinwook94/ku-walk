import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import {
  gateGarage, gateRealty, gateSoba, gateWhite, gateLunaEntry, gateLunaLanding, gateLunaRoom,
  gateLunaDoor, gateLunaFloor, gateLunaCeiling, gateLunaShelves,
} from './naks-gate-layout'

const granite=new Color('#85817a'), warmGranite=new Color('#9a9590'), silver=new Color('#bfc3c8')
const zinc=new Color('#81888e'), trim=new Color('#272b2e'), rail=new Color('#4e5050')
const dark=new Color('#322e2b'), wood=new Color('#80543e'), desk=new Color('#ddd8d1')
const floor=new Color('#aba79e'), paint=new Color('#e9e8df'), lamps=new Color('#f4efe1')
const glass=new Color('#395f7d'), darkGlass=new Color('#263b46'), skyBlue=new Color('#32698a')
const navy=new Color('#243e76'), meshBlue=new Color('#2f5266'), brass=new Color('#afa077')
const down:Normal=[0,-1,0]
const displayColors=['#a5ba82','#b27944','#b06161','#8a95aa','#ece1cc','#a875a2','#3e6163'].map(c=>new Color(c))

function granitePanel(wall:Wall,l:number,r:number,low:number,high:number,depth=0) {
  wall.surface(l,r,low,high,granite,depth,23,4)
}

function glazingFrame(wall:Wall,left:number,right:number,low:number,high:number,tint:Color,depth:number) {
  wall.fixture(left-.058,right+.058,low-.06,high+.055,depth-.032,depth+.032,trim)
  wall.glass(left,right,low,high,tint,1,depth+.048,.89)
}

function guard(wall:Wall,left:number,right:number,y:number,depth:number) {
  wall.fixture(left,right,y+.78,y+.824,depth-.028,depth+.028,rail)
  wall.fixture(left,right,y+.125,y+.161,depth-.027,depth+.028,rail)
  for(let x=left+.066;x<right-.031;x+=.127) {
    wall.fixture(x-.009,x+.009,y+.15,y+.79,depth-.015,depth+.014,rail)
  }
}

function cage(wall:Wall,left:number,right:number,y:number) {
  wall.fixture(left,right,y-.04,y+.018,.066,.468,rail)
  wall.fixture(left,right,y+.665,y+.699,.069,.468,zinc)
  guard(wall,left,right,y-.09,.448)
  for(const u of [left,right]){
    wall.side(u,y+.018,y+.663,.074,.466,u===left?-1:1,rail)
  }
}

function upper(wall:Wall,face:'east'|'north'|'south'|'west') {
  const {width:w,height:h}=wall
  wall.surface(0,w,6.25,h,silver,0,21,.24)
  const street=face==='east'
  if(street||face==='south') {
    const edges=street ? [.018,.32,.786,.982] : [.021,.17,.77,.985]
    for(const [l,r] of [[edges[0],edges[1]],[edges[2],edges[3]]]){
      wall.surface(w*l,w*r,12.14,h-.18,zinc,.04,21,2.65)
      for(let u=w*l+.22;u<w*r-.05;u+=.338)wall.panel(u-.009,u+.008,12.15,h-.18,trim,.071)
    }
  }
  const topRows=[12.30,15.21,18.08,20.99,23.85]
  const slots=street?[[.071,.169],[.204,.301],[.361,.446],[.502,.585],[.708,.843],[.886,.944]]:
    face==='north'?[[.109,.221],[.337,.467],[.571,.698],[.800,.922]]:face==='south'?[[.083,.186],[.383,.484],[.670,.778]]:[[.14,.23],[.41,.505],[.716,.836]]
  for(const [i,y] of topRows.entries()) {
    for(const [j,[from,to]] of slots.entries()){
      const l=w*from,r=w*to
      glazingFrame(wall,l,r,y,y+(j%2===0?1.01:.86),j%3===1?glass:darkGlass,.084)
      wall.panel(l,r,y+.42,y+.448,trim,.147)
      if(street&&(j===1||j===4)&&i<4) cage(wall,l-.068,r+.054,y-.083)
      else if((i+j)%4===1&&j===slots.length-1) {
        wall.fixture(r-.52,r+.08,y+.006,y+.35,.068,.346,silver,21,.3)
        for(let k=0;k<4;k++)wall.panel(r-.469,r+.031,y+.074+k*.048,y+.085+k*.048,zinc,.353)
      }
    }
  }
  for(const y of [7.15,10.03]) {
    const ranges=street?[[.076,.326],[.624,.881]]:face==='north'?[[.184,.75]]:face==='south'?[[.196,.684]]:[[.52,.69]]
    for(const [a,b] of ranges){
      const l=w*a,r=w*b
      glazingFrame(wall,l,r,y,y+1.10,glass,.042)
      for(const f of [.36,.70])wall.panel(l+(r-l)*f,l+(r-l)*f+.032,y,y+1.10,trim,.106)
    }
  }
  wall.fixture(0,w,h-.21,h-.017,-.03,.153,zinc,21)
}

function pit(wall:Wall,l:number,r:number,low:number,high:number,depth:number,material:Color,lighting:Color) {
  wall.side(l,low,high,-depth,0,1,material)
  wall.side(r,low,high,-depth,0,-1,material)
  wall.surface(l,r,low,high,material,-depth,21,.21)
  wall.deck(l,r,low,-depth,0,floor,8)
  wall.deck(l,r,high,-depth,0,lighting,6,down)
}

function brownDoor(wall:Wall,l:number,r:number,y:number,high:number) {
  // The door has a narrow arched pane set into a timber leaf.
  const width=r-l,half=width*.5
  const frame = (u:number,y0:number,y1:number) => wall.fixture(u-.034,u+.032,y0,y1,-.045,.053,wood)
  frame(l,y,high);frame(r,y,high)
  wall.fixture(l,r,high-.095,high+.036,-.045,.094,wood)
  const openLeaf=wall.segment([l+.041,-.07],[l+.041,-.79])
  openLeaf.panel(0,.714,0+y,high,wood,.011)
  const cut=.16,inner=.714-cut
  openLeaf.glass(cut,inner,y+.38,high-.38,darkGlass,1,.024,.67)
  for(let i=0;i<10;i++) {
    const a=Math.PI*i/10,b=Math.PI*(i+1)/10
    const px=(.714/2)+(.714/2-cut)*Math.cos(a)
    const qx=(.714/2)+(.714/2-cut)*Math.cos(b)
    const py=high-.39+(.714/2-cut)*Math.sin(a),qy=high-.39+(.714/2-cut)*Math.sin(b)
    openLeaf.face([[.357,high-.391],[px,py],[qx,qy],[.357,high-.391]],.026,darkGlass,6)
  }
  openLeaf.fixture(.618,.648,y+.94,y+1.21,.027,.065,brass)
  wall.panel(l-.077,r+.087,high+.042,high+.105,wood,.052)
  wall.panel(l+half-.018,l+half+.018,high-.09,high+.037,rail,.109)
}

function realty(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,soffit,depth,floor:y,desks,table,window}=gateRealty
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  pit(wall,l,r,y,soffit,depth,paint,paint)
  wall.deck(l,r,y+.005,-.227,.02,granite,8)
  for(const [from,to] of [[l,a],[b,w*window.left],[w*window.right,r]]) {
    granitePanel(wall,from,to,0,soffit,.013)
  }
  wall.shopAwning(l-.075,a+.083,soffit-.064,soffit-.244,.60,navy,new Color('#e4d9b9'))
  glazingFrame(wall,l+.057,a-.061,y+.12,soffit-.36,darkGlass,.033)
  granitePanel(wall,w*window.left,w*window.right,0,y+.38,.013)
  granitePanel(wall,w*window.left,w*window.right,soffit-.36,soffit,.013)
  wall.fixture(w*window.left-.06,w*window.left+.035,y+.34,soffit-.335,-.035,.037,trim)
  wall.fixture(w*window.right-.033,w*window.right+.06,y+.34,soffit-.335,-.035,.037,trim)
  wall.translucentPane(glazing,w*window.left+.024,w*window.right-.026,y+.38,soffit-.36,darkGlass,.086)
  wall.naksSign('naksGateRealtyWindow',offset,w*(window.left+window.right)/2,y+.91,.107)
  brownDoor(wall,a,b,y,soffit-.20)
  wall.fixture(w*.503,w*.874,soffit+.075,soffit+.414,.027,.115,dark)
  wall.naksSign('naksGateRealty',offset,w*.69,soffit+.256,.149)
  wall.naksSign('naksGateRealtyPlaque',offset,w*.91,y+1.56,.073)
  wall.naksSign('naksGateAddress',offset,w*.63,y+1.41,.083)

  for (const [i,area] of desks.entries()) {
    const l=w*area.left,r=w*area.right
    wall.fixture(l,r,y+.059,y+.766,-area.far,-area.near,desk,21,.35)
    wall.fixture(l-.035,r+.035,y+.742,y+.793,-area.far-.023,-area.near+.028,paint)
    const x=l+.35
    wall.fixture(x-.225,x+.237,y+.88,y+1.17,-area.far+.17,-area.far+.208,trim)
    wall.fixture(x-.055,x+.053,y+.78,y+.94,-area.far+.15,-area.far+.235,trim)
    if (i===0) wall.fixture(r-.251,r-.04,y+.789,y+.949,-area.near-.25,-area.near-.035,silver)
  }
  wall.round(w*(table.left+table.right)*.5,-(table.near+table.far)*.5,y,y+.74,.06,.035,rail)
  wall.round(w*(table.left+table.right)*.5,-(table.near+table.far)*.5,y+.71,y+.776,.49,.49,paint)
  for (const d of [-2.42,-1.37]){
    wall.round(w*.745,d,y,y+.439,.15,.16,rail)
    wall.fixture(w*.745-.18,w*.745+.18,y+.45,y+.652,d-.19,d-.137,wood)
  }
  wall.fixture(r-.051,r-.026,y+1.10,y+1.67,-3.03,-1.91,trim)
  for (const d of [-1.01,-2.71,-4.31]){
    wall.fixture(l+.16,r-.18,soffit-.041,soffit-.027,d-.021,d+.021,lamps,42)
  }
}

function gateEast(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width
  const {left,right,floor:y,height,depth}=gateGarage
  granitePanel(wall,0,w*left,0,height)
  granitePanel(wall,w*right,w*gateRealty.left,0,gateRealty.soffit)
  granitePanel(wall,w*gateRealty.right,w,0,gateRealty.soffit)
  granitePanel(wall,0,w,gateRealty.soffit,6.25)
  pit(wall,w*left,w*right,y,height,depth,dark,trim)
  for(const x of [w*left+.42,w*right-.38]){
    wall.deck(x-.028,x+.028,y+.006,-depth+.38,-.42,lamps,6)
  }
  for(const d of [-.72,-3.09,-5.38]) wall.fixture(w*left+.4,w*left+.93,height-.109,height-.079,d-.085,d+.085,lamps,42)
  realty(wall,offset,glazing)

  const l=w*.044,r=w*.645,split=w*.341
  for (const [a,b] of [[l,split-.087],[split+.077,r]]) {
    glazingFrame(wall,a,b,3.36,5.27,skyBlue,.164)
    for(const f of [1/3,2/3])wall.panel(a+(b-a)*f-.027,a+(b-a)*f+.027,3.36,5.27,trim,.218)
  }
  wall.fixture(l-.12,r+.085,3.19,3.30,-.028,.230,warmGranite)
  wall.naksSign('naksGateLunaVinyl',offset,(l+split)*.5-.055,3.747,.225)
  wall.naksSign('naksGateLunaGoodsVinyl',offset,(split+r)*.5+.035,3.747,.225)
  wall.naksSign('naksGateLuna',offset,(l+split)*.5,5.72,.177)
  wall.naksSign('naksGateLunaGoods',offset,(split+r)*.5,5.72,.177)

  wall.fixture(w*.698,w*.939,5.50,5.96,.047,.484,navy)
  wall.naksSign('naksGateWhite',offset,w*.82,5.72,.506)
  wall.naksSign('naksGateJoyUpper',offset,w*.203,8.53,.181)
  wall.naksSign('naksGatePilates',offset,w*.495,7.94,.181)
  wall.naksSign('naksGateSkin',offset,w*.495,8.39,.144)
  for(const [from,to,x] of [[.18,26.17,w*.350],[3.24,11.82,w*.956]]){
    wall.round(x,.194,from,to,.028,.028,silver)
    for(let y=from+.42;y<to-.48;y+=2.35) {
      wall.fixture(x-.06,x+.06,y-.025,y+.025,.016,.235,zinc)
    }
  }
  glazingFrame(wall,w*.716,w*.925,3.40,5.39,darkGlass,.109)
  for(const x of [w*.785,w*.872]){
    wall.panel(x-.018,x+.018,3.46,5.40,trim,.172)
  }
  wall.panel(w*.718,w*.922,4.57,4.61,trim,.177)
  guard(wall,w*.717,w*.925,3.34,.325)
  wall.fixture(w*.707,w*.932,3.20,3.35,-.028,.438,granite)
  for (const [i,key] of (['naksGateRoundWhite','naksGateRoundSoba','naksGateRoundJoy','naksGateRoundSkin'] as const).entries()){
    const at=w*.965,y=3.77+i*.79
    wall.fixture(at-.05,at+.034,y-.071,y+.061,.053,.567,silver)
    const tag=wall.segment([at,.592],[at,.083])
    tag.naksSign(key,offset,.255,y,.058)
    tag.naksSign(key,offset,.255,y,-.062,false,true)
  }
}

function lunaRoom(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,s=gateLunaEntry,e=gateLunaLanding,door=gateLunaDoor,room=gateLunaRoom
  const l=w*s.left,r=w*s.right,dest=gateLunaFloor
  wall.side(l,s.floor,gateLunaCeiling,-room.far,0,1,granite)
  wall.side(r,s.floor,gateLunaCeiling,-e.far,0,-1,granite)
  for(let i=0;i<s.steps;i++) {
    const y=s.floor+(i+1)*s.riser
    wall.fixture(l,r,y-s.riser,y,-(i+1)*s.tread,-i*s.tread,granite,8)
  }
  wall.fixture(l,r,s.floor-.16,s.floor,0,.57,warmGranite,8)
  wall.fixture(l,r,s.floor-.25,s.floor-.016,-e.near,0,warmGranite,21,.24)
  for(const u of [l+.046,r-.046]){
    wall.stairRail(u,-.09,-s.far+.04,s.floor+.86,dest+.82,rail)
    for(const step of [0,2,4,6,8]){
      const d=-step*s.tread-.11,y=s.floor+step*s.riser
      wall.fixture(u-.012,u+.012,y+.11,y+.87,d-.021,d+.021,rail)
    }
  }
  wall.deck(l,r,dest,-e.far,-e.near,floor,8)
  wall.fixture(l,w*door.left,dest,gateLunaCeiling,-door.far,-door.near,trim)
  wall.fixture(w*door.right,r,dest,gateLunaCeiling,-door.far,-door.near,trim)
  wall.fixture(w*door.left,w*door.right,dest+2.14,gateLunaCeiling,-door.far,-door.near,trim)
  const leaf=wall.segment([w*door.left,-door.near],[w*door.left,-door.near-.91])
  leaf.translucentPane(glazing,.041,.844,dest+.071,dest+2.09,glass,.028)
  leaf.fixture(.004,.055,dest,dest+2.13,.005,.047,trim)
  leaf.fixture(.827,.887,dest,dest+2.13,.004,.047,trim)
  leaf.fixture(.002,.888,dest+2.085,dest+2.134,.004,.044,trim)
  leaf.fixture(.002,.888,dest,dest+.087,.004,.044,trim)
  leaf.naksSign('naksGateLunaDoor',offset,.405,dest+1.27,.058)
  wall.deck(w*room.left,w*room.right,dest,-room.far,-room.near,floor,8)
  wall.deck(l,w*room.right,gateLunaCeiling,-room.far,0,paint,6,down)
  wall.surface(w*room.left,w*room.right,dest,gateLunaCeiling,paint,-room.far,21,.32)
  wall.side(w*room.right,dest,gateLunaCeiling,-room.far,-room.near,-1,paint)
  wall.surface(r,w*room.right,dest,gateLunaCeiling,paint,-room.near-.035,21,.32)
  for (const [i,shelf] of gateLunaShelves.entries()){
    const l=w*shelf.left,r=w*shelf.right,back=-shelf.far,front=-shelf.near
    wall.fixture(l,l+.04,dest,dest+1.87,back,front,silver)
    wall.fixture(r-.04,r,dest,dest+1.87,back,front,silver)
    for(let row=0;row<5;row++){
      const shelfY=dest+.23+row*.327
      wall.fixture(l,r,shelfY-.027,shelfY,back,front,paint)
      const places=Math.floor((front-back)/.22)
      for(let item=0;item<places;item++){
        const d=back+.075+item*.22
        const seed=(i*83+row*29+item*11)%displayColors.length
        const x=l+.059+(seed%3)*.053,high=.126+(seed%4)*.038
        wall.fixture(x,Math.min(x+.28,r-.039),shelfY,shelfY+high,d,d+.106+(seed%3)*.024,displayColors[seed],6)
      }
    }
  }
  for(const d of [-5.43,-7.85,-10.12,-12.83]){
    wall.fixture(w*.082,w*.715,gateLunaCeiling-.064,gateLunaCeiling-.045,d-.027,d+.027,lamps,42)
  }
}

function northWhite(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,soffit,depth,floor:y,landing,washerBank,foldingTable}=gateWhite
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const paleWood=new Color('#a38463'), casing=new Color('#a8a8a4'), doorGlass=new Color('#555858')
  pit(wall,l,r,y,soffit,depth,paint,paint)
  wall.fixture(l-.099,r+.073,y-.56,y,0,landing.depth,paleWood,20)
  for(let step=0;step<landing.steps;step++){
    const p=landing.depth+step*landing.tread
    const level=y-(step+1)*landing.riser
    wall.fixture(a-.09,b+.083,level-.174,level,p,p+landing.tread,paleWood,20)
  }
  for(const [x0,x1] of [[l,a-.087],[b+.091,r]]){
    guard(wall,x0,x1,y,landing.depth-.037)
  }
  for(const x of [a-.092,b+.09]){
    wall.stairRail(x,landing.depth,landing.depth+landing.steps*landing.tread,y+.82,y+.82-landing.steps*landing.riser,trim)
  }
  wall.fixture(l-.052,r+.033,soffit-.016,soffit+.434,.027,.32,navy)
  wall.naksSign('naksGateWhite',offset,(l+r)*.5,soffit+.229,.353)
  wall.shopfront(l,r,y,soffit-.029,(a+b)*.5,b-a,trim,darkGlass,.053,true)
  wall.translucentPane(glazing,b+.045,r-.061,y+.16,soffit-.43,glass,.109)
  wall.fixture(r-.524,r-.024,soffit-.66,soffit-.12,.071,.122,casing)
  for(let at=0;at<7;at++)wall.panel(r-.493,r-.052,soffit-.588+at*.063,soffit-.573+at*.063,trim,.125)
  const row=wall.segment([w*washerBank.left,-washerBank.near],[w*washerBank.left,-washerBank.far])
  for(let col=0;col<4;col++){
    const center=.39+col*.81
    for(const [level,height] of [[y+.09,.93],[y+1.052,.88]]) {
      row.fixture(center-.373,center+.370,level,level+height,-.66,-.009,casing,21,.39)
      row.disc(center,level+.43,.012,.291,trim)
      row.disc(center,level+.43,.019,.242,doorGlass)
      row.disc(center-.086,level+.49,.027,.104,zinc)
      row.panel(center-.215,center+.235,level+height-.17,level+height-.063,trim,.021)
      row.panel(center+.134,center+.208,level+height-.145,level+height-.09,navy,.025)
    }
  }
  wall.fixture(w*foldingTable.left,w*foldingTable.right,y+.78,y+.835,-foldingTable.far,-foldingTable.near,desk)
  for(const u of [w*foldingTable.left+.067,w*foldingTable.right-.064]){
    wall.fixture(u-.024,u+.024,y,y+.79,-foldingTable.far+.046,-foldingTable.near-.045,rail)
  }
  wall.fixture(l+.12,r-.126,soffit-.052,soffit-.031,-2.4,-2.35,lamps,42)
}

function northSoba(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor:y,soffit,depth,landing,bar}=gateSoba
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const oak=new Color('#a38668'), inside=new Color('#d0c7b9')
  pit(wall,l,r,y,soffit,depth,inside,inside)
  wall.fixture(l,r,y-.46,y,0,landing.depth,oak,20)
  for(const [x0,x1] of [[l,a-.09],[b+.07,r]])guard(wall,x0,x1,y,landing.depth-.029)
  for(let i=0;i<landing.steps;i++){
    const p=landing.depth+i*landing.tread
    const level=y-(i+1)*landing.riser
    wall.fixture(a-.09,b+.07,level-.14,level,p,p+landing.tread,warmGranite,8)
  }
  wall.shopfront(l+.014,r-.014,y,soffit-.146,(a+b)*.5,b-a,trim,meshBlue,.026,true)
  wall.translucentPane(glazing,b+.039,r-.053,y+.162,soffit-.57,darkGlass,.071)
  wall.fixture(l-.03,r+.036,soffit-.133,soffit+.29,.023,.245,paint)
  wall.naksSign('naksGateSoba',offset,(l+r)*.5,soffit+.071,.263)
  wall.shopAwning(l-.027,r+.036,soffit+.34,soffit+.12,.63,trim,dark)
  wall.fixture(w*bar.left,w*bar.right,y+.074,y+.945,-bar.far,-bar.near,oak)
  wall.fixture(w*bar.left-.158,w*bar.right+.025,y+.924,y+1.01,-bar.far-.038,-bar.near+.042,oak)
  for(let i=0;i<7;i++){
    const d=-1.03-i*.405
    const x=w*bar.left-.27
    wall.round(x,d,y,y+.671,.034,.035,trim)
    wall.round(x,d,y+.66,y+.724,.152,.152,oak)
  }
  wall.fixture(l+.13,r-.124,soffit-.061,soffit-.044,-depth+.68,-depth+.71,lamps,42)
}

function gateNorth(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,{left,right,floor,soffit}=gateSoba
  const l=w*gateLunaEntry.left,r=w*gateLunaEntry.right
  granitePanel(wall,0,l,0,6.25)
  granitePanel(wall,r,w*gateWhite.left,0,6.25)
  granitePanel(wall,w*gateWhite.right,w*left,0,6.25)
  granitePanel(wall,w*gateWhite.left,w*gateWhite.right,0,gateWhite.floor)
  granitePanel(wall,w*gateWhite.left,w*gateWhite.right,gateWhite.soffit,6.25)
  granitePanel(wall,w*right,w,0,6.25)
  granitePanel(wall,l,r,0,gateLunaEntry.floor)
  granitePanel(wall,l,r,gateLunaCeiling,6.25)
  granitePanel(wall,w*left,w*right,0,floor)
  granitePanel(wall,w*left,w*right,soffit,6.25)
  lunaRoom(wall,offset,glazing)
  northSoba(wall,offset,glazing)

  northWhite(wall,offset,glazing)
  wall.naksSign('naksGateSkinBody',offset,w*.475,10.32,.164)
  wall.naksSign('naksGateLunaBlade',offset,r+.29,3.54,.097)
  for (const y of [4.83,7.19]){
    wall.fixture(w*.936,w-.024,y-.17,y,0,.56,granite)
    guard(wall,w*.938,w-.024,y,.473)
  }
}

export function gateFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {normal,width:w}=wall
  const face=normal[0]>.75?'east':normal[0]<-.75?'west':normal[2]<-.75?'north':'south'
  upper(wall,face)
  wall.fixture(0,w,6.16,6.29,-.03,.15,trim)
  if(face==='east'&&glazing) gateEast(wall,offset,glazing)
  else if(face==='north'&&glazing) gateNorth(wall,offset,glazing)
  else {
    granitePanel(wall,0,w,0,6.25)
    glazingFrame(wall,w*.54,w*.91,3.38,5.32,skyBlue,.076)
    if(face==='south') {
      const u=w*.89
      wall.fixture(u-.05,u+.05,3.93,5.51,.036,.67,silver)
      const blade=wall.segment([u,.673],[u,.068])
      blade.naksSign('naksGateLunaBlade',offset,.31,4.72,.065)
      blade.naksSign('naksGateLunaBlade',offset,.31,4.72,-.065,false,true)
    }
  }
}
