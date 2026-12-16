import { newLawGateWings, newLawStairCorner } from './ku-new-law-front'
import { cjLobbyDoor, cjLobbyDoorStation, cjLobbyFloor } from './ku-cj-lobby-layout'
import { kuCjLawBays, kuLawCafeBay, kuLawCafeDoor, kuLawCafeDoorHalf, kuLawCafeFloor, kuLawCafeLabels } from './ku-law-cafe-layout'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { libraryEntryCenter as portal, libraryEntryHalfWidth } from './ku-library-entry-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuOldLawLocal } from './ku-old-law-layout'
import { kuLibraryCourtConcrete } from './ku-street-materials'

export const kuCentralCrownHeight = 3.55

const granite = new Color('#a6a49b')
const ashlar = new Color('#b6b5ac')
const jamb = new Color('#8d8d82')
const sill = new Color('#c1bfb4')
const frame = new Color('#303c3c')
const libraryGlass = new Color('#3c5358')
const charcoalTrim = new Color('#393f44')
const lawGlass = new Color('#788d8a')
const curtain = new Color('#99adb0')
const limestone = new Color('#cfcecb')
const reveal = new Color('#a6a499')
const bronze = new Color('#26292a')
const roughStone = 8

// The mapped south-east entrance divides two nearly collinear footprint edges.
const nearPortal = (point:readonly [number,number]) => Math.hypot(point[0]-portal[0],point[1]-portal[1]) < .65

export function kuCentralLibraryWall(wall:Wall,start:readonly [number,number],end:readonly [number,number]) {
  const {width:w,height:h,normal} = wall
  const [a,near]=kuOldLawLocal(...start),[b,far]=kuOldLawLocal(...end)
  if (a>11 && a<13 && b>10 && b<12 && near>53 && far<19) {
    drawParkingWingWall(wall)
    return
  }
  if (a>-7 && a<-5 && b>11 && b<13 && near>54 && far>53) {
    drawBikeCourtWall(wall)
    return
  }
  if (w<2.7 || h<9) {
    wall.surface(0,w,0,h,granite,0,21,roughStone)
    return
  }
  const southFace = normal[0]>.58 && normal[2]>.40
  const entryAtStart = southFace && nearPortal(start)
  const entryAtEnd = southFace && nearPortal(end)
  const hasTower = entryAtStart || entryAtEnd
  const towerWidth = hasTower ? libraryEntryHalfWidth-.035 : 0
  const leftEdge = entryAtStart ? towerWidth : 0
  const rightEdge = entryAtEnd ? w-towerWidth : w
  const crown = h-.92
  const base = .83
  const levels = hasTower ? 4 : 5
  const step = (crown-base)/levels
  const count = hasTower ? (w<29 ? 4 : 6) : Math.max(1,Math.round((rightEdge-leftEdge)/3.3))
  const bayWidth = (rightEdge-leftEdge)/count
  wall.surface(leftEdge,rightEdge,0,base,ashlar,0,21,1)
  wall.fixture(leftEdge,rightEdge,base-.11,base,-.02,.13,sill,21,1)
  for (let bay=0;bay<count;bay++) {
    const a = leftEdge+bay*bayWidth, b = a+bayWidth
    const l = a+bayWidth*.23, r = b-bayWidth*.23
    wall.surface(a,b,base,crown,jamb,-.34,21,1)
    wall.fixture(a,a+bayWidth*.16,base,crown,-.35,.10,granite,21,roughStone)
    wall.fixture(b-bayWidth*.16,b,base,crown,-.35,.10,granite,21,roughStone)
    for (let floor=0;floor<levels;floor++) {
      const level = base+floor*step
      const bottom = level+step*.19, top = level+step*.78
      const arched = hasTower && (w>=29 || bay===0 || bay===count-1)
      if (arched) roundLibraryWindow(wall,l,r,bottom,top)
      else {
        wall.fixture(l-.12,r+.12,bottom-.11,top+.11,-.33,-.14,ashlar,21,1)
        wall.glass(l,r,bottom,top,libraryGlass,2,-.127,.37)
      }
      wall.surface((l+r)*.5-.043,(l+r)*.5+.043,bottom,top,frame,arched ? -.18 : -.109,6)
      wall.fixture(l-.14,r+.14,bottom-.15,bottom-.048,-.14,.015,sill,21,1)
      wall.surface(l-.02,r+.02,top+.09,level+step,ashlar,-.235,21,1)
    }
  }
  wall.fixture(leftEdge,rightEdge,crown,h,-.29,.15,granite,21,roughStone)
  wall.fixture(leftEdge,rightEdge,h-.08,h+.12,-.11,.19,sill,21,1)
}

