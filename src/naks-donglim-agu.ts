import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { donglimAgu as agu, donglimAguFloor as floor } from './naks-shop-layout'

const cream=new Color('#dbcfb4'), mint=new Color('#98aeaa'), teal=new Color('#506f70')
const granite=new Color('#99948b'), frame=new Color('#3d4749'), white=new Color('#ede2c9')
const glass=new Color('#7f9492'), brown=new Color('#654934'), black=new Color('#252827')
const floorWood=new Color('#92816e'), duct=new Color('#a9b4ad'), lamp=new Color('#eddec4')
const lit=42
const down:Normal=[0,-1,0]

export function donglimAguRestaurant(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const {hall,stair,door}=agu
  const l=w*hall.left,r=w*hall.right
  const end=stair.near+stair.steps*stair.tread
  const hallCeiling=4.64
  wall.fixture(l-.079,l+.028,.11,hall.head,-.05,.129,granite,20)
  wall.fixture(r-.028,r+.079,.11,hall.head,-.05,.129,granite,20)
  wall.fixture(l-.08,r+.08,hall.head-.11,hall.head+.015,-.647,.121,frame)
  wall.deck(l,r,hall.floor,-stair.near,.25,granite,20)
  for(let step=0;step<stair.steps;step++) {
    const near=stair.near+step*stair.tread, high=hall.floor+(step+1)*stair.rise
    wall.fixture(l,r,high-stair.rise,high,-near-stair.tread,-near,granite,20)
    wall.fixture(l+.026,r-.026,high-.028,high+.007,-near-.039,-near+.008,frame)
  }
  wall.deck(l,r,floor,-door.at,-end+.001,granite,20)
  wall.side(l+.014,hall.floor,hallCeiling,-door.at,0,1,cream,lit)
  wall.side(r-.014,hall.floor,hallCeiling,-door.at,0,-1,cream,lit)
  for(let step=0;step<stair.steps;step++) {
    const near=stair.near+step*stair.tread, bottom=hall.floor+step*stair.rise
    wall.side(l+.021,bottom,bottom+1.04,-near-stair.tread,-near,1,mint,lit)
    wall.side(r-.021,bottom,bottom+1.04,-near-stair.tread,-near,-1,mint,lit)
  }
  wall.side(l+.022,hall.floor,hall.floor+1.02,-stair.near,0,1,mint,lit)
  wall.side(r-.022,hall.floor,hall.floor+1.02,-stair.near,0,-1,mint,lit)
  wall.side(l+.021,floor,floor+1.02,-door.at,-end,1,mint,lit)
  wall.side(r-.021,floor,floor+1.02,-door.at,-end,-1,mint,lit)
  wall.deck(l,r,hallCeiling,-door.at,0,cream,lit,down)
  for(const d of [-.84,-2.72,-4.78,-6.62]) {
    wall.deck(l+.18,r-.18,hallCeiling-.022,d-.063,d+.061,lamp,34,down)
  }
  const d=-door.at, a=w*door.left,b=w*door.right, head=floor+door.height
  wall.fixture(l,a,floor,hallCeiling,d-.08,d+.035,cream,lit)
  wall.fixture(b,r,floor,hallCeiling,d-.08,d+.035,cream,lit)
  wall.fixture(a,b,head,hallCeiling,d-.08,d+.085,cream,lit)
  for(const u of [a,b]) wall.fixture(u-.031,u+.033,floor,head,d-.090,d+.061,frame)
  wall.fixture(a,b,head-.044,head+.011,d-.081,d+.061,frame)
  const leaf=b+.018
  wall.side(leaf,floor+.055,head-.075,d-.79,d+.03,-1,glass,22,.52)
  for(const y of [floor+.039,head-.052]) wall.fixture(leaf-.023,leaf+.028,y-.024,y+.021,d-.814,d+.035,frame)
  for(const z of [d-.797,d+.027]) wall.fixture(leaf-.025,leaf+.028,floor,head-.028,z-.018,z+.019,frame)
  wall.fixture(leaf-.046,leaf+.033,floor+.79,floor+1.43,d-.754,d-.714,brown)
  wall.naksSign('naksDonglimAgu',offset,(a+b)*.5,head+.24,d+.092)
  if(glazing) wall.translucentPane(glazing,a+.028,b-.027,head+.50,head+.67,glass,d+.041,.25)
  diningRoom(wall,offset)
}

