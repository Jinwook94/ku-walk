import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { bonito } from './naks-shop-layout'

const charcoal=new Color('#484846')
const stone=new Color('#a3a39d')
const stoneDark=new Color('#63635f')
const blackMetal=new Color('#27292b')
const smoked=new Color('#33494e')
const windowBlue=new Color('#306687')
const glassBlue=new Color('#488ca7')
const cream=new Color('#cbc7bb')
const terracotta=new Color('#805149')
const stainedWood=new Color('#4e4138')
const woodPale=new Color('#a58c73')
const greenCanvas=new Color('#276057')
const light=new Color('#e9dbc1')
const down:[number,number,number]=[0,-1,0]

function glassBand(wall:Wall,left:number,right:number,low:number,high:number,count:number) {
  wall.glass(left,right,low,high,windowBlue,1,.057,.87)
  for(let i=0;i<=count;i++) {
    const x=left+(right-left)*i/count
    wall.panel(x-.021,x+.022,low,high,blackMetal,.072)
  }
  wall.panel(left,right,low+.26,low+.30,blackMetal,.075)
  wall.panel(left,right,high-.035,high+.027,blackMetal,.077)
}

export function dongbangFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.82&&w>19
  wall.surface(0,w,0,h,charcoal,0,21,.74)
  wall.fixture(0,w,h-.16,h,-.027,.135,stoneDark,20)
  if(!front){
    if(w>3.8){
      for(let y=4.84;y<h-1.37;y+=3.25)glassBand(wall,.38,w-.42,y,Math.min(h-.40,y+1.54),Math.round(w/1.51))
    }
    return
  }
  const floor=.21
  wall.surface(0,w,0,3.98,blackMetal,.021,20)
  wall.fixture(w*.06,w,2.98,4.10,-.043,.320,stainedWood,21)
  for(let x=w*.084;x<w-.08;x+=.148){
    wall.fixture(x-.018,x+.022,.42,2.97,.073,.194,stainedWood,21)
    wall.fixture(x-.019,x+.022,3.04,4.07,.308,.373,stainedWood,21)
  }
  for(const u of [.089,.31,.55,.76,.973]){
    const x=w*u
    wall.fixture(x-.224,x+.224,.06,3.08,-.11,.353,stone,21,.58)
  }
  wall.shopfront(w*.023,w*.133,floor,2.77,w*.079,1.36,blackMetal,smoked,.29)
  wall.fixture(0,w*.153,2.68,2.82,-.034,1.12,blackMetal,20)
  for(let i=0;i<3;i++){
    const front=.20+i*.27
    wall.fixture(.06,w*.166,.017,floor+.16+(2-i)*.12,front,front+.26,stone,20)
  }
  for(const [l,r] of [[.168,.268],[.911,.993]]){
    wall.fixture(w*l,w*r,.014,.49,.067,1.09,stone,21)
    for(let x=w*l+.28;x<w*r-.17;x+=.28){
      wall.leaves(x,.59,.43,.25,.17)
    }
  }
  wall.naksSign('sadangDongbangAgro',offset,w*.305,3.56,.390)
  for(const y of [4.77,8.02,11.24,14.46,17.71,20.91]){
    glassBand(wall,.225,w-.32,y,y+1.63,16)
  }
}

const floorTile=new Color('#8c8176')
const timber=new Color('#8b6342')
const grout=new Color('#8a7b6b')