function roundLibraryWindow(wall:Wall,left:number,right:number,bottom:number,top:number) {
  const mid=(left+right)/2, half=(right-left)/2
  const rise=Math.min(.57,half*.83)
  const spring=top-rise
  wall.glass(left,right,bottom,spring,libraryGlass,2,-.22,.37)
  const heightAt=(part:number)=>spring+rise*Math.sqrt(Math.max(0,1-part*part))
  for (let i=0;i<12;i++) {
    const a=i/6-1,b=(i+1)/6-1
    const x=mid+half*a,y=mid+half*b
    const low=heightAt(a),high=heightAt(b)
    wall.face([[x,spring],[y,spring],[y,high],[x,low]],-.22,libraryGlass,22,.37)
    wall.face([[x,low],[y,high],[y,top+.15],[x,top+.15]],-.13,ashlar,21,1)
    wall.face([[x,low-.044],[y,high-.044],[y,high+.039],[x,low+.039]],-.12,frame)
  }
  wall.surface(left,right,spring-.049,spring+.018,frame,-.19,6)
  wall.fixture(left-.13,left,bottom,spring,-.29,-.10,ashlar,21,1)
  wall.fixture(right,right+.13,bottom,spring,-.29,-.10,ashlar,21,1)
}

function drawParkingWingWall(wall:Wall) {
  const {width:w,height:h}=wall
  const bays=9
  const width=w/bays
  const base=1.02
  const pitch=(h-base-.86)/4
  const face=new Color('#afaa9d')
  const liners=new Color('#9c998f')
  const panes=[new Color('#596366'),new Color('#617174'),new Color('#757d77')]
  wall.surface(0,w,0,base,ashlar,0,21,1)
  for(let level=0;level<4;level++) {
    const floor=base+pitch*level
    const bottom=floor+pitch*(level===0 ? .105 : level===1 ? .153 : .244)
    const top=floor+pitch*(level<2 ? .684 : .611)
    wall.surface(0,w,floor,bottom,face,0,21,roughStone)
    wall.surface(0,w,top,floor+pitch,face,0,21,roughStone)
    let edge=0
    for(let i=0;i<bays;i++) {
      const middle=(i+.51)*width
      const half=level===0 ? .585 : level===1 ? .562 : .535
      const left=middle-half,right=middle+half
      wall.surface(edge,left,bottom,top,face,0,21,roughStone)
      edge=right
      wall.entrance(left,right,bottom,top,.48,liners,ashlar)
      wall.glass(left+.057,right-.057,bottom+.088,top-.082,panes[(i+level)%panes.length],level<2 ? 3 : 1,-.414)
      for (const u of [left+.041,right-.041]) wall.surface(u-.029,u+.029,bottom,top,frame,-.382,6)
      if(level<2) wall.surface(left+.06,right-.06,bottom+.062,bottom+.32,frame,-.37,6)
      if (level===0 && i===2) {
        const door=.52
        const jambL=right+.78,jambR=jambL+door*2
        wall.fixture(jambL-.08,jambL,base*.7,top-.28,-.02,.025,sill,21,1)
        wall.fixture(jambR,jambR+.08,base*.7,top-.28,-.02,.025,sill,21,1)
        wall.fixture(jambL-.08,jambR+.08,top-.36,top-.28,-.02,.025,sill,21,1)
        wall.surface(jambL,jambR,base*.7,top-.36,charcoalTrim,.029,6)
        wall.glass(jambL+.046,jambR-.046,base*.7+.27,top-.52,panes[0],2,.039)
        wall.fixture(jambR-.19,jambR-.155,base*.7+.87,base*.7+1.11,.034,.075,sill)
      }
    }
    wall.surface(edge,w,bottom,top,face,0,21,roughStone)
  }
  wall.surface(0,w,h-.86,h,face,0,21,roughStone)
}

