import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { minervaBooths, minervaCeiling, minervaDivider, minervaDoor, minervaEntry, minervaFirst,
  minervaFloor, minervaHalfFloor, minervaLanding, minervaLockers, minervaOpenDesks, minervaPantry,
  minervaRear, minervaSecond, minervaStreetRoom, minervaTopLanding, minervaUpperHall, minervaWallDesks } from './naks-minerva-layout'

const stone=new Color('#98978f'), wash=new Color('#8f918d'), slab=new Color('#a6a39a')
const painted=new Color('#c6c4b9'), crimson=new Color('#7c4e49'), steel=new Color('#94978e')
const graphite=new Color('#41464a'), trim=new Color('#2a3034'), bronze=new Color('#a5834e')
const wood=new Color('#926447'), darkWood=new Color('#704a39'), pale=new Color('#e3e2d6')
const windowGlass=new Color('#a2b7b7'), upholstery=new Color('#393a3a'), paper=new Color('#fcf3db')
const blueLight=new Color('#586b93')
const interior=42, down:Normal=[0,-1,0]

export function minervaAlley(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,left=w-minervaEntry.far,right=w-minervaEntry.near
  wall.surface(0,left,0,minervaEntry.lintel,stone,0,21,.76)
  wall.surface(right,w,0,minervaEntry.lintel,stone,0,21,.76)
  for(const [a,b] of [[0,left],[right,w]])wall.surface(a,b,0,.46,graphite,.018,21,.58)
  wall.surface(left,right,0,minervaEntry.floor,slab,0,21)
  wall.fixture(left-.089,right+.095,2.651,3.175,-.012,.735,stone,21,.76)
  const projecting=wall.segment([right+.06,-.001],[right+.06,.725])
  projecting.naksSign('naksMinervaProjecting',offset,.339,2.914,.009)
  wall.naksSign('naksMinervaProjecting',offset,(left+right)*.5,2.927,.750)
  for(const x of [left+.014,right-.024])wall.fixture(x-.043,x+.043,minervaEntry.floor,2.649,-.089,.025,trim)
  wall.fixture(left,right,2.38,2.648,-.06,.027,trim)
  wall.translucentPane(glazing,left+.05,right-.046,2.41,2.617,windowGlass,.011)
  const leaf=wall.segment([left+.052,-.025],[left+.154,-.901])
  leaf.translucentPane(glazing,.036,leaf.width-.037,minervaEntry.floor+.22,2.351,windowGlass,0)
  for (const x of [.031,leaf.width-.029])leaf.fixture(x-.024,x+.024,minervaEntry.floor,2.39,-.026,.031,trim)
  for (const y of [minervaEntry.floor+.11,2.378])leaf.fixture(0,leaf.width,y-.058,y+.018,-.024,.031,trim)
  leaf.fixture(leaf.width-.14,leaf.width-.105,1.17,1.64,-.050,.057,steel)
  wall.naksSign('naksGwangseongSide',offset,w-1.03,2.51,.035)
  wall.naksSign('naksMinervaAlleySign',offset,w-1.03,1.95,.035)
  wall.naksSign('naksAlleyArrows',offset,w-1.03,1.47,.035)
  wall.naksSign('naksMinervaDirection',offset,w-.52,.99,.036)
}

export function coinStarCorner(wall:Wall,offset:number) {
  wall.panel(.17,1.78,2.53,3.16,graphite,.23,21)
  wall.shopfront(.258,1.67,.18,2.55,.935,1.04,trim,new Color('#505b67'),.107)
  wall.naksSign('naksCoinStarEntry',offset,1.04,2.875,.254)
  for(const x of [.295,1.62])wall.panel(x-.027,x+.027,.20,2.47,crimson,.158)
  wall.naksSign('naksCoinStarDoor',offset,.967,1.56,.177)
}

