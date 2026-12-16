import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { kuRoadAsphalt, kuRoadPaint, kuTactileDots } from './ku-street-materials'
import {
  sportsCenter as s, sportsCenterLength, sportsPoint, sportsClubHall,
} from './ku-sports-center-layout'
import type { GeometryBatch, Normal } from './meshes'
import { tube } from './traffic-fixtures'
import { at, padSurface, wall } from './ku-sports-center-mesh'
import { drawSportsClubRooms } from './ku-sports-clubs'
import { drawSportsSupportRooms } from './ku-sports-support'
import { drawSportsWashRooms } from './ku-sports-wash'
import { drawSportsStairwell, drawSportsUpperRooms } from './ku-sports-upper'
import { sportsUpperHall } from './ku-sports-upper-layout'
import { drawWheelchairRoadMark } from './wheelchair-road-mark'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,tint:Color,kind:number)=>void

const cladding=new Color('#8b8980')
const warmGray=new Color('#a5a194')
const graphite=new Color('#3f484b')
const corrugation=new Color('#354043')
const brightMetal=new Color('#bcc2c1')
const metalShade=new Color('#959d9e')
const mullion=new Color('#505759')
const windows=new Color('#395764')
const roofCoating=new Color('#bdc0bb')
const lining=new Color('#9d9e9b')
const terrazzo=new Color('#a9aaa7')
const wallGray=new Color('#b8bbba')
const dark=new Color('#242a2c')
const pale=new Color('#e5e3db')
const wood=new Color('#a78962')
const maple=new Color('#c5aa82')
const pad=new Color('#646b6d')
const track=new Color('#d4ae3e')
const trackGreen=new Color('#346e5c')
const courtRed=new Color('#723c45')
const rim=new Color('#aa4f36')
const asphalt=new Color('#646665')
const parkingBlue=new Color('#2b7aa6')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const stone=65
const baseY=s.base
const podium=29.69

function ribbon(w:Wall,a:number,b:number,y:number,h:number,bayCount:number) {
  w.glass(a,b,y,y+h,windows,1,.014,.65)
  const step=(b-a)/bayCount
  for(let i=0;i<=bayCount;i++){
    const u=a+step*i
    w.fixture(u-.023,u+.023,y-.014,y+h+.026,-.062,.038,mullion)
  }
  w.fixture(a-.035,b+.038,y-.05,y+.017,-.054,.066,graphite)
  w.fixture(a-.035,b+.038,y+h-.026,y+h+.041,-.051,.055,graphite)
}

function finScreen(w:Wall,width:number,positions:number,short:boolean) {
  const bandBottom=podium-baseY
  const bandTop=s.roof-baseY-.11
  const mid=bandBottom+(bandTop-bandBottom)*.485
  const bay=width/positions
  for(const [row,a,b] of [[0,bandBottom,mid],[1,mid,bandTop]]){
    w.surface(0,width,a,b,cladding,0,67)
    for(let i=0;i<positions;i++){
      const u=bay*(i+.5)
      if(!short||i===Math.floor(positions*.44)){
        const sill=a+(b-a)*(short?.29:.30)
        ribbon(w,u-bay*.32,u+bay*.32,sill,(b-a)*.39,1)
      }
    }
    for(let i=0;i<=positions;i++){
      const u=bay*i
      const left=Math.max(0,u-.17),right=Math.min(width,u+.18)
      const forward=row===0?.34:.43
      // Offset the blade face on the upper band so its sloped side catches light in reverse.
      const frontL=row===0?left:left+.095,frontR=row===0?right-.095:right
      const lower=a+.09,upper=b-.054
      const front=w.segment([frontL,forward],[frontR,forward])
      front.fixture(0,front.width,lower,upper,-.013,.012,brightMetal)
      w.segment([left,0],[frontL,forward]).surface(0,Math.hypot(frontL-left,forward),lower,upper,metalShade,0,6)
      w.segment([frontR,forward],[right,0]).surface(0,Math.hypot(right-frontR,forward),lower,upper,warmGray,0,6)
    }
  }
  for(const y of [bandBottom,mid,bandTop]){
    w.fixture(0,width,y-.054,y+.081,-.16,.46,brightMetal)
  }
}