function drawBikeCourtWall(wall:Wall) {
  const {width:w,height:h}=wall
  const concrete=new Color('#a3a49f')
  const vents=new Color('#3e4545')
  const glass=[new Color('#637678'),new Color('#778284')]
  const base=1.5,pitch=(h-base-1.32)/4
  const seam=w*.51, stripStart=seam+.43
  wall.surface(0,w,0,base,concrete,0,kuLibraryCourtConcrete)
  for(let floor=0;floor<4;floor++) {
    const level=base+floor*pitch
    const low=level+.89, high=low+pitch*.47
    wall.surface(0,w,level,low,concrete,0,kuLibraryCourtConcrete)
    wall.surface(0,w,high,level+pitch,concrete,0,kuLibraryCourtConcrete)
    let edge=0
    for(let i=0;i<4;i++) {
      const left=.75+i*seam/4, right=left+.65
      wall.surface(edge,left,low,high,concrete,0,kuLibraryCourtConcrete)
      wall.entrance(left,right,low+.33,high-.32,.32,concrete,ashlar)
      wall.surface(left,right,low,low+.33,concrete,0,kuLibraryCourtConcrete)
      wall.surface(left,right,high-.32,high,concrete,0,kuLibraryCourtConcrete)
      wall.glass(left+.044,right-.044,low+.38,high-.36,libraryGlass,1,-.24)
      edge=right
    }
    wall.surface(edge,stripStart,low,high,concrete,0,kuLibraryCourtConcrete)
    wall.surface(w-.08,w,low,high,concrete,0,kuLibraryCourtConcrete)
    wall.entrance(stripStart,w-.08,low,high,.19,concrete,sill)
    const span=(w-.08-stripStart)/5
    for(let i=0;i<5;i++) {
      const left=stripStart+i*span,right=left+span
      wall.glass(left+.037,right-.039,low+.39,high-.051,glass[Number(i%3===2)],1,-.127)
      wall.surface(left,right,low+.045,low+.38,vents,-.104,6)
      wall.surface(left,left+.036,low,high,frame,-.090,6)
    }
    wall.surface(stripStart,w-.08,low+.35,low+.40,frame,-.087,6)
  }
  wall.surface(0,w,h-1.32,h,concrete,0,kuLibraryCourtConcrete)
  wall.fixture(seam-.09,seam+.08,0,h-.87,-.024,.21,ashlar,21,1)
}

// Keep the central tower closed on the roof side. The wings retain their
// ground-survey outline and collision bounds.
export function kuLibraryCrown(batch:GeometryBatch,roof:number) {
  const tangent = [ .662,-.750 ] as const
  const outward = [ .750,.662 ] as const
  const at = (u:number,v:number,y:number):Vertex =>
    [portal[0]+u*tangent[0]+v*outward[0],y,portal[1]+u*tangent[1]+v*outward[1]]
  const top = roof+kuCentralCrownHeight
  const left = -5.62, right = 5.62, rear = -4.55, front = -.47
  const up:Normal = [0,1,0]
  batch.quad(at(left,front,top),at(right,front,top),at(right,rear,top),at(left,rear,top),ashlar,up,21,1)
  batch.quad(at(right,rear,roof),at(left,rear,roof),at(left,rear,top),at(right,rear,top),granite,[-outward[0],0,-outward[1]],21,roughStone)
  batch.quad(at(left,rear,roof),at(left,front,roof),at(left,front,top),at(left,rear,top),granite,[-tangent[0],0,-tangent[1]],21,roughStone)
  batch.quad(at(right,front,roof),at(right,rear,roof),at(right,rear,top),at(right,front,top),granite,[tangent[0],0,tangent[1]],21,roughStone)
}

export { kuCjLawHall } from './ku-law-cafe-layout'

const cjStreetStone = new Color('#b6b8b6')
const cjStreetBase = new Color('#a4a6a0')
const cjStreetGlass = ['#3f5666','#526f85','#627d8e','#537286','#77909c'].map(tint=>new Color(tint))
const cjLouver = new Color('#343c40')

