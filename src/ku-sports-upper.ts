import { Color } from 'three'
import { anamSign } from './anam-signs'
import { kuTactileDots } from './ku-street-materials'
import type { GeometryBatch,Normal } from './meshes'
import { sportsCenter as s,sportsStairLevels,sportsStairRun } from './ku-sports-center-layout'
import { at,padSurface,wall } from './ku-sports-center-mesh'
import {
  sportsDance,sportsFitness,sportsFitnessEquipment,sportsResearch,sportsResearchAnnex,sportsSeminar,sportsSeminarTable,
  sportsSmallSeminar,sportsSmallSeminarTable,sportsThirdFloor,sportsUpperHall as hall,type SportsUpperRoom,
} from './ku-sports-upper-layout'
import { sportsDepartmentOffice, sportsUpperStorage } from './ku-sports-support-layout'
import { tube } from './traffic-fixtures'

const white=new Color('#dfddd2')
const gray=new Color('#b0adaa')
const lightGray=new Color('#c3c3bb')
const charcoal=new Color('#333a3d')
const dark=new Color('#262b2d')
const steel=new Color('#899499')
const red=new Color('#89434b')
const glass=new Color('#859b9e')
const mirror=new Color('#acb4af')
const stair=new Color('#848885')
const warm=new Color('#b58e67')
const maple=new Color('#ccb290')
const floorGray=new Color('#838789')
const blackRubber=new Color('#43484a')
const cloth=new Color('#52585c')
const light=new Color('#f1efe0')
const yellow=new Color('#d4aa41')
const blue=new Color('#3e748b')
const down:Normal=[0,-1,0]
const wallKind=67
const stone=65

type Label='sportsDanceRoom'|'sportsFitnessRoom'|'sportsResearchRoom'|'sportsSeminarOne'|'sportsSeminarTwo'

function partition(batch:GeometryBatch,a:number,c:number,b:number,d:number,y:number,h:number,side=1,tint=white) {
  const face=wall(batch,a,c,b,d,y,h,side)
  face.surface(0,face.width,0,h,tint,0,wallKind)
  face.fixture(0,face.width,0,.093,-.02,.028,charcoal)
  return face
}

function box(batch:GeometryBatch,left:number,right:number,far:number,near:number,bottom:number,top:number,tint:Color) {
  const w=wall(batch,left,near,right,near,bottom,top-bottom,-1)
  w.fixture(0,w.width,0,w.height,far-near,0,tint)
}

function metalTube(batch:GeometryBatch,u:number,d:number,h:number,v:number,f:number,k:number,radius:number,tint=steel) {
  tube(batch,at(u,d,h),at(v,f,k),radius,tint,radius,9)
}

function windows(batch:GeometryBatch,left:number,right:number,depth:number,y:number,side=1,shades=false) {
  const shell=partition(batch,left,depth,right,depth,y,3.08,side)
  for(let u=1.37;u<shell.width-.90;u+=2.18){
    shell.glass(u-.73,u+.72,.91,2.53,glass,1,.022,.55)
    shell.fixture(u-.79,u+.78,.851,.912,-.024,.071,charcoal)
    if(shades) shell.surface(u-.671,u-.074,1.07,2.47,lightGray,.049,wallKind)
  }
}

function entryWall(batch:GeometryBatch,glazing:GeometryBatch,room:SportsUpperRoom,y:number,count:number,key:Label,frosted=false) {
  const north=room.side==='north',d=north?room.near:room.far
  const door=wall(batch,room.left,d,room.right,d,y,3.10,north?-1:1)
  const center=room.door-room.left,a=center-room.opening*.5,b=center+room.opening*.5
  const head=2.23
  door.surface(0,a,0,door.height,white,0,wallKind)
  door.surface(b,door.width,0,door.height,white,0,wallKind)
  door.surface(a,b,head,door.height,white,0,wallKind)
  for(const edge of [a,b]) door.fixture(edge-.047,edge+.043,0,head+.029,-.075,.047,charcoal)
  door.fixture(a-.04,b+.047,head-.042,head+.045,-.070,.046,charcoal)
  const tag=b+.39
  door.fixture(tag-.25,tag+.25,1.50,1.80,-.011,.047,dark)
  door.signFace(anamSign(key,count),.450,.235,tag,1.65,.052)
  const u=room.door+room.opening*.5
  const inside=d+(north?-1:1)*(room.opening-.11)
  const leaf=wall(batch,u,d,u-.085,inside,y,2.19)
  if(frosted){
    leaf.translucentPane(glazing,.029,leaf.width-.035,.08,2.15,glass,.016,.33)
    for(const h of [.39,.48,1.59,1.69]) leaf.surface(.037,leaf.width-.041,h,h+.027,white,.022,6)
  }else{
    leaf.fixture(.016,leaf.width-.015,.034,2.155,-.026,.043,charcoal)
    leaf.glass(leaf.width*.54,leaf.width*.78,1.22,1.94,glass,1,.049,.4)
  }
  leaf.fixture(leaf.width-.135,leaf.width-.097,.86,1.31,-.044,.071,steel)
}

