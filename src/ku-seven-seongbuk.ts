import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import {
  sevenSeongbukCoolers, sevenSeongbukCounter, sevenSeongbukCrates, sevenSeongbukCut, sevenSeongbukDepth,
  sevenSeongbukDoor, sevenSeongbukEntryWidth, sevenSeongbukFloor, sevenSeongbukFreezer, sevenSeongbukHeight,
  sevenSeongbukPlanters, sevenSeongbukPoint, sevenSeongbukRoom, sevenSeongbukShelf,
  sevenSeongbukWidth, sevenSeongbukBackShelf,
} from './ku-seven-seongbuk-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const bricks=new Color('#936558')
const trim=new Color('#795447')
const border=new Color('#686b69')
const dark=new Color('#343b37')
const sideGlass=new Color('#578487')
const glassBlocks=new Color('#8eaaa6')
const mortar=new Color('#b4b6aa')
const stainless=new Color('#aaa99d')
const green=new Color('#327e63')
const orange=new Color('#df8b43')
const red=new Color('#aa4e47')
const awning=new Color('#3f7067')
const plaster=new Color('#c9c6b7')
const laminate=new Color('#d4d2c7')
const tile=new Color('#a8a99d')
const lamp=new Color('#faf2d7')
const tray=new Color('#97a496')
const shrubs=new Color('#5e7740')
const pine=new Color('#485d37')
const pavers=new Color('#729082')
const slab=new Color('#a5a597')
const ochre=new Color('#b69a5e')
const carton=['#997342','#5c8b71','#a9715d','#d4bf82','#7e899c','#b79a81'].map(tint=>new Color(tint))
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

function lightbox(wall:Wall,from:number,to:number) {
  wall.fixture(from,to,2.93,3.83,-.07,.208,border)
  const left=from+.095,right=to-.095
  wall.surface(left,right,3.09,3.74,dark,.211,6)
  for(const [y,tint] of [[3.57,orange],[3.36,green],[3.15,red]] as const) {
    for(let a=left;a<right;a+=1.63) wall.fixture(a,Math.min(right,a+1.58),y,y+.103,.204,.265,tint)
  }
}

function window(wall:Wall,a:number,b:number,y:number,h:number) {
  wall.fixture(a-.055,b+.054,y-.051,y+h+.048,-.028,.055,trim,23,1.32)
  wall.glass(a,b,y,y+h,sideGlass,1,.064,.63)
  for(const u of [a,(a+b)*.5,b]) wall.fixture(u-.022,u+.022,y,y+h,.061,.098,dark)
  wall.fixture(a-.035,b+.04,y-.078,y-.018,-.02,.115,border)
}

