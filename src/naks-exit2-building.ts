import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { burgerShop, gamsungCafe, naks1932Stair, naks1932UpperFloor } from './naks-shop-layout'
import { gamsungInterior, gamsungMainFacade, gamsungSideFacade } from './naks-cafe1932'
import { naks1932Stairwell, naks1932SecondFloor } from './naks-1932-upper'

const tint=(hex:string)=>new Color(hex)
const down:Normal=[0,-1,0]
const silver=tint('#b4b7b5'), panel=tint('#949b9b'), slate=tint('#373d3e'), steel=tint('#777d79')
const black=tint('#292a27'), glassTint=tint('#888d82'), upperGlass=tint('#4b5556')
const red=tint('#902d34'), doorRed=tint('#782d2e'), wood=tint('#a57a53'), tile=tint('#ddd0ac')
const cream=tint('#e4d7b5'), cinnamon=tint('#9a6b41'), quartz=tint('#c9bfa7')
const counterWood=tint('#613a2b'), warm=tint('#ffdf99'), light=tint('#fff0d4')
const granite=tint('#515049'), vinyl=tint('#ae363b'), leather=tint('#372924')

export function naksRetail1932(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.82 && w>16
  const corner=normal[0]<-.84 && w>9
  if (normal[0]>.84 && normal[2]>.32) {
    naks1932Courtyard(wall,offset)
    return
  }
  const porcelain=tint('#c3c8c9'), terracotta=tint('#b25f38'), ink=tint('#292928')
  if(front && glazing) {
    wall.surface(0,w,5.47,h,porcelain,0,21,.7)
    wall.surface(0,w,gamsungCafe.soffit,naks1932UpperFloor,porcelain,0,21,.7)
    wall.surface(0,w*naks1932Stair.left,0,gamsungCafe.soffit,porcelain,0,21,.7)
    wall.surface(w*naks1932Stair.right,w*gamsungCafe.left,0,gamsungCafe.soffit,porcelain,0,21,.7)
    wall.surface(w*gamsungCafe.right,w,0,gamsungCafe.soffit,porcelain,0,21,.7)
  } else if(corner && glazing) {
    wall.surface(0,w,gamsungCafe.soffit,h,porcelain,0,21,.7)
  } else wall.surface(0,w,0,h,porcelain,0,21,.7)
  wall.panel(.02,w-.03,3.64,3.81,terracotta,.091)
  if(!front || !glazing) wall.glass(.13,w-.14,3.87,5.43,upperGlass,2,.068,.57)
  wall.panel(0,w,h-.22,h,terracotta,.071)
  if(front) {
    const broad=w*.642
    wall.panel(.08,broad,5.45,7.02,ink,.162)
    wall.panel(.068,broad+.05,6.975,7.045,ink,.238)
    wall.panel(.068,broad+.05,5.446,5.517,terracotta,.198)
    for(const u of [.150,.289,.414,.540]) {
      wall.surface(w*u-.012,w*u+.012,5.52,6.97,slate,.174,6)
    }
    wall.naksSign('naks1932SeongMark',offset,w*.085,6.278,.191)
    wall.naksSign('naksSeongyeon1932',offset,w*.239,6.22,.184)
    wall.naksSign('naksSeongyeonPhone',offset,w*.509,6.20,.184)
    wall.naksSign('naksPharmacy1932High',offset,w*.671,6.53,.084)
    wall.naksSign('naksHof1932',offset,w*.825,5.70,.112)
    const shops=[
      [.012,.156,steel,undefined],
      [.161,.344,steel,'naksSeongsin1932'],
      [.351,.518,steel,'naksWell1932'],
      [.526,.603,doorRed,'naksRedSin1932'],
    ] as const
    for(const [l,r,frame,sign] of shops) {
      const lo=w*l,hi=w*r,mid=(lo+hi)*.5
      wall.shopfront(lo,hi,.31,2.87,mid+(r-l)*w*.19,1.02,frame,upperGlass,.108)
      wall.panel(lo,hi,2.89,3.60,porcelain,.145,21)
      if(sign) wall.naksSign(sign,offset,mid,3.245,.161)
      if(sign==='naksSeongsin1932') stripedRealtorAwning(wall,lo,hi)
      else wall.shopAwning(lo,hi,2.91,2.71,.53,red,doorRed)
    }
    pharmacyAndRealtorGlazing(wall,offset)
    wall.panel(w*.531,w*.568,.49,.84,steel,.143,20)
    wall.panel(w*.532,w*.570,.88,2.05,doorRed,.157)
    wall.glass(w*.536,w*.565,.994,1.99,upperGlass,1,.173,.38)
    if(glazing) {
      naks1932Stairwell(wall,offset)
      naks1932SecondFloor(wall,glazing,offset)
      gamsungMainFacade(wall,glazing,offset)
      gamsungInterior(wall,offset)
    }
  } else if(corner) {
    wall.panel(.09,w-.07,5.46,5.69,terracotta,.122)
    wall.naksSign('naksHof1932',offset,w*.36,5.98,.145)
    if(glazing) gamsungSideFacade(wall,glazing,offset)
  } else {
    wall.glass(.16,w-.13,.55,2.87,upperGlass,1,.06,.53)
  }
}

