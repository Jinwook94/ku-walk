import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { acropolisRoom, naks1932Hall, naks1932Stair, naks1932UpperCeiling, naks1932UpperFloor, seongyeonRoom } from './naks-shop-layout'

const tint=(hex:string)=>new Color(hex)
const down:Normal=[0,-1,0]
const interior=42, granite=tint('#a19b91'), mortar=tint('#766e64'), concrete=tint('#c0bdb1')
const warmWhite=tint('#d6cdb8'), white=tint('#eae3d8'), smoke=tint('#687a78'), nickel=tint('#89918b')
const black=tint('#2a2927'), slate=tint('#474440'), orange=tint('#c67436')
const wood=tint('#a67444'), honey=tint('#ba8850'), mahogany=tint('#694235'), notes=tint('#e1d0ae')
const yellow=tint('#f9dc9b'), tile=tint('#95877a'), brick=tint('#b4a79b')
const mat=tint('#436753'), silver=tint('#b3b5aa')
const floor=naks1932UpperFloor, ceiling=naks1932UpperCeiling

export function naks1932Stairwell(wall:Wall,offset:number) {
  const w=wall.width
  const s=naks1932Stair
  const a=w*s.left,b=w*s.right
  const near=s.start, far=near+s.tread*s.steps
  wall.deck(a,b,s.floor,-near,.13,granite,20)
  wall.fixture(a,b,s.floor-.16,s.floor,-.06,.14,granite)
  wall.deck(a+.17,b-.19,s.floor+.009,-.30,.035,mat,6)
  wall.panel(a-.086,a+.018,s.floor,2.94,slate,.105)
  wall.panel(b-.025,b+.093,s.floor,2.94,slate,.109)
  wall.panel(a-.083,b+.092,2.848,2.954,nickel,.128)
  wall.fixture(a-.071,b+.075,2.959,3.259,-.054,.179,warmWhite)
  wall.naksSign('naksSeongyeonGround',offset,(a+b)*.5,3.122,.192)
  wall.fixture(a-.069,b+.086,3.260,3.636,-.049,.175,black)
  wall.naksSign('naksGolf1932',offset,(a+b)*.5,3.455,.186)
  wall.naksSign('naks1932Address',offset,b+.168,2.64,.157)

  wall.side(b+.009,s.floor,ceiling,-far,.02,-1,concrete,interior)
  wall.side(a-.014,s.floor,ceiling,-far,-.023,1,concrete,interior)
  wall.side(a-.02,floor,4.93,-far,-naks1932Hall.window.far,-1,concrete,interior)
  wall.surface(a,b,s.floor,ceiling,concrete,-naks1932Hall.landing.far,interior)
  for(let i=0;i<s.steps;i++) {
    const run=near+i*s.tread,next=run+s.tread
    const top=s.floor+(i+1)*s.rise
    wall.deck(a,b,top,-next,-run,granite,20)
    wall.surface(a,b,top-s.rise,top,mortar,-run,20)
    wall.deck(a,b,top+.002,-run-.043,-run,slate,6)
    if(i%2===0 && i<12) wall.naksSign('naksHofRiser',offset,(a+b)*.5-.012,top-.101,-run+.007)
    if(i%3===0) wall.round(a+.081,-run-.087,top+.006,top+.838,.023,.023,nickel)
  }
  wall.stairRail(a+.081,-near-.076,-far+.051,s.floor+.993,floor+.855,nickel)

  // A glazed street door pivots into the recess beside the stairs.
  wall.side(b-.059,s.floor+.058,2.62,-.91,-.05,-1,smoke,22,.55)
  for(const y of [s.floor+.023,2.645]) wall.fixture(b-.076,b-.037,y-.022,y+.023,-.925,-.037,nickel)
  for(const d of [-.906,-.053]) wall.fixture(b-.079,b-.033,s.floor,2.675,d-.023,d+.024,nickel)
  wall.fixture(b-.102,b-.074,1.39,1.981,-.823,-.797,black)
  wall.deck(a+.12,b-.13,2.779,-.744,-.16,white,34,down)
}