export function drawSevenSeongbuk(batch:GeometryBatch,storefrontCount:number) {
  const at=(e:number,n:number,y:number):Vertex=>{
    const [x,z]=sevenSeongbukPoint(e,n)
    return [x,sevenSeongbukFloor+y,z]
  }
  const point=(a:number,b:number,c:number,d:number,n:Normal)=>
    new Wall(batch,at(a,b,0),at(c,d,0),n,sevenSeongbukHeight)
  const w=sevenSeongbukWidth,back=sevenSeongbukDepth,cut=sevenSeongbukCut,top=sevenSeongbukHeight
  const {east,north,soffit}=sevenSeongbukRoom
  const southFull=point(0,0,w,0,[.2786,0,.9604])
  const south=point(cut,0,w,0,[.2786,0,.9604])
  const west=point(0,back,0,cut,[-.9604,0,.2786])
  const diagonal=point(0,cut,cut,0,[-.482,0,.876])
  const box=(a:number,b:number,near:number,far:number,low:number,high:number,ink:Color,kind=6,style=0)=>
    southFull.fixture(a,b,low,high,-far,-near,ink,kind,style)
  const sign=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,d:number)=>
    wall.signFace(anamSign(key,storefrontCount),width,height,u,y,d)

  for(const [face,active] of [[south,true],[west,true],
    [point(w,0,w,back,[.9604,0,-.2786]),false],[point(w,back,0,back,[-.2786,0,-.9604]),false],
  ] as const) {
    const span=face.width
    face.surface(0,span,active?2.86:-.55,top,bricks,0,23,1.32)
    face.fixture(0,span,top-.245,top+.027,-.023,.146,dark)
    for(const [i,y] of [4.69,7.52,10.23,12.81].entries()) {
      if(active && face===south) {
        window(face,.39,2.24,y,1.13)
        window(face,3.08,3.92,y+.072,1.03)
        window(face,4.67,6.97,y-.013,i===3?.87:1.16)
      } else for(let u=.85;u<span-1.52;u+=3.00) window(face,u,u+1.65,y,i===3?.86:1.18)
    }
    if(active) {
      lightbox(face,.13,span-.12)
      const windowOpenings=face===south?[[.39,3.21],[3.97,7.04]]:[[.54,3.62],[4.29,8.11]]
      let end=0
      for(const [a,b] of windowOpenings) {
        face.surface(end,a,-.29,2.92,bricks,0,23,1.32)
        face.surface(a,b,-.29,.54,bricks,0,23,1.32)
        face.surface(a,b,2.39,2.92,bricks,0,23,1.32)
        face.fixture(a-.035,b+.039,.53,2.42,-.053,.028,trim)
        face.glass(a,b,.61,2.35,sideGlass,2,.055,.52)
        face.fixture(a,b,.501,.594,-.044,.147,trim,23,1.32)
        if(face===south && a>3) sign(face,'sevenSeongbukWindow',b-a-.12,1.53,(a+b)/2,1.48,.065)
        end=b
      }
      face.surface(end,span,-.29,2.93,bricks,0,23,1.32)
    }
  }

  const d=sevenSeongbukEntryWidth
  diagonal.surface(0,d,3.84,top,bricks,0,23,1.32)
  diagonal.fixture(0,d,top-.245,top+.028,-.053,.163,dark)
  for(let row=0;row<4;row++) {
    const y=4.45+row*2.78, left=d*.5-.69,right=d*.5+.69,cell=.169
    diagonal.fixture(left-.07,right+.071,y-.065,y+1.36,-.057,.051,trim,23,1.32)
    for(let i=0;i<8;i++) for(let j=0;j<8;j++) {
      const u=left+.016+i*cell,v=y+j*.166
      diagonal.surface(u,u+cell-.019,v,v+.148,(i+j)%3===0?mortar:glassBlocks,.058,22,.42)
    }
    for(let i=0;i<6;i++) for(const u of [d*.5-.23,d*.5+.14]) {
      const level=y+1.56+i*.156
      diagonal.fixture(u,u+.091,level,level+.052,.033,.081,trim,23,1.32)
    }
  }
  diagonal.fixture(0,d,2.91,3.84,-.09,.255,border)
  sign(diagonal,'sevenSeongbukLetters',d-.19,.66,d*.5,3.40,.264)
  diagonal.surface(0,.69,-.29,2.91,bricks,0,23,1.32)
  diagonal.surface(d-.64,d,-.29,2.91,bricks,0,23,1.32)
  diagonal.shopfront(.69,d-.64,.045,2.79,(sevenSeongbukDoor.left+sevenSeongbukDoor.right)*.5,
    sevenSeongbukDoor.right-sevenSeongbukDoor.left,dark,sideGlass,-.035,true)
  const open=diagonal.segment([sevenSeongbukDoor.left+.026,-.025],[sevenSeongbukDoor.left+.172,-1.24])
  open.glass(.052,1.175,.122,2.22,sideGlass,1,.025,.49)
  for(const u of [.043,1.174]) open.fixture(u-.021,u+.021,.068,2.27,-.022,.049,dark)
  open.fixture(.066,1.15,1.13,1.18,-.022,.049,stainless)
  diagonal.ramp(.53,d-.51,.082,1.43,2.77,2.31,awning,1)
  diagonal.ramp(.53,d-.51,.082,1.43,2.757,2.297,awning,-1)
  diagonal.fixture(.52,d-.50,2.17,2.323,1.396,1.456,awning)
  sign(diagonal,'sevenSeongbukAwning',2.36,.135,d*.5,2.25,1.463)
  diagonal.fixture(.63,d-.59,-.28,0,-.062,.23,slab,21)
  diagonal.fixture(.67,d-.62,-.32,-.121,.21,.49,slab,21)
  const blade=west.segment([west.width-1.07,.12],[west.width-1.07,1.06])
  blade.fixture(.017,.91,5.91,6.82,-.077,.077,green)
  blade.signFace(anamSign('sevenSeongbukBadge',storefrontCount),.831,.831,.465,6.36,.084)
  blade.signFace(anamSign('sevenSeongbukBadge',storefrontCount),.831,.831,.465,6.36,-.084,false,true)

  const slabFace=(right:number,far:number,y:number,ink:Color,normal:Normal,kind:number)=>{
    batch.quad(at(cut,0,y),at(right,0,y),at(right,far,y),at(cut,far,y),ink,normal,kind,0,right-cut,far)
    batch.quad(at(0,cut,y),at(cut,cut,y),at(cut,far,y),at(0,far,y),ink,normal,kind,0,cut,far-cut)
    batch.tri(at(0,cut,y),at(cut,0,y),at(cut,cut,y),ink,normal,kind)
  }
  slabFace(w,back,top-.026,border,up,20)
  box(6.17,8.86,8.42,11.62,top-.069,top+.155,dark)
  slabFace(east,north,.009,tile,up,45)
  slabFace(east,north,soffit,plaster,down,6)
  box(east-.041,east+.028,.025,north,0,soffit,plaster)
  box(.035,east,north-.049,north+.043,0,soffit,plaster)
  for(const n of [2.24,4.92,7.64,10.31]) box(1.71,8.79,n-.035,n+.041,soffit-.059,soffit-.015,lamp,14)

  for(const {left,right,near,far} of [...sevenSeongbukShelf,sevenSeongbukBackShelf]) {
    box(left,right,near,far,.068,1.60,laminate)
    for(const y of [.37,.70,1.02,1.36]) {
      box(left-.031,right+.032,near,far,y-.027,y+.014,tray)
      for(let n=near+.128,i=0;n<far-.25;n+=.311,i++) {
        for(const side of [left,right-.137]) {
          box(side,side+.137,n,n+(.17+i%3*.029),y+.014,y+.137+i%3*.019,carton[i%carton.length])
        }
      }
    }
  }
  const fridge=sevenSeongbukCoolers
  box(fridge.left,fridge.right,fridge.near,fridge.far,.021,2.35,tile)
  const bank=southFull.segment([fridge.left,-fridge.near],[fridge.left,-fridge.far])
  bank.glass(.09,bank.width-.13,.40,2.11,sideGlass,3,.009,.44)
  for(let d=.08;d<bank.width-.08;d+=.82) bank.fixture(d-.028,d+.025,.33,2.15,.012,.071,dark)
  bank.fixture(.02,bank.width-.01,2.193,2.348,.003,.028,laminate)
  const freezer=sevenSeongbukFreezer
  box(freezer.left,freezer.right,freezer.near,freezer.far,.062,.926,laminate)
  box(freezer.left-.04,freezer.right+.04,freezer.near-.04,freezer.far+.04,.907,.958,border)
  box(freezer.left+.037,freezer.right-.037,freezer.near+.043,freezer.far-.046,.951,.97,sideGlass,22,.61)
  const counter=sevenSeongbukCounter
  box(counter.left,counter.right,counter.near,counter.far,.037,.91,laminate)
  box(counter.left-.034,counter.right+.033,counter.near-.041,counter.far+.038,.884,1.013,dark)
  box(.81,1.23,5.22,5.61,1.013,1.373,border)
  box(1.227,1.251,5.22,5.61,1.052,1.364,sideGlass,22,.55)

  for(const {left,right,near,far} of sevenSeongbukPlanters) {
    box(left,right,near,far,-.25,.214,bricks,23,1.32)
    box(left-.02,right+.023,near-.02,far+.016,.198,.261,trim,23,1.32)
    for(let e=left+.17;e<right;e+=.38) for(let n=near+.31;n<far+.1;n+=.52) {
      southFull.leaves(e,-n,.23,.55+.25*Math.sin(e*4+n),.42)
      tube(batch,at(e,n,.25),at(e+.08,n+.05,.66),.018,shrubs,.012,5)
    }
  }
  for(const [e,n,h] of [[-.59,4.11,1.76],[-.64,5.31,1.48],[-.54,6.79,1.84]]) {
    tube(batch,at(e,n,.234),at(e,n,h-.31),.057,trim,.026,8)
    for(let i=0;i<4;i++) tube(batch,at(e,n,h-.72+i*.17),at(e,n,h-.53+i*.17),.58-i*.09,pine,.33-i*.066,8)
  }
  const crates=sevenSeongbukCrates
  for(let i=0;i<7;i++) {
    const y=.025+i*.151
    box(crates.left,crates.right,crates.near,crates.far,y,y+.141,green,26)
    box(crates.left-.02,crates.right+.02,crates.near-.019,crates.far+.013,y+.114,y+.145,tray)
  }
  box(3.61,4.064,-1.17,-.73,.005,.154,new Color('#537b9c'),26)
}

export function drawSevenSeongbukPaving(
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const ground=(outline:[number,number][],lift:number,tint:Color,kind:number)=>
    pave(outline.map(([e,n])=>sevenSeongbukPoint(e,n)),lift,tint,kind)
  const w=sevenSeongbukWidth,back=sevenSeongbukDepth,cut=sevenSeongbukCut
  ground([[-1.65,cut],[0,cut],[0,back],[-1.65,back]],.142,pavers,kuSidewalkPavers)
  ground([[cut,-1.65],[w,-1.65],[w,0],[cut,0]],.142,pavers,kuSidewalkPavers)
  ground([[-1.65,cut],[0,cut],[cut,0],[cut,-1.65],[1.22,-.87],[-.71,.86]],.142,pavers,kuSidewalkPavers)
  ground([[4.58,-1.59],[6.23,-1.59],[6.23,-1.12],[4.58,-1.12]],.154,ochre,45)
}
