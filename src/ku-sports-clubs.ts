import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { GeometryBatch, Normal } from './meshes'
import { sportsCenter as s, sportsClubHall as h, sportsClubs, sportsFootballRack, sportsWeightColumn, sportsWeightRacks, type SportsClub } from './ku-sports-center-layout'
import { at, padSurface, wall } from './ku-sports-center-mesh'
import { sportsWashRooms } from './ku-sports-wash-layout'
import { tube } from './traffic-fixtures'

const gray=new Color('#a9aca9')
const softGray=new Color('#888e8a')
const concrete=new Color('#a4a4a0')
const trim=new Color('#454b4b')
const dark=new Color('#252a2b')
const frame=new Color('#393e3f')
const black=new Color('#282b2c')
const steel=new Color('#929b9c')
const bright=new Color('#eeeee3')
const glass=new Color('#748f97')
const plum=new Color('#803a41')
const maple=new Color('#af8860')
const warmWood=new Color('#9e7451')
const vinyl=new Color('#647272')
const tatami=new Color('#9aa4a8')
const matRed=new Color('#a53e34')
const rubber=new Color('#424647')
const platform=new Color('#595e5d')
const piste=new Color('#9b9b95')
const pisteEnd=new Color('#797b73')
const paleLine=new Color('#eae3cf')
const down:Normal=[0,-1,0]
const y=s.floor

const labels={
  judo:'sportsClubJudo',football:'sportsClubFootball',kendo:'sportsClubKendo',
  fencing:'sportsClubFencing',weights:'sportsClubWeights',
} as const

function floor(batch:GeometryBatch,a:number,b:number,c:number,d:number,tint:Color,kind=67,lift=.006) {
  padSurface(batch,a,b,c,d,y+lift,tint,kind)
}

function solid(batch:GeometryBatch,a:number,b:number,c:number,d:number,low:number,high:number,tint:Color) {
  const front=wall(batch,a,d,b,d,low,high-low,-1)
  front.fixture(0,front.width,0,high-low,c-d,0,tint)
}

function panel(batch:GeometryBatch,a:number,c:number,b:number,d:number,height:number,facing=1,tint=gray) {
  const side=wall(batch,a,c,b,d,y,height,facing)
  side.surface(0,side.width,0,height,tint,0,67)
  side.fixture(0,side.width,0,.102,-.014,.022,trim)
  return side
}

function partitionWithDoor(batch:GeometryBatch,room:SportsClub,count:number,height:number) {
  const {id,left,right,far,near,door,doorWidth}=room
  const weights=id==='weights',fencing=id==='fencing'
  const d=fencing?near:far
  const outer=weights?wall(batch,left,far,left,near,y,height,-1):
    wall(batch,left,d,right,d,y,height,fencing?-1:1)
  const center=door-(weights?far:left),a=center-doorWidth*.5,b=center+doorWidth*.5
  const head=2.18
  outer.surface(0,a,0,height,gray,0,67)
  outer.surface(b,outer.width,0,height,gray,0,67)
  outer.surface(a,b,head,height,gray,0,67)
  for(const edge of [a,b]) outer.fixture(edge-.038,edge+.038,0,head+.06,-.091,.048,frame)
  outer.fixture(a-.042,b+.042,head-.03,head+.064,-.086,.051,frame)
  const board=Math.min(b+.43,outer.width-.31)
  outer.fixture(board-.23,board+.23,1.42,1.71,-.019,.049,dark)
  outer.signFace(anamSign(labels[id],count),.40,.199,board,1.56,.055)
  for(const x of [door-doorWidth*.5,door+doorWidth*.5]){
    const lean=x<door?.08:-.08
    const leaf=weights?wall(batch,left,x,left+.77,x+lean,y,2.16):
      wall(batch,x,d,x+lean,d+(fencing?-.77:.77),y,2.16)
    leaf.fixture(.012,leaf.width-.011,.034,2.15,-.026,.028,frame)
    leaf.fixture(leaf.width-.114,leaf.width-.086,.872,1.18,-.041,.056,steel)
  }
}

function lightStrip(batch:GeometryBatch,u:number,d:number,v:number,f:number,height:number,radius=.019) {
  tube(batch,at(u,d,height),at(v,f,height),radius,bright,radius,6)
}

function linearLights(batch:GeometryBatch,room:SportsClub,ceiling:number) {
  for(let d=room.far+1.32;d<room.near-1.1;d+=2.14){
    for(let u=room.left+.87;u<room.right-1.60;u+=3.47){
      for(const offset of [-.092,.092]) lightStrip(batch,u,d+offset,Math.min(u+2.37,room.right-.51),d+offset,ceiling-.069)
    }
  }
}