export function naks1932SecondFloor(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const head=5.47
  const cuts=[.014,.080,.127,.199,.246,.304,.351,.421,.482,.541,.590,.660,.719,.781,.859,.908,.985]
  for(const [i,u] of cuts.entries()) {
    const x=w*u
    wall.fixture(x-.025,x+.025,floor-.03,head+.043,-.040,.081,nickel)
    if(i===cuts.length-1) break
    const next=w*cuts[i+1]
    wall.translucentPane(glazing,x+.026,next-.026,floor+.089,head,smoke,.052,u<.54?.55:u>.718?.37:0)
    if(i%3!==1) wall.fixture(x,next,4.16,4.218,-.038,.084,nickel)
    if(i%5===0) wall.fixture(x+.076,next-.061,4.01,4.156,-.021,.069,nickel)
  }
  wall.surface(0,w,floor-.072,floor+.08,granite,.079,21)
  wall.fixture(0,w,head-.014,head+.067,-.090,.085,nickel)
  for(const u of [.140,.346,.476]) {
    wall.naksSign('naksSeongyeonGlass',offset,w*u,4.83,.088)
  }
  wall.naksSign('naksHofWindows1932',offset,w*.886,4.287,.092)
  hall(wall,offset)
  diningRoom(wall,offset)
  pubRoom(wall,offset)
}

function hall(wall:Wall,offset:number) {
  const w=wall.width
  for(const bay of [naks1932Hall.window,naks1932Hall.passage,naks1932Hall.landing]) {
    wall.deck(w*bay.left,w*bay.right,floor,-bay.far,-bay.near,granite,interior)
    wall.deck(w*bay.left,w*bay.right,ceiling,-bay.far,-bay.near,warmWhite,interior,down)
  }
  const wing=w*naks1932Hall.passage.right
  const h=naks1932Hall
  wall.side(wing-.017,floor,4.93,-h.landing.near,-h.window.far,-1,concrete,interior)
  wall.fixture(wing-.068,wing+.045,4.921,4.971,-h.landing.near,-h.window.far,nickel)
  wall.side(w*h.landing.right-.012,floor,ceiling,-h.landing.far,-h.window.far,-1,concrete,interior)
  wall.surface(w*h.landing.left,w*h.landing.right,floor,ceiling,warmWhite,-h.landing.far,interior)

  // The window landing has two doors, with the orange Chinese restaurant
  // surround on the east and the pub's timber surround opposite.
  const [east,west]=[seongyeonRoom.door,acropolisRoom.door]
  const eastJamb=w*.531,westJamb=w*.720
  door(wall,eastJamb,east.near,east.far,-1,orange)
  door(wall,westJamb,west.near,west.far,1,mahogany)
  wall.fixture(eastJamb+.027,westJamb-.026,5.663,6.284,-.146,-.026,warmWhite)
  wall.naksSign('naksSeongyeonLanding',offset,w*.588,5.973,-.153,false,true)
  wall.naksSign('naksHofLanding',offset,w*.682,5.979,-.151,false,true)
  wall.fixture(eastJamb+.13,eastJamb+.29,6.127,6.259,-.17,-.15,mat)
  wall.round(w*.687,-.466,floor,floor+.232,.092,.136,mahogany)
  wall.leaves(w*.687,-.466,floor+.20,.57,.33)
}

function door(wall:Wall,u:number,near:number,far:number,opens:number,material:Color) {
  const lintel=6.142, throat=.073
  for(const d of [-far,-near]) wall.fixture(u-.081,u+.080,floor,lintel,d-.045,d+.045,material)
  wall.fixture(u-.078,u+.080,lintel-.095,lintel,-far,-near,material)
  const a=Math.min(u,u+opens*.93),b=Math.max(u,u+opens*.93)
  wall.surface(a+.026,b-.025,floor+.061,lintel-.324,smoke,-near-.021,22,.49)
  for(const x of [a,b]) wall.fixture(x-.027,x+.026,floor,lintel-.261,-near-.052,-near+.003,nickel)
  for(const y of [floor+.036,lintel-.285]) wall.fixture(a,b,y-.022,y+.022,-near-.051,-near+.002,nickel)
  const handle=u+opens*.788
  wall.fixture(handle-.016,handle+.016,4.821,5.299,-near-.091,-near-.048,nickel)
  wall.deck(u-throat,u+throat,floor+.006,-far,-near,nickel,20)
}