function cjBukaksanWall(wall:Wall) {
  const {width:w,height:h,normal}=wall
  const mainWing=w>23
  const returnsEast=normal[0]>0
  const masonryTop=mainWing?4.74:4.38
  wall.surface(0,w,0,masonryTop,cjStreetBase,0,21,8)
  wall.fixture(0,w,masonryTop-.16,masonryTop+.12,-.035,.12,cjStreetStone,21,1)
  wall.surface(0,w,masonryTop,h,cjStreetStone,0,21,1)
  const lanes=mainWing?[[.056,.144],[.196,.285],[.364,.437],[.486,.525],[.751,.808]]:
    returnsEast?[[.09,.26]]:[[.09,.255],[.37,.53],[.69,.84]]
  for (const [index,[a,b]] of lanes.entries()) {
    const left=a*w,right=b*w
    const top=h-(index===lanes.length-1&&mainWing?1.07:.66)
    const sill=masonryTop+.22
    const panes=Math.max(1,Math.round((top-sill)/.89))
    const step=(top-sill)/panes
    wall.fixture(left-.06,right+.06,sill-.078,top+.048,-.09,.035,frame)
    for(let row=0;row<panes;row++) {
      const y=sill+step*row
      const vent=mainWing && (index===3 && (row===4 || row===5) || index===4 && row===7)
      const tint=vent?cjLouver:cjStreetGlass[(row+index*2)%cjStreetGlass.length]
      wall.surface(left,right,y+.028,y+step-.018,tint,.039,vent?6:3,1)
      if(vent) {
        for(let blade=y+.074;blade<y+step-.035;blade+=.087) {
          wall.surface(left+.029,right-.029,blade,blade+.018,frame,.048,6)
        }
      }
    }
    if(right-left>1.47) wall.surface((left+right)/2-.018,(left+right)/2+.018,sill,top,frame,.046,6)
    if(!returnsEast && (!mainWing || index<3)) {
      wall.fixture(left-.067,right+.067,1.12,masonryTop-.62,-.11,.026,frame)
      wall.glass(left,right,1.19,masonryTop-.70,libraryGlass,2,.031,.47)
      wall.fixture(left-.20,right+.20,masonryTop-.75,masonryTop-.54,-.05,.15,cjStreetStone,21,1)
    }
  }
}

