import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { donghaeDosirak, kikoSalon } from './naks-shop-layout'

const plaster=new Color('#ded3c2')
const cream=new Color('#c5b8a1')
const terra=new Color('#9c604d')
const oak=new Color('#8b5736')
const stained=new Color('#51372b')
const dark=new Color('#333332')
const frame=new Color('#555c55')
const glass=new Color('#526965')
const reflection=new Color('#5e8e8d')
const warm=new Color('#efdcb8')
const metal=new Color('#8b928b')
const down:[number,number,number]=[0,-1,0]

type Interior=typeof donghaeDosirak|typeof kikoSalon

function shell(wall:Wall,plan:Interior,glazing:GeometryBatch,tile:Color){
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor,soffit,depth}=plan
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,floor,-depth,.11,cream,20)
  wall.deck(l,r,soffit,-depth,.002,plaster,20,down)
  wall.surface(l,r,floor,soffit,plaster,-depth,20)
  wall.fixture(l,r,.025,floor,-.024,.116,stained,21)
  for(const [x,side] of [[l,1],[r,-1]] as const){
    wall.side(x,floor,soffit,-depth,0,side,tile,23)
  }
  for(const [x,z] of [[l+.033,a],[b,r-.03]]){
    wall.translucentPane(glazing,x,z,floor+.123,soffit-.11,glass,.088,.10)
    const count=Math.max(1,Math.round((z-x)/1.17))
    for(let i=0;i<=count;i++){
      const u=x+(z-x)*i/count
      wall.fixture(u-.025,u+.025,floor,soffit,-.011,.132,frame)
    }
  }
  wall.panel(l,r,soffit-.134,soffit-.082,frame,.124)
  const open=wall.segment([b-.023,.105],[b-.023,.179-(b-a)])
  open.translucentPane(glazing,.051,open.width-.043,floor+.059,soffit-.11,glass,.023)
  open.panel(.022,open.width-.021,floor+.022,floor+.075,frame,.034)
  for(const x of [.032,open.width-.027])open.fixture(x-.018,x+.017,floor,soffit-.077,.011,.046,frame)
  open.fixture(open.width-.105,open.width-.083,floor+.79,floor+1.08,.031,.073,metal)
}

export function dosirakInterior(wall:Wall,offset:number,glazing:GeometryBatch){
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor,soffit,depth,table,counter}=donghaeDosirak
  shell(wall,donghaeDosirak,glazing,plaster)
  wall.ramp(w*doorLeft-.03,w*doorRight+.03,.12,.48,floor,floor-.125,cream)
  for(const x of [w*left+.017,w*right-.017]){
    wall.side(x,floor,1.12,-depth+.01,.01,x<w*.449?1:-1,terra,23)
  }
  const l=w*table.left,r=w*table.right
  wall.fixture(l,r,floor+.703,floor+.764,-table.far,-table.near,oak,21,.45)
  wall.fixture(l-.16,r-.07,floor+.395,floor+.449,-table.far-.14,-table.near+.11,stained,21)
  wall.fixture(l-.11,l-.075,floor+.445,floor+.896,-table.far-.14,-table.near+.11,oak,21)
  for(const x of [l+.067,r-.053])for(const z of [-table.near-.09,-table.far+.10]){
    wall.fixture(x-.025,x+.025,floor+.025,floor+.708,z-.023,z+.026,stained)
  }
  const sl=w*counter.left,sr=w*counter.right
  wall.fixture(sl,sr,floor+.043,1.136,-counter.far,-counter.near,stained,21)
  wall.fixture(sl-.045,sr+.034,1.122,1.196,-counter.far-.044,-counter.near+.199,oak,21)
  wall.fixture(sr-.74,sr-.294,1.196,1.402,-counter.near-.25,-counter.near-.098,frame)
  const rear=-depth+.077
  wall.surface(sl,sr,floor+.091,1.123,terra,rear,23,1.9)
  const board=(x:number,y:number,width:number,height:number,round=false)=>{
    if(round)wall.disc(x,y,rear+.044,width*.48,oak)
    else wall.fixture(x-width*.5,x+width*.5,y-height*.5,y+height*.5,rear+.009,rear+.061,oak,21)
  }
  board(sl+.22,1.64,.30,.64);board(sl+.71,1.57,.50,.40);board(sl+1.15,1.93,.52,.36)
  board(sl+.36,2.004,.42,.40,true);board(sl+1.78,1.60,.41,.43,true)
  wall.naksSign('namhyeonDosirakInterior',offset,(sl+sr)*.5,2.29,rear+.082)
  for(const d of [-1.18,-2.87,-4.46])wall.round(w*.453,d,soffit-.045,soffit-.021,.059,.057,warm,warm,42)
}

export function kikoInterior(wall:Wall,glazing:GeometryBatch) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor,soffit,depth,reception,workstations,landing}=kikoSalon
  shell(wall,kikoSalon,glazing,terra)
  for(let i=0;i<landing.steps;i++){
    const front=landing.depth+i*landing.tread
    wall.fixture(w*doorLeft-.037,w*doorRight+.038,.012,floor-i*landing.riser,front,front+landing.tread,stained,21)
  }
  wall.fixture(w*doorLeft-.036,w*doorRight+.040,0,floor,.108,landing.depth,cream,21)
  const l=w*reception.left,r=w*reception.right
  wall.fixture(l,r,floor,floor+.95,-reception.far,-reception.near,plaster,21)
  wall.fixture(l-.067,r+.066,floor+.94,floor+1.004,-reception.far-.081,-reception.near+.086,oak,21)
  for(const d of [1.19,2.71,4.19,5.31]){
    const mirror=wall.segment([w*right-.031,-d-.31],[w*right-.031,-d+.31],0)
    mirror.panel(.02,mirror.width-.013,1.22,2.38,oak,.031)
    mirror.glass(.059,mirror.width-.044,1.28,2.31,reflection,1,.052,.88)
    mirror.fixture(-.076,mirror.width+.082,1.143,1.209,.012,.277,stained,21)
  }
  for(const station of workstations){
    const x=w*(station.left+station.right)*.5,d=-(station.near+station.far)*.5
    wall.round(x,d,floor+.018,floor+.064,.273,.249,metal)
    wall.round(x,d,floor+.045,floor+.48,.062,.063,metal)
    wall.fixture(x-.238,x+.239,floor+.474,floor+.571,d-.243,d+.237,dark)
    wall.fixture(x-.262,x+.263,floor+.571,floor+1.022,d-.254,d-.144,dark)
    for(const u of [x-.274,x+.276])wall.fixture(u-.028,u+.032,floor+.60,floor+.70,d-.213,d+.210,dark)
  }
  wall.fixture(w*left+.05,w*right-.05,2.25,2.28,-depth+.04,-depth+.38,stained)
  for(let i=0;i<12;i++){
    const x=w*left+.33+i*(w*(right-left)-.65)/11
    wall.round(x,-depth+.25,2.29,2.54-(i%3)*.043,.044,.039,i%2===0?plaster:terra)
  }
  for(const d of [-1.42,-2.88,-4.74]){
    wall.round(w*.463,d,soffit-.202,soffit-.042,.034,.026,frame)
    wall.round(w*.463,d,soffit-.229,soffit-.202,.061,.058,warm,warm,42)
  }
}