function recessedEntry(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const {entryLeft:a,entryRight:b,floor:y}=s
  const head=podium-.27
  const portal=s.portalDepth
  padSurface(batch,a,b,portal,0,y,terrazzo,stone)
  padSurface(batch,a,b,portal,0,head,lining,stone,down)
  for(const u of [a,b]){
    const side=wall(batch,u,portal,u,0,y,head-y,u===a?1:-1)
    side.surface(0,side.width,0,side.height,lining,0,stone)
    if(u===b) side.signFace(anamSign('sportsCenterEntry',count),1.93,.396,side.width*.57,1.90,.015)
  }
  for(const u of [a+.61,(a+b)*.5,b-.61]){
    tube(batch,at(u,-1.0,head-.019),at(u,-1.0,head+.002),.061,pale,.061,8)
  }
  for(const d of [portal,-.29]){
    padSurface(batch,s.doorCenter-.77,s.doorCenter+.77,d+.05,d+.29,y+.013,track,kuTactileDots)
  }
  drawGlazedDoors(batch,glazing,portal,a,b,y)
  drawGlazedDoors(batch,glazing,portal-2.19,a,b,y)
}

function drawGlazedDoors(batch:GeometryBatch,glazing:GeometryBatch,d:number,a:number,b:number,y:number) {
  const front=wall(batch,a,d,b,d,y,2.68,-1)
  const left=s.doorCenter-s.doorHalf-a,right=s.doorCenter+s.doorHalf-a
  for(const [lo,hi] of [[.038,left-.03],[right+.03,front.width-.037]]){
    front.translucentPane(glazing,lo,hi,.08,2.22,windows,.007,.19)
    front.fixture(lo,hi,.655,.73,-.025,.027,brightMetal)
  }
  front.translucentPane(glazing,.039,front.width-.037,2.26,2.65,windows,.007,.2)
  for(const u of [.039,left,right,front.width-.04]){
    front.fixture(u-.029,u+.028,.015,2.66,-.031,.034,brightMetal)
  }
  front.fixture(.02,front.width-.022,2.216,2.273,-.034,.041,brightMetal)
  front.fixture(.02,front.width-.022,2.636,2.683,-.034,.041,brightMetal)
  for(const u of [s.doorCenter-s.doorHalf,s.doorCenter+s.doorHalf]){
    const offset=u<s.doorCenter?.071:-.071
    const leaf=wall(batch,u,d,u+offset,d-.99,y,2.22)
    leaf.translucentPane(glazing,.043,leaf.width-.045,.091,2.166,windows,.011,.16)
    for(const edge of [.022,leaf.width-.023]){
      leaf.fixture(edge-.021,edge+.023,.02,2.209,-.022,.024,brightMetal)
    }
    for(const h of [.057,.713,2.18]) leaf.fixture(.02,leaf.width-.023,h-.027,h+.028,-.021,.023,brightMetal)
    leaf.fixture(leaf.width-.15,leaf.width-.113,.83,1.24,-.045,.048,brightMetal)
  }
}

