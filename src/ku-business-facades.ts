import { businessBridgeDoor, businessY } from './ku-business-route'
import { businessCanopyPiers, businessEntry, mainHallCourtPoint } from './ku-business-court-layout'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { poscoWestDoor, poscoWestPortal } from './ku-posco-west-layout'
import { kuSidewalkPavers } from './ku-street-materials'

export const kuStoneHall = 'LG-POSCO경영관'
export const kuBusinessMainHall = '경영본관'

const granite = new Color('#aba9a1')
const ashlar = new Color('#cbc9be')
const roughCorner = new Color('#a19e93')
const stoneCourses = ['#9f9b90','#aaa69b','#b3afa3'].map(tint=>new Color(tint))
const reveal = new Color('#79796f')
const darkGlass = new Color('#25333a')
const soffit = new Color('#8e9592')
const shadedGlass = new Color('#426b67')
const mullion = new Color('#606963')

function arch(wall:Wall,center:number,radius:number,spring:number,low:number,top:number,back:number,tint:Color) {
  const segments = 14
  const profile = (index:number) => {
    const angle = Math.PI*(1-index/segments)
    return [center+Math.cos(angle)*radius,spring+Math.sin(angle)*radius] as const
  }
  for (let i=0;i<segments;i++) {
    const [a,ya] = profile(i), [b,yb] = profile(i+1)
    wall.face([[a,ya],[b,yb],[b,top],[a,top]],0,tint,21)
    wall.face([[a,low],[b,low],[b,yb],[a,ya]],back,darkGlass)
  }
}

export function kuPoscoWall(wall:Wall,floors:number) {
  const {width:w,height:h,normal} = wall
  if (w<2.1 || h<8) {
    wall.surface(0,w,0,h,granite,0,21)
    return
  }
  const entryWing = w>65
  const streetWing = normal[0]>.56 && normal[2]>.35
  const ground = Math.min(4.3,h*.23)
  const cornice = h-.59
  const spacing = w/Math.max(1,Math.round((w-.6)/(entryWing ? 4.4 : 3.35)))
  const count = Math.round(w/spacing)
  const archBay = Math.round(count*.70)
  const rowHeight = (cornice-ground)/Math.max(1,floors-1)
  for (let bay=0;bay<count;bay++) {
    const start = bay*spacing, end = (bay+1)*spacing, mid = (start+end)*.5
    const portal = entryWing && bay===archBay
    const half = spacing*(portal ? .45 : streetWing ? .29 : .33)
    const left = mid-half, right = mid+half
    const low = streetWing && !portal ? .78 : .22
    const head = portal ? ground-.08 : ground-.54
    wall.surface(start,left,0,ground,granite,0,21)
    wall.surface(right,end,0,ground,granite,0,21)
    wall.surface(left,right,0,low,ashlar,0,21)
    if (portal) {
      wall.entrance(left,right,low,head-half,1.28,reveal,ashlar)
      arch(wall,mid,half,head-half,low,ground,-1.26,granite)
      wall.fixture(left-.23,left,low,head-half,-.12,.19,ashlar,21)
      wall.fixture(right,right+.23,low,head-half,-.12,.19,ashlar,21)
    } else {
      wall.entrance(left,right,low,head,.72,reveal,ashlar)
      wall.surface(left,right,head,ground,granite,0,21)
      wall.glass(left+.12,right-.12,low+.12,head-.08,darkGlass,2,-.70,.21)
      wall.fixture(left-.12,right+.12,head-.07,head+.12,-.08,.14,ashlar,21)
    }
    for (let row=0;row<floors-1;row++) {
      const y = ground+row*rowHeight
      const head = y+rowHeight*.82, sill = y+rowHeight*.24
      const halfWindow = spacing*(row===floors-2 ? .28 : .25)
      const l = mid-halfWindow, r = mid+halfWindow
      wall.surface(start+.02,end-.02,y,y+rowHeight,ashlar,0,21,1)
      wall.fixture(l-.13,r+.13,sill-.10,head+.12,0,.105,granite,21)
      wall.surface(l,r,sill,head,darkGlass,.112,22,.37)
      wall.fixture(mid-.055,mid+.055,sill,head,.10,.175,ashlar)
      wall.surface(l,r,(sill+head)*.5-.025,(sill+head)*.5+.025,mullion,.129,6)
    }
    const pierEnd = Math.min(end,start+.44)
    wall.fixture(start,pierEnd,ground,cornice,-.03,.13,roughCorner,21)
    for (let course=ground,index=0;course<cornice-.05;course+=.32,index++) {
      wall.fixture(start+.027,pierEnd-.024,course+.018,Math.min(cornice,course+.302),
        .12,.19,stoneCourses[(index+bay)%stoneCourses.length],20)
    }
  }
  wall.fixture(0,w,ground-.05,ground+.26,-.05,.28,ashlar,21)
  wall.fixture(0,w,cornice-.07,h+.12,-.08,.22,ashlar,21)
  const parapetBays = Math.max(1,Math.round(w/2.5))
  for (let i=0;i<parapetBays;i++) {
    const center = (i+.5)*w/parapetBays
    wall.fixture(center-.30,center+.30,h+.12,h+.46,-.11,.13,ashlar,21)
  }
}

