import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { solbatHansot, solbatOneLobby, solbatPrime } from './naks-shop-layout'

const brick = new Color('#826d69')
const granite = new Color('#755950')
const windowGreen = new Color('#436566')
const windowDeep = new Color('#354f50')
const metal = new Color('#292d2b')
const plaster = new Color('#dad5c8')
const stone = new Color('#aaa39a')
const wood = new Color('#a97740')
const yellow = new Color('#deb536')
const cream = new Color('#f5e5c0')
const blue = new Color('#24578b')
const stainless = new Color('#a7afae')
const deep = new Color('#535c58')
const down=[0,-1,0] as const

function framedWindow(wall:Wall,l:number,r:number,bottom:number,top:number,sections=2,front=.102) {
  wall.panel(l-.045,r+.045,bottom-.049,top+.051,metal,front-.024)
  wall.glass(l,r,bottom,top,windowGreen,2,front,.83)
  for(let n=1;n<sections;n++){
    const x=l+(r-l)*n/sections
    wall.panel(x-.022,x+.022,bottom,top,metal,front+.015)
  }
}

function upperFront(wall:Wall){
  const w=wall.width,h=wall.height
  wall.surface(0,w,3.72,h,brick,.004,23)
  const sill=3.74,top=9.02,l=w*.291,r=w*.945
  wall.fixture(l-.087,r+.091,sill-.18,top+.116,.017,.163,metal,20)
  const rows=[sill,4.43,5.39,6.30,7.30,8.13,top]
  for(let row=1;row<rows.length;row++){
    const b=rows[row-1],t=rows[row]
    for(let col=0;col<4;col++){
      const pitch=(r-l)/4,u=l+col*pitch
      wall.glass(u+.027,u+pitch-.027,b+.023,t-.029,(row+col)%3 ? windowGreen:windowDeep,2,.169,.76)
      if((col===1&&row<=2)||(col===3&&row===4)){
        wall.panel(u+.056,u+pitch-.052,b+.081,b+.276,deep,.178)
        for(let n=0;n<3;n++){
          const y=b+.110+n*.055
          wall.panel(u+.064,u+pitch-.065,y,y+.012,stainless,.183)
        }
      }
    }
  }
  const shaftX=w*.238,shaftR=.25
  framedWindow(wall,shaftX-shaftR,shaftX+shaftR,3.57,13.84,1,.078)
  for(const y of [4.38,5.20,6.02,6.81,7.62,8.43,9.23,10.13,11.22,12.24,13.19]){
    wall.panel(shaftX-shaftR,shaftX+shaftR,y-.022,y+.022,metal,.098)
  }
  for(const [b,t,lft,rgt] of [[10.00,11.08,.318,.681],[10.13,11.05,.753,.918],
    [12.45,13.32,.318,.631],[12.45,13.32,.711,.925]]){
    framedWindow(wall,w*lft,w*rgt,b,t,2,.091)
  }
  // The street parapet rises in the center, with a pale cap visible between the trees.
  const edge=(u:number)=>h-.36+.45*Math.sin(Math.PI*u/w)
  for(let i=0;i<16;i++){
    const a=w*i/16,b=w*(i+1)/16
    wall.face([[a,h-.43],[b,h-.43],[b,edge(b)],[a,edge(a)]],.06,brick,23)
    wall.face([[a,edge(a)-.071],[b,edge(b)-.071],[b,edge(b)+.027],[a,edge(a)+.027]],.093,stone)
  }
}

function glazedBay(wall:Wall,glass:GeometryBatch,left:number,right:number,bottom:number,top:number,depth=.069){
  wall.translucentPane(glass,left+.018,right-.018,bottom+.042,top-.024,windowDeep,depth)
  for(const x of [left+.015,right-.015])wall.fixture(x-.018,x+.018,bottom,top,depth-.022,depth+.023,metal)
  for(const y of [bottom+.021,top-.013])wall.fixture(left,right,y-.015,y+.016,depth-.022,depth+.023,metal)
}