export function drawSportsBuilding(batch:GeometryBatch,glazing:GeometryBatch,count:number,geo:Geography,pave:Pave) {
  const l=sportsCenterLength,w=s.width
  padSurface(batch,0,l,-w,0,s.roof,roofCoating,67)
  padSurface(batch,17.91,18.12,-w,0,s.roof+.048,lining)
  const south=wall(batch,0,0,l,0,baseY,s.roof-baseY,-1)
  const west=wall(batch,0,-w,0,0,baseY,s.roof-baseY,-1)
  const east=wall(batch,l,0,l,-w,baseY,s.roof-baseY,-1)
  const north=wall(batch,l,-w,0,-w,baseY,s.roof-baseY,-1)
  const entL=s.entryLeft,entR=s.entryRight
  const floor=s.floor-baseY,head=podium-baseY-.27
  for(const [a,b] of [[0,entL],[entR,l]]){
    south.surface(a,b,0,head,a===0?graphite:cladding,0,67)
    south.surface(a,b,head,south.height,cladding,-.016,67)
  }
  south.surface(entL,entR,head,south.height,cladding,0,67)
  south.surface(entL,entR,0,floor,terrazzo,0,stone)
  for(const [a,b,n] of [[.77,6.51,4],[6.81,entL-.25,4]]){
    ribbon(south,a,b,floor+.96,1.18,n)
  }
  for(let y=baseY+.33;y<podium-.09;y+=.24){
    south.surface(0,entL,y-baseY,y-baseY+.025,corrugation,.021,6)
    west.surface(0,w,y-baseY,y-baseY+.025,corrugation,.018,6)
  }
  finScreen(south,entR+.31,13,false)
  west.surface(0,w,0,head,graphite,0,67)
  finScreen(west,w,11,true)
  const westDoor=w*.443
  west.panel(westDoor-.55,westDoor+.54,floor-.06,floor+2.17,mullion,.052)
  west.glass(westDoor-.449,westDoor+.45,floor+.021,floor+2.072,windows,1,.078,.52)
  west.fixture(westDoor-.88,westDoor+.89,floor+2.18,floor+2.25,-.055,.52,brightMetal)
  const landing=geo.meshHeight(...sportsPoint(-.10,-w+westDoor))+.12
  padSurface(batch,-.78,0,-w+westDoor-.80,-w+westDoor+.78,landing,terrazzo,stone)
  padSurface(batch,-1.34,0,-w+westDoor-.77,-w+westDoor+.75,landing-.154,terrazzo,stone)
  west.signFace(anamSign('sportsCenterEntry',count),2.23,.37,westDoor+2.23,floor+1.09,.074)

  for(const face of [north,east]){
    face.surface(0,face.width,0,face.height,cladding,0,67)
    if(face===north) {
      ribbon(face,.76,29.10,floor+.73,1.20,12)
      ribbon(face,.78,29.43,s.roof-baseY-2.02,1.12,11)
      ribbon(face,31.72,47.04,floor+1.02,1.18,7)
    }
  }
  ribbon(south,entR+.46,l-.59,floor+.74,1.22,13)
  ribbon(south,entR+.58,l-.41,s.roof-baseY-2.07,1.14,11)
  for(const face of [north,east,south]) face.fixture(.03,face.width-.022,face.height-.119,face.height+.014,-.082,.134,roofCoating)

  drawSportsParking(batch,pave,geo)
  const grade=(u:number)=>geo.meshHeight(...sportsPoint(u,1.63))+.116
  batch.quad(at(entL,0,s.floor),at(entR,0,s.floor),at(entR,1.63,grade(entR)),at(entL,1.63,grade(entL)),terrazzo,up,stone)
  recessedEntry(batch,glazing,count)
}