function stripedRealtorAwning(wall:Wall,left:number,right:number) {
  const canvas=tint('#31567a'), pale=tint('#c5d2d5')
  wall.shopAwning(left,right,2.91,2.71,.53,canvas,canvas)
  for(let u=left+.04;u<right-.048;u+=.178) {
    wall.ramp(u,Math.min(u+.082,right),.09,.622,2.915,2.715,pale)
    wall.surface(u,Math.min(u+.082,right),2.621,2.713,pale,.624,6)
  }
}

function pharmacyAndRealtorGlazing(wall:Wall,offset:number) {
  const w=wall.width
  const blue=tint('#245980'), paper=tint('#dddac5'), dark=tint('#485854')
  const warmWhite=tint('#d7dece'), redPaper=tint('#a43f4a')
  wall.panel(w*.165,w*.264,.36,.93,blue,.137,21)
  wall.naksSign('naks1932RealtorGlass',offset,w*.210,1.44,.151)
  wall.naksSign('naks1932RealtorBlue',offset,w*.211,.704,.153)
  for(const u of [.181,.230,.275,.304]) {
    wall.surface(w*u-.111,w*u+.111,1.92,2.16,paper,.149,6)
    wall.surface(w*u-.111,w*u+.111,2.108,2.16,blue,.152,6)
  }

  // Keep the pharmacy threshold and leaf in the photographed position.
  // Shelving here models only what can be seen directly through the display panes.
  const left=w*.360,right=w*.435
  wall.surface(left,right,.67,2.48,dark,.139,6)
  for(const [row,y] of [1.02,1.30,1.58,1.86,2.14,2.39].entries()) {
    wall.surface(left,right,y-.012,y+.009,warmWhite,.145,6)
    for(let u=left+.04,i=0;u<right-.05;u+=.07+(i%4)*.013,i++) {
      const packing=[paper,warmWhite,blue,redPaper][(row*3+i)%4]
      wall.surface(u,u+.043,y+.011,y+.077+(i%3)*.022,packing,.145,6)
    }
  }
  wall.surface(left,right,2.51,2.638,blue,.149,6)
  wall.naksSign('naksPharmacy1932Glass',offset,w*.405,1.88,.168)
  for(const [u,y] of [[.376,1.21],[.423,1.312],[.473,1.76]]) {
    wall.surface(w*u-.053,w*u+.059,y,y+.122,paper,.156,6)
  }
}

function naks1932Courtyard(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const lime=tint('#cecec5'), concrete=tint('#a7a7a0'), roof=tint('#858278')
  const vine=tint('#68675a'), stem=tint('#4b5142'), moss=tint('#5a704a')
  wall.surface(0,w,.08,h,lime,0,20)
  wall.surface(0,w,0,.38,concrete,.057,21)
  wall.panel(0,w,h-.155,h+.028,roof,.081)
  wall.panel(w*.852,w-.08,5.35,6.99,concrete,.148,21)
  wall.naksSign('naks1932SeongSide',offset,w*.840,6.48,.163)
  wall.naksSign('naks1932PharmacySide',offset,w*.576,3.23,.052)
  // Dried climbing stems on the courtyard masonry, behind the street trees.
  for(const path of [
    [[.11,.23],[.15,1.33],[.24,1.95],[.25,3.05],[.34,4.22],[.38,5.44]],
    [[.34,.24],[.32,1.02],[.36,2.10],[.42,2.92],[.45,4.05],[.50,5.53],[.59,6.10]],
    [[.51,.21],[.56,1.13],[.55,1.93],[.65,3.11],[.63,4.38],[.73,5.38],[.75,6.07]],
    [[.67,.28],[.67,1.41],[.77,2.44],[.73,3.47],[.81,4.77],[.83,5.96]],
  ]) {
    for(let i=1;i<path.length;i++) {
      const [a,y]=path[i-1], [b,h]=path[i]
      const u=w*a,v=w*b
      wall.face([[u-.032,y],[u+.028,y],[v+.019,h],[v-.020,h]],.052,stem)
      const spread=i%2===0?.45:-.43
      wall.face([[v-.022,h],[v+.018,h],[v+spread+.016,h+.51],[v+spread-.007,h+.51]],.055,vine)
      if(i%3===0) wall.surface(v+spread-.045,v+spread+.036,h+.45,h+.558,moss,.060,6)
    }
  }
}

