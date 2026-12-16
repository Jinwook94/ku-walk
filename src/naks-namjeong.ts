import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { phoShop } from './naks-shop-layout'
import { snackShop } from './naks-namjeong-layout'

type Bay = readonly [number,number]
type Opening = readonly [number,number,number,number]

const tile=new Color('#bdafa8'), joint=new Color('#625b59'), dark=new Color('#383735')
const tinted=new Color('#677377'), closedBlind=new Color('#aaa59f'), putty=new Color('#b2aaa1')
const signRail=new Color('#414144'), copper=new Color('#64464a'), black=new Color('#2a2628')
const brass=new Color('#897153'), maroon=new Color('#873a3c'), navy=new Color('#3c6075')
const teal=new Color('#519f9b'), ochre=new Color('#cba43d'), limeGlass=new Color('#809781')
const warmWhite=new Color('#e5dbbf'), concrete=new Color('#766e62'), machine=new Color('#252c32')
const rubber=new Color('#3b3c3d'), lining=new Color('#e0d7c5')
const down:Normal=[0,-1,0]

const levels=[
  {sill:4.27,head:6.04},
  {sill:7.49,head:9.32},
  {sill:10.72,head:12.28},
  {sill:13.73,head:15.32},
] as const
const frontBays:readonly Bay[]=[[.053,.118],[.174,.287],[.372,.671],[.774,.909]]
const roomFloor=6.98, roomCeiling=10.38
const eastWindow:Opening=[.43,3.17,.58,2.64]

function facadeSheet(wall:Wall,holes:readonly Opening[]) {
  const {width,height}=wall
  const divisions=[...new Set([0,width,...holes.flatMap(([left,right])=>[left,right])])].sort((a,b)=>a-b)
  for(let i=1;i<divisions.length;i++) {
    const left=divisions[i-1],right=divisions[i]
    let floor=0
    const band=holes.filter(([a,b])=>left>=a&&right<=b).sort((a,b)=>a[2]-b[2])
    for(const [, ,bottom,top] of band) {
      wall.surface(left,right,floor,bottom,tile,0,23,3)
      floor=top
    }
    wall.surface(left,right,floor,height,tile,0,23,3)
  }
}

function namjeongWindow(wall:Wall,[left,right,sill,head]:Opening,parts:number,
  glass:GeometryBatch | undefined,blinds:readonly number[],lowerRail:boolean) {
  const back=-.112,street=.026,bar=.031
  for(const u of [left,right])wall.fixture(u-bar,u+bar,sill-bar,head+bar,back,street,dark)
  for(const y of [sill,head])wall.fixture(left,right,y-bar,y+bar,back,street,dark)
  if(lowerRail)wall.fixture(left,right,sill+.27,sill+.29,back,street,dark)
  for(let i=0;i<parts;i++) {
    const pane=left+i*(right-left)/parts,next=left+(i+1)*(right-left)/parts
    if(i>0)wall.fixture(pane-.019,pane+.021,sill,head,back,street,dark)
    if(glass) {
      wall.translucentPane(glass,pane+.024,next-.027,sill+.031,head-.035,tinted,back+.019)
    } else {
      wall.surface(pane+.011,next-.015,sill+.025,head-.028,blinds.includes(i)?closedBlind:tinted,back+.052,22,.36)
    }
  }
  wall.fixture(left-.042,right+.041,sill-.079,sill-.046,-.052,.093,joint)
}

