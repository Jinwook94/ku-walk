import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { Normal } from './meshes'
import { f45Floor as floor, f45SecondFlight as secondFlight, kyungdongF45 as gym } from './naks-shop-layout'

const pearl=new Color('#dadbdb'), ceiling=new Color('#d7dce0'), trim=new Color('#7b8589')
const granite=new Color('#85888a'), steel=new Color('#9ba3a9'), coal=new Color('#2a2c30')
const grayRubber=new Color('#3a3c3e'), line=new Color('#6b6b6b'), blue=new Color('#205db1')
const ink=new Color('#214b87'), red=new Color('#b84250'), lamp=new Color('#e9edf0')
const monitor=new Color('#527ead'), chrome=new Color('#929aa2')
const down:Normal=[0,-1,0]
const lit=42

export function kyungdongF45Interior(wall:Wall,offset:number) {
  const {hall,threshold,stair}=gym
  const firstEnd=stair.start+stair.tread*stair.steps
  const secondEnd=secondFlight+stair.tread*stair.steps
  const half=threshold-stair.rise*stair.steps
  const ceilingHeight=2.44
  wall.deck(hall.left,hall.right,threshold,-stair.start,.115,granite,20)
  wall.deck(hall.left,hall.right,half,-secondFlight,-firstEnd+.001,granite,20)
  wall.deck(hall.left,hall.right,floor,-hall.far,-secondEnd+.001,granite,20)
  wall.deck(hall.left,hall.right,ceilingHeight,-firstEnd,.225,pearl,lit,down)
  wall.fixture(hall.left-.034,hall.right+.034,2.13,2.23,.026,.291,coal)
  for(const x of [hall.left+.38,hall.right-.39]) {
    wall.deck(x-.088,x+.088,2.123,.061,.236,lamp,34,down)
  }
  wall.deck(hall.left,hall.right,half+2.77,-hall.far,-firstEnd,pearl,lit,down)
  wall.surface(hall.left,hall.right,half+2.77,ceilingHeight,pearl,-firstEnd+.013,lit)
  for(const [u,side] of [[hall.left,1],[hall.right,-1]]) {
    wall.side(u,floor,ceilingHeight,-hall.far,.06,side,pearl,lit)
    wall.stairRail(u+.15*side,-stair.start,-firstEnd,threshold+.87,half+.87,steel)
    wall.stairRail(u+.15*side,-secondFlight,-secondEnd,half+.87,floor+.87,steel)
    wall.fixture(u-.009,u+.011,half+.83,half+.89,-secondFlight,-firstEnd,trim)
  }
  for(const [start,heightAbove] of [[stair.start,threshold],[secondFlight,half]]) {
    for(let i=0;i<stair.steps;i++) {
      const d=start+stair.tread*i,height=heightAbove-stair.rise*(i+1)
      wall.fixture(hall.left,hall.right,height-.18,height,-d-stair.tread,-d,granite,20)
      wall.fixture(hall.left+.026,hall.right-.026,height-.013,height+.010,-d-.034,-d+.004,trim)
    }
  }
  for(const [d,y] of [[.63,ceilingHeight],[3.27,ceilingHeight],[5.13,ceilingHeight],[7.07,half+2.77],[10.16,half+2.77],[12.94,half+2.77]]) {
    wall.deck(hall.left+.31,hall.right-.31,y-.011,-d-.065,-d+.065,lamp,34,down)
  }
  wall.sideSign('naksF45Landing',offset,hall.left+.024,-firstEnd-.49,half+1.62,1)
  wall.surface(hall.left,hall.right,floor+gym.room.height,half+2.79,pearl,-hall.far+.026,lit)
  trainingRoom(wall,offset)
}