function diningRoom(wall:Wall,offset:number) {
  const w=wall.width,room=seongyeonRoom
  const l=w*room.left,r=w*room.right
  const {near,far}=room
  wall.deck(l,r,floor,-far,-near,tile,interior)
  for(let d=-.64;d>-far;d-=.61) wall.deck(l,r,floor+.004,d-.004,d+.004,mortar,6)
  for(let u=l+.61;u<r;u+=.61) wall.deck(u-.004,u+.004,floor+.004,-far,-near,mortar,6)
  wall.deck(l,r,ceiling,-far,-near,black,6,down)
  wall.surface(l,r,floor,ceiling,warmWhite,-far,interior)
  wall.side(l+.008,floor,ceiling,-far,-near,1,warmWhite,interior)
  wall.side(r-.006,floor,ceiling,-far,-room.door.far,-1,brick,23,.53)
  wall.side(r-.006,floor,ceiling,-room.door.near,-near,-1,orange,6)
  wall.side(r-.015,4.981,5.72,-6.09,-1.483,-1,mahogany,20)
  for(const d of [-2.13,-3.17,-4.26,-5.46]) {
    wall.side(r-.021,5.22,5.631,d-.14,d+.15,-1,notes,20)
  }
  for(const d of [-1.91,-3.32,-4.74,-5.95,-7.48,-8.85]) {
    for(const y of [4.82,6.22]) wall.side(l+.015,y,y+.022,d-.60,d+.52,1,honey)
    for(const v of [d-.60,d+.52]) wall.side(l+.015,4.82,6.242,v,v+.023,1,honey)
  }
  const bench=room.bench
  wall.fixture(w*bench.left,w*bench.right,floor,floor+.45,-bench.far,-bench.near,black)
  wall.fixture(w*bench.left,w*bench.left+.094,floor+.43,floor+.99,-bench.far,-bench.near,slate)

  const register=room.register
  wall.fixture(w*register.left,w*register.right,floor,4.846,-register.far,-register.near,warmWhite)
  wall.fixture(w*register.left-.021,w*register.right+.022,4.843,4.891,-register.far-.035,-register.near+.024,mahogany)
  wall.fixture(w*.467,w*.497,4.883,5.267,-1.935,-1.808,black)
  wall.surface(w*.47,w*.494,4.959,5.241,smoke,-1.801,22,.62)

  const divider=room.divider
  const shelfLeft=w*divider.left,shelfRight=w*divider.right
  wall.fixture(shelfLeft,shelfRight,floor,4.766,-divider.far,-divider.near,warmWhite)
  for(const y of [4.771,5.270,5.77,6.269]) wall.fixture(shelfLeft,shelfRight,y,y+.056,-divider.far,-divider.near,white)
  for(const x of [shelfLeft,shelfRight-.077]) wall.fixture(x,x+.077,4.77,6.32,-divider.far,-divider.near,warmWhite)
  const bottles=[mat,wood,orange,smoke,mahogany]
  for(let i=0;i<8;i++) {
    const x=shelfLeft+.212+i*.377
    const y=i<4?4.823:5.324
    wall.round(x,-6.47,y,y+.207,.060,.061,bottles[i%5])
    wall.round(x,-6.47,y+.188,y+.253,.030,.026,bottles[i%5])
  }

  const drinks=room.drinks
  const dl=w*drinks.left,dr=w*drinks.right
  wall.fixture(dl,dr,floor,5.729,-drinks.far,-drinks.near,silver)
  wall.naksSign('naksSeongFridge',offset,(dl+dr)*.5,4.968,-drinks.near+.007)

  for(const [i,table] of room.tables.entries()) {
    const d=-(table.near+table.far)*.5
    const u=w*(table.left+table.right)*.5
    const rw=(table.right-table.left)*w*.32
    const surface=floor+.73
    diningTable(wall,u,d,rw,.365,surface,wood)
    if(table.chairs===2) woodenChair(wall,u+.31,d-.04,.15)
    else for(const offset of [-.37,.37]) {
      woodenChair(wall,u+offset,d-.52,-.153)
      woodenChair(wall,u+offset,d+.52,.153)
    }
    const monitor=u+rw*.58
    wall.fixture(monitor-.13,monitor+.126,surface,surface+.067,d-.29,d-.124,black)
    wall.fixture(monitor-.177,monitor+.178,surface+.065,surface+.336,d-.264,d-.19,black)
    wall.naksSign('naksSeongTablet',offset,monitor,surface+.20,d-.184)
    if(i%2===0) {
      wall.round(u-.13,d+.11,surface+.004,surface+.034,.102,.099,white)
      wall.round(u-.13,d+.11,surface+.033,surface+.098,.043,.060,white)
      wall.round(u+.155,d+.08,surface+.004,surface+.034,.067,.068,slate)
      wall.round(u+.155,d+.08,surface+.033,surface+.040,.051,.053,yellow)
    }
  }
  for(const u of [.125,.297,.457]) for(const d of [-.92,-3.29,-5.60,-8.40]) {
    wall.round(w*u,d,6.20,6.422,.069,.076,black)
    wall.round(w*u,d,6.192,6.211,.055,.055,yellow,yellow,34)
  }
}