export function naksExitTwoBuilding(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if(normal[2]>-.80 || w<17 || !glazing) {
    wall.surface(0,w,0,h,silver,0,21,.67)
    const east=normal[0]>.8
    for(const [lo,hi] of [[5.13,6.26],[7.78,9.34],[11.17,12.74],[14.53,16.38]]) {
      wall.glass(w*(east?.51:.06),w*(east?.96:.71),lo,hi,upperGlass,1,.043,.40)
      wall.surface(0,w,hi+.11,hi+.29,panel,.062,21)
    }
    wall.panel(0,w,h-.29,h,silver,.104,21)
    return
  }

  const {left,right,soffit,stairs,garage}=burgerShop
  wall.surface(0,w,soffit,h,panel,0,21,.63)
  wall.surface(0,w*left,0,soffit,silver,0,21)
  wall.surface(w*right,w*stairs.left,0,soffit,panel,0,21)
  wall.surface(w*stairs.right,w*garage.left,0,soffit,panel,0,21)
  wall.surface(w*garage.right,w,0,soffit,panel,0,21)
  for(const bay of [stairs,garage]) {
    const a=w*bay.left,b=w*bay.right
    wall.surface(a,b,0,bay.floor,panel,0,21)
    wall.surface(a,b,bay.height,soffit,panel,0,21)
    wall.panel(a-.08,a+.06,0,soffit,panel,.113,21)
    wall.entrance(a,b,bay.floor,bay.height,bay.depth,slate,granite)
  }
  const shutter=-garage.depth+.028
  wall.surface(w*garage.left+.08,w*garage.right-.08,.33,2.85,steel,shutter,20)
  for(let y=.45;y<2.85;y+=.112) {
    wall.surface(w*garage.left+.12,w*garage.right-.12,y,y+.012,panel,shutter+.012,6)
  }
  wall.panel(w*stairs.left+.15,w*stairs.right-.09,3.26,3.52,black,.092)
  wall.naksSign('naksPcEntry',offset,w*.767,3.42,.105)

  burgerFront(wall,glazing,offset)
  burgerRoom(wall,offset)
  upperFloors(wall,offset)
}