function diningRoom(wall:Wall,offset:number) {
  const w=wall.width
  const {room,hall,door,tables,bench,service}=agu
  const l=w*room.left,r=w*room.right,n=-room.near,d=-room.far,h=room.soffit
  wall.deck(l,r,floor,d,n,floorWood,lit)
  const grain=[.94,1.035,1.012,.973,1.027].map(value=>floorWood.clone().multiplyScalar(value))
  const boardWidth=.185, boardLength=1.27
  for(let row=0;row*boardWidth<r-l;row++) {
    const start=l+row*boardWidth
    for(let board=0, front=n+(row%3)*boardLength/3;front>d;board++,front-=boardLength) {
      wall.deck(start+.002,Math.min(r,start+boardWidth),floor+.003,
        Math.max(d,front-boardLength+.004),Math.min(n,front),grain[(row*3+board*2)%grain.length],lit)
    }
  }
  wall.surface(l,w*hall.left,floor,h,cream,n-.032,lit)
  wall.surface(w*hall.right,r,floor,h,cream,n-.032,lit)
  wall.surface(w*door.left,w*door.right,floor+door.height,h,cream,n-.044,lit)
  wall.side(l+.014,floor,h,d,n,1,cream,lit)
  wall.side(r-.014,floor,h,d,n,-1,cream,lit)
  wall.side(l+.023,floor,floor+.96,d,n,1,mint,lit)
  wall.side(r-.023,floor,floor+.96,d,n,-1,mint,lit)
  wall.surface(l,r,floor,h,cream,d,lit)
  wall.surface(l,r,floor,floor+.97,mint,d+.016,lit)
  wall.deck(l,r,h,d,n,cream,lit,down)
  for(const [xb,xe] of [[l+.66,r-.67],[l+1.11,r-.42]]) {
    for(const depth of [-9.4,-12.62,-15.78]) {
      wall.fixture(xb,xe,h-.24,h-.16,depth-.043,depth+.047,duct)
      for(let u=xb+.42;u<xe;u+=1.33) {
        wall.round(u,depth,h-.37,h-.235,.036,.052,lamp,white,34)
      }
    }
  }
  for(const u of [l+2.86,r-2.52]) {
    wall.fixture(u-.14,u+.15,h-.39,h-.11,d+.3,n-.47,duct,20)
    wall.fixture(u-.47,u+.48,h-.094,h-.052,-12.07,-11.18,white)
    for(let i=0;i<7;i++) wall.deck(u-.37,u+.37,h-.097,-12.00+i*.11,-11.97+i*.11,frame,6,down)
  }
  wall.fixture(w*bench.left,w*bench.right,floor+.09,floor+.44,-bench.far,-bench.near,black,lit)
  wall.fixture(w*bench.left,w*bench.left+.123,floor+.40,floor+.88,-bench.far,-bench.near,black,lit)
  for(const {left,right,near,far} of tables) {
    const c=w*(left+right)*.5,v=-(near+far)*.5
    wall.fixture(c-.63,c+.63,floor+.72,floor+.791,v-.42,v+.42,brown,lit)
    wall.fixture(c-.135,c+.135,floor+.791,floor+.809,v-.152,v+.152,black,lit)
    for(const x of [c-.50,c+.50]) wall.fixture(x-.026,x+.026,floor,floor+.73,v-.27,v+.28,black)
    for(const z of [v-.69,v+.69]) {
      wall.fixture(c-.216,c+.216,floor+.43,floor+.49,z-.17,z+.17,brown,lit)
      const rear=z+(z<v ? -.149 : .149)
      wall.fixture(c-.224,c+.223,floor+.57,floor+.86,rear-.027,rear+.027,brown,lit)
      for(const x of [c-.181,c+.181]) wall.fixture(x-.018,x+.018,floor,floor+.84,rear-.018,rear+.018,brown)
    }
    wall.round(c-.36,v-.19,floor+.79,floor+.863,.085,.067,white,cream,lit)
    wall.round(c+.38,v+.19,floor+.79,floor+.889,.059,.050,duct,white,lit)
  }
  wall.fixture(w*service.left,w*service.right,floor,floor+1.08,-service.far,-service.near,teal,lit)
  wall.naksSign('naksDonglimAguMenu',offset,l+2.58,floor+1.98,d+.047)
  wall.naksSign('naksDonglimAgu',offset,w*.728,floor+1.90,d+.046)
}