const inlayStone=new Color('#c6a765')
const poscoFrame=new Color('#8b9190')
const poscoGlazing=new Color('#536b7c')
const poscoLouver=new Color('#494845')
const poscoLight=new Color('#fff4cb')

function poscoPane(wall:Wall,l:number,r:number,sill:number,head:number,louver:boolean) {
  const depth=-.27
  wall.surface(l,r,sill,head,louver ? darkGlass : poscoGlazing,depth,louver ? 6 : 22,.49)
  const count=louver ? 23 : 4
  for(let j=1;j<count;j++) {
    const y=sill+(head-sill)*j/count
    wall.surface(l,r,y-.024,y+.024,louver ? poscoLouver : poscoFrame,depth+.018,6)
  }
  for(const x of [l,r]) wall.fixture(x-.027,x+.027,sill,head,depth-.015,depth+.039,poscoFrame)
}

// Each light ends in two shallow curves meeting at a point, with a recessed metal frame.
function poscoPairedArch(wall:Wall,mid:number,half:number,sill:number,head:number,louver:boolean) {
  const gap=.094,radius=(half-gap)*.5
  const spring=head-radius*1.26
  for(const side of [-1,1]) {
    const center=mid+side*(gap+radius)
    poscoPane(wall,center-radius,center+radius,sill,spring,louver)
    const profile=(t:number)=>spring+(head-spring)*Math.sqrt(Math.max(0,1-Math.abs(t)))*(1+.18*Math.abs(t))
    for(let i=0;i<12;i++) {
      const a=-1+i/6,b=-1+(i+1)/6
      const x=center+a*radius,u=center+b*radius
      const y=profile(a),z=profile(b)
      wall.face([[x,spring],[u,spring],[u,z],[x,y]],-.269,louver ? poscoLouver : poscoGlazing,louver ? 6 : 22,.49)
      wall.face([[x,y],[u,z],[u,z+.128],[x,y+.128]],.065,ashlar,21,1)
    }
    for(const u of [center-radius,center+radius]) wall.fixture(u-.042,u+.042,sill,spring,-.29,.066,ashlar,21)
  }
  wall.fixture(mid-half-.09,mid+half+.09,sill-.10,sill,-.31,.105,ashlar,21)
}

function poscoCourses(wall:Wall,left:number,right:number,low:number,high:number,depth:number) {
  const rows=Math.max(1,Math.round((high-low)/.335))
  const pitch=(high-low)/rows
  for(let i=0;i<rows;i++) {
    const bottom=low+pitch*i
    for(let x=left-(i%2)*.375;x<right-.025;x+=.75) {
      const a=Math.max(left,x),b=Math.min(x+.75,right)
      if(b-a<.04) continue
      const seed=(i+Math.round((x-left)*4)+3)%3
      wall.fixture(a+.012,b-.012,bottom+.015,bottom+pitch-.014,depth-.06,depth+.022*seed,stoneCourses[seed],21,8)
    }
  }
}