function corridor(batch:GeometryBatch,y:number,third:boolean) {
  padSurface(batch,hall.left,s.stairLeft,hall.far,s.stairNear,y,floorGray,stone)
  padSurface(batch,hall.left,hall.right,s.stairNear,hall.near,y,floorGray,stone)
  padSurface(batch,hall.left,hall.right,hall.far,hall.near,y+2.77,third?gray:white,wallKind,down)
  partition(batch,hall.left,hall.far,hall.left,hall.near,y,2.77)
  const west=wall(batch,hall.left,hall.far,hall.left,hall.near,y,2.77)
  west.glass(.44,1.84,.86,2.43,glass,1,.013,.49)
  if(third) {
    partition(batch,hall.right,hall.near,hall.right,hall.far,y,2.77)
    partition(batch,s.stairSplit+.058,s.stairNear,hall.right,s.stairNear,y,2.77,-1)
  }
  const northStart=third?sportsFitness.right:sportsUpperStorage.right
  partition(batch,northStart,hall.far,s.stairLeft,hall.far,y,2.77,-1)
  if(!third){
    partition(batch,sportsDance.right,hall.near,sportsDepartmentOffice.left,hall.near,y,2.77)
    partition(batch,sportsDepartmentOffice.right,hall.near,hall.right,hall.near,y,2.77)
  }
  else for(const [left,right] of [[sportsSmallSeminar.right,sportsSeminar.left],[sportsSeminar.right,hall.right]]){
    partition(batch,left,hall.near,right,hall.near,y,2.77)
  }
  for(let u=hall.left+.73;u<hall.right-.34;u+=2.67){
    metalTube(batch,u,-10.35,y+2.69,u+.81,-10.35,y+2.69,.027,light)
    if(third) for(const d of [-10.86,-9.72]){
      box(batch,u-.7,u+1.8,d-.10,d+.10,y+2.60,y+2.66,steel)
    }
  }
}

export function drawSportsStairwell(batch:GeometryBatch,count:number) {
  const {stairLeft:left,stairRight:right,stairSplit:split,stairNear:near,stairFar:far,stairLanding:landing,stairSteps:steps}=s
  for(let index=0;index<sportsStairLevels.length;index++){
    const {bottom,top}=sportsStairLevels[index],rise=(top-bottom)*.5
    padSurface(batch,left,right,landing,far,bottom+rise,stair,stone)
    if(index===0){
      const close=partition(batch,left,near,split-.061,near,bottom,2.80,-1)
      close.fixture(.42,.80,1.21,1.63,-.019,.046,dark)
    }
    for(const [a,b,start,direction,level] of [[split+.065,right,near,-1,bottom],[left,split-.065,far,1,bottom+rise]]){
      for(let step=0;step<steps;step++){
        const d=start+direction*step*sportsStairRun,f=d+direction*sportsStairRun
        const h=level+step*rise/steps
        padSurface(batch,a,b,Math.min(d,f),Math.max(d,f),h,stair,stone)
        const riser=wall(batch,a,f,b,f,h,rise/steps,direction<0?-1:1)
        riser.surface(0,riser.width,0,riser.height,stair,0,stone)
        riser.fixture(0,riser.width,riser.height-.021,riser.height,-.016,.025,lightGray)
      }
      // Enclose the underside so the upper flight reads as a concrete stair rather than separate treads.
      const end=start+direction*(near-far)
      batch.quad(at(a,start,level-.22),at(b,start,level-.22),at(b,end,level+rise-.22),at(a,end,level+rise-.22),white,down,wallKind)
      const between=wall(batch,split,start,split,end,level-.22,rise+1.18,direction)
      between.face([[0,0],[between.width,rise],[between.width,rise+1.11],[0,1.11]],.044,gray,wallKind)
      metalTube(batch,split,start,level+.89,split,end,level+rise+.89,.040,dark)
    }
    padSurface(batch,split+.21,right-.25,near+.24,near+.54,bottom+.009,yellow,kuTactileDots)
    padSurface(batch,left+.22,split-.21,far-.55,far-.255,bottom+rise+.009,yellow,kuTactileDots)
    const marking=wall(batch,left,landing,right,landing,bottom+rise,1.9,-1)
    marking.signFace(anamSign(index===0?'sportsStairLow':'sportsStairHigh',count),.77,.30,marking.width-.64,1.39,.020)
  }
  const total=sportsThirdFloor-s.floor+2.64
  partition(batch,left,landing,left,near,s.floor,total,1)
  partition(batch,right,near,right,landing,s.floor,total,1)
  const landingWall=partition(batch,left,landing,right,landing,s.floor,total,-1)
  for(const {bottom,top} of sportsStairLevels){
    const low=(top+bottom)*.5-s.floor+.73
    landingWall.glass(.98,2.03,low,low+1.28,glass,1,.021,.34)
    landingWall.fixture(.92,2.09,low-.06,low+.022,-.024,.075,steel)
  }
}

