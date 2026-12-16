import { Color } from 'three'
import type { Wall } from './gwanak-facades'

const stone=new Color('#464c4b')
const joint=new Color('#363f40')
const glass=new Color('#426d76')
const cylinder=new Color('#5b8b92')
const darkGlass=new Color('#314748')
const sage=new Color('#a4ae9b')
const accent=new Color('#72999b')
const trim=new Color('#798582')
const steel=new Color('#909891')
const stairs=new Color('#8e8b80')
const cream=new Color('#d6d9cd')

export function seongeunBuilding(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.78 && w>7
  wall.surface(0,w,0,h,stone,0,21,.57)
  if(!front) {
    seongeunSide(wall)
    return
  }

  const mainLeft=w*.153, mainRight=w*.967
  wall.surface(mainLeft,mainRight,3.78,h-.50,glass,.101,22,2.91)
  wall.curvedGlass(w*.082,w*.080,3.22,h-.07,cylinder,16,2.88)
  wall.panel(0,w*.163,3.175,3.83,trim,.209,21)
  wall.panel(mainRight,w,3.72,h-.19,joint,.121)
  wall.panel(mainLeft,mainRight,h-.53,h-.34,trim,.139)

  // Opaque panes and vents interrupt the blue-green glazing above the optical shop.
  for(const [y,high,panes] of [
    [7.12,8.76,[0,1,2,3,6,7,8]],
    [8.76,10.82,[0,1,6,7,8]],
    [15.03,15.76,[1,2,3,4,5,6,7]],
    [19.02,20.16,[4,6]],
    [21.97,23.05,[0,1,3,6]],
  ] as const) {
    const width=(mainRight-mainLeft)/9
    for(const pane of panes) {
      const l=mainLeft+pane*width
      wall.surface(l+.009,l+width-.011,y,high,y<11?sage:accent,.114,21,.72)
    }
  }
  for(let i=0;i<=9;i++) {
    const x=mainLeft+(mainRight-mainLeft)*i/9
    wall.surface(x-.017,x+.017,3.78,h-.37,joint,.136,6)
  }
  for(const y of [4.42,5.39,6.91,7.12,8.76,10.82,11.72,12.48,13.32,14.22,15.03,15.76,17.52,19.02,20.16,21.97,23.05,24.22]) {
    wall.surface(mainLeft,mainRight,y-.019,y+.019,joint,.140,6)
  }

  for(const [l,r,y] of [[.183,.557,11.67],[.566,.947,11.66],[.183,.557,12.51],[.566,.947,12.52]]) {
    wall.panel(w*l,w*r,y-.256,y+.256,joint,.242)
    wall.surface(w*l,w*r,y-.203,y-.162,trim,.253,6)
  }
  wall.naksSign('naksSeongeunDental',offset,w*.754,12.57,.268)
  wall.naksSign('naksSeongeunPediatrics',offset,w*.753,11.72,.268)
  wall.naksSign('naksSeongeunHan',offset,w*.355,12.57,.268)
  wall.naksSign('naksSeongeunStudy',offset,w*.364,11.73,.268)
  wall.naksSign('naksSeongeunOptical',offset,w*.601,7.07,.200)
  wall.naksSign('naksSeongeunEyewear',offset,w*.424,5.85,.167)
  wall.naksSign('naksSeongeunEyewear',offset,w*.719,5.53,.167)

  upperDetail(wall)
  pharmacyEntry(wall,offset)
}

function upperDetail(wall:Wall) {
  const {width:w,height:h}=wall
  const center=w*.535, radius=w*.121, rise=1.01, base=h-.16
  const cap=(u:number)=>base+Math.sqrt(Math.max(0,1-((u-center)/radius)**2))*rise
  const pieces=12, left=center-radius
  for(let i=0;i<pieces;i++) {
    const l=left+2*radius*i/pieces,r=left+2*radius*(i+1)/pieces
    wall.face([[l,base],[r,base],[r,cap(r)],[l,cap(l)]],.118,cylinder,22,2.86)
    wall.face([[l,cap(l)-.047],[r,cap(r)-.047],[r,cap(r)+.016],[l,cap(l)+.016]],.132,joint)
  }
  for(const x of [center-radius*.56,center,center+radius*.56]) {
    wall.surface(x-.017,x+.018,base,cap(x)-.021,joint,.143,6)
  }
  wall.surface(left+.42,center+radius-.42,base+.42,base+.454,joint,.147,6)

  // Exposed steel lattice on the outer edge of the curtain wall.
  const a=w*.969,b=w*.998
  for(const u of [a,b]) wall.fixture(u-.030,u+.030,4.72,h+.06,.117,.34,steel)
  for(let y=4.74;y<h-.13;y+=.62) {
    wall.fixture(a,b,y,y+.030,.139,.319,steel)
    wall.face([[a,y+.055],[a+.039,y+.055],[b,y+.581],[b-.039,y+.581]],.335,steel)
  }
}

function pharmacyEntry(wall:Wall,offset:number) {
  const w=wall.width
  const left=w*.175,right=w*.740,landing=.85
  wall.surface(w*.143,w*.982,0,3.72,stone,.034,21)
  wall.panel(left-.065,right+.066,landing,3.15,joint,.153)
  wall.shopfront(left,right,landing,3.16,w*.486,1.52,trim,darkGlass,.176)
  wall.surface(w*.763,w*.969,1.10,3.22,glass,.141,22,2.04)
  wall.panel(w*.746,w*.981,.10,1.098,trim,.202,21)
  wall.panel(w*.159,w*.995,3.17,3.67,darkGlass,.217)
  wall.naksSign('naksNaksPharmacy',offset,w*.610,3.44,.235)
  for(let i=0;i<5;i++) {
    const low=landing*i/5, high=landing*(i+1)/5
    const front=1.65-i*.281
    wall.fixture(left-.085,right+.085,low,high,.13,front,stairs,20)
    wall.surface(left-.08,right+.08,high-.033,high-.008,trim,front+.008,6)
  }
  wall.fixture(left-.094,right+.096,landing-.055,landing,.13,.53,stairs,20)
  for(const x of [left-.074,right+.077]) {
    wall.stairRail(x,.47,1.64,1.74,.92,steel)
    for(let i=0;i<4;i++) {
      const d=.47+i*.388
      wall.round(x,d,landing-i*.227,1.73-i*.258,.022,.023,steel)
    }
  }

  const post=w*.955
  for(let i=0;i<5;i++) {
    const y=4.52+i*.415
    wall.panel(post-.23,post+.22,y-.150,y+.158,cream,.368)
    if(i===0) wall.naksSign('naksSeongeunDirectoryTop',offset,post,y,.381)
    else if(i===4) wall.naksSign('naksSeongeunDirectoryOptical',offset,post,y,.381)
    else wall.surface(post-.16,post+.162,y-.022,y+.018,frameForDirectory,.374,6)
  }
}

const frameForDirectory=new Color('#626967')

function seongeunSide(wall:Wall) {
  const {width:w,height:h}=wall
  const stride=(h-3.68)/7
  wall.surface(w*.10,w*.249,3.66,h-.50,trim,.039,21,.55)
  for(let floor=0;floor<7;floor++) {
    const y=4.08+floor*stride
    wall.surface(.04,w-.03,y-.085,y-.058,joint,.052,6)
    for(const [left,right] of [[.256,.482],[.538,.706],[.771,.901]]) {
      wall.glass(w*left,w*right,y+.27,y+stride-.67,darkGlass,floor%3===1?2:1,.070,1.72)
      wall.panel(w*left-.055,w*right+.053,y+.17,y+.24,trim,.104)
    }
  }
}