function poscoVestibule(wall:Wall,y:number,sign:number) {
  const {left:l,right:r,depth}=poscoWestPortal
  const lintel=y+3.32
  // The first lounge tread caps the back edge of the angled vestibule.
  wall.entrance(l,r,y-.012,lintel,depth,reveal,ashlar,true)
  wall.fixture(l,r,y+2.84,lintel,-depth,-depth+.06,soffit)
  for(const x of [l,r-.14]) wall.fixture(x,x+.14,y,y+2.84,-depth-.01,-depth+.06,soffit)
  wall.shopfront(l+.14,r-.14,y,y+2.84,poscoWestDoor,1.56,mullion,darkGlass,-depth+.022,true)
  for(const x of [poscoWestDoor-.86,poscoWestDoor+.86]) {
    wall.fixture(x-.017,x+.017,y+.85,y+1.64,-depth+.06,-depth+.145,poscoFrame)
  }
  for(let i=0;i<7;i++) {
    const d=-.12-i*.39
    wall.fixture(l,r,lintel-.11,lintel-.045,d-.065,d,soffit)
  }
  for(const x of [l+.44,r-.44]) wall.fixture(x-.076,x+.076,lintel-.137,lintel-.11,-.66,-.52,poscoLight)
  wall.fixture(l-.26,r+.26,lintel-.018,lintel+.39,-.12,.235,ashlar,21)
  wall.signFace(sign,3.22,.22,poscoWestDoor,lintel+.19,.244)
  wall.fixture(l-1.02,r+1.02,lintel+.45,lintel+.60,-.21,.34,soffit,21)
  for(const x of [l-.24,r+.01]) wall.fixture(x,x+.23,y-.09,lintel,-.16,.225,ashlar,21)
  for(const x of [l-1.0,r+.26]) {
    wall.fixture(x,x+.74,y-.24,y+.52,-.19,.24,ashlar,21)
    poscoCourses(wall,x,x+.74,y+.52,lintel+.44,.21)
  }
  wall.fixture(poscoWestDoor-.15,poscoWestDoor+.15,y+.008,y+.019,-depth,.028,inlayStone,6)
}

export function kuPoscoWestWall(wall:Wall,base:number,groundLeft:number,groundRight:number,wing:'portal'|'wing'|'tower',sign:number) {
  const {width:w,height:h}=wall
  const trim=ashlar
  const ground=Math.min(groundLeft,groundRight)-base-.43
  const entry=poscoWestPortal
  const openingY=entry.floor-base
  const count=wing==='portal' ? 4 : Math.max(1,Math.round(w/3.2))
  const edges=wing==='portal' ? [0,5.20,8.46,11.64,w] : Array.from({length:count+1},(_,i)=>w*i/count)
  const crown=h-.60
  for(let i=1;i<edges.length;i++) {
    const a=edges[i-1],b=edges[i]
    const hasDoor=wing==='portal' && i===1
    const mid=hasDoor ? poscoWestDoor : (a+b)*.5
    const half=hasDoor ? 1.19 : (b-a)*.324
    const l=mid-half,r=mid+half
    const louver=wing==='portal' && i===count
    wall.surface(a,b,3.15,crown,granite,-.32,21,8)
    if(hasDoor) {
      wall.surface(a,entry.left,ground,3.15,granite,-.08,21,8)
      wall.surface(entry.right,b,ground,3.15,granite,-.08,21,8)
      wall.surface(entry.left,entry.right,openingY+3.32,3.15,granite,-.08,21,8)
      poscoVestibule(wall,openingY,sign)
    } else {
      const sill=Math.max(ground+.69,openingY+1.02)
      wall.surface(a,b,ground,sill,trim,0,21,1)
      wall.surface(a,b,sill,3.15,trim,-.32,21,1)
      wall.fixture(l-.07,r+.07,sill-.105,sill,-.33,.09,trim,21)
      wall.fixture(a,b,2.38,3.15,-.33,.018,trim,21,1)
      for(const x of [l,mid,r]) wall.fixture(x-.102,x+.102,sill,2.38,-.33,.04,trim,21)
      for(const x of [l,mid]) poscoPane(wall,x+.105,x+half-.105,sill,2.38,louver)
    }
    // Two rectangular tiers between the ground windows and the paired pointed arches.
    for(const [bottom,top] of [[3.89,6.65],[9.18,12.01]]) {
      for(const x of [l,mid,r]) wall.fixture(x-.105,x+.105,bottom,top,-.33,.045,trim,21)
      for(const x of [l,mid]) poscoPane(wall,x+.105,x+half-.105,bottom,top,louver)
      wall.fixture(l-.15,r+.15,bottom-.12,bottom,-.33,.088,trim,21)
      wall.fixture(l-.15,r+.15,top,top+.13,-.33,.062,trim,21)
    }
    wall.fixture(a,b,3.15,3.77,-.33,-.035,trim,21,1)
    wall.fixture(a,b,12.14,13.92,-.33,-.035,trim,21,1)
    poscoPairedArch(wall,mid,half,14.04,16.58,louver)
    wall.fixture(mid-.076,mid+.076,14.04,16.21,-.31,.065,trim,21)
    wall.fixture(a,b,16.78,17.72,-.33,-.035,granite,21,8)
    wall.glass(l+.02,r-.02,17.88,18.43,darkGlass,1,-.146,.25)
    wall.fixture(a,b,18.48,crown,-.33,.04,trim,21,1)
    for(const [lo,hi] of [[ground,6.88],[8.84,17.78]]) {
      const x=hasDoor ? a+.49 : a
      wall.fixture(x-.036,x+.53,lo,hi,-.33,.093,granite,21,8)
      if(!hasDoor || lo>ground) poscoCourses(wall,x-.04,x+.53,lo,hi,.153)
      wall.fixture(x-.10,x+.59,hi-.08,hi+.12,-.14,.227,trim,21)
    }
  }
  wall.fixture(0,w,6.77,9.06,-.33,.064,granite,21,8)
  poscoCourses(wall,0,w,7.11,8.65,.125)
  for(const y of [6.76,8.94,17.72,18.48]) wall.fixture(0,w,y,y+.12,-.33,.178,trim,21)
  wall.fixture(w-.32,w,ground,crown,-.33,.11,granite,21,8)
  wall.fixture(0,w,crown,h+.137,-.33,.175,trim,21,1)
  if (wing==='tower') {
    for (const [l,r,extra] of [[.04,3.08,2.55],[3.08,5.53,1.88],[5.53,8.53,2.46]]) {
      wall.fixture(l,r,h-.13,h+extra,-3.81,.075,trim,21,1)
      wall.fixture(l-.06,r+.06,h+extra-.17,h+extra+.13,-3.90,.22,trim,21,1)
      for(let u=l+.55;u<r-.49;u+=.79) {
        wall.glass(u,u+.37,h+.42,h+extra-.47,darkGlass,1,.090,.38)
        wall.fixture(u-.043,u+.413,h+extra-.50,h+extra-.42,.06,.13,granite,21,8)
      }
    }
  }
}