function geometricLights(batch:GeometryBatch,room:SportsClub,ceiling:number) {
  const {left,right,near,far,id}=room
  if(id==='judo'){
    for(let u=left+.65;u<right-1.2;u+=3.38){
      lightStrip(batch,u,far+.87,Math.min(u+3.38,right-.62),near-.75,ceiling-.083)
      lightStrip(batch,u,near-.75,Math.min(u+3.38,right-.62),far+.87,ceiling-.083)
    }
    return
  }
  for(let u=left+2.16;u<right-1.83;u+=3.19){
    for(let i=0;i<6;i++){
      const a=(i+.5)*Math.PI/3,b=(i+1.5)*Math.PI/3,d=(near+far)*.5
      lightStrip(batch,u+Math.cos(a)*1.64,d+Math.sin(a)*1.44,u+Math.cos(b)*1.64,d+Math.sin(b)*1.44,ceiling-.083,.027)
    }
  }
}

function cubbies(batch:GeometryBatch,a:number,c:number,b:number,d:number,height:number,tint=warmWood) {
  const cabinet=wall(batch,a,c,b,d,y,height)
  cabinet.fixture(0,cabinet.width,0,height,-.46,-.382,tint)
  for(let u=.023;u<cabinet.width;u+=.52){
    cabinet.fixture(u,Math.min(cabinet.width,u+.035),.05,height-.024,-.42,.018,tint)
  }
  for(let f=.08;f<height;f+=.411){
    cabinet.fixture(0,cabinet.width,f,f+.037,-.422,.034,tint)
  }
}

function trainingRack(batch:GeometryBatch,u:number,v:number,d:number,f:number,lift=.006) {
  const y0=y+lift
  for(const a of [u,v]){
    for(const b of [d,f]) tube(batch,at(a,b,y0),at(a,b,y0+2.20),.044,frame,.044,6)
    tube(batch,at(a,d,y0+2.165),at(a,f,y0+2.165),.039,frame,.039,6)
    tube(batch,at(a,d,y0+.075),at(a,f,y0+.075),.039,frame,.039,7)
  }
  for(const b of [d,f]) tube(batch,at(u,b,y0+2.16),at(v,b,y0+2.16),.041,frame,.041,7)
  const half=(d+f)*.5
  tube(batch,at(u-.24,half,y0+1.34),at(v+.25,half,y0+1.34),.028,steel,.027,9)
  for(const [u0,u1] of [[u-.15,u-.064],[v+.064,v+.15]]){
    tube(batch,at(u0,half,y0+1.34),at(u1,half,y0+1.34),.185,dark,.185,15)
  }
}

function drawJudo(batch:GeometryBatch,room:SportsClub) {
  const {left:a,right:b,far:c,near:d}=room
  floor(batch,a+.48,b-.68,c+.58,d-.63,matRed,67,.062)
  floor(batch,a+1.25,b-1.51,c+1.55,d-1.49,tatami,67,.070)
  const joint=new Color('#838e92')
  for(let u=a+2.21;u<b-1.53;u+=.99) floor(batch,u,u+.010,c+1.55,d-1.49,joint,6,.072)
  for(let f=c+2.53;f<d-1.55;f+=1) floor(batch,a+1.25,b-1.51,f,f+.010,joint,6,.072)
  cubbies(batch,a+.55,c+1.85,a+.55,d-.40,2.25)
  const back=wall(batch,a+.88,c+.037,b-1.32,c+.037,y,2.73,-1)
  for(let i=0;i<6;i++){
    const u=1.36+i*.57
    back.fixture(u,u+.32,2.04,2.18,-.025,.041,warmWood)
    tube(batch,at(a+.92+u,c+.086,y+2.25),at(a+.92+u,c+.086,y+2.06),.023,steel,.023,6)
  }
}

function drawKendo(batch:GeometryBatch,room:SportsClub) {
  const {left:a,right:b,far:c,near:d}=room
  const l=a+2.90,r=b-2.83,f=c+1.40,n=d-1.73
  for(const u of [l,r]) floor(batch,u,u+.051,f,n,paleLine,6,.019)
  for(const z of [f,n]) floor(batch,l,r+.051,z,z+.051,paleLine,6,.019)
  cubbies(batch,b-.55,d-.64,b-.55,c+.70,2.27)
  cubbies(batch,a+1.05,d-.55,b-.85,d-.55,2.27)
}

function drawFencing(batch:GeometryBatch,room:SportsClub) {
  const {left:a,right:b,far:c,near:d}=room
  for(const center of [c+1.82,d-1.92]){
    const l=a+1.90,r=b-1.16
    floor(batch,l,r,center-.73,center+.73,piste,67,.025)
    for(const p of [l,r-1.76]) floor(batch,p,p+1.76,center-.73,center+.73,pisteEnd,67,.027)
    const m=(l+r)*.5
    for(const u of [m,m-1.99,m+1.99,l+1.76,r-1.76]) floor(batch,u,u+.034,center-.70,center+.70,paleLine,6,.030)
    for(let u=l+.13;u<r-.05;u+=.205) floor(batch,u,u+.008,center-.714,center+.714,steel,6,.029)
  }
  cubbies(batch,a+.56,d-.54,a+.56,c+.50,2.37,dark)
  solid(batch,a+4.45,b-1.71,c+.73,c+1.02,y+.035,y+.47,frame)
}

