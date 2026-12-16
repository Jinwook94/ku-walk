import { drawHanaCampusWall } from './ku-hana-campus-wall'
import { hanaGsShopMesh } from './ku-hana-gs'
import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { hanaPlazaDatum, hanaPlazaDoors, hanaPlazaFront, hanaPlazaNormal,
  hanaPlazaPoint, hanaPlazaWidth } from './ku-hana-plaza-layout'

const stone=new Color('#a39a8d')
const sill=new Color('#b3a99b')
const recess=new Color('#817669')
const metal=new Color('#626b69')
const glass=new Color('#507077')
const fogGlass=new Color('#a3b4a9')
const roof=new Color('#66635e')
const green=new Color('#08776e')
const white=new Color('#d8dbd1')
const slab=new Color('#8f8b7e')
const dark=new Color('#2d3330')
const brass=new Color('#baaaa0')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

function archedWindow(wall:Wall,center:number,width:number,low:number,spring:number,tip:number) {
  const left=center-width*.5,right=center+width*.5
  wall.surface(left,right,low,spring,recess,.024,21)
  wall.glass(left+.065,right-.065,low+.081,spring,glass,2,.040,1.72)
  const crown=(rel:number)=>spring+(tip-spring)*Math.sqrt(Math.max(0,1.55**2-(Math.abs(rel)+.55)**2))/Math.sqrt(1.55**2-.55**2)
  const span=12
  for(let i=0;i<span;i++) {
    const a=i*2/span-1,b=(i+1)*2/span-1
    const x=center+a*width*.5,z=center+b*width*.5
    const y0=crown(a),y1=crown(b)
    wall.face([[x,spring],[z,spring],[z,y1],[x,y0]],.043,glass,22,1.72)
    wall.face([[x,y0],[z,y1],[z+(z-center)*.13,y1+.14],[x+(x-center)*.13,y0+.14]],.12,sill,21)
  }
  for(let y=low+.82;y<tip-.4;y+=.91) {
    const high=y>spring ? width*.5*.68 : width*.5-.045
    wall.surface(center-high,center+high,y,y+.041,metal,.062,6)
  }
  for(const x of [left-.033,center,right+.033]) {
    wall.surface(x-.028,x+.028,low,x===center?tip-.13:spring,metal,.084,6)
  }
  wall.fixture(left-.16,right+.16,low-.14,low-.031,-.03,.20,sill,21)
}

function squareWindow(wall:Wall,left:number,right:number,low:number,high:number,tint=glass) {
  wall.surface(left-.07,right+.07,low-.08,high+.08,recess,.025,21)
  wall.glass(left,right,low,high,tint,2,.035,1.62)
  wall.fixture(left-.12,right+.12,low-.13,low+.017,-.029,.17,sill,21)
  wall.fixture(left-.13,right+.13,high-.05,high+.065,-.032,.14,sill,21)
  for(const ratio of [0,.50,1]) {
    const x=left+(right-left)*ratio
    wall.surface(x-.026,x+.026,low,high,metal,.051,6)
  }
  for(const ratio of [.36,.68]) wall.surface(left,right,low+(high-low)*ratio,low+(high-low)*ratio+.028,metal,.054,6)
}

