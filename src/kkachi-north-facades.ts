import { Color } from 'three'
import type { Wall } from './gwanak-facades'

const granite=new Color('#b2aba0'), limestone=new Color('#c5c1b7'), ivory=new Color('#cfccc4')
const plinth=new Color('#565654'), coal=new Color('#343a3b'), bronze=new Color('#6c5147')
const windows=new Color('#59878f'), teal=new Color('#60a7b2'), awning=new Color('#414c46')
const pink=new Color('#a98077'), ochre=new Color('#b19477'), white=new Color('#d8d6c8')
const aluminum=new Color('#aab1a8')

function pane(wall:Wall,left:number,right:number,sill:number,head:number,tint=windows,depth=.074) {
  wall.fixture(left-.024,right+.024,sill-.031,head+.022,depth-.036,depth,coal)
  wall.glass(left,right,sill,head,tint,1,depth+.018,.57)
  const mid=(left+right)*.5
  wall.panel(mid-.017,mid+.017,sill,head,coal,depth+.038)
}

function cage(wall:Wall,left:number,right:number,sill:number) {
  const depth=.277,head=sill+.64
  wall.fixture(left,right,sill-.063,sill-.025,.05,depth,coal)
  wall.fixture(left,right,head-.023,head+.014,.05,depth,coal)
  for(let x=left+.041;x<right;x+=.104){
    wall.fixture(x-.013,x+.013,sill-.024,head,depth-.024,depth,coal)
  }
  for(const x of [left,right]){
    wall.fixture(x-.015,x+.015,sill-.024,head,.045,depth,coal)
  }
}

function condenser(wall:Wall,x:number,sill:number) {
  wall.fixture(x-.27,x+.27,sill,sill+.35,.076,.31,aluminum)
  for(let y=sill+.072;y<sill+.32;y+=.05)wall.panel(x-.194,x+.195,y,y+.012,plinth,.316)
}

const roadFront=(wall:Wall)=>wall.normal[2]>.80 && wall.width>6

function suite(wall:Wall,offset:number) {
  const {width:w,height:h}=wall,front=roadFront(wall)
  wall.surface(0,w,0,h,granite,0,21,.79)
  if(front){
    wall.surface(0,w,0,5.78,plinth,.025,21,.62)
    wall.shopfront(w*.305,w*.949,.21,2.72,w*.666,1.50,coal,windows,.091)
    wall.fixture(w*.012,w*.267,.18,2.91,-.02,.085,coal)
    wall.fixture(w*.302,w*.950,2.72,3.11,.04,.193,awning)
    wall.naksSign('kkachiSeven',offset,w*.642,2.915,.204)
    pane(wall,w*.116,w*.754,3.23,4.91)
    for(let x=w*.16;x<w*.74;x+=.69) wall.panel(x-.018,x+.018,3.23,4.91,coal,.117)
    wall.naksSign('kkachiHeoyeon',offset,w*.409,5.13,.085)
  }
  const pitch=(h-5.78)/4
  for(let row=0;row<4;row++){
    const y=5.78+pitch*row
    wall.panel(0,w,y+.02,y+.085,plinth,.026)
    for(const u of front?[.179,.373,.570,.797,.899]:[.28,.68]){
      const fraction=front&&u>=.79?.054:.134
      const left=w*(u-fraction*.5),right=w*(u+fraction*.5)
      pane(wall,left,right,y+.72,y+2.03,bronze)
      if(front && u<.79)cage(wall,left-.031,right+.027,y+.70)
    }
  }
}

function churchRow(wall:Wall,offset:number) {
  const {width:w,height:h}=wall,front=roadFront(wall)
  wall.surface(0,w,0,h,ivory,0,21,.69)
  const towerEnd=front?w*.325:0
  if(front){
    wall.surface(.033,towerEnd,4.12,h-.12,teal,.041,22,4.5)
    wall.fixture(towerEnd-.055,towerEnd+.022,4.12,h-.11,-.01,.117,coal)
    wall.surface(towerEnd+.014,w,0,5.11,plinth,.023,21,.51)
    wall.shopfront(w*.365,w*.984,.17,2.66,w*.72,1.15,coal,windows,.115)
    wall.naksSign('kkachiFlowerShop',offset,w*.64,2.93,.140)
    wall.naksSign('kkachiJubomnal',offset,w*.66,4.50,.137)
    const c=w*.69
    wall.fixture(c-.084,c+.084,5.19,7.72,.035,.13,new Color('#d5c9a0'))
    wall.fixture(c-.444,c+.47,6.78,6.99,.037,.133,new Color('#d5c9a0'))
  }
  const spacing=(h-6.98)/6
  for(let row=0;row<6;row++){
    const low=6.95+row*spacing
    const centers=front?[.49,.72,.90]:[.25,.53,.82]
    for(const u of centers)pane(wall,w*(u-.061),w*(u+.061),low,low+1.03)
  }
}