// XOELspgm2aQL1gsxhVh5DQ and ouJn3Nz3_Y3Un808fraMGg. The upper glazing
// projects over the arcade. Keep the end pier outside the recessed lobby doors.
function cjColonnade(wall:Wall,bottom:number,sign:number,glazing?:GeometryBatch) {
  const {width,height}=wall
  const span=width/kuCjLawBays
  const soffit=kuLawCafeFloor-bottom+6.46
  const crown=height-.36
  const story=(crown-soffit-.61)/3
  for (let i=0;i<kuCjLawBays;i++) {
    const lobby=i===kuCjLawBays-1
    const entry=i===kuLawCafeBay
    const floor=(lobby ? cjLobbyFloor : kuLawCafeFloor)-bottom
    const left=i*span+.74, right=lobby ? cjLobbyDoorStation+cjLobbyDoor.half+.08 : (i+1)*span-.56
    const center=(left+right)/2
    const depth=lobby ? -cjLobbyDoor.recess : .014
    const head=floor+(lobby ? cjLobbyDoor.height : 2.52)
    const pier=(a:number,b:number)=>{
      wall.fixture(a,b,0,crown,-1.10,1.59,limestone,6)
      for(let y=kuLawCafeFloor-bottom+.52;y<crown;y+=.68) {
        wall.surface(a,b,y,y+.012,reveal,1.598,6)
        wall.side(b+.005,y,y+.012,-.02,1.59,1,reveal,6)
        wall.side(a-.005,y,y+.012,-.02,1.59,-1,reveal,6)
      }
    }
    pier(i===0 ? 0 : i*span-.56,left)
    if(lobby) pier(right,width)
    const jambLeft=lobby ? cjLobbyDoorStation-cjLobbyDoor.half-.087 : left
    if(lobby) {
      // The café slab ends against the vestibule. Seal its edge at street depth
      // instead of letting it project through the recessed entrance glazing.
      wall.fixture(left,jambLeft-.10,floor,soffit,depth,.065,bronze)
      wall.surface(left+.035,jambLeft-.19,floor+.32,head,libraryGlass,.074,22,1.9)
      wall.surface(left+.035,jambLeft-.19,head+.41,soffit,lawGlass,.074,22,3)
      wall.fixture(jambLeft-.19,jambLeft,floor,soffit,depth,.112,reveal,21,1)
      wall.surface(jambLeft-.19,jambLeft,floor+1.43,floor+1.54,new Color('#98303c'),.12,6)
      wall.deck(jambLeft,right,soffit,depth,.014,reveal,21,[0,-1,0])
    }
    wall.surface(left,right,0,floor,ashlar,depth-.02,21,1)
    if(entry || lobby) {
      const door=lobby ? cjLobbyDoorStation : kuLawCafeDoor
      const half=lobby ? cjLobbyDoor.half : kuLawCafeDoorHalf
      wall.shopfront(jambLeft,right,floor,head+.39,door,half*2,bronze,libraryGlass,depth,true)
      if(!lobby) {
        const u=door-half
        if(glazing) wall.translucentSide(glazing,u,floor+.05,head-.045,-.93,.02,1,lawGlass,.29)
        wall.fixture(u-.024,u+.024,floor,head,-.96,-.92,bronze)
        for (const y of [floor,head-.05]) wall.fixture(u-.024,u+.024,y,y+.05,-.94,.02,bronze)
        wall.fixture(u+.021,u+.046,floor+.87,floor+1.5,-.84,-.81,sill)
        wall.fixture(left,right,head,head+.49,-.02,.065,bronze)
        const label=kuLawCafeLabels[0]
        wall.signFace(sign,Math.min(label.width,right-left),label.height,center,head+.24,.081)
      }
    } else {
      if(glazing && i>=kuLawCafeBay-1) wall.translucentPane(glazing,left,right,floor,head,libraryGlass,depth,.54)
      else wall.surface(left,right,floor,head,libraryGlass,depth,22,1.85)
      wall.fixture(left,right,floor,floor+.08,-.02,.06,bronze)
      wall.fixture(left,right,head,head+.49,-.02,.06,bronze)
    }
    const transom=head+(lobby ? .38 : .49)
    wall.surface(jambLeft,right,transom,soffit,lawGlass,depth,22,3)
    for (const u of [jambLeft+.028,(jambLeft+right)/2,right-.028]) {
      wall.fixture(u-.029,u+.029,entry || lobby ? transom : floor,soffit,depth,depth+.062,bronze)
    }
    for(const y of [transom,transom+1.14,soffit-.92]) wall.fixture(jambLeft,right,y-.035,y+.035,depth,depth+.065,bronze)
    wall.deck(left,right,soffit,.014,1.50,reveal,21,[0,-1,0])
    for(let d=.36;d<1.50;d+=.36) wall.deck(left,right,soffit-.008,d,d+.012,jamb,6,[0,-1,0])
    wall.fixture(left,right,soffit,soffit+.61,depth-.08,1.47,ashlar,21,1)
    for(const u of [left+.16,right-.16]) wall.round(u,1.36,soffit-.16,soffit+.03,.082,.11,sill)
    for(let row=0;row<3;row++) {
      const y=soffit+.61+row*story
      const rail=y+story*.43
      wall.surface(left,right,y,y+story,curtain,1.39,22,3.1)
      wall.fixture(left,right,y,y+.095,1.37,1.49,bronze)
      wall.fixture(left,right,rail,rail+.44,1.39,1.45,frame)
      for(let j=0;j<4;j++) wall.surface(left,right,rail+.05+j*.10,rail+.079+j*.10,bronze,1.46,6)
      for(const u of [left+.028,center,right-.028]) wall.fixture(u-.03,u+.03,y,y+story,1.39,1.48,bronze)
      if((i+row*3)%4===1) {
        wall.ramp(left+.06,center-.04,1.465,1.78,rail+.44,rail+.08,lawGlass)
        for(const a of [left+.06,center-.085]) wall.ramp(a,a+.045,1.47,1.785,rail+.45,rail+.09,bronze)
        wall.fixture(left+.06,center-.04,rail+.05,rail+.12,1.45,1.78,bronze)
      }
    }
  }
  wall.fixture(0,width,crown,height+.04,-.13,1.60,limestone,21,1)
}