function upperFloors(wall:Wall,offset:number) {
  const w=wall.width, h=wall.height
  const bays=[[.020,.200],[.273,.655],[.739,.979]]
  const rows=[[4.60,6.14],[7.46,9.21],[10.89,12.89],[14.07,16.14]]
  for(const [level,[sill,head]] of rows.entries()) {
    for(const [index,[l,r]] of bays.entries()) {
      const a=w*l,b=w*r
      wall.surface(a-.058,b+.071,sill-.077,head+.112,slate,.039,6)
      wall.glass(a,b,sill+.05,head-.065,upperGlass,level===3?2:1,.054,.48)
      wall.panel(a-.085,b+.081,sill-.119,sill-.024,steel,.164,21)
      if(level===1 && index<2) {
        const c=index===0?a+.15:a+.12
        wall.panel(c,b+.105,sill-.137,head+.134,silver,.159,21)
        wall.glass(c+.266,b-.171,sill+.044,head-.100,upperGlass,1,.175,.62)
        if(index===1) wall.panel(a+(b-a)*.59-.097,a+(b-a)*.59+.087,sill-.078,head+.07,silver,.199,21)
      }
    }
    // The gray spandrels stop and step at each set of vertical fins.
    for(const [l,r,delta] of [[0,.217,0],[.266,.677,.09],[.729,1,.15]]) {
      const rise=level===3? h-head-.035 : level===2 ? .78 : .40
      wall.panel(w*l,w*r,head+delta,head+delta+rise-(level===3?delta:0),level<2?silver:panel,.207,21)
    }
    for(const [u,width] of [[.213,.19],[.234,.13],[.253,.17],[.672,.22],[.698,.15],[.720,.19]]) {
      wall.panel(w*u-width*.5,w*u+width*.5,sill-.071,head+.391,level<2?silver:panel,.238,21)
    }
  }
  // Raised clinic letters and the PC venue's window decals sit on their own planes.
  wall.panel(w*.266,w*.678,6.57,7.25,black,.253)
  wall.surface(w*.276,w*.671,6.604,6.629,warm,.255,6)
  wall.surface(w*.276,w*.671,7.185,7.213,warm,.255,6)
  wall.naksSign('naksEyeClinic',offset,w*.472,6.91,.264)
  wall.naksSign('naksOptical1934',offset,w*.858,6.96,.227)
  wall.panel(w*.280,w*.655,9.34,10.39,slate,.145)
  wall.naksSign('naksLloyd1934',offset,w*.408,9.65,.186)
  wall.naksSign('naksPcArena',offset,w*.423,10.17,.176)
  wall.panel(w*.739,w*.977,9.44,10.86,panel,.203,21)
  wall.naksSign('naksEll1934',offset,w*.857,10.39,.217)
  for(const u of [.112,.440,.850]) wall.naksSign('naksPcWindow',offset,w*u,11.92,.079)
  wall.naksSign('naksPcStar',offset,w*.600,11.87,.079)
  wall.panel(w*.396,w,h-2.06,h,silver,.25,21)
  wall.fixture(w*.655,w*.685,4.47,4.94,.025,.22,silver)
  wall.disc(w*.671,4.701,.227,.164,slate)
  wall.disc(w*.671,4.701,.233,.052,steel)
}

function burgerFront(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit}=burgerShop
  const a=w*doorLeft,b=w*doorRight
  const l=w*left,r=w*right
  wall.panel(l-.12,w*.700,3.56,4.47,silver,.256,21)
  wall.panel(l+.02,w*.687,3.649,4.371,wood,.277,6)
  for(let y=3.71;y<4.35;y+=.105) wall.surface(l+.02,w*.687,y,y+.011,cinnamon,.279,6)
  wall.panel(l-.085,w*.696,3.476,3.638,red,.324)
  wall.naksSign('naksBurgerBadge',offset,w*.261,4.004,.293)
  wall.naksSign('naksBurger',offset,w*.431,4.004,.296)
  wall.panel(w*.700,w-.04,3.475,4.48,panel,.183,21)
  wall.deck(l,r,floor,-.05,.236,granite,36)
  wall.fixture(l,r,floor-.408,floor-.176,.014,.72,granite)
  wall.fixture(l,r,floor-.23,floor,.019,.39,granite)
  const head=3.10, paneBottom=floor+.08
  for(const [start,end] of [[l,a],[b,r]]) {
    const count=Math.round((end-start)/1.2)
    for(let i=0;i<count;i++) {
      const x=start+(end-start)*i/count
      const next=start+(end-start)*(i+1)/count
      wall.translucentPane(glazing,x+.025,next-.022,paneBottom,head,glassTint,.031)
      wall.fixture(x-.022,x+.025,floor+.01,soffit,-.065,.065,black)
    }
    wall.fixture(start,end,floor,paneBottom,-.054,.061,black)
  }
  wall.translucentPane(glazing,l,r,head,soffit,glassTint,.031)
  for(const x of [a,b,r]) wall.fixture(x-.029,x+.029,floor,soffit,-.063,.08,x===r?black:doorRed)
  wall.fixture(l,r,head-.027,head+.031,-.073,.083,black)
  // Both glazed swing leaves are held open against the recessed doorway jambs.
  for(const x of [a-.032,b+.032]) {
    const hinge=-.045,end=-.858, top=2.99
    wall.side(x,floor+.071,top-.071,end,hinge,1,upperGlass,22,.32)
    wall.side(x+.006,floor+.071,top-.071,end,hinge,-1,upperGlass,22,.32)
    for(const d of [end,hinge]) wall.fixture(x-.029,x+.029,floor,top,d-.022,d+.022,doorRed)
    for(const y of [floor+.045,top-.032]) wall.fixture(x-.029,x+.029,y-.028,y+.028,end,hinge,doorRed)
    wall.fixture(x-.068,x+.068,1.73,2.05,end+.081,end+.105,steel)
  }
  for(const [u,y] of [[.115,2.26],[.169,2.33],[.239,2.28],[.525,2.18],[.615,2.27]]) {
    wall.naksSign('naksBurgerWindow',offset,w*u,y,.049)
  }
}