function trainingRoom(wall:Wall,offset:number) {
  const {hall,room,rig,shelves,benches}=gym
  const {left:l,right:r,near,far,height}=room
  const top=floor+height, n=-near, d=-far
  const trackLeft=l+.14, trackRight=l+3.34
  wall.deck(l,r,floor,d,n,grayRubber,lit)
  wall.deck(trackLeft,trackRight,floor+.006,d+.16,n-.15,blue,lit)
  for(const u of [trackLeft+.17,trackRight-.16]) wall.deck(u-.019,u+.019,floor+.009,d+.39,n-.35,lamp,lit)
  for(let z=d+.63;z<n-.26;z+=1.70) wall.deck(trackLeft+.17,trackLeft+.45,floor+.009,z-.017,z+.016,lamp,lit)
  for(let x=trackRight+.39;x<r;x+=.94) wall.deck(x-.005,x+.005,floor+.004,d,n,line,lit)
  for(let z=d+.83;z<n;z+=.83) wall.deck(trackRight,r,floor+.004,z-.005,z+.005,line,lit)

  const nearWall=[[l,hall.left],[hall.right,r]]
  for(const [a,b] of nearWall) wall.surface(a,b,floor,top,pearl,n-.018,lit)
  for(const [u,side] of [[l,1],[r,-1]]) {
    wall.side(u,floor,top,d,n,side,pearl,lit)
    wall.side(u+.014*side,floor+.10,floor+.211,d,n,side,red,lit)
    wall.side(u+.013*side,floor+.21,floor+.355,d,n,side,ink,lit)
  }
  wall.surface(l,r,floor,top,pearl,d,lit)
  wall.surface(l,r,floor+.10,floor+.211,red,d+.013,lit)
  wall.surface(l,r,floor+.21,floor+.355,ink,d+.012,lit)
  wall.naksSign('naksF45TrainingEmblem',offset,l+5.43,floor+1.72,d+.026)
  wall.deck(l,r,top,d,n,ceiling,lit,down)
  for(const a of [l+1.44,l+5.64,l+9.72,r-1.38]) {
    wall.fixture(a-.044,a+.042,top-.125,top-.078,d+.28,n-.26,trim)
    for(let z=d+.88;z<n-.27;z+=1.54) wall.deck(a-.31,a+.32,top-.092,z-.19,z+.20,lamp,34,down)
  }
  for(const a of [l+5.7,r-2.21]) {
    wall.fixture(a-.32,a+.32,top-.16,top-.057,n-5.54,n-4.91,pearl)
    for(let z=n-5.49;z<n-4.94;z+=.055) wall.deck(a-.275,a+.276,top-.165,z-.011,z+.011,trim,6,down)
  }
  for(const z of [n-2.79,n-6.1,n-9.23]) {
    wall.side(r-.026,floor+1.95,floor+2.46,z-.43,z+.43,-1,coal,lit)
    wall.side(r-.031,floor+1.99,floor+2.42,z-.38,z+.38,-1,monitor,34,.4)
    for(const y of [2.08,2.16,2.24]) wall.side(r-.035,floor+y,floor+y+.014,z-.26,z+.19,-1,lamp,34)
  }
  const rigDepth=[rig.near,rig.near+2.74,rig.near+5.50,rig.far]
  for(const z of rigDepth) for(const x of [rig.left,rig.right]) {
    wall.fixture(x-.047,x+.047,floor,top-.21,-z-.05,-z+.05,coal)
    wall.fixture(x-.14,x+.14,floor+.01,floor+.052,-z-.121,-z+.12,trim)
    for(let y=.49;y<2.45;y+=.119) wall.disc(x,floor+y,.013,-z+.051,steel)
  }
  for(const x of [rig.left,rig.right]) wall.fixture(x-.035,x+.035,top-.364,top-.295,-rig.far,-rig.near,coal)
  for(const z of rigDepth) wall.fixture(rig.left,rig.right,top-.378,top-.302,-z-.034,-z+.035,coal)
  for(const z of [rig.near+.99,rig.near+3.71,rig.near+6.42]) {
    wall.round(rig.left+.13,-z,floor+1.63,top-.34,.020,.016,steel)
    wall.round(rig.right-.13,-z,floor+1.63,top-.34,.020,.016,steel)
  }
  for(const s of shelves) equipmentRack(wall,s.left,s.right,-s.far,-s.near)
  for(const {left,right,near:a,far:b} of benches) {
    const x=(left+right)*.5
    wall.fixture(left,right,floor+.404,floor+.481,-b+.28,-a-.23,coal,lit)
    wall.fixture(x-.032,x+.032,floor+.09,floor+.425,-b+.31,-a-.29,steel)
    for(const z of [-b+.37,-a-.36]) wall.fixture(left+.08,right-.08,floor+.02,floor+.081,z-.048,z+.048,steel)
  }
}

function equipmentRack(wall:Wall,left:number,right:number,back:number,front:number) {
  const middle=(left+right)*.5
  for(const end of [back+.032,front-.033]) wall.fixture(left,right,floor,floor+.94,end-.023,end+.025,coal)
  for(const y of [.226,.538,.852]) {
    wall.fixture(left,right,floor+y-.025,floor+y,back,front,coal)
    for(let z=back+.18;z<front-.10;z+=.236) {
      wall.round(middle-.104,z,floor+y,floor+y+.161,.071,.07,coal,trim)
      wall.round(middle+.104,z,floor+y,floor+y+.161,.071,.07,coal,trim)
      wall.fixture(middle-.101,middle+.101,floor+y+.068,floor+y+.096,z-.025,z+.025,steel)
    }
  }
}