export function kuCjLawWall(wall:Wall, z:number, bottom:number, signIndex:number, glazing?:GeometryBatch) {
  const {width:w,height:h,normal} = wall
  const bukaksanSide = z< -168 && normal[2]<-.55
  if (bukaksanSide && w>5 && h>10) {
    cjBukaksanWall(wall)
    return
  }
  const entryFace = normal[0]<-.58 && w>21
  const cafeFace = entryFace && Math.abs(z+150.25)<.3
  const lobbyReturn = normal[0]>.58 && normal[2]>.58 && Math.abs(z+150.15)<.3
  if (w<2 || h<6) {
    wall.surface(0,w,0,h,ashlar,0,21,1)
    return
  }
  if (cafeFace) return cjColonnade(wall,bottom,signIndex,glazing)
  const bays = Math.max(1,Math.round(w/(entryFace ? 4.05 : 3.44)))
  const span = w/bays
  const lower = entryFace ? h*.42 : h*.26
  const cornice = h-.48
  const story = (cornice-lower)/(entryFace ? 3 : 4)
  for (let i=0;i<bays;i++) {
    const start = i*span, end = start+span
    const clearL = start+span*.21, clearR = end-span*.14
    const recess = entryFace ? -1.08 : lobbyReturn ? .045 : -.44
    wall.surface(start,end,0,h,jamb,recess-.06,21,1)
    wall.glass(clearL+.055,clearR,.30,lower-.22,libraryGlass,entryFace ? 4 : 2,recess,.45)
    if (entryFace && i===Math.floor(bays*.6)) {
      wall.shopfront(clearL+.08,clearR-.06,.05,2.77,(clearL+clearR)*.5,Math.min(1.9,clearR-clearL-.27),frame,libraryGlass,recess+.035)
    }
    wall.fixture(start,clearL,0,cornice,recess,.26,ashlar,21,1)
    for (let y=lower;y<cornice-.05;y+=story) {
      wall.fixture(clearL,clearR,y-.16,y+.37,recess,-.19,granite,21,1)
      wall.glass(clearL+.055,clearR,y+.41,Math.min(cornice-.08,y+story-.23),libraryGlass,2,recess+.23,.52)
    }
    wall.fixture(clearR,end,0,cornice,recess,.075,ashlar,21,1)
    wall.fixture(start,end,0,.16,recess,.28,sill,21,1)
  }
  wall.fixture(0,w,cornice-.07,h+.08,-.13,.28,ashlar,21,1)
}

export const kuNewLawHall = '법학관신관'

export function kuNewLawWall(wall:Wall) {
  const {width:w,height:h,normal}=wall
  if(normal[0]>.60 && normal[2]<-.72 && Math.abs(w-21.02)<.12) return newLawGateWings(wall)
  const streetSide=normal[2]<-.45
  const stairSide=w>75 && normal[0]>.72 && normal[2]>.58
  const lower=stairSide?h-14.25:h*.27
  const paleStone=new Color('#bcb9af')
  const baseStone=new Color('#9e998e')
  const glass=new Color('#41565b')
  wall.surface(0,w,0,lower,baseStone,0,21,roughStone)
  wall.surface(0,w,lower,h,paleStone,0,21,1)
  if (w<2.05 || h<6) return

  const bays=Math.max(1,Math.round(w/(streetSide ? 2.65 : 3.43)))
  const span=w/bays
  const cornice=h-.35
  const plainEnd=stairSide?w-2*span:w
  if(stairSide) newLawStairCorner(wall,plainEnd)
  const spacing=(cornice-lower)/4
  for (let bay=0;bay<bays-(stairSide?2:0);bay++) {
    const a=bay*span,b=a+span
    const center=(a+b)/2
    const half=Math.min(.57,span*.31) * (streetSide && bay%3===0 ? .76 : 1)
    wall.fixture(a,a+span*.13,lower-.05,h-.39,-.04,streetSide ? .26 : .09,paleStone,21,1)
    for (let floor=0;floor<4;floor++) {
      const sill=lower+.58+floor*spacing
      const head=sill+Math.min(1.40,spacing*.57)
      wall.fixture(center-half-.075,center+half+.075,sill-.13,head+.09,-.026,.055,charcoalTrim)
      wall.glass(center-half,center+half,sill,head,glass,2,.071,.23)
      wall.fixture(center-half-.14,center+half+.14,sill-.19,sill-.047,0,.12,ashlar,21,1)
    }
    if (span>1.66) wall.glass(center-half,center+half,lower*.46,lower*.78,libraryGlass,2,.031,.19)
  }
  wall.fixture(0,plainEnd,lower-.11,lower+.14,0,.18,ashlar,21)
  wall.fixture(0,plainEnd,cornice-.06,h+.024,0,.22,paleStone,21)
}
