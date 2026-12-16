import { Color } from 'three'
import { studentUnionCafeteriaSignIndex } from './anam-signs'
import type { Wall } from './gwanak-facades'
import type { Normal } from './meshes'
import { studentUnionCafeteria as room, studentUnionCafeteriaLabels, studentUnionCafeteriaTables,
  studentUnionServingCounters, studentUnionUpperHall as hall, studentUnionUpperRise,
  studentUnionUpperThreshold as threshold } from './ku-student-union-cafeteria-layout'

const up: Normal = [0,1,0]
const down: Normal = [0,-1,0]
const plaster = new Color('#e6e1d7')
const tiled = new Color('#9d9e95')
const trim = new Color('#77776d')
const black = new Color('#161a19')
const grid = new Color('#6b6b64')
const wood = new Color('#ac9171')
const walnut = new Color('#6a4e43')
const red = new Color('#653735')
const chair = new Color('#646765')
const enamel = new Color('#f0ede3')
const servingTile = new Color('#b8b6ac')
const stainless = new Color('#a7a7a0')
const glass = new Color('#617272')
const light = new Color('#fff1d8')

export function studentUnionCafeteriaMesh(wall:Wall,lowerFloor:number,storefrontCount:number) {
  const floor=lowerFloor+studentUnionUpperRise
  const ceiling=floor+room.ceiling
  const labels=studentUnionCafeteriaSignIndex(storefrontCount)
  for (const box of [room,hall,threshold]) {
    wall.deck(box.left,box.right,floor,-box.far,-box.near,tiled,45)
    wall.deck(box.left,box.right,floor-.18,-box.far,-box.near,trim,6,down)
  }
  wall.deck(hall.left,hall.right,ceiling,-hall.far,-hall.near,plaster,6,down)
  wall.side(hall.left,floor,ceiling,-hall.far,-hall.near,1,plaster,6)
  wall.side(hall.right,floor,ceiling,-hall.far,-hall.near,-1,plaster,6)
  wall.surface(hall.left,threshold.left,floor,ceiling,plaster,-hall.far,6)
  wall.surface(threshold.right,hall.right,floor,ceiling,plaster,-hall.far,6)

  wall.side(room.left,floor,ceiling,-room.far,-room.near,1,plaster,6)
  wall.side(room.right,floor,ceiling,-room.far,-room.near,-1,plaster,6)
  wall.surface(room.left,room.right,floor,ceiling,plaster,-room.near,6)
  cafeteriaEntrance(wall,floor,ceiling,labels)
  cafeteriaCeiling(wall,ceiling)
  cafeteriaServingArea(wall,floor,ceiling)
  for(const table of studentUnionCafeteriaTables) cafeteriaTable(wall,table,floor)
}

function cafeteriaEntrance(wall:Wall,floor:number,ceiling:number,labels:number) {
  const {left,right,far,doorLeft:l,doorRight:r}=room
  const d=-far
  const head=floor+2.34
  wall.fixture(left,l,floor,ceiling,d-.055,d+.055,plaster)
  wall.fixture(r,right,floor,ceiling,d-.055,d+.055,plaster)
  wall.fixture(l,r,head,ceiling,d-.055,d+.055,plaster)
  for(const u of [l,r]) wall.fixture(u-.048,u+.048,floor,head,d-.08,d+.08,trim)
  wall.fixture(l,r,head-.053,head,d-.076,d+.076,trim)
  // The two glazed leaves rest against the inside walls, clear of the public opening.
  for(const u of [l-.075,r+.075]) {
    for(const offset of [.13,.89]) wall.fixture(u-.029,u+.029,floor+.02,head-.06,d+offset-.018,d+offset+.018,trim)
    wall.fixture(u-.029,u+.029,head-.125,head-.06,d+.13,d+.89,trim)
    wall.fixture(u-.029,u+.029,floor+.02,floor+.12,d+.13,d+.89,trim)
    wall.side(u,floor+.12,head-.13,d+.145,d+.84,u<0 ? 1 : -1,glass,22,1.45)
    wall.fixture(u-.05,u+.05,floor+1.0,floor+1.21,d+.72,d+.80,stainless)
  }
  const plates=[
    {u:2.04,y:1.74,face:d-.073},{u:2.04,y:1.56,face:d-.073},{u:2.84,y:1.84,face:d-.132},
  ]
  wall.fixture(2.56,3.12,floor+1.43,floor+2.26,d-.13,d-.072,walnut)
  for(const [i,{u,y,face}] of plates.entries()) {
    const {width,height}=studentUnionCafeteriaLabels[i]
    wall.signFace(labels+i,width,height,u,floor+y,face,false,true)
  }
  wall.fixture(2.68,2.77,floor+.99,floor+1.09,d-.088,d-.072,enamel)
  wall.fixture(2.94,3.05,floor+.99,floor+1.11,d-.088,d-.072,trim)
}