function stairFlight(wall:Wall,start:number,step:number,steps:number,startY:number,endY:number,offset:number) {
  const left=.045,right=wall.width-.043
  for(let i=0;i<steps;i++) {
    const a=start+i*step,b=a+step,y=startY+(i+1)*(endY-startY)/steps
    wall.deck(left,right,y,Math.min(-a,-b),Math.max(-a,-b),wash,20)
    wall.fixture(left,right,y-(endY-startY)/steps,y,-a-.014,-a+.012,stone,interior)
    wall.deck(left,right,y+.009,-a-.027,-a+.012,bronze,interior)
    if(i%3===0)wall.naksSign('naksMinervaRiser',offset,wall.width*.5,y-.080,-a+(step>0?.017:-.018),false,step<0)
  }
  const outer=.052
  wall.stairRail(outer,-start-.023,-start-step*steps,startY+.891,endY+.891,steel)
  for(let i=0;i<=steps;i+=2) {
    const y=startY+i*(endY-startY)/steps,d=-start-i*step
    wall.fixture(outer-.016,outer+.017,y,y+.905,d-.016,d+.017,steel,interior)
  }
}

function minervaStairs(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {near,far,left,right}=minervaFirst
  const first=wall.segment([0,-near],[0,-far])
  const second=wall.segment([0,-minervaSecond.near],[0,-minervaSecond.far])
  stairFlight(first,left,minervaFirst.tread,minervaFirst.steps,minervaEntry.floor,minervaHalfFloor,offset)
  stairFlight(second,minervaSecond.right,-minervaSecond.tread,minervaSecond.steps,minervaHalfFloor,minervaFloor,offset)
  wall.deck(0,minervaEntry.right,minervaEntry.floor,-far,-near,slab,20)
  wall.deck(minervaLanding.left,minervaLanding.right,minervaHalfFloor,-minervaLanding.far,-minervaLanding.near,slab,20)
  for (const a of [{...minervaTopLanding,far:minervaUpperHall.near},{...minervaUpperHall,far:minervaRear.near}]) {
    wall.deck(a.left,a.right,minervaFloor,-a.far,-a.near,slab,20)
  }
  const upperSide=minervaSecond.near
  for(const [a,b,depth] of [[0,minervaLanding.right,near],[0,minervaLanding.right,minervaSecond.far]]) {
    wall.fixture(a,b,minervaEntry.floor,minervaFloor+.07,-depth-.025,-depth+.024,painted,interior)
  }
  for(const [a,b,y,d] of [[0,minervaFirst.right,minervaEntry.floor,near],
    [minervaLanding.left,minervaLanding.right,minervaHalfFloor,minervaSecond.far],
    [0,minervaSecond.right,minervaHalfFloor,upperSide]]) {
    wall.fixture(a,b,y,y+.16,-d-.034,-d+.038,crimson,interior)
  }
  wall.fixture(minervaLanding.right-.035,minervaLanding.right+.031,minervaHalfFloor,minervaCeiling,
    -minervaLanding.far,-minervaLanding.near,painted,interior)
  wall.fixture(0,.037,minervaHalfFloor,minervaCeiling,-minervaUpperHall.far,-minervaSecond.near,painted,interior)
  wall.fixture(minervaUpperHall.right,minervaUpperHall.right+.055,minervaFloor,minervaCeiling,
    -minervaUpperHall.far,-minervaUpperHall.near,painted,interior)
  wall.fixture(minervaFirst.left,minervaFirst.right,minervaEntry.floor,minervaFloor-.08,-minervaSecond.near+.01,-far+.019,painted,interior)
  wall.deck(0,minervaLanding.right,minervaCeiling,-minervaSecond.far,-near,painted,interior,down)
  wall.ceilingRing(minervaLanding.right-.74,-3.60,minervaCeiling-.025,.105,.104,paper,34)

  const door=minervaDoor,a=door.left,b=door.right,d=-door.near
  wall.fixture(minervaUpperHall.left,a,minervaFloor,minervaCeiling,d-.052,d,trim,interior)
  wall.fixture(b,minervaUpperHall.right,minervaFloor,minervaCeiling,d-.052,d,trim,interior)
  wall.fixture(a,b,minervaFloor+2.18,minervaCeiling,d-.05,d+.015,trim,interior)
  wall.naksSign('naksMinervaUpperDoor',offset,(a+b)*.5,minervaFloor+2.395,d+.024)
  const opened=wall.segment([b-.029,d], [b+.045,d-.87])
  opened.fixture(0,opened.width,minervaFloor,minervaFloor+.12,-.024,.023,trim)
  opened.fixture(0,opened.width,minervaFloor+2.10,minervaFloor+2.18,-.024,.023,trim)
  for(const u of [.022,opened.width-.027])opened.fixture(u-.021,u+.021,minervaFloor,minervaFloor+2.17,-.021,.021,trim)
  opened.translucentPane(glazing,.041,opened.width-.043,minervaFloor+.124,minervaFloor+2.09,windowGlass,0)
  opened.naksSign('naksMinervaDoorMark',offset,opened.width*.50,minervaFloor+1.57,.011)
  wall.fixture(.10,.147,minervaFloor+1.13,minervaFloor+1.37,d-.058,d+.031,graphite)
  wall.surface(.109,.139,minervaFloor+1.15,minervaFloor+1.24,blueLight,d+.032,34)
}