function lobby(wall:Wall,glass:GeometryBatch){
  const w=wall.width,{left,right,floor,depth}=solbatOneLobby
  const l=w*left,r=w*right,c=(l+r)*.5,half=(r-l)*.49,spring=2.56
  wall.deck(l,r,floor,-depth,.37,stone,20)
  wall.fixture(l,r,.025,.226,.06,.84,stone,20)
  wall.fixture(l,r,.21,.35,.015,.58,granite,20)
  wall.fixture(l,r,.34,floor,-.02,.38,stone,20)
  wall.side(l,floor,spring,-depth,.052,1,granite,23)
  wall.side(r,floor,spring,-depth,.052,-1,granite,23)
  wall.surface(l,r,floor,spring,deep,-depth,20)
  glazedBay(wall,glass,l+.112,c-.014,floor,2.46,-1.49)
  glazedBay(wall,glass,c+.001,r-.10,floor,2.46,-1.49)
  wall.fixture(c-.081,c-.051,floor+.71,floor+1.24,-1.46,-1.38,stainless)
  wall.fixture(c+.049,c+.083,floor+.72,floor+1.24,-1.46,-1.38,stainless)
  wall.panel(l,r,spring-.055,spring+.044,granite,.135)
  for(let n=0;n<14;n++){
    const a=n*Math.PI/14,b=(n+1)*Math.PI/14
    const arc=(angle:number):[number,number]=>[c+Math.cos(angle)*half,spring+Math.sin(angle)*.65]
    const p=arc(a),q=arc(b)
    wall.face([[c,spring],p,q,[c,spring]],.075,windowGreen,22,2)
    wall.face([p,q,[q[0],q[1]+.082],[p[0],p[1]+.082]],.150,granite)
    if(n%3===0)wall.face([[c-.028,spring],[c+.026,spring],q,p],.157,metal)
  }
}

function roomShell(wall:Wall,glass:GeometryBatch,shop:typeof solbatHansot|typeof solbatPrime,accent:Color){
  const w=wall.width,{left,right,doorLeft,doorRight,floor,soffit,depth,landing}=shop
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,floor,-depth,landing.depth,stone,20)
  wall.fixture(l,r,.02,floor-.015,-.06,landing.depth,granite,20)
  wall.ramp(a,b,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  wall.deck(l,r,soffit,-depth,0,plaster,6,[...down])
  wall.surface(l,r,floor,soffit,plaster,-depth,20)
  wall.side(l,floor,soffit,-depth,.028,1,shop===solbatHansot?wood:plaster,20)
  wall.side(r,floor,soffit,-depth,.028,-1,shop===solbatHansot?wood:plaster,20)
  glazedBay(wall,glass,l,a,floor,2.68)
  if(r-b>.10)glazedBay(wall,glass,b,r,floor,2.68)
  wall.fixture(l-.044,l+.041,0,soffit,.021,.135,accent)
  wall.fixture(l,r,2.65,2.72,-.012,.149,accent)
  const leaf=wall.segment([b-.020,.026],[b-.020,a-b+.046])
  glazedBay(leaf,glass,.012,leaf.width-.011,floor+.021,2.665,.032)
  leaf.fixture(leaf.width-.108,leaf.width-.080,floor+.79,floor+1.15,.058,.089,stainless)
}