function roomBehindGymWindows(wall:Wall) {
  const {width:w}=wall
  wall.deck(w*.035,w*.944,roomFloor,-6.72,0,new Color('#b59e80'),42)
  wall.deck(w*.035,w*.944,roomCeiling,-6.72,0,concrete,6,down)
  wall.surface(w*.035,w*.944,roomFloor,roomCeiling,lining,-6.72,42)
  for(const [u,facing] of [[w*.035,1],[w*.944,-1]]) {
    wall.side(u,roomFloor,roomCeiling,-6.72,0,facing,lining,42)
  }
  const innerWall=wall.segment([w*.944,-.078],[w*.035,-.078])
  for(let i=0;i<=frontBays.length;i++) {
    const l=i===0?w*.035:frontBays[i-1][1]*w,r=i===frontBays.length?w*.944:frontBays[i][0]*w
    innerWall.surface(w*.944-r,w*.944-l,roomFloor,roomCeiling,lining,0,42)
  }
  for(const [l,r] of frontBays) {
    innerWall.surface(w*(.944-r),w*(.944-l),roomFloor,levels[1].sill,lining,0,42)
    innerWall.surface(w*(.944-r),w*(.944-l),levels[1].head,roomCeiling,lining,0,42)
  }
  wall.fixture(w*.038,w*.940,roomCeiling-.254,roomCeiling,-.42,-.04,concrete)
  for(const d of [1.05,3.67,5.86]) {
    wall.fixture(w*.079,w*.911,roomCeiling-.24,roomCeiling-.216,-d-.029,-d+.029,warmWhite,34)
  }
  for(const range of [[.389,.437],[.460,.513],[.775,.812]]) {
    const [left,right]=range.map(f=>w*f)
    for(let x=left;x<right-.016;x+=.043) {
      const bright= Math.floor(x*100)%3===0 ? warmWhite : lining
      wall.fixture(x,x+.032,levels[1].sill+.036,levels[1].head-.022,-.238,-.201,bright,42)
    }
  }
  // Treadmills face the street windows. Their decks and inclined console
  // supports remain visible through the uncovered panes.
  for(const u of [.158,.253,.350,.451,.556,.652,.749,.846]) {
    const x=w*u
    wall.fixture(x-.352,x+.352,roomFloor+.085,roomFloor+.208,-2.52,-.72,machine,42)
    wall.deck(x-.294,x+.294,roomFloor+.212,-2.44,-.92,rubber,42)
    wall.fixture(x-.345,x+.344,roomFloor+.162,roomFloor+.299,-1.15,-.66,machine,42)
    for(const arm of [x-.29,x+.26]) {
      const support=wall.segment([arm,-1.23],[arm,-.72])
      support.face([[.04,roomFloor+.25],[.108,roomFloor+.25],[.48,roomFloor+1.16],[.417,roomFloor+1.18]],0,machine,42)
      wall.fixture(arm-.025,arm+.026,roomFloor+.93,roomFloor+.99,-1.34,-.79,machine,42)
    }
    wall.fixture(x-.245,x+.245,roomFloor+1.026,roomFloor+1.22,-.90,-.723,machine,42)
    wall.ramp(x-.207,x+.207,-.897,-.729,roomFloor+1.078,roomFloor+1.227,rubber)
  }
  for(const u of [.24,.49,.74]) {
    const x=w*u
    for(const at of [x-.43,x+.43])wall.fixture(at-.032,at+.033,roomFloor,roomFloor+2.23,-5.24,-5.17,machine,42)
    wall.fixture(x-.46,x+.46,roomFloor+2.17,roomFloor+2.24,-5.255,-5.151,machine,42)
    wall.fixture(x-.24,x+.24,roomFloor+.43,roomFloor+.54,-4.71,-3.87,rubber,42)
  }
}

function streetShop(wall:Wall,offset:number) {
  const {width:w}=wall
  wall.panel(.06,w*.407,2.87,3.61,black,.168)
  wall.panel(w*.097,w*.305,2.96,3.49,brass,.176)
  wall.panel(w*.103,w*.299,2.98,3.47,black,.193)
  wall.shopAwning(.05,w*.406,2.93,2.66,.59,navy,new Color('#486e86'))
  wall.shopfront(w*.128,w*.395,.25,2.62,w*.264,1.05,copper,tinted,.125)
  wall.panel(w*.128,w*.394,.245,.72,maroon,.18)
  wall.fixture(w*.059,w*.124,.22,2.86,-.061,.24,copper,21)
  wall.naksSign('naksCheongeumdang',offset,w*.202,3.23,.213)
  wall.naksSign('naksCheongeumdangServices',offset,w*.342,3.23,.184)
  wall.naksSign('naksCheongeumdangServices',offset,w*.050,3.23,.184)
  for(const [y,tint,key] of [[5.64,new Color('#8b292f'),'naksJjang1923'],[4.96,new Color('#345d96'),'naksCheongeumdangDisc']] as const) {
    const disc=wall.segment([w*.044,.51],[w*.044,.075])
    disc.disc(.216,y,.007,.231,warmWhite)
    disc.disc(.216,y,.009,.200,tint)
    disc.naksSign(key,offset,.216,y,.017)
    disc.naksSign(key,offset,.216,y,-.013,false,true)
  }
  wall.fixture(w*.306,w*.309,3.59,4.05,-.001,.042,dark)
}