const mainHallStone = new Color('#acaaa3')
const mainHallColumns = new Color('#d0cec5')
const mainHallFascia = new Color('#d7d8d4')
const mainHallSpandrel = new Color('#769da0')
const mainHallGlass = new Color('#649b99')

// The ends of the mapped window walls include path and bridge vertices.
export function kuBusinessMainWallRing(ring: number[]) {
  return ring.filter((_, i) => {
    const at = i - i % 2
    const prev = (at + ring.length - 2) % ring.length
    const next = (at + 2) % ring.length
    const ax = ring[at] - ring[prev], az = ring[at+1] - ring[prev+1]
    const bx = ring[next] - ring[at], bz = ring[next+1] - ring[at+1]
    return Math.abs(ax*bz-az*bx) > Math.hypot(ax,az)*Math.hypot(bx,bz)*.03
  })
}

export function kuBusinessMainWall(wall: Wall, courtyardGround: number, sign:number, bridge?:{center:number;floor:number;rear?:boolean}) {
  const {width, height, normal} = wall
  const longFace = width > 45
  const courtyardFace = longFace && normal[2] > .6
  const fascia = height - .98
  const apron = courtyardFace ? courtyardGround : .22

  const masonry=(l:number,r:number,low:number,high:number)=>wall.surface(l,r,low,high,mainHallStone,-.41,21,8)
  if(bridge) {
    const {center,floor}=bridge
    const l=center-1.34,r=center+1.34
    masonry(0,l,0,height)
    masonry(r,width,0,height)
    const openings=bridge.rear ? [floor+businessY.lower-businessY.upper,floor,floor+businessY.fifth-businessY.upper] : [floor]
    let sill=0
    for(const y of openings){
      if(y>sill)masonry(l,r,sill,y)
      sill=y+businessBridgeDoor.head
    }
    if(height>sill)masonry(l,r,sill,height)
    for(const offset of [-4.25,4.25]) {
      const x=center+offset
      wall.glass(x-.91,x+.91,floor+4.17,floor+6.16,mainHallGlass,2,-.32,.39)
    }
  } else if(courtyardFace) {
    const l=width/2-businessEntry.room,r=width/2+businessEntry.room
    masonry(0,l,0,height)
    masonry(r,width,0,height)
    masonry(l,r,apron+businessEntry.head,height)
  } else masonry(0,width,Math.min(0,apron),height)
  wall.ramp(-.42,width+.42,-.43,1.38,fascia,fascia,mainHallColumns,-1)
  wall.fixture(-.42,width+.42,fascia,height-.16,-.43,1.38,mainHallFascia,21,1)
  wall.fixture(-.55,width+.55,height-.16,height+.04,-.44,1.53,mainHallColumns,21,1)
  if (!longFace) return

  const endPier = courtyardFace ? 5.15 : 3.15
  const count = courtyardFace ? 12 : 11
  const spacing = (width - endPier*2)/count
  const lobbyHead = Math.max(3.1,apron+3.24)
  const windowHeight = (fascia-lobbyHead)/4
  const entranceLeft = width*.5-8.75
  const entranceRight = width*.5+8.75

  wall.fixture(0,endPier,apron,fascia,-.42,.20,mainHallStone,21,8)
  wall.fixture(width-endPier,width,apron,fascia,-.42,.20,mainHallStone,21,8)

  for (let bay=0; bay<count; bay++) {
    const edge = endPier + bay*spacing
    const left = edge + .24, right = edge + spacing - .24
    if(bridge?.rear && left<bridge.center+1.6 && right>bridge.center-1.6)continue
    const pierStart = bay===0 ? edge : edge-.24
    wall.fixture(pierStart,left,lobbyHead,fascia,-.42,.29,mainHallColumns,21,1)
    for (let floor=0; floor<4; floor++) {
      const sill = lobbyHead + floor*windowHeight
      const head = sill + windowHeight
      wall.surface(left,right,sill+.14,sill+.53,mainHallSpandrel,-.275,21,1)
      wall.glass(left,right,sill+.54,head-.22,mainHallGlass,2,-.255,.49)
      if(courtyardFace) {
        wall.fixture(left,right,sill+.08,sill+.18,-.35,-.08,mainHallFascia)
        for(const x of [left+.08,right-.12]) wall.fixture(x,x+.04,sill+.55,head-.22,-.26,-.16,mainHallColumns)
        if((floor+bay*3)%7===0) wall.surface(left+.07,(left+right)/2,head-.79,head-.25,darkGlass,-.226,6)
      }
      wall.fixture(left,right,sill+.49,sill+.55,-.29,-.17,mainHallColumns)
      // The thin aluminum transom visually separates the hopper windows.
      const transom = head-windowHeight*.34
      wall.surface(left,right,transom-.033,transom+.033,mainHallFascia,-.19,6)
      wall.fixture(left,right,head-.22,head+.13,-.41,-.16,mainHallFascia,21,1)
    }
    if (!courtyardFace || right<entranceLeft || left>entranceRight) {
      wall.fixture(pierStart,left,apron,lobbyHead,-.42,.23,mainHallColumns,21,1)
      wall.glass(left,right,apron+.19,lobbyHead-.27,mainHallGlass,2,-.252,.39)
    }
  }

  if (!courtyardFace) return
  const center = width*.5
  const doorHead = apron+2.53
  const canopyFront = 3.05
  const l=center-businessEntry.room,r=center+businessEntry.room
  // The angled entrance meets the lobby tiles at the back of the recess.
  wall.entrance(l,r,apron-.012,apron+businessEntry.head,businessEntry.depth,reveal,ashlar,true)
  wall.shopfront(l+.12,r-.12,apron,apron+2.89,center,2.56,mullion,shadedGlass,-businessEntry.depth+.04,true)
  wall.shopfront(entranceLeft,entranceRight,apron,doorHead,center,businessEntry.half*2,
    mullion,shadedGlass,-.22,true)
  wall.glass(entranceLeft,entranceRight,doorHead,lobbyHead-.24,mainHallGlass,1,-.265,.39)
  for(const x of [l,r-.11]) wall.fixture(x,x+.11,apron,lobbyHead,-.49,-.16,mainHallColumns)
  for(const side of [-1,1]) {
    const x=center+side*1.84
    wall.fixture(x-.024,x+.024,apron+.68,apron+1.65,-.23,-.09,soffit)
    wall.fixture(x-.16,x+.16,apron+1.35,apron+1.43,-.21,-.16,mainHallColumns)
  }
  wall.ramp(entranceLeft,entranceRight,-.34,canopyFront,lobbyHead+.04,lobbyHead-.17,mainHallGlass)
  wall.ramp(entranceLeft,entranceRight,-.34,canopyFront,lobbyHead+.025,lobbyHead-.186,mainHallGlass,-1)
  for(let i=0;i<=12;i++) {
    const u=entranceLeft+(entranceRight-entranceLeft)*i/12
    wall.ramp(u-.04,u+.04,-.33,canopyFront,lobbyHead+.069,lobbyHead-.141,mullion)
    wall.ramp(u-.04,u+.04,-.33,canopyFront,lobbyHead-.015,lobbyHead-.225,mullion,-1)
  }
  for(const offset of businessCanopyPiers) {
    const u=center+offset
    wall.fixture(u-.21,u+.21,apron-.62,lobbyHead-.10,2.54,3,mainHallColumns,21,1)
    wall.fixture(u-.23,u+.23,apron-.26,apron+.22,2.52,3.02,mainHallStone,21,1)
  }
  wall.fixture(entranceLeft-.17,entranceRight+.17,lobbyHead-.43,lobbyHead+.20,2.87,3.16,mainHallFascia,21,1)
  wall.fixture(entranceLeft-.31,entranceRight+.31,lobbyHead+.18,lobbyHead+.31,2.83,3.28,mainHallColumns,21)
  for(let i=-8;i<=8;i++) {
    const u=center+i*1.02
    wall.fixture(u-.009,u+.009,lobbyHead-.43,lobbyHead+.18,3.16,3.172,mainHallStone)
    if(Math.abs(i)>1) wall.disc(u,lobbyHead-.24,3.18,.046,soffit)
  }
  wall.signFace(sign,2.42,.37,center,lobbyHead-.13,3.187)
  wall.fixture(center-4.8,center+1.54,height-.05,height+2.49,-8.6,-2.85,mainHallFascia,21,1)
  wall.fixture(center-4.9,center+1.64,height+2.47,height+2.61,-8.72,-2.71,soffit)
  for(let i=0;i<8;i++) {
    const u=center-18.02+i*1.86
    wall.fixture(u,u+.062,height,height+1.7,-1.76,-1.69,soffit)
  }
  for(const y of [.12,.84,1.67]) wall.fixture(center-18.02,center-4.92,height+y,height+y+.055,-1.76,-1.69,soffit)
}