function drawDance(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const r=sportsDance,a=r.left,b=r.right,c=r.far,d=r.near,y=s.secondFloor+r.elevation
  padSurface(batch,a,b,c,d,y,maple,44)
  padSurface(batch,a,b,c,d,y+3.03,white,wallKind,down)
  partition(batch,a,d,a,c,y,3.03,-1)
  windows(batch,a,b,d,y,1,true)
  entryWall(batch,glazing,r,s.secondFloor,count,'sportsDanceRoom',true)
  const mirrorWall=partition(batch,b,c,b,d,y,3.03,-1)
  mirrorWall.fixture(.23,mirrorWall.width-.32,.085,2.73,-.04,.018,mirror)
  mirrorWall.glass(.251,mirrorWall.width-.344,.111,2.702,mirror,1,.029,2.78)
  for(let v=.93;v<mirrorWall.width-.48;v+=1.23) mirrorWall.surface(v,v+.013,.114,2.705,gray,.047,6)
  mirrorWall.fixture(.215,mirrorWall.width-.301,.071,.117,-.015,.064,warm)

  metalTube(batch,a+.71,d-.46,y+1.02,b-.71,d-.46,y+1.02,.034,white)
  metalTube(batch,a+.43,c+1.8,y+1.02,a+.43,d-.49,y+1.02,.034,white)
  for(let u=a+.73;u<b-.49;u+=1.88){
    metalTube(batch,u,d-.36,y+.018,u,d-.46,y+1.02,.024,white)
  }
  for(let f=c+1.82;f<d-.51;f+=1.81){
    metalTube(batch,a+.33,f,y+.018,a+.43,f,y+1.02,.024,white)
  }
  for(let u=a+1;u<b-.56;u+=2.75){
    box(batch,u-.13,u+.13,c+.045,d-.045,y+2.806,y+3.03,white)
    for(const f of [c+1.35,d-1.91]){
      metalTube(batch,u-.78,f,y+2.68,u+.79,f,y+2.68,.024,light)
      metalTube(batch,u-.78,f+.13,y+2.68,u+.79,f+.13,y+2.68,.024,light)
    }
  }
  for(const u of [a+3.71,b-2.0]){
    box(batch,u-.32,u+.32,-5.15,-4.51,y+2.719,y+2.98,gray)
    for(let i=0;i<7;i++) box(batch,u-.24,u+.24,-5.08+i*.072,-5.058+i*.072,y+2.707,y+2.722,steel)
  }
  // Shoe storage and the wood threshold at the studio door.
  const cabinet=wall(batch,3.50,hall.near-.19,3.50,hall.near-.91,s.secondFloor,2.29)
  cabinet.fixture(0,cabinet.width,0,cabinet.height,-.40,-.31,warm)
  for(let h=.18;h<2.29;h+=.34) cabinet.fixture(0,cabinet.width,h,h+.034,-.36,.019,warm)
}