function chair(wall:Wall,u:number,d:number,side:number) {
  wall.fixture(u-.206,u+.206,minervaFloor+.41,minervaFloor+.49,d-.194,d+.198,upholstery,interior)
  wall.fixture(u+side*.186-.052,u+side*.186+.052,minervaFloor+.45,minervaFloor+.954,d-.194,d+.194,graphite,interior)
  wall.round(u,d,minervaFloor+.055,minervaFloor+.432,.042,.051,trim,trim,interior)
  for(const [a,b] of [[-.205,.025],[.025,-.213],[.208,.025],[.00,.210]]) {
    wall.fixture(u+Math.min(0,a)-.024,u+Math.max(0,a)+.024,minervaFloor+.041,minervaFloor+.075,
      d+Math.min(0,b)-.022,d+Math.max(0,b)+.022,trim,interior)
  }
}

function deskLamp(wall:Wall,u:number,d:number) {
  wall.round(u,d,minervaFloor+.767,minervaFloor+.811,.118,.097,bronze,bronze,interior)
  wall.round(u,d,minervaFloor+.810,minervaFloor+1.038,.018,.018,bronze,bronze,interior)
  wall.fixture(u-.130,u+.130,minervaFloor+1.010,minervaFloor+1.103,d-.081,d+.082,pale,34)
}

function boothRows(wall:Wall) {
  for(const desk of [...minervaBooths,...minervaWallDesks]) {
    const {left,right,near,far,side}=desk,d=-(near+far)*.5
    const rear=side>0?left:right,back=side>0?right:left
    wall.fixture(rear-.038,rear+.038,minervaFloor,minervaFloor+1.67,-far,-near,painted,interior)
    for(const edge of [-far,-near])wall.fixture(left,right,minervaFloor+.062,minervaFloor+1.66,edge-.031,edge+.034,painted,interior)
    wall.fixture(Math.min(rear,back-side*.20),Math.max(rear,back-side*.20),minervaFloor+.717,minervaFloor+.768,-far+.038,-near-.043,wood,interior)
    chair(wall,back-side*.106,d,side)
    deskLamp(wall,rear+side*.132,d-.30)
  }
  for(const {left,right,near,far} of minervaOpenDesks) {
    wall.fixture(left,right,minervaFloor+.717,minervaFloor+.770,-far,-near,wood,interior)
    wall.fixture(left,right,minervaFloor+.777,minervaFloor+1.15,-far-.021,-far+.019,windowGlass,interior)
    wall.surface(left,right,minervaFloor+.819,minervaFloor+.841,paper,-far+.025,34)
    for(const u of [left+.087,right-.087])wall.fixture(u-.025,u+.025,minervaFloor,minervaFloor+.733,-far+.10,-far+.17,trim,interior)
    for(const u of [left+.20,right-.17])deskLamp(wall,u,-far+.113)
    const u=(left+right)*.50,d=-near+.212
    wall.fixture(u-.212,u+.212,minervaFloor+.42,minervaFloor+.49,d-.18,d+.178,upholstery,interior)
    wall.fixture(u-.212,u+.212,minervaFloor+.46,minervaFloor+.92,d+.166,d+.215,graphite,interior)
    wall.round(u,d,minervaFloor+.045,minervaFloor+.442,.034,.045,trim,trim,interior)
  }
}