function bonitoInterior(wall:Wall,glazing:GeometryBatch) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor,soffit,depth,tables,counter}=bonito
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.deck(l,r,floor,-depth,.08,floorTile,20)
  wall.deck(l,r,soffit,-depth,0,blackMetal,20,down)
  wall.surface(l,r,floor,soffit,cream,-depth,21)
  for(const [x,side] of [[l,1],[r,-1]] as const){
    wall.side(x,floor,soffit,-depth,0,side,grout,23)
  }
  wall.ramp(a-.10,b+.10,.13,.78,floor,floor-.24,floorTile)
  wall.fixture(l,r,.008,floor,-.016,.127,terracotta,21)
  for(const [x,y] of [[l+.021,a],[b,r-.04]]){
    wall.translucentPane(glazing,x,y,floor+.37,2.81,smoked,.089,.105)
    wall.fixture(x,y,floor+.035,floor+.37,-.02,.102,terracotta)
    const bays=Math.max(1,Math.round((y-x)/1.42))
    for(let i=0;i<=bays;i++){
      const u=x+(y-x)*i/bays
      wall.panel(u-.032,u+.032,floor,2.94,blackMetal,.128)
    }
  }
  wall.panel(l,r,2.81,2.96,blackMetal,.127)
  const open=wall.segment([b-.07,.105],[b-.07,.19-(b-a)])
  open.translucentPane(glazing,.059,open.width-.049,floor+.044,2.76,smoked,.033)
  for(const x of [.037,open.width-.032])open.panel(x-.021,x+.021,floor,2.80,blackMetal,.04)
  open.panel(.015,open.width-.012,2.749,2.815,blackMetal,.044)
  open.panel(open.width-.14,open.width-.121,floor+.84,floor+1.13,stone,.071)

  for(const {left,right,near,far} of tables){
    const x=w*left,y=w*right,d=(near+far)*.5,c=(x+y)*.5
    wall.fixture(x,y,floor+.713,floor+.765,-far,-near,timber,21)
    wall.round(c,-d,floor+.054,floor+.720,.041,.031,blackMetal)
    wall.round(c,-d,floor+.018,floor+.052,.21,.18,blackMetal)
    for(const z of [-far-.29,-near+.30]){
      wall.fixture(c-.238,c+.238,floor+.42,floor+.47,z-.21,z+.21,stainedWood,21)
      for(const u of [c-.182,c+.182])for(const k of [z-.175,z+.175]){
        wall.fixture(u-.019,u+.019,floor,floor+.43,k-.019,k+.019,blackMetal)
      }
      const back=z< -far?z-.205:z+.206
      wall.fixture(c-.221,c+.221,floor+.57,floor+.87,back-.023,back+.025,woodPale,21)
    }
  }
  const sl=w*counter.left,sr=w*counter.right
  wall.fixture(sl,sr,floor,floor+.99,-counter.far,-counter.near,timber,21)
  for(let x=sl+.039;x<sr-.03;x+=.137){
    wall.panel(x-.012,x+.014,floor+.08,floor+.946,stainedWood,-counter.near+.018)
  }
  wall.panel(sl,sr,floor+.056,floor+.091,light,-counter.near+.024,42)
  wall.fixture(sl-.072,sr+.073,floor+.989,floor+1.043,-counter.far-.04,-counter.near+.075,blackMetal,20)
  const caseLeft=sl+.36,caseRight=sl+2.21
  wall.fixture(caseLeft,caseRight,floor+1.047,floor+1.138,-counter.far+.17,-counter.near-.21,blackMetal)
  wall.fixture(caseLeft,caseRight,floor+1.588,floor+1.62,-counter.far+.17,-counter.near-.21,blackMetal)
  wall.translucentPane(glazing,caseLeft,caseRight,floor+1.12,floor+1.588,glassBlue,-counter.near-.207)
  for(const y of [floor+1.14,floor+1.38]){
    wall.deck(caseLeft+.034,caseRight-.035,y,-counter.far+.24,-counter.near-.263,stoneDark,20)
    for(let x=caseLeft+.18;x<caseRight-.10;x+=.25){
      wall.round(x,-counter.near-.38,y+.018,y+.078,.075,.057,y<floor+1.20?woodPale:light)
    }
  }
  for(const x of [sl+.57,sl+2.53,sl+4.49]){
    wall.fixture(x-.05,x+1.61,2.60,3.12,-depth+.33,-depth+.50,blackMetal)
    wall.panel(x,x+1.56,2.626,3.087,glassBlue,-depth+.510,42)
    for(let y=2.69;y<3.05;y+=.073){
      wall.panel(x+.13,x+1.28-(Math.round(y*37)%4)*.14,y,y+.014,cream,-depth+.514,42)
    }
  }
  for(const [x,d] of [[l+.63,1.94],[l+1.69,3.64],[l+2.70,5.26],[l+3.75,7.11]]){
    wall.leaves(x,-d,soffit-.49,.56,.62)
  }
  for(const x of [sl+.26,sr-.23]){
    wall.fixture(x-.10,x+.10,floor+1.03,floor+1.37,-counter.near-.28,-counter.near-.086,blackMetal)
  }
  for(const x of [l+.89,r-.89])for(const d of [1.31,3.81,6.21]){
    wall.round(x,-d,2.70,soffit-.078,.031,.029,blackMetal)
    wall.round(x,-d,2.55,2.70,.14,.087,blackMetal)
    wall.round(x,-d,2.542,2.56,.069,.073,light,light,42)
  }
}

export function saeinFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.82&&w>22
  wall.surface(0,w,front?3.61:0,h,stone,0,21,2.0)
  if(!front){
    if(w>7){
      for(let y=4.49;y<h-1.72;y+=3.10)glassBand(wall,.46,w-.44,y,Math.min(h-.36,y+1.64),Math.ceil(w/1.48))
    }
    return
  }
  const {left,right,soffit}=bonito
  wall.surface(0,w*left,0,3.62,terracotta,.031,21)
  wall.surface(w*right,w,0,3.62,stone,0,21)
  wall.surface(w*left,w*right,soffit,3.652,terracotta,.021,21)
  if(glazing) bonitoInterior(wall,glazing)
  else wall.surface(w*left,w*right,0,soffit,smoked,.021,22)
  wall.shopAwning(w*.018,w*.481,3.30,2.94,1.15,greenCanvas,greenCanvas)
  wall.naksSign('sadangBonito',offset,w*.247,3.71,.145)
  wall.naksSign('sadangBonitoAwning',offset,w*.321,2.97,1.163)
  for(const [l,r] of [[.035,.495],[.865,.972]]){
    const a=w*l,b=w*r
    wall.glass(a,b,4.11,h-.47,glassBlue,1,.09,.85)
    for(let x=a;x<=b+.01;x+=(b-a)/(l<.1?10:2))wall.panel(x-.022,x+.019,4.10,h-.465,blackMetal,.102)
    for(let y=4.10;y<h-.46;y+=1.14)wall.panel(a,b,y-.018,y+.019,blackMetal,.101)
  }
  for(const d of [-.05,-1.72]) {
    wall.fixture(w*.048,w*.502,h+1.21,h+1.37,d-.077,d+.081,stoneDark,21)
    for(let i=0;i<6;i++){
      const x=w*(.051+i*.0895)
      wall.fixture(x-.071,x+.076,h-.08,h+1.37,d-.080,d+.079,stoneDark,21)
    }
  }
  const lobby=w*.58
  wall.fixture(lobby-.99,lobby+1.32,0,5.91,-.035,.155,terracotta,21)
  wall.shopfront(lobby-.73,lobby+1.03,.22,2.87,lobby+.18,1.40,stoneDark,smoked,.172)
  wall.fixture(lobby-.81,lobby+1.10,3.46,5.47,.144,.178,stoneDark,21)
  for(let y=3.51;y<5.44;y+=.087)wall.panel(lobby-.78,lobby+1.074,y,y+.027,cream,.191)
  wall.naksSign('sadangSaeinLobby',offset,lobby+.16,3.10,.206)
}