function eastShop(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const [left,right,sill,head]=eastWindow
  wall.fixture(.02,left+.025,.17,3.04,-.094,.12,ochre)
  wall.fixture(right-.018,3.33,.21,2.92,-.084,.12,teal)
  wall.fixture(left,right,.22,sill,-.11,.11,teal)
  wall.fixture(left,right,head,2.84,-.12,.11,teal)
  wall.fixture(.03,3.34,2.86,3.52,-.073,.14,copper,21)
  wall.fixture(1.77,1.818,sill,head,-.061,.123,dark)
  if(glazing)wall.translucentPane(glazing,left,right,sill,head,limeGlass,.08)
  else wall.glass(left,right,sill,head,limeGlass,1,.08,.29)
  wall.naksSign('naksPhoWindow',offset,1.03,1.50,.094)
  wall.naksSign('naksPhoWindow',offset,2.43,1.50,.094)
}

function alleySnackShop(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,s=snackShop,l=w-s.far,r=w-s.near
  const red=new Color('#a93232'), cloth=new Color('#a7474b'), enamel=new Color('#ae484c')
  const steel=new Color('#a09a8b'), tileWhite=new Color('#c9beb3'), oil=new Color('#8e572c')
  const foods=[new Color('#bc8b33'),new Color('#886127'),new Color('#ac4b32'),new Color('#604735')]
  wall.deck(l,r,s.floor,s.back,s.front,steel,20)
  wall.deck(l,r,s.roof,s.back,.31,tileWhite,42,down)
  wall.surface(l,r,s.floor,s.roof,tileWhite,s.back,21)
  wall.fixture(0,w-.04,3.00,3.43,-.018,.136,copper,21)
  const shutter=new Color('#988e78'), recess=w-9.83
  wall.panel(recess,l-.072,.35,2.99,shutter,.076)
  for(let y=.53;y<2.98;y+=.234)wall.surface(recess+.025,l-.10,y,y+.018,joint,.081,6)
  for(const x of [recess-.058,l-.076])wall.fixture(x-.026,x+.027,.33,3.02,-.025,.105,steel)
  wall.shopAwning(l-.04,r+.079,3.02,2.61,1.18,cloth,red)
  for(const x of [l,l+.76,r-.80,r])wall.fixture(x-.021,x+.023,s.floor,s.roof,-.025+s.front,s.front+.029,black)
  wall.fixture(l,r,s.floor,s.floor+.63,s.front-.031,s.front+.023,enamel)
  wall.fixture(l,r,s.floor+.63,s.floor+.703,s.front-.032,s.front+.037,black)
  wall.fixture(l,r,s.roof-.36,s.roof-.28,s.front-.04,s.front+.026,black)
  wall.translucentPane(glazing,l+.043,r-.042,s.floor+.706,s.roof-.36,tinted,s.front)
  wall.side(r,s.floor,s.roof,s.back,0,-1,tileWhite,42)
  wall.side(l,s.floor,s.roof,s.back,0,1,tileWhite,42)
  const end=wall.segment([l,0],[l,s.front])
  end.fixture(0,s.doorIn,s.floor,s.roof,-.028,.031,red)
  end.fixture(s.doorOut,s.front,s.floor,s.roof,-.023,.035,black)
  end.fixture(0,s.front,s.roof-.22,s.roof,-.025,.029,black)
  const streetEnd=wall.segment([r,s.front],[r,0])
  streetEnd.fixture(0,s.front,s.floor,s.floor+.63,-.024,.024,enamel)
  streetEnd.fixture(0,s.front,s.roof-.22,s.roof,-.024,.024,black)
  streetEnd.fixture(.014,.065,s.floor,s.roof,-.025,.028,black)
  streetEnd.fixture(s.front-.05,s.front-.012,s.floor,s.roof,-.02,.026,black)
  streetEnd.fixture(.086,.55,s.roof-.96,s.roof-.243,-.025,.033,enamel)
  streetEnd.naksSign('naksJjangTakeaway',offset,.319,s.roof-.596,.044)
  streetEnd.translucentPane(glazing,.563,s.front-.051,s.floor+.64,s.roof-.24,tinted,.012)
  const leaf=wall.segment([l+.02,s.doorOut],[l-.39,s.doorOut+.018])
  leaf.fixture(.008,leaf.width-.007,s.floor+.025,s.floor+.63,-.023,.022,enamel)
  leaf.translucentPane(glazing,.032,leaf.width-.025,s.floor+.64,s.roof-.25,tinted,.013)
  for(const x of [.013,leaf.width-.018])leaf.fixture(x-.014,x+.017,s.floor,s.roof-.218,-.019,.025,black)
  const {counter}=s,a=w-counter.far,b=w-counter.near
  wall.fixture(a,b,s.floor,s.floor+.88,counter.back,counter.front,red,42)
  wall.fixture(a-.02,b+.02,s.floor+.86,s.floor+.93,counter.back-.07,counter.front+.027,steel,42)
  for(let i=0;i<5;i++) {
    const x=a+.076+i*(b-a-.10)/5
    wall.fixture(x,x+.52,s.floor+.93,s.floor+1.015,-.239,.155,steel,42)
    wall.deck(x+.035,x+.482,s.floor+1.023,-.199,.117,i<2?oil:foods[i-2],42)
    for(let j=0;j<7;j++) {
      const u=x+.071+(j%4)*.098,d=-.156+Math.floor(j/4)*.128
      wall.round(u,d,s.floor+1.023,s.floor+1.071,.036,.032,foods[(i+j)%foods.length],foods[i%foods.length],42)
    }
  }
  wall.translucentPane(glazing,a+.033,b-.043,s.floor+1.013,s.floor+1.39,tinted,counter.front)
  wall.fixture(a,b,s.floor+1.39,s.floor+1.42,counter.front-.02,counter.front+.024,steel,42)
  wall.fixture(l+.16,r-.17,s.floor+1.66,s.floor+1.73,-.88,-.59,steel,42)
  wall.naksSign('naksJjangMenu',offset,l+.89,s.floor+1.67,-.498)
  for(const d of [2.81,3.30]) {
    const x=w-d,y=s.floor+.38
    wall.fixture(x-.172,x+.170,y,y+.057,1.08,1.39,enamel)
    wall.fixture(x-.167,x+.163,y+.13,y+.35,1.068,1.106,enamel)
    for(const u of [x-.14,x+.132])for(const out of [1.11,1.36]) {
      wall.fixture(u-.013,u+.016,s.floor-.16,y,out-.014,out+.016,steel)
    }
  }
  for(const x of [l+.50,l+1.30,l+2.25,l+3.05]) {
    wall.round(x,.32,s.roof-.16,s.roof-.086,.052,.047,warmWhite,warmWhite,34)
  }
}