function drawFootball(batch:GeometryBatch,room:SportsClub) {
  const {left:a,right:b,far:c,near:d}=room
  const wallPanel=wall(batch,a+.03,c+.13,a+.03,d-.19,y,3.08)
  wallPanel.surface(.04,wallPanel.width-.06,1.25,3.02,plum,0,67)
  cubbies(batch,a+.55,c+1.45,a+.55,d-.35,2.28)
  const locker=wall(batch,b-.59,d-.43,b-.59,c+.62,y,1.87)
  locker.fixture(0,locker.width,0,locker.height,-.37,0,frame)
  for(let u=.07;u<locker.width-.29;u+=.38){
    locker.fixture(u,u+.33,.11,1.40,-.009,.026,softGray)
    locker.fixture(u+.255,u+.281,.65,.89,.026,.065,steel)
    for(let i=0;i<3;i++){
      locker.surface(u+.076,u+.258,1.214+i*.035,1.228+i*.035,frame,.029,6)
    }
  }
  const rack=sportsFootballRack
  trainingRack(batch,rack.left,rack.right,rack.far,rack.near)
}

function drawWeights(batch:GeometryBatch,room:SportsClub) {
  const {left:a,right:b,near:d}=room
  const mirror=wall(batch,a+.87,d-.037,b-.69,d-.037,y,3.18)
  mirror.fixture(0,mirror.width,.44,2.59,-.021,.041,frame)
  mirror.glass(.053,mirror.width-.051,.49,2.53,glass,1,.047,2.95)
  for(const rect of sportsWeightRacks){
    floor(batch,rect.left-.52,Math.min(b-.39,rect.right+.49),rect.far-.34,rect.near+.34,platform,67,.035)
    trainingRack(batch,rect.left,rect.right,rect.far,rect.near,.038)
  }
  for(const u of [a+1.20,a+3.93,a+6.61]){
    floor(batch,u,u+1.45,d-3.8,d-1.26,platform,67,.022)
  }
  const col=sportsWeightColumn
  solid(batch,col.left,col.right,col.far,col.near,y,y+3.21,softGray)
}

export function drawSportsClubRooms(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const flooring=.01
  floor(batch,h.left,h.right,h.far,h.near,concrete,67,flooring)
  padSurface(batch,h.left,h.right,h.far,h.near,y+2.72,dark,6,down)
  for(let u=h.left+.66;u<h.right-.35;u+=2.35) lightStrip(batch,u,h.near-.31,u+.52,h.near-.31,y+2.686)
  panel(batch,h.left,h.near,h.left,h.far,2.80,-1)
  panel(batch,sportsWashRooms[0].right,h.far,s.entryLeft,h.far,2.77,-1)
  panel(batch,s.stairRight,h.far,sportsClubs[3].left,h.far,2.77,-1)
  for(const [a,b] of [[sportsClubs[0].right,s.entryLeft],[s.entryRight,sportsClubs[1].left],[sportsClubs[1].right,sportsClubs[2].left],[sportsClubs[2].right,h.right]]){
    panel(batch,a,h.near,b,h.near,2.77)
  }

  for(const room of sportsClubs){
    const {id,left:a,right:b,far:c,near:d}=room
    const fence=id==='fencing',weights=id==='weights',timber=fence||id==='kendo',ceiling=y+3.21
    floor(batch,a,b,c,d,timber?maple:weights||id==='football'?rubber:vinyl,timber?44:67,flooring)
    padSurface(batch,a,b,c,d,ceiling,black,6,down)
    if(!weights) panel(batch,a,d,a,c,3.21,-1)
    panel(batch,b,c,b,d,3.21,-1)
    const windowWall=fence?panel(batch,b,c,a,c,3.21):panel(batch,a,d,b,d,3.21)
    for(let u=1.14;u<windowWall.width-1.25;u+=2.08){
      windowWall.translucentPane(glazing,u-.73,u+.73,1.72,2.67,glass,.017,.42)
      windowWall.glass(u-.706,u+.696,1.75,2.64,glass,1,.025,.58)
      windowWall.fixture(u-.74,u+.74,1.67,1.735,-.019,.071,steel)
    }
    partitionWithDoor(batch,room,count,3.21)
    if(id==='fencing'||id==='judo') geometricLights(batch,room,ceiling)
    else linearLights(batch,room,ceiling)
    if(id==='judo') drawJudo(batch,room)
    if(id==='football') drawFootball(batch,room)
    if(id==='kendo') drawKendo(batch,room)
    if(id==='fencing') drawFencing(batch,room)
    if(id==='weights') drawWeights(batch,room)
  }
}