function equipment(batch:GeometryBatch,y:number) {
  for(const item of sportsFitnessEquipment){
    const {left:a,right:b,far:c,near:d,type}=item,mid=(c+d)*.5
    if(type==='bench'){
      box(batch,a+.18,b-.17,mid-.25,mid+.25,y+.38,y+.52,cloth)
      metalTube(batch,a+.29,mid,y+.08,a+.48,mid,y+.40,.052,charcoal)
      metalTube(batch,b-.29,mid,y+.08,b-.40,mid,y+.40,.052,charcoal)
      continue
    }
    if(type==='bike'){
      for(const u of [a+.32,b-.32]) metalTube(batch,u,mid-.21,y+.46,u,mid+.21,y+.46,.265,charcoal)
      metalTube(batch,a+.21,mid,y+.34,b-.21,mid,y+.34,.072,charcoal)
      metalTube(batch,a+.66,mid,y+.53,a+.61,mid,y+.94,.049,charcoal)
      box(batch,a+.35,a+.70,mid-.12,mid+.12,y+.91,y+1.02,cloth)
      metalTube(batch,b-.38,mid,y+.70,b-.19,mid,y+1.22,.053,charcoal)
      metalTube(batch,b-.19,mid-.23,y+1.22,b-.19,mid+.23,y+1.22,.033,charcoal)
      continue
    }
    for(const u of [a,b]){
      for(const f of [c,d]) metalTube(batch,u,f,y+.02,u,f,y+2.24,.052,charcoal)
      metalTube(batch,u,c,y+2.24,u,d,y+2.24,.046,charcoal)
    }
    for(const f of [c,d]) metalTube(batch,a,f,y+2.24,b,f,y+2.24,.049,charcoal)
    if(type==='rack'){
      metalTube(batch,a-.10,mid,y+1.35,b+.09,mid,y+1.35,.021,steel)
      for(const u of [a+.14,b-.16]) metalTube(batch,u-.048,mid,y+1.35,u+.035,mid,y+1.35,.193,dark)
    }else{
      box(batch,b-.27,b+.02,c-.045,d+.042,y+.094,y+1.89,dark)
      box(batch,b-.283,b-.271,mid-.048,mid+.049,y+.39,y+1.66,blue)
      metalTube(batch,a+.15,mid,y+2.115,b-.15,mid,y+2.115,.023,steel)
    }
  }
}

function drawFitness(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const r=sportsFitness,a=r.left,b=r.right,c=r.far,d=r.near,y=sportsThirdFloor+r.elevation
  padSurface(batch,a,b,c,d,y,blackRubber,wallKind)
  for(let u=a+.58;u<b-.11;u+=.58) padSurface(batch,u,u+.014,c,d,y+.007,charcoal)
  for(let v=c+.58;v<d-.11;v+=.58) padSurface(batch,a,b,v,v+.014,y+.008,charcoal)
  padSurface(batch,a,b,c,d,y+3.13,dark,6,down)
  windows(batch,a,b,c,y,-1,true)
  partition(batch,b,d,b,c,y,3.13,1)
  const reflection=partition(batch,a,c,a,d,y,3.13,1,gray)
  reflection.fixture(.19,reflection.width-.19,.31,2.77,-.033,.016,mirror)
  reflection.glass(.211,reflection.width-.212,.336,2.74,mirror,1,.023,2.8)
  for(const p of [1.31,2.58,3.84,5.08]) reflection.surface(p,p+.014,.336,2.75,steel,.041,6)
  entryWall(batch,glazing,r,sportsThirdFloor,count,'sportsFitnessRoom')
  for(let u=a+.88;u<b-.45;u+=2.52) {
    box(batch,u-.10,u+.10,c+.05,d-.05,y+2.87,y+3.12,charcoal)
    for(const v of [c+1.62,d-1.61]){
      metalTube(batch,u-.53,v,y+2.84,u+.67,v,y+2.84,.023,light)
      metalTube(batch,u-.53,v+.112,y+2.84,u+.67,v+.112,y+2.84,.023,light)
    }
  }
  equipment(batch,y)
}

function seat(batch:GeometryBatch,u:number,d:number,y:number) {
  box(batch,u-.216,u+.216,d-.202,d+.20,y+.425,y+.498,cloth)
  box(batch,u-.206,u+.206,d+.148,d+.214,y+.527,y+.852,cloth)
  for(const x of [u-.184,u+.184]){
    for(const v of [d-.166,d+.158]) metalTube(batch,x,v,y+.015,x,v,y+.436,.018,steel)
  }
}