function drawSportsParking(batch:GeometryBatch,pave:Pave,geo:Geography) {
  const outline=(a:number,b:number,c:number,d:number)=>[
    sportsPoint(a,c),sportsPoint(b,c),sportsPoint(b,d),sportsPoint(a,d),
  ]
  const paint=(points:Point[],tint:Color)=>pave(points.map(([u,d])=>sportsPoint(u,d)),.154,tint,kuRoadPaint)
  const stripe=([u,d]:Point,[v,f]:Point,width:number)=>{
    const length=Math.hypot(v-u,f-d),x=(d-f)*width*.5/length,z=(v-u)*width*.5/length
    paint([[u+x,d+z],[v+x,f+z],[v-x,f-z],[u-x,d-z]],pale)
  }
  pave(outline(-6.2,18.75,0,5.43),.104,asphalt,kuRoadAsphalt)
  pave(outline(-6.2,0,-18.21,0),.104,asphalt,kuRoadAsphalt)
  const a=.73,b=11.81,c=.46,d=5.31
  pave(outline(a,b,c,d),.116,parkingBlue,kuRoadAsphalt)
  stripe([a,c],[b,c],.095)
  stripe([a,d],[b,d],.095)
  const lines=[a,2.02,4.68,5.68,8.25,9.21,b]
  for(const u of lines) stripe([u,c],[u,d],.093)
  for(const [u,v] of [[a,2.02],[4.68,5.68],[8.25,9.21]]){
    for(let z=c+.17;z<d-.67;z+=.93) stripe([u+.065,z],[v-.052,z+.54],.102)
  }
  for(const u of [3.35,6.95,10.52]){
    drawWheelchairRoadMark((x,y)=>[u+x*1.40,3.45-y*1.40],face=>paint(face,pale),stripe)
    const [x,z]=sportsPoint(u,.88)
    const y=geo.meshHeight(x,z)+.158
    padSurface(batch,u-.77,u+.77,.76,1.0,y+.038,graphite)
    padSurface(batch,u-.52,u+.52,.77,.832,y+.044,track)
  }
  for(let i=0;i<=5;i++){
    const z=-2.57-i*2.99
    stripe([-.97,z],[-5.78,z],.093)
  }
  stripe([-5.78,-2.57],[-5.78,-17.52],.093)
}

function interiorWall(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number,h:number,side=1) {
  const w=wall(batch,a,b,c,d,y,h,side)
  w.surface(0,w.width,0,h,wallGray,0,67)
  w.fixture(0,w.width,0,.113,-.012,.027,graphite)
  return w
}

export function drawSportsInterior(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const a=s.entryLeft,b=s.entryRight,y=s.floor
  const head=y+2.80
  padSurface(batch,a,b,sportsClubHall.near,s.portalDepth,y,terrazzo,stone)
  padSurface(batch,a,b,sportsClubHall.near,s.portalDepth,head,dark,6,down)
  for(const u of [a,b]){
    const side=wall(batch,u,sportsClubHall.near,u,s.portalDepth,y,2.80,u===a?1:-1)
    side.surface(0,side.width,0,side.height,lining,0,67)
    side.fixture(0,side.width,0,.122,-.012,.024,graphite)
    const start=side.width*.19,end=side.width*.74
    side.fixture(start,end,.79,2.18,-.028,.062,graphite)
    side.fixture(start+.048,end-.048,.832,2.135,.045,.079,u===a?pale:dark)
    if(u===a){
      side.signFace(anamSign('sportsCenterInformation',count),1.64,.249,(start+end)*.5,2.022,.085)
    }else{
      for(let i=0;i<16;i++){
        const x=start+.18+(i%8)*.287,h=1.16+Math.floor(i/8)*.36
        side.fixture(x,x+.24,h,h+.214,.066,.084,i%3===0?wood:lining)
      }
    }
  }
  for(let u=a+.09;u<b-.10;u+=.172){
    if(Math.floor((u-a)/.172)%7===6) continue
    padSurface(batch,u,Math.min(b-.055,u+.158),sportsClubHall.near+.07,s.portalDepth-2.22,head-.021,wood,44,down)
  }
  for(const u of [a+.85,a+2.46,b-.74]){
    for(const d of [-4.82,-6.10,-7.41,-8.63]){
      tube(batch,at(u,d,head-.044),at(u,d,head-.019),.059,pale,.059,8)
    }
  }
  drawSportsStairwell(batch,count)
  drawSportsUpperRooms(batch,glazing,count)
  const stairTop=s.secondFloor
  const upper=sportsUpperHall
  const access=wall(batch,s.courtLeft,s.courtFar,s.courtLeft,s.courtNear,stairTop,s.roof-stairTop-.22)
  const aOpen=upper.doorFar-s.courtFar,bOpen=upper.doorNear-s.courtFar
  access.surface(0,aOpen,0,access.height,wallGray,0,67)
  access.surface(bOpen,access.width,0,access.height,wallGray,0,67)
  access.surface(aOpen,bOpen,2.36,access.height,wallGray,0,67)
  for(const edge of [aOpen,bOpen]) access.fixture(edge-.037,edge+.038,0,2.41,-.080,.064,graphite)
  access.fixture(aOpen-.044,bOpen+.046,2.34,2.44,-.083,.063,graphite)
  drawSportsClubRooms(batch,glazing,count)
  drawSportsWashRooms(batch,glazing,count)
  drawSportsSupportRooms(batch,glazing,count)
  drawSportsCourt(batch,glazing,count)
}