export function namjeongFacade(wall:Wall,front:boolean,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const east=wall.normal[0]>.8&&w>7
  const west=wall.normal[0]<-.8&&w>7
  const windows=levels.flatMap(({sill,head},level)=>{
    const bays=front?frontBays:east?[[.09,.315],[.42,.56],[.67,.85]] as const
      : west?(level===3?[[.47,.666],[.775,.948]] as const:[[.137,.364],[.476,.674],[.775,.953]] as const)
      : w>6?[[.10,.39],[.53,.82]] as const:[]
    return bays.map(([a,b],index)=>({opening:[a*w,b*w,sill,head] as const,
      parts:front&&index===2?3:!front||index!==0?2:1,level,index}))
  })
  const holes:Opening[]=windows.map(({opening})=>opening)
  if(front&&glazing)holes.push([phoShop.left*w,phoShop.right*w,0,phoShop.soffit])
  if(east&&glazing)holes.push(eastWindow)
  if(west&&glazing)holes.push([w-snackShop.far,w-snackShop.near,0,snackShop.roof])
  facadeSheet(wall,holes)
  for(const {opening,parts,level,index} of windows) {
    const shade=level>=2?[0,1,2]:level===0?[0,index===2?1:2]:[]
    namjeongWindow(wall,opening,parts,front&&level===1?glazing:undefined,shade,index!==2||!front)
  }
  wall.fixture(.02,w-.02,wall.height-.09,wall.height,-.02,.055,putty)
  if(front) {
    streetShop(wall,offset)
    wall.fixture(w*.325,w*.762,10.01,10.12,.017,.182,signRail)
    wall.naksSign('naksMoaFitness',offset,w*.568,10.15,.200)
    if(glazing)roomBehindGymWindows(wall)
  } else if(east) eastShop(wall,offset,glazing)
  else if(west&&glazing)alleySnackShop(wall,offset,glazing)
}