function table(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number) {
  box(batch,a,b,c,d,y+.70,y+.762,lightGray)
  for(const u of [a+.09,b-.09]){
    for(const v of [c+.07,d-.07]) metalTube(batch,u,v,y+.018,u,v,y+.721,.023,dark)
  }
}

function drawSeminar(batch:GeometryBatch,glazing:GeometryBatch,count:number,small:boolean) {
  const room=small?sportsSmallSeminar:sportsSeminar
  const {left:a,right:b,far:c,near:d}=room,y=sportsThirdFloor
  padSurface(batch,a,b,c,d,y,floorGray,wallKind)
  padSurface(batch,a,b,c,d,y+2.63,white,wallKind,down)
  partition(batch,a,d,a,c,y,2.96,-1)
  partition(batch,b,c,b,d,y,2.96,-1)
  if(small) partition(batch,a,d,b,d,y,2.96)
  else windows(batch,a,b,d,y,1,true)
  entryWall(batch,glazing,room,y,count,small?'sportsSeminarOne':'sportsSeminarTwo')
  const t=small?sportsSmallSeminarTable:sportsSeminarTable
  table(batch,t.left,t.right,t.far,t.near,y)
  if(small){
    for(let u=t.left+.38;u<t.right-.16;u+=.71) {
      seat(batch,u,t.far-.39,y)
      seat(batch,u,t.near+.39,y)
    }
  }else{
    for(let d=t.far+.39;d<t.near-.19;d+=.71) for(const u of [t.left-.39,t.right+.39]) seat(batch,u,d,y)
  }
  const board=wall(batch,a+.67,c+.054,b-.64,c+.054,y,2.62,-1)
  board.fixture(0,board.width,1.12,2.16,-.035,.052,charcoal)
  board.surface(.061,board.width-.064,1.17,2.11,white,.056,wallKind)
  for(const f of [c+.92,(c+d)*.5,d-.79]){
    padSurface(batch,a+.79,a+1.49,f-.24,f+.24,y+2.618,light,34,down,.74)
    padSurface(batch,b-1.49,b-.79,f-.24,f+.24,y+2.618,light,34,down,.74)
  }
  box(batch,(a+b)*.5-.16,(a+b)*.5+.16,(c+d)*.5-.11,(c+d)*.5+.11,y+2.37,y+2.50,white)
}

function drawResearch(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const {left:a,right:b,far:c,near:d}=sportsResearch,y=sportsThirdFloor
  const n=sportsResearchAnnex
  padSurface(batch,a,b,c,d,y,floorGray,wallKind)
  padSurface(batch,n.left,n.right,n.far,n.near,y,floorGray,wallKind)
  padSurface(batch,a,b,c,d,y+2.91,white,wallKind,down)
  padSurface(batch,n.left,n.right,n.far,n.near,y+2.91,white,wallKind,down)
  partition(batch,a,d,a,c,y,2.91,-1)
  partition(batch,b,c,b,n.far,y,2.91,-1)
  partition(batch,n.right,n.far,n.right,n.near,y,2.91,-1)
  windows(batch,a,n.right,d,y,1)
  entryWall(batch,glazing,sportsResearch,y,count,'sportsResearchRoom')
  // The crimson partition wraps into the open research area.
  partition(batch,n.right,n.far,b,n.far,y,2.91,-1,red)
  partition(batch,b-.033,n.far,b-.033,c+.022,y,2.91,1,red)
  for(const u of [1.27,2.92]){
    table(batch,u,u+1.11,-7.36,-6.69,y)
    table(batch,u,u+1.11,-5.98,-5.31,y)
    seat(batch,u+.54,-7.73,y)
    seat(batch,u+.54,-5.02,y)
  }
  for(const d of [-7.95,-6.32,-4.72,-3.14,-1.28]){
    metalTube(batch,a+.82,d,y+2.78,b-.52,d,y+2.78,.025,light)
    if(d>n.far) metalTube(batch,n.left+.41,d,y+2.78,n.right-.53,d,y+2.78,.025,light)
  }
}

export function drawSportsUpperRooms(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  corridor(batch,s.secondFloor,false)
  corridor(batch,sportsThirdFloor,true)
  drawDance(batch,glazing,count)
  drawFitness(batch,glazing,count)
  drawResearch(batch,glazing,count)
  drawSeminar(batch,glazing,count,true)
  drawSeminar(batch,glazing,count,false)
}