export function kuBusinessMainCourt(pave: (outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const strip = (left:number,right:number,near:number,far:number,lift:number,tint:Color,kind=kuSidewalkPavers) =>
    pave([mainHallCourtPoint(left,near),mainHallCourtPoint(right,near),
      mainHallCourtPoint(right,far),mainHallCourtPoint(left,far)],lift,tint,kind)
  // Scattered ochre squares set into the red pavers across the garden path.
  const ochre=new Color('#e7bb76')
  for(let row=0;row<6;row++) for(let col=-9;col<=9;col++) {
    if((row*11+col*col+col*3)%7<3) continue
    const x=col*.91+(row%2)*.43,d=55.8+row*.88
    strip(x,x+.19,d,d+.19,.235,ochre,0)
  }
  strip(-8.3,8.3,.19,3.25,.19,ashlar)
  strip(-2.36,2.36,3.25,55.3,.19,mainHallStone)
  // Keep the marked through-path and both perimeter paths clear of the lawns.
  strip(-2.16,2.16,3.22,55.3,.204,new Color('#b4b0a4'),8)
  const lawn=new Color('#889052'),soil=new Color('#94805f')
  for(const [left,right] of [[-15.8,-2.36],[2.36,17.7]]) {
    strip(left,right,9.1,48.2,.115,lawn,0)
    strip(left,right,48.2,48.43,.18,granite)
    strip(left,right,48.43,50.64,.167,new Color('#a39f96'))
    strip(left,right,50.64,54.48,.103,soil,0)
    for(const u of [left,right-.16]) strip(u,u+.16,9.1,48.2,.18,granite)
  }
  for(let row=0;row<4;row++) {
    for(let col=0;col<8;col++) {
      const a=-2.16+col*.54,d=53.14+row*.54
      strip(a,a+.534,d,d+.534,.213,(row+col)%2 ? granite : reveal,8)
    }
  }
}

// Replace only the mapped central path's surface. Other footways retain their paving.
export function isKuBusinessMainPath(ax:number,az:number,bx:number,bz:number) {
  const near = (x:number,z:number) => Math.hypot(x+84.2,z+43.7)<.16
  const end = (x:number,z:number) => Math.hypot(x+56.8,z+74.2)<.16 || Math.hypot(x+88.9,z+38.4)<.16
  return (near(ax,az) && end(bx,bz)) || (near(bx,bz) && end(ax,az))
}

export const kuBusinessMainPines = [
  [12.3,52.15,8.5],[15.1,52.95,9.6],[16.7,51.68,8.9],
].map(([along,out,height]) => [...mainHallCourtPoint(along,out),height] as const)