function burgerRoom(wall:Wall,offset:number) {
  const w=wall.width
  const {left,right,floor,soffit,depth,windowBar,stools,kiosks,tables,counter}=burgerShop
  const l=w*left,r=w*right
  wall.deck(l,r,floor,-depth,.015,granite,6)
  const joints=tint('#44443f')
  for(let u=l+.52;u<r;u+=.52) wall.deck(u-.006,u+.006,floor+.004,-depth,0,joints,6)
  for(let v=-.52;v>-depth;v-=.52) wall.deck(l,r,floor+.004,v-.006,v+.006,joints,6)
  wall.deck(w*.143,w*.354,floor+.009,-8.71,-4.37,tile,6)
  for(let u=w*.143+.49;u<w*.354;u+=.49) wall.deck(u-.007,u+.007,floor+.012,-8.71,-4.37,quartz,6)
  for(let v=-4.86;v>-8.71;v-=.49) wall.deck(w*.143,w*.354,floor+.012,v-.007,v+.007,quartz,6)
  wall.deck(w*.399,w*.489,floor+.013,-1.49,-.12,black,6)
  wall.deck(l,r,soffit,-depth,0,black,6,down)
  wall.side(l+.004,floor,floor+.92,-depth,0,1,wood,20)
  wall.side(l+.006,floor+.92,soffit,-depth,0,1,cinnamon,21)
  wall.side(r-.004,floor,floor+.92,-depth,0,-1,wood,20)
  wall.side(r-.006,floor+.92,soffit,-depth,0,-1,cinnamon,21)
  wall.side(l+.008,floor+.91,floor+.96,-depth,0,1,quartz,6)
  wall.side(r-.008,floor+.91,floor+.96,-depth,0,-1,quartz,6)
  wall.surface(l,r,floor,soffit,cinnamon,-depth,21)
  wall.surface(l,r,floor,floor+.92,wood,-depth+.019,20)

  wall.fixture(w*.143,w*.541,3.267,soffit,-8.98,-3.91,red)
  wall.deck(w*.143,w*.541,3.266,-8.98,-3.91,red,6,down)
  wall.fixture(w*.277,w*.375,3.226,3.269,-6.70,-5.76,cream)
  wall.deck(w*.277,w*.375,3.225,-6.70,-5.76,cream,6,down)
  for(let v=-6.63;v< -5.78;v+=.047) wall.deck(w*.282,w*.366,3.224,v,v+.012,steel,6,down)
  for(const u of [.167,.319,.515]) for(const d of [-8.68,-6.22,-4.22]) {
    wall.deck(w*u-.062,w*u+.062,3.259,d-.060,d+.061,light,14,down)
  }
  for(const u of [.063,.592]) for(const d of [-9.35,-7.35,-5.35,-3.47,-1.69]) {
    wall.round(w*u,d,soffit-.12,soffit-.004,.081,.073,black)
    wall.round(w*u,d,soffit-.125,soffit-.119,.049,.049,light,light,34)
  }
  for(const u of [.082,.200,.315]) {
    wall.fixture(w*u-.106,w*u+.106,3.05,3.26,-.47,-.26,vinyl)
    wall.deck(w*u-.072,w*u+.073,3.048,-.449,-.281,warm,14,down)
  }

  const {left:a,right:b,near,far}=windowBar
  wall.fixture(w*a,w*b,1.818,1.862,-far,-near,quartz)
  for(const u of stools) {
    wall.round(w*u,-.965,floor,1.47,.155,.040,steel)
    wall.round(w*u,-.965,1.439,1.531,.197,.202,vinyl)
  }
  for(const [i,desk] of tables.entries()) {
    const {left,right,near,far}=desk
    const u=w*(left+right)*.5,d=-(near+far)*.5
    wall.fixture(u-.42,u+.42,floor+.72,floor+.758,d-.388,d+.388,quartz)
    wall.round(u,d,floor,floor+.728,.175,.041,steel)
    const chair=left<.15 || left>.55 ? vinyl : leather
    for(const sign of [-1,1]) {
      const seat=d+sign*.53
      wall.fixture(u-.205,u+.205,floor+.433,floor+.496,seat-.182,seat+.181,chair)
      const back=seat+sign*.138
      wall.fixture(u-.206,u+.204,floor+.494,floor+.902,back-.036,back+.036,chair)
      for(const x of [u-.158,u+.158]) for(const v of [seat-.139,seat+.139]) {
        wall.fixture(x-.025,x+.025,floor,floor+.441,v-.023,v+.023,wood)
      }
    }
    if(i%3===2) wall.fixture(u+.16,u+.31,floor+.758,floor+.771,d-.17,d+.048,cream)
  }

  for(const kiosk of kiosks) {
    const l=w*kiosk.left,r=w*kiosk.right
    wall.fixture(l,r,floor+.052,2.62,-kiosk.far,-kiosk.near,silver)
    wall.fixture(l-.023,r+.024,1.75,2.638,-kiosk.far,-kiosk.near+.063,black)
    wall.naksSign('naksBurgerKiosk',offset,(l+r)*.5,2.182,-kiosk.near+.073)
    wall.naksSign('naksBurgerBadge',offset,(l+r)*.5,1.373,-kiosk.near+.011)
  }

  const cl=w*counter.left,cr=w*counter.right, cd=-counter.near
  wall.fixture(cl,cr,floor,1.802,-depth,cd,counterWood)
  for(let y=floor+.19;y<1.72;y+=.183) wall.surface(cl,cr,y,y+.014,wood,cd+.015,6)
  wall.fixture(cl-.034,cr+.036,1.802,1.867,cd-.55,cd+.038,quartz)
  wall.naksSign('naksBurgerBadge',offset,w*.417,1.365,cd+.024)
  wall.surface(cl,cr,2.46,3.183,black,cd-.96,6)
  for(let i=0;i<4;i++) {
    wall.naksSign(i%3===1?'naksBurgerMenuDark':'naksBurgerMenu',offset,cl+.593+i*1.12,2.818,cd-.941)
  }
  wall.surface(cl,cr,1.89,2.48,tint('#91a099'),-depth+.072,20)
  wall.fixture(cl+.10,cr-.18,1.83,1.924,-depth+.09,-depth+.91,steel)
  wall.fixture(cl+.18,cl+1.41,1.94,2.38,-depth+.103,-depth+.41,silver)
  wall.surface(cl+.27,cl+1.35,2.208,2.303,tint('#5f6a64'),-depth+.42,6)
  for(const u of [cl+.43,cl+.79,cl+1.12]) {
    wall.surface(u-.017,u+.016,2.23,2.285,warm,-depth+.424,34)
  }
  wall.fixture(cr-1.21,cr-.19,1.93,2.43,-depth+.137,-depth+.55,black)
  wall.surface(cr-1.13,cr-.27,2.292,2.398,tint('#847168'),-depth+.569,22,.4)
  for(let i=0;i<5;i++) {
    const x=cr-1.105+i*.16
    wall.fixture(x-.024,x+.025,2.058,2.190,-depth+.48,-depth+.584,steel)
  }
  wall.fixture(cl+.36,cl+.82,1.867,2.212,cd-.33,cd-.18,black)
  wall.surface(cl+.391,cl+.785,1.972,2.171,tint('#636b6c'),cd-.173,22,.48)
  for(const x of [cr-.80,cr-.624,cr-.444]) {
    wall.round(x,cd-.25,1.866,2.031,.035,.062,cream)
  }
  for(const u of [.348,.462]) wall.deck(w*u-.64,w*u+.64,3.488,-11.55,-11.30,light,14,down)
  for(const x of [cl-.31,cr]) {
    wall.fixture(x,x+.31,floor,soffit,cd-.75,cd-.12,silver)
    for(let y=floor+.094;y<soffit-.02;y+=.093) {
      const tone=Math.round(y*160)%3===0?quartz:cream
      wall.surface(x+.014,x+.301,y,y+.079,tone,cd-.114,20)
    }
  }
  wall.fixture(w*.161,w*.257,3.12,3.28,-depth,-9.25,black)
  wall.naksSign('naksBurgerPickup',offset,w*.214,2.858,-9.25)
  wall.naksSign('naksBurgerWhopper',offset,w*.589,2.60,-depth+.029)
}