function cafeteriaCeiling(wall:Wall,ceiling:number) {
  const l=room.left+.61,r=room.right-.61,n=room.near+.59,f=room.far-.62
  wall.deck(room.left,room.right,ceiling+.16,-room.far,-room.near,black,6,down)
  wall.deck(room.left,l,ceiling,-room.far,-room.near,plaster,6,down)
  wall.deck(r,room.right,ceiling,-room.far,-room.near,plaster,6,down)
  wall.deck(l,r,ceiling,-n,-room.near,plaster,6,down)
  wall.deck(l,r,ceiling,-room.far,-f,plaster,6,down)
  for(let u=l;u<r;u+=.222) wall.deck(u,u+.027,ceiling,-f,-n,grid,6,down)
  for(let d=n;d<f;d+=.222) wall.deck(l,r,ceiling-.004,-d-.025,-d,grid,6,down)
  for(const [u,d] of [[-6.43,2.91],[.56,4.52],[7.42,6.7]]) {
    wall.deck(u-.49,u+.49,ceiling-.023,-d-.49,-d+.49,enamel,6,down)
    wall.deck(u-.34,u+.34,ceiling-.03,-d-.34,-d+.34,grid,35,down)
  }
  for(const [u,d] of [[-8,2.2],[-5,5.3],[-8.2,7],[1.35,2.57],[5.28,4.28],[8.88,3.1],[2.17,7.47]]) {
    wall.deck(u-.205,u+.205,ceiling-.031,-d-.10,-d+.10,light,14,down)
  }
}

function cafeteriaServingArea(wall:Wall,floor:number,ceiling:number) {
  const counters=studentUnionServingCounters
  for (const [index,{left,right,near,far}] of counters.entries()) {
    wall.fixture(left,right,floor,floor+.89,-far,-near,index===0?servingTile:red, index===0?23:6,2)
    wall.fixture(left-.048,right+.048,floor+.888,floor+.957,-far-.033,-near+.04,enamel,6)
    if(index===0) {
      for(const u of [left+.25,right-.25]) wall.fixture(u-.07,u+.07,floor+.985,floor+1.4,-far+.045,-far+.09,stainless,33)
      wall.surface(left+.25,right-.25,floor+1.36,floor+1.405,stainless,-far+.09,33)
    }
  }
  wall.fixture(-9.85,-1.87,floor+.87,floor+2.38,-1.019,-.96,trim,6)
  wall.fixture(-9.99,-1.78,floor+2.22,ceiling,-1.45,-.97,wood,44)
  wall.surface(-9.8,-1.92,floor+2.196,floor+2.23,light,-.944,14)
  for(const u of [-9.92,-1.92]) wall.fixture(u-.11,u+.10,floor,ceiling,-1.44,-.97,wood,44)
  for(const [l,r] of [[1.95,4.52],[5.38,7.42]] as const) {
    wall.surface(l,r,floor,ceiling,walnut,-1.235,46)
  }
  wall.fixture(4.52,5.38,floor+2.07,ceiling,-1.23,-.92,red)
  wall.fixture(4.52,4.61,floor,floor+2.24,-1.23,-.92,red)
  wall.fixture(5.29,5.38,floor,floor+2.24,-1.23,-.92,red)
  wall.surface(4.61,5.29,floor+.08,floor+2.07,trim,-.94,6)
  wall.glass(7.5,10.38,floor+.22,ceiling-.19,glass,3,-.96,1.63)
  wall.fixture(7.51,10.38,floor+.71,floor+.757,-1.018,-.932,trim)
}

function cafeteriaTable(wall:Wall,{center,depth,width}:{center:number;depth:number;width:number},floor:number) {
  const left=center-width*.5,right=center+width*.5
  wall.fixture(left,right,floor+.719,floor+.76,-depth-.416,-depth+.416,wood)
  wall.fixture(left,right,floor+.750,floor+.767,-depth-.417,-depth+.417,enamel)
  for(const u of [left+.17,right-.17]) {
    for(const d of [depth-.30,depth+.30]) wall.fixture(u-.024,u+.024,floor,floor+.73,-d-.024,-d+.024,wood)
  }
  for(const side of [-1,1]) {
    const d=depth+side*.58
    for(const u of [center-width*.31,center,center+width*.31]) {
      wall.fixture(u-.185,u+.185,floor+.433,floor+.48,-d-.145,-d+.145,chair)
      const back=d+side*.135
      wall.fixture(u-.177,u+.177,floor+.66,floor+.775,-back-.029,-back+.029,wood)
      for(const x of [u-.151,u+.151]) {
        for(const z of [d-.111,d+.111]) wall.fixture(x-.018,x+.018,floor,floor+.445,-z-.017,-z+.017,wood)
        wall.fixture(x-.018,x+.018,floor+.437,floor+.702,-back-.024,-back+.024,wood)
      }
    }
  }
}