function hansot(wall:Wall,glass:GeometryBatch,offset:number){
  roomShell(wall,glass,solbatHansot,yellow)
  const w=wall.width,s=solbatHansot,{floor}=s, l=w*s.left,r=w*s.right
  wall.fixture(l,r,2.70,3.52,.013,.277,cream,20)
  wall.fixture(l,r,2.70,2.84,.238,.292,yellow,20)
  wall.naksSign('solbatHansot',offset,(l+r)*.53,3.15,.303)
  wall.panel(l+.19,l+.71,2.949,3.255,yellow,.302)
  for(const [u,y] of [[.341,1.65],[.406,1.29],[.470,1.58],[.352,.95]]){
    wall.naksSign('solbatHansotPoster',offset,w*u,y,.079)
  }
  wall.naksSign('solbatOneAddress',offset,w*.687,2.08,.202)
  const bar=s.windowBar
  wall.fixture(w*bar.left,w*bar.right,floor+.79,floor+.866,-bar.far,-bar.near,wood,21,.52)
  for(const u of [.366,.461]){
    wall.fixture(w*u-.152,w*u+.152,floor+.42,floor+.47,-1.12,-.81,metal)
    wall.fixture(w*u-.034,w*u+.034,floor,floor+.42,-1.03,-.92,metal)
  }
  const counter=s.counter
  wall.fixture(w*counter.left,w*counter.right,floor,floor+1.01,-counter.far,-counter.near,wood,21,.51)
  wall.fixture(w*counter.left,w*counter.right,floor+.98,floor+1.055,-counter.far-.03,-counter.near+.05,stone)
  wall.fixture(w*.481,w*.571,floor+1.05,floor+1.42,-4.91,-4.53,metal,20)
  wall.surface(w*.49,w*.565,floor+1.12,floor+1.38,windowGreen,-4.513,22,2)
  wall.naksSign('solbatHansotMenu',offset,w*.487,2.47,-4.32)
  wall.fixture(w*s.kitchen.left,w*s.kitchen.right,floor,floor+.94,-s.kitchen.far,-s.kitchen.near,stainless,20)
  for(const d of [1.44,3.02,5.31])wall.ceilingRing(w*.49,-d,s.soffit-.023,.123,.036,cream,42)
}

function prime(wall:Wall,glass:GeometryBatch,offset:number){
  roomShell(wall,glass,solbatPrime,blue)
  const w=wall.width,s=solbatPrime,{floor}=s
  const l=w*s.left,r=w*s.right
  wall.fixture(l,r,2.71,3.54,.015,.232,blue,20)
  wall.naksSign('solbatPrime',offset,(l+r)*.50,3.17,.247)
  wall.naksSign('solbatPrimeWindow',offset,w*.792,1.11,.089)
  for(const x of [.729,.766,.803,.837]){
    for(const y of [1.49,1.81,2.13]){
      wall.panel(w*x-.15,w*x+.15,y-.093,y+.084,plaster,.080)
      wall.panel(w*x-.12,w*x+.12,y+.033,y+.060,blue,.083)
    }
  }
  for(const desk of [s.desk,s.backDesk]){
    wall.fixture(w*desk.left,w*desk.right,floor,floor+.75,-desk.far,-desk.near,wood,21,.55)
    const x=w*(desk.left+desk.right)*.5
    wall.fixture(x-.22,x+.22,floor+.76,floor+1.03,-desk.near-.44,-desk.near-.37,metal,20)
  }
}

export function solbatOneFacade(wall:Wall,offset:number,glass?:GeometryBatch){
  const {width:w,height:h,normal}=wall
  const street=normal[0]>.84&&normal[2]>.39&&w>10
  if(!street){
    wall.surface(0,w,0,h,brick,.006,23)
    if(normal[2]<-.73){
      for(const y of [4.54,7.25,10.49,12.58])framedWindow(wall,w*.22,w*.39,y,y+.82,1,.078)
    }
    wall.panel(0,w,h-.26,h-.12,stone,.039)
    wall.fixture(w*.78,w*.818,.27,h-.32,.017,.061,deep)
    return
  }
  upperFront(wall)
  wall.panel(0,w,3.47,3.76,granite,.043)
  for(const [a,b] of [[0,solbatOneLobby.left],[solbatOneLobby.right,solbatHansot.left],
    [solbatHansot.right,solbatPrime.left],[solbatPrime.right,1]]){
    wall.surface(w*a,w*b,0,3.64,granite,.024,23)
  }
  if(!glass) {
    wall.surface(0,w,0,3.57,deep,.012,20)
    return
  }
  lobby(wall,glass)
  hansot(wall,glass,offset)
  prime(wall,glass,offset)
}