function pubRoom(wall:Wall,offset:number) {
  const w=wall.width,room=acropolisRoom
  const l=w*room.left,r=w*room.right
  wall.deck(l,r,floor,-room.far,-room.near,wood,interior)
  for(let d=-.20;d>-room.far;d-=.19) wall.deck(l,r,floor+.004,d-.003,d+.003,mahogany,6)
  wall.deck(l,r,6.44,-room.far,-room.near,warmWhite,interior,down)
  wall.surface(l,r,floor,6.44,warmWhite,-room.far,interior)
  wall.side(l+.002,floor,6.44,-room.far,-room.door.far,1,warmWhite,interior)
  wall.side(l+.002,floor,6.44,-room.door.near,-room.near,1,warmWhite,interior)
  wall.side(r-.005,floor,6.44,-room.far,-room.near,-1,warmWhite,interior)
  wall.side(r-.013,floor,4.66,-room.far,-room.near,-1,wood,20)
  for(let d=-.22;d>-room.far;d-=.21) wall.side(r-.018,floor,4.66,d-.005,d+.004,-1,mahogany,6)
  wall.side(r-.021,6.09,6.209,-room.far,-room.near,-1,wood,20)
  wall.naksSign('naksHofLanding',offset,w*.881,5.659,-room.far+.020)
  for(const bench of room.benches) {
    wall.fixture(w*bench.left,w*bench.right,floor,4.325,-bench.far,-bench.near,black)
    wall.fixture(w*bench.right-.11,w*bench.right,4.303,4.824,-bench.far,-bench.near,slate)
  }
  for(const table of room.tables) {
    const x=w*(table.left+table.right)*.5,d=-(table.near+table.far)*.5
    diningTable(wall,x,d,.43,.375,floor+.73,granite)
    woodenChair(wall,x-.744,d,.153)
  }
  const counter=room.counter
  wall.fixture(w*counter.left,w*counter.right,floor,4.842,-counter.far,-counter.near,wood)
  wall.fixture(w*counter.left-.03,w*counter.right+.037,4.84,4.913,-counter.far-.023,-counter.near+.019,granite)
  for(const x of [w*.761,w*.818,w*.868]) {
    wall.fixture(x-.13,x+.13,floor,floor+.22,-9.61,-9.34,tint('#315689'))
  }
  for(const d of [-1.71,-3.85,-6.29,-8.27]) {
    wall.round(w*.865,d,6.347,6.447,.291,.287,wood)
    wall.round(w*.865,d,6.333,6.353,.210,.210,yellow,yellow,34)
  }
}

function diningTable(wall:Wall,u:number,d:number,half:number,depth:number,surface:number,finish:Color) {
  wall.fixture(u-half,u+half,surface-.072,surface,d-depth,d+depth,finish)
  for(const x of [u-half+.048,u+half-.048]) for(const z of [d-depth+.054,d+depth-.054]) {
    wall.fixture(x-.026,x+.025,floor,surface-.064,z-.024,z+.026,black)
  }
  if(finish===wood) for(let z=d-depth+.094;z<d+depth;z+=.085) {
    wall.deck(u-half+.01,u+half-.01,surface+.001,z,z+.008,mahogany,20)
  }
}

function woodenChair(wall:Wall,u:number,d:number,back:number) {
  wall.fixture(u-.191,u+.190,floor+.428,floor+.486,d-.169,d+.169,black)
  for(const x of [u-.16,u+.161]) for(const z of [d-.139,d+.141]) {
    wall.fixture(x-.025,x+.026,floor,floor+.442,z-.027,z+.027,honey)
  }
  for(const x of [u-.182,u+.183]) {
    wall.fixture(x-.014,x+.015,floor+.476,floor+.887,d+back-.023,d+back+.024,honey)
  }
  for(const y of [floor+.511,floor+.652,floor+.796]) {
    wall.fixture(u-.182,u+.183,y,y+.075,d+back-.020,d+back+.020,wood)
  }
}