function drawSportsCourt(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  const {courtLeft:a,courtRight:b,courtFar:c,courtNear:d,secondFloor:y}=s
  const ceiling=s.roof-.28
  padSurface(batch,a,b,c,d,y,maple,44)
  padSurface(batch,a,b,c,d,ceiling,dark,6,down)
  for(const [u,f,v,g] of [[a,c,b,c],[b,c,b,d],[b,d,a,d]]){
    const side=interiorWall(batch,u,f,v,g,y,ceiling-y,-1)
    side.fixture(0,side.width,0,1.77,-.022,.031,pad,67)
    for(let pos=.91;pos<side.width-.09;pos+=.91){
      side.surface(pos-.009,pos+.009,.079,1.73,graphite,.035,6)
    }
    if(u!==v){
      side.fixture(.07,side.width-.07,2.07,2.25,-.024,.163,lining)
      side.fixture(.07,side.width-.07,2.10,2.135,.152,.174,dark)
      for(let pos=1.49;pos<side.width-1.14;pos+=2.58){
        side.glass(pos-.78,pos+.79,4.19,5.44,windows,1,.023,.55)
        side.fixture(pos-.043,pos+.042,4.163,5.461,.014,.057,mullion)
        side.fixture(pos-.81,pos+.83,4.145,4.206,-.026,.051,mullion)
        if(Math.round(pos/2.58)%2===0) side.fixture(pos+1.02,pos+1.27,3.47,3.88,-.021,.116,dark)
      }
    }
  }
  for(let u=a+.57;u<b;u+=2.55){
    const beam=wall(batch,u,c,u,d,ceiling-.35,.35)
    beam.fixture(0,beam.width,0,.35,-.13,.13,graphite)
    for(const f of [c+2.92,(c+d)*.5,d-2.92]){
      for(const offset of [-.143,.143]){
        tube(batch,at(u,f+offset,ceiling-.383),at(u,f+offset,ceiling-.350),.093,pale,.093,9)
      }
    }
  }

  const markY=y+.022
  const line=([u,f]:Point,[v,g]:Point,width:number,tint:Color)=>{
    const length=Math.hypot(v-u,g-f)
    const du=(f-g)*width*.5/length,dv=(v-u)*width*.5/length
    batch.quad(at(u+du,f+dv,markY),at(v+du,g+dv,markY),at(v-du,g-dv,markY),at(u-du,f-dv,markY),tint,up,6,0,length,width)
  }
  const arc=(u:number,f:number,r:number,start:number,angle:number,tint:Color,w=.048)=>{
    const steps=Math.ceil(Math.abs(angle)*12)
    for(let i=0;i<steps;i++){
      const j=start+angle*i/steps,k=start+angle*(i+1)/steps
      line([u+r*Math.cos(j),f+r*Math.sin(j)],[u+r*Math.cos(k),f+r*Math.sin(k)],w,tint)
    }
  }
  const edgeA=a+.77,edgeB=b-.70,m=(a+b)*.5,mid=(c+d)*.5
  const rect=(p:number,q:number,f:number,g:number,tint:Color,w=.05)=>{
    line([p,f],[q,f],w,tint)
    line([q,f],[q,g],w,tint)
    line([q,g],[p,g],w,tint)
    line([p,g],[p,f],w,tint)
  }
  rect(edgeA,edgeB,mid-7.19,mid+7.19,pale)
  line([m,mid-7.19],[m,mid+7.19],.052,pale)
  arc(m,mid,1.78,0,Math.PI*2,pale)
  rect(m-6.72,m+6.72,mid-3.04,mid+3.04,trackGreen,.037)
  rect(m-8.89,m+8.89,mid-4.52,mid+4.52,track,.038)
  for(const end of [-1,1]){
    const base=end<0?edgeA:edgeB
    const free=base-end*5.75
    const hoop=base-end*1.61
    rect(Math.min(base,free),Math.max(base,free),mid-2.43,mid+2.43,pale)
    arc(free,mid,1.80,end<0?-Math.PI*.5:Math.PI*.5,Math.PI,pale)
    arc(hoop,mid,6.12,end<0?-Math.PI*.5:Math.PI*.5,Math.PI,pale)
    const board=hoop+end*.42
    const clear=wall(glazing,board,mid-.90,board,mid+.90,y+2.85,1.06)
    clear.surface(0,clear.width,0,clear.height,windows,0,38,.30)
    const support=wall(batch,board,mid-.90,board,mid+.90,y+2.85,1.06)
    for(const edge of [.025,support.width-.025]) support.fixture(edge-.022,edge+.022,0,1.06,-.029,.029,pale)
    for(const h of [.026,1.034]) support.fixture(0,support.width,h-.020,h+.021,-.027,.027,pale)
    support.fixture(.65,1.15,.178,.212,-.036,.037,pale)
    for(const f of [mid-.53,mid+.53]){
      const tail=base+end*.09,top=ceiling-.39,span=board-tail
      tube(batch,at(board,f,y+3.81),at(tail,f,top),.038,pale,.038,8)
      tube(batch,at(board,f,y+4.16),at(tail,f,top+.25),.031,pale,.031,8)
      for(let i=0;i<4;i++){
        const t=i*.25,j=t+.25
        tube(batch,at(tail+span*t,f,top+(y+3.81-top)*t),
          at(tail+span*j,f,top+.25+(y+4.16-top-.25)*j),.020,pale,.020,6)
      }
    }
    for(const h of [3.82,4.17]) tube(batch,at(board,mid-.54,y+h),at(board,mid+.54,y+h),.028,pale,.028,8)
    for(let i=0;i<20;i++){
      const alpha=i*Math.PI/10,beta=(i+1)*Math.PI/10
      const p=at(hoop+.222*Math.cos(alpha),mid+.222*Math.sin(alpha),y+3.05)
      const q=at(hoop+.222*Math.cos(beta),mid+.222*Math.sin(beta),y+3.05)
      tube(batch,p,q,.017,rim,.017,6)
      if(i%2===0) tube(batch,p,at(hoop+.13*Math.cos(beta),mid+.13*Math.sin(beta),y+2.69),.005,pale,.005,5)
    }
    const endWall=wall(batch,base+end*.66,mid-3.44,base+end*.66,mid+3.44,y,5.98,end<0?1:-1)
    if(end>0){
      for(const [f,sign] of [[1.12,'sportsCenterUniversityBanner'],[5.71,'sportsCenterDeptBanner']] as const){
        endWall.fixture(f-.45,f+.45,3.56,5.31,-.05,.053,courtRed)
        endWall.fixture(f-.42,f+.42,3.58,3.63,.042,.061,track)
        endWall.signFace(anamSign(sign,count),.71,.23,f,4.07,.058)
      }
    }
  }
}