export function hanaPlazaMesh(batch:GeometryBatch,glazing:GeometryBatch|undefined,ring:number[],
  ground:(x:number,z:number)=>number,signOffset:number) {
  const base=hanaPlazaDatum(ground),eave=10.3
  const corners=Array.from({length:ring.length/2},(_,i)=>new Vector2(ring[i*2],ring[i*2+1]))
  const roofVertex=(a:Vector2):Vertex=>[a.x,base+eave,a.y]
  const orientation=Math.sign(ShapeUtils.area(corners))
  for(const [a,b,c] of ShapeUtils.triangulateShape(corners,[])) {
    batch.tri(roofVertex(corners[a]),roofVertex(corners[b]),roofVertex(corners[c]),roof,up,6)
  }
  for(const [i,a] of corners.entries()) {
    const b=corners[(i+1)%corners.length]
    if(i===0 || i>=4 && i<=6) continue
    const span=a.distanceTo(b)
    const normal:Normal=[(b.y-a.y)*orientation/span,0,(a.x-b.x)*orientation/span]
    const wall=new Wall(batch,[a.x,base,a.y],[b.x,base,b.y],normal,eave)
    wall.surface(0,wall.width,-2.88,eave,stone,0,23,5)
    for(const y of [3.37,9.65,10.07]) wall.fixture(0,wall.width,y,y+.18,-.038,.21,sill,21)
    const count=Math.max(1,Math.round(span/3.02)),stride=span/count
    for(let j=0;j<count;j++) {
      const center=stride*(j+.5)
      if(span>5 && j<count-1) wall.fixture((j+1)*stride-.11,(j+1)*stride+.11,.02,9.9,-.034,.13,recess,21)
      if(span>2.2) {
        squareWindow(wall,center-.70,center+.70,.46,2.71)
        squareWindow(wall,center-.73,center+.73,4.02,5.94)
        squareWindow(wall,center-.73,center+.73,7.38,9.28)
      }
    }
    battlements(wall,eave)
  }

  const [a,b]=hanaPlazaFront
  const front=new Wall(batch,[a[0],base,a[1]],[b[0],base,b[1]],hanaPlazaNormal,eave)
  const transparent=new Wall(glazing ?? batch,[a[0],base,a[1]],[b[0],base,b[1]],hanaPlazaNormal,eave)
  const face=(left:number,right:number,low:number,high:number)=>front.surface(left,right,low,high,stone,0,23,5)
  face(0,front.width,3.42,eave)
  let previous=0
  for(const door of hanaPlazaDoors) {
    face(previous,door.left,-1.8,3.42)
    face(door.left,door.right,2.65,3.42)
    face(door.left,door.right,-1.8,0)
    previous=door.right
  }
  face(previous,front.width,-1.8,3.42)
  for(const y of [3.32,3.52,9.83,10.18]) front.fixture(0,front.width,y,y+.12,-.041,.23,sill,21)

  for(const u of [2.60,5.79,24.96]) archedWindow(front,u,1.48,3.98,8.55,9.86)
  for(const u of [9.10,12.35,15.61,18.86,22.10]) {
    squareWindow(front,u-.87,u+.87,4.16,5.94)
    squareWindow(front,u-.87,u+.87,7.27,9.16)
  }
  for(const u of [7.52,10.76,14.01,17.27,20.52,23.57]) {
    front.fixture(u-.16,u+.16,3.6,9.45,-.035,.16,stone,23,5)
    front.fixture(u-.21,u+.21,3.47,3.73,-.035,.23,sill,21)
    front.fixture(u-.20,u+.20,9.29,9.56,-.035,.24,sill,21)
  }
  for(const u of [3.97,6.61,15.69,18.48,21.38,24.24,26.13]) squareWindow(front,u-.73,u+.73,.30,2.72,u===15.69?fogGlass:glass)
  for(const [left,right] of [[0,7.91],[23.75,hanaPlazaWidth]] as const) {
    front.fixture(left,right,eave,eave+1.97,-1.15,.062,stone,23,5)
    front.fixture(left,right,eave+.68,eave+.82,-1.20,.19,sill,21)
    front.fixture(left,right,eave+1.86,eave+2.03,-1.23,.23,sill,21)
    for(let u=left+.28;u<right-.20;u+=.71) front.surface(u,u+.16,eave+.27,eave+.62,dark,.072,6)
    battlements(front,eave+1.98,left,right)
  }
  battlements(front,eave,7.91,23.75)

  front.fixture(11.45,23.58,2.69,3.32,.01,.24,green)
  front.signFace(anamSign('hanaPlazaFx',signOffset),2.38,.54,12.89,3.02,.246)
  front.signFace(anamSign('hanaPlazaBank',signOffset),3.35,.51,20.80,3.01,.247)
  front.fixture(5.66,11.30,2.77,3.26,.016,.22,white)
  front.signFace(anamSign('hanaPlazaPilates',signOffset),4.61,.46,8.29,3.015,.228)
  front.fixture(14.13,14.53,1.43,2.21,.04,.15,green)
  front.signFace(anamSign('hanaPlazaATM',signOffset),.36,.65,14.33,1.82,.156)
  front.fixture(.45,2.18,.48,2.58,.26,.50,dark)
  front.signFace(anamSign('hanaPlazaGsStreet',signOffset),1.62,.81,1.32,1.30,.509)
  front.signFace(anamSign('hanaPlazaPilates',signOffset),1.64,.65,1.32,2.09,.509)
  for(const {left,right,openLeft,openRight,back} of hanaPlazaDoors) {
    front.deck(left,right,.007,back,0,slab,45)
    front.deck(left-.14,right+.14,.009,0,.67,sill,21)
    front.deck(left-.17,right+.17,-.12,.67,1.10,sill,21)
    front.surface(left-.17,right+.17,-.24,-.111,sill,1.10,21)
    front.surface(left-.14,right+.14,-.12,.009,sill,.67,21)
    front.ramp(left-.20,right+.20,1.10,2.89,-.24,
      ground(...hanaPlazaPoint((left+right)/2,2.9))+.032-base,slab)
    front.deck(left,right,2.63,back,0,white,6,down)
    front.side(left,.012,2.63,back,0,1,stone,21)
    front.side(right,.012,2.63,back,0,-1,stone,21)
    front.glass(left,right,2.25,2.60,glass,2,.022,1.53)
    for(const [lo,hi] of [[left,openLeft],[openRight,right]]) {
      transparent.surface(lo,hi,.12,2.22,glass,.026,38,.14)
    }
    for(const u of [left,openLeft,openRight,right]) front.fixture(u-.032,u+.033,.022,2.65,-.033,.093,metal)
    front.fixture(left,right,2.21,2.27,-.04,.10,metal)
    for(const u of [openLeft+.04,openRight-.04]) {
      transparent.side(u,.09,2.19,-.88,.026,u<(left+right)*.5?-1:1,glass,38,.12)
      front.fixture(u-.035,u+.035,.036,2.24,-.918,-.872,metal)
      for(const y of [.06,2.19]) front.fixture(u-.036,u+.036,y,y+.048,-.92,.02,metal)
      front.fixture(u-.043,u+.043,.93,1.19,-.89,-.81,brass)
    }
    front.surface(left,right,.015,2.63,white,back,21)
    front.glass(left+.14,right-.14,.20,2.27,glass,2,back+.052,1.53)
    front.deck(left+.19,right-.19,2.61,back+.79,back+.94,white,14,down)
    front.deck(openLeft-.06,openRight+.06,.021,-1.14,-.29,dark,35)
  }
  drawHanaCampusWall(batch,glazing,base,eave,ground,signOffset)
  hanaGsShopMesh(batch,glazing,ground,signOffset)

  const railLevel=(u:number)=>ground(...hanaPlazaPoint(u,4.44))-base
  for(let u=-.35;u<26.82;u+=.139) {
    const y=railLevel(u)
    const post=Math.round((u+.35)/.139)%11===0
    const half=post?.025:.012
    front.fixture(u-half,u+half,y+.11,y+.94,4.425-half,4.446+half,metal)
  }
  for(let u=-.39;u<26.82;u+=1.51) {
    const v=Math.min(u+1.51,26.82)
    for(const h of [.12,.91]) {
      const a=railLevel(u)+h,b=railLevel(v)+h
      front.face([[u,a],[v,b],[v,b+.036],[u,a+.036]],4.46,metal)
    }
  }

}

function battlements(wall:Wall,y:number,left=0,right=wall.width) {
  const bays=Math.max(1,Math.round((right-left)/1.65)),width=(right-left)/bays
  wall.fixture(left,right,y-.12,y+.16,-.16,.16,sill,21)
  for(let i=0;i<bays;i++) {
    const u=left+i*width
    wall.fixture(u+.12,u+width*.68,y+.10,y+.52,-.15,.12,stone,23,5)
    wall.fixture(u+.08,u+width*.72,y+.48,y+.56,-.19,.16,sill,21)
  }
}