type RowStyle = {
  floor:number, band?:Color, surface:Color, front:readonly number[],
  wide:number, first:number, cages?:boolean, balconies?:boolean, stair?:boolean,
}

const jOne:RowStyle={floor:7,surface:ivory,front:[.13,.34,.58,.81],wide:.142,first:3.8,cages:true}
const filmShop:RowStyle={floor:5,surface:limestone,front:[.20,.52,.78],wide:.224,first:2.73,stair:true}
const castle:RowStyle={floor:5,surface:limestone,front:[.21,.53,.79],wide:.153,first:2.48,stair:true}
const emerald:RowStyle={floor:8,surface:ivory,band:pink,front:[.18,.47,.76],wide:.245,first:1.85,balconies:true}
const evergreen:RowStyle={floor:8,surface:ochre,band:pink,front:[.15,.38,.62,.85],wide:.182,first:1.7,balconies:true}
const gio:RowStyle={floor:4,surface:limestone,front:[.49],wide:.744,first:2.95}

function northernRow(wall:Wall,offset:number,style:RowStyle) {
  const {width:w,height:h}=wall,front=roadFront(wall)
  const levels=Math.max(1,style.floor-1)
  const height=(h-style.first-.35)/levels
  wall.surface(0,w,0,h,style.surface,0,21,.58)
  if(front){
    if(style.stair){
      wall.fixture(w*.893,w*.985,style.first-.12,h-.25,-.08,.22,plinth)
      wall.surface(w*.903,w*.974,style.first,h-.37,teal,.244,22,4.5)
    }
    wall.surface(.03,w-.03,0,style.first,plinth,.027,21,.56)
    wall.shopfront(w*.061,w*.925,.14,Math.min(2.57,style.first-.09),w*.56,1.13,coal,windows,.101)
    if(style===gio)wall.naksSign('kkachiGio',offset,w*.54,h-.56,.057)
  }
  const anchors=front?style.front:(w>8?[.25,.64]:[.52])
  for(let row=0;row<levels;row++){
    const floor=style.first+row*height
    if(front && style.band)wall.panel(.025,w-.025,floor-.21,floor+.025,style.band,.034)
    for(const [bay,u] of anchors.entries()){
      const width=w*(front?style.wide:.18)
      const left=w*u-width*.5,right=w*u+width*.5
      const sill=floor+.23,head=Math.min(h-.23,sill+height*.56)
      pane(wall,left,right,sill,head)
      if (front && style.cages && bay!==3 && (row+bay)%5!==4) cage(wall,left,right,sill-.12)
      if (front && style.balconies) {
        wall.fixture(left-.054,right+.051,sill-.245,sill-.147,-.012,.335,style.surface)
        cage(wall,left,right,sill-.160)
      }
      if(front && (style.balconies||style.cages) && (row+bay*3)%4===1)condenser(wall,right-.13,sill+.15)
    }
  }
}

const rows:Record<string,RowStyle>={
  '제이원': jOne,'남부순환로 1959': filmShop,'캐스빌': castle,
  '낙성대에메랄드아파트': emerald,'낙성대늘푸른아파트2차': evergreen,'지오빌딩': gio,
}

export const kkachiNorthFacadeNames=new Set(['더스위트오피스텔','남부순환로 1955',...Object.keys(rows)])

export function kkachiNorthFacade(wall:Wall,name:string,offset:number) {
  if(name==='더스위트오피스텔')suite(wall,offset)
  else if(name==='남부순환로 1955')churchRow(wall,offset)
  else northernRow(wall,offset,rows[name])
}