function studyFloor(wall:Wall,offset:number) {
  const {left,right,near,far}=minervaRear
  for(const a of [minervaRear,{...minervaStreetRoom,far:minervaRear.near}]) {
    wall.deck(a.left,a.right,minervaFloor,-a.far,-a.near,wash,20)
    wall.deck(a.left,a.right,minervaCeiling,-a.far,-a.near,painted,interior,down)
  }
  wall.surface(left,right,minervaFloor,minervaCeiling,stone,-far,23,.49)
  wall.side(left,minervaFloor,minervaCeiling,-far,-near,1,painted,interior)
  wall.side(right,minervaFloor,minervaCeiling,-far,-minervaStreetRoom.near,-1,painted,interior)
  wall.fixture(minervaDivider.left,minervaDivider.right,minervaFloor,minervaCeiling,
    -minervaDivider.far,-minervaDivider.near,painted,interior)
  wall.surface(minervaStreetRoom.left,right,minervaFloor,4.44,painted,-.158,interior)
  for(const d of [1.59,4.55,7.29,9.74]) {
    const l=d<5.5?minervaStreetRoom.left:left
    wall.fixture(l,right,minervaCeiling-.122,minervaCeiling-.052,-d-.026,-d+.024,trim,interior)
    wall.deck(l,right,minervaCeiling-.126,-d-.028,-d+.029,graphite,interior,down)
    for(let u=l+.71;u<right-.35;u+=2.34) {
      wall.round(u,-d,minervaCeiling-.348,minervaCeiling-.088,.013,.013,trim,trim,interior)
      wall.round(u,-d,minervaCeiling-.510,minervaCeiling-.324,.154,.046,graphite,trim,interior)
      wall.ceilingRing(u,-d,minervaCeiling-.514,.141,.140,paper,34)
    }
  }
  boothRows(wall)
  const {left:ll,right:rr,near:nn,far:ff}=minervaLockers
  for(let d=nn;d<ff-.34;d+=.43)for(let i=0;i<4;i++) {
    const y=minervaFloor+i*.464
    wall.fixture(ll,rr,y+.022,y+.458,-d-.423,-d,graphite,interior)
    wall.fixture(rr-.016,rr+.014,y+.24,y+.353,-d-.335,-d-.267,trim,interior)
  }
  const {left:pk,right:pr,near:pn,far:pf}=minervaPantry
  wall.fixture(pk,pr,minervaFloor,minervaFloor+.945,-pf,-pn,darkWood,interior)
  wall.fixture(pk-.02,pr+.03,minervaFloor+.934,minervaFloor+.994,-pf-.018,-pn+.035,pale,interior)
  wall.fixture(pk+.13,pk+.52,minervaFloor+.989,minervaFloor+1.45,-pf+.080,-pn-.105,trim,interior)
  wall.surface(pk+.224,pk+.399,minervaFloor+1.248,minervaFloor+1.373,new Color('#4562a4'),-pn-.101,34)
  wall.naksSign('naksMinervaUpperDoor',offset,11.3,minervaFloor+2.11,-far+.022)
  for(const [u,d] of [[2.11,6.38],[15.13,5.77],[4.65,8.10]]) {
    wall.round(u,-d,minervaFloor,minervaFloor+.39,.125,.16,new Color('#968b78'))
    wall.leaves(u,-d,minervaFloor+.37,.83,.47)
  }
}

export function minervaInterior(wall:Wall,offset:number,glazing:GeometryBatch) {
  minervaStairs(wall,offset,glazing)
  studyFloor(wall,offset)
}
