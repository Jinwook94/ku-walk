import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { printPassage } from './ku-print-passage'
import { ricoStair, ricoLevel, parkingMarker, printFloorLevel, printFrontNormal, printPoint, printRooms } from './ku-print-house-layout'

export const kuPrintSigns=[
  {artwork:'kuPrintModern',text:'현대문화사',caption:'922-3376 · 922-3367',background:'#e5d8da',ink:'#ad667d',width:3.85,height:1.14},
  {artwork:'kuPrintGong',text:'空 文 化 社',caption:'TEL:924-7953·929-4906 FAX:924-7953',background:'#d8d2c6',ink:'#eee8da',width:4.74,height:1.15},
  {artwork:'kuPrintDining',text:'고기장인',caption:'서울 미트볼 & 파스타',background:'#1e222d',ink:'#27292e',width:6.72,height:.84},
  {artwork:'kuRico',text:'리코퀸',background:'#c25b9f',ink:'#fff0df',width:1.72,height:.75},
  {artwork:'kuRicoSide',text:'리코퀸',background:'#93356f',ink:'#f7d59d',width:.92,height:2.18},
  {text:'디지털복사/출력·칼라복사/출력·제본·SCAN',caption:'학위논문제작·보고서/학회지·대형출력',background:'#e2bb49',ink:'#352e22',width:2.01,height:.26},
  {text:'Copy & Print',background:'transparent',ink:'#522d40',width:1.43,height:.25},
  {text:'현대문화사  1호점',background:'transparent',ink:'#462f3c',width:1.19,height:.15},
  {text:'현대문화사  2호점',background:'transparent',ink:'#462f3c',width:1.19,height:.15},
  {text:'현대문화사',caption:'복 사',background:'#e2bd46',ink:'#281e17',width:.78,height:.37},
  {artwork:'kuGongLeaf',text:'空복사',background:'#ddd2bd',ink:'#202643',width:.47,height:1.48},
  {text:'복사제본전문점',background:'transparent',ink:'#252630',width:1.88,height:.24},
  {text:'주차금지',background:'#e5d4ba',ink:'#b04837',width:.34,height:.115},
  {text:'Paper',background:'#ece4d4',ink:'#338e99',width:.36,height:.12},
] as const

const brick=new Color('#845643')
const waterproofing=new Color('#5e554a')
const aluminum=new Color('#7f7767')
const silver=new Color('#b9afa0')
const glazing=new Color('#576974')
const stairGlass=new Color('#7d8c8e')
const white=new Color('#d0c8b6')
const kiosk=new Color('#d7bb72')
const salmon=new Color('#af795e')
const dark=new Color('#373733')
const printRoomWalls=new Color('#d4c6aa')
const roomFloor=new Color('#9c9384')
const tube=new Color('#e8dfc3')
const metal=new Color('#8c887d')
const paper=new Color('#d7d8c9')
const printer=new Color('#525350')
const glassTint=new Color('#66838d')
const windowTrim=new Color('#4c4038')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function kuPrintHouseWall(wall:Wall,geo:Geography,bottom:number,offset:number,panes?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const street=normal[0]>.86 && normal[2]<-.27 && w>13
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const baseline=printFloorLevel(7.35,ground)-bottom
  if (!street) {
    wall.surface(0,w,0,h,brick,0,21,9.39)
    if (w>5.5) for (const floor of [0,1,2,3]) {
      for (const fraction of [.21,.53,.79]) {
        const u=w*fraction,sill=baseline+.91+floor*3.10
        if (sill+.98<h-.23) window(wall,u-.52,u+.52,sill,sill+.98,.031,1)
      }
    }
    wall.fixture(0,w,h-.24,h,0,.16,waterproofing,21)
    return
  }

  const y=(h:number)=>baseline+h
  const groundSignBottom=y(2.47),groundSignTop=y(3.59)
  wall.surface(0,w,groundSignBottom,h,brick,0,21,9.39)
  for (const [a,b] of [[0,.26],[3.78,4.00],[8.50,8.73],[12.39,12.64],[14.29,w]]) {
    const edge=a===0 || a>14
    wall.fixture(a,b,0,groundSignBottom,0,.13,edge ? brick : silver,21,edge ? 9.39 : 2.9)
  }

  for (const [i,room] of printRooms.entries()) {
    const floor=printFloorLevel(room.door,ground)-bottom
    const doorLow=room.door-room.opening*.5,doorHigh=room.door+room.opening*.5
    const openingHeight=groundSignBottom-.13
    const mullion=i===1?kiosk:aluminum
    const a=doorHigh+.032,b=room.right-.032,center=(a+b)/2
    const yellow=new Color('#dcad2e')
    const pane=(face:Wall,l:number,r:number,low:number,high:number)=>{
      if(panes) face.translucentPane(panes,l,r,low,high,glassTint,-.023,.2)
      else face.glass(l,r,low,high,glassTint,1,-.023,.56)
    }
    for(const u of [room.left,doorLow,doorHigh,room.right]) wall.fixture(u-.03,u+.03,floor,openingHeight,-.07,.02,mullion)
    wall.fixture(room.left,room.right,openingHeight-.06,groundSignBottom,-.09,.04,mullion)
    pane(wall,room.left+.03,doorLow-.03,floor,openingHeight-.06)
    pane(wall,a,b,floor+.13,openingHeight-.06)
    wall.fixture(a,b,floor,floor+.13,-.065,.04,silver)
    wall.surface(a,b,floor+.13,floor+1.10,i===1?metal:aluminum,-.03,6)
    if(i!==1) {
      wall.surface(a,b,floor+.25,floor+.36,yellow,.004,6)
      wall.signFace(offset+5,b-a-.02,.25,center,floor+1.25,.007)
      wall.signFace(offset+6,1.62,.26,center,floor+1.78,.006)
      wall.signFace(offset+(i===0?7:8),1.38,.15,center,floor+1.535,.006)
    } else {
      wall.signFace(offset+11,1.93,.24,center,floor+1.38,.01)
      wall.surface(a,b,openingHeight-.24,openingHeight-.21,yellow,.005,6)
      for(let j=0;j<6;j++) {
        const h=floor+j*.228
        wall.fixture(5.69,6.13,h,h+.22,-.71,-.32,paper)
        wall.signFace(offset+13,.39,.16,5.91,h+.105,-.31)
      }
    }
    const door=wall.segment([doorLow-.015,.028],[doorLow-.12,.96])
    pane(door,.025,door.width-.025,floor+.04,openingHeight-.087)
    for(const u of [.014,door.width-.014]) door.fixture(u-.014,u+.014,floor,openingHeight-.065,-.045,.005,mullion)
    for(const h of [floor,openingHeight-.11]) door.fixture(0,door.width,h,h+.04,-.045,.005,mullion)
    door.fixture(door.width-.09,door.width-.064,floor+.82,floor+1.14,.008,.074,silver)
    if(i===1) {
      door.fixture(.18,.76,floor+.33,floor+1.96,-.055,.02,dark)
      door.signFace(offset+10,1.59,.55,.47,floor+1.14,.024,true)
    } else {
      door.surface(.03,door.width-.03,floor+.047,floor+1.25,stairGlass,-.029,6)
      door.signFace(offset+9,.87,.39,.47,floor+1.36,.011)
    }
    wall.deck(room.left,room.right,floor,-room.far,.038,roomFloor,8)
    wall.deck(room.left,room.right,floor+2.58,-room.far,-.025,white,6,down)
    wall.surface(room.left,room.right,floor,floor+2.59,printRoomWalls,-room.far,6)
    wall.fixture(room.left-.025,room.left+.049,floor,floor+2.58,-room.far,0,printRoomWalls)
    wall.fixture(room.right-.049,room.right+.025,floor,floor+2.58,-room.far,0,printRoomWalls)
    wall.fixture(room.left+.10,room.right-.13,floor,floor+.94,-room.counter-.67,-room.counter,metal)
    wall.fixture(room.left+.09,room.right-.12,floor+.94,floor+.996,-room.counter-.72,-room.counter+.035,paper)
    const backEquipment=(room.left+room.right)*.5+.24
    for (const [u,d,p] of [[backEquipment,-room.counter-.32,.66],[room.right-.65,-2.88,.64]]) {
      wall.fixture(u-p*.5,u+p*.5,floor,floor+1.21,d-.37,d+.30,printer)
      wall.fixture(u-p*.5-.024,u+p*.5+.024,floor+1.19,floor+1.37,d-.36,d+.32,paper)
      wall.fixture(u-.32,u+.29,floor+1.035,floor+1.08,d+.30,d+.326,dark)
      wall.fixture(u-.14,u+.04,floor+1.37,floor+1.397,d+.02,d+.19,glazing)
    }
    // Shelving faces the entry aisle from behind the counter.
    const shelf=room.left+.10,stop=room.right-.14
    for(let row=0;row<3;row++) {
      const h=floor+1.04+row*.425
      wall.fixture(shelf,stop,h,h+.047,-room.far+.02,-room.far+.49,wood)
      for(let j=0;j<10;j++) {
        const u=shelf+j*(stop-shelf)/10
        const top=h+.24+((row*13+j*7+i)%5)*.032
        wall.fixture(u+.016,u+.14,h+.048,top,-room.far+.08,-room.far+.44,j%3===0?kiosk:paper)
        wall.surface(u+.026,u+.117,top-.078,top-.048,printer,-room.far+.45,6)
        wall.fixture(u+.15,u+.23,h+.048,top-.04,-room.far+.09,-room.far+.43,j%2?glassTint:salmon)
      }
    }
    const monitor=room.door+.24
    wall.fixture(monitor-.047,monitor+.047,floor+.99,floor+1.23,-room.counter-.19,-room.counter-.12,metal)
    wall.fixture(monitor-.31,monitor+.31,floor+1.14,floor+1.495,-room.counter-.18,-room.counter-.095,dark)
    wall.surface(monitor-.28,monitor+.28,floor+1.174,floor+1.47,glazing,-room.counter-.09,6)
    for(const depth of [-1.18,-3.4,-5.32]) wall.fixture(room.left+.34,room.right-.34,floor+2.46,floor+2.515,depth-.046,depth+.043,tube)
  }

  const {u,d,radius}=parkingMarker
  const foot=ground(...printPoint(u,d))-bottom+.043
  const orange=new Color('#bb533d')
  wall.round(u,-d,foot,foot+.08,radius,radius,orange)
  wall.round(u,-d,foot+.08,foot+.59,radius,.063,orange)
  wall.round(u,-d,foot+.59,foot+.75,.062,.062,orange)
  for(let n=0;n<24;n++) {
    const edge=(i:number):[number,number]=>[u+.212*Math.cos(i*Math.PI/12),foot+.73+.212*Math.sin(i*Math.PI/12)]
    wall.face([[u,foot+.73],edge(n),edge(n+1),[u,foot+.73]],-d+.078,orange)
  }
  wall.signFace(offset+12,.36,.122,u,foot+.73,-d+.084)
  const signs=[[.20,3.83,0],[3.83,8.56,1],[8.56,12.56,0],[12.55,14.29,3]]
  for (const [a,b,i] of signs) {
    wall.fixture(a,b,groundSignBottom-.047,groundSignTop+.05,0,.32,silver,21)
    wall.signFace(offset+i,b-a-.03,groundSignTop-groundSignBottom,(a+b)*.5,(groundSignTop+groundSignBottom)*.5,.327)
  }
  drawRico(wall,printFloorLevel(ricoStair.center,ground)-bottom,groundSignBottom,groundSignTop,offset)

  for (const [a,b] of [[.37,3.35],[4.37,7.96],[8.54,11.84]]) {
    window(wall,a,b,y(3.65),y(5.70),.052,2)
    for (const u of [a+.25,b-.24]) {
      wall.surface(u-.20,u+.25,y(3.77),y(5.64),stairGlass,.057,22,.29)
    }
  }
  wall.fixture(3.34,10.14,y(5.60),y(6.60),.038,.16,dark)
  wall.signFace(offset+2,6.76,.86,6.74,y(6.11),.166)
  for (const [a,b] of [[.55,2.67],[4.12,6.13],[7.38,9.28],[10.27,11.90]]) {
    window(wall,a,b,y(7.11),y(8.28),.062,2)
    const u=b-.53
    const unit=y(6.86)
    wall.fixture(u-.39,u+.39,unit,unit+.46,.11,.47,white,21)
    wall.disc(u-.13,unit+.221,.479,.146,metal)
    wall.disc(u-.13,unit+.221,.485,.110,dark)
    for (let grille=0;grille<5;grille++) {
      const n=unit+.07+grille*.073
      wall.surface(u-.285,u+.028,n,n+.01,aluminum,.489,6)
    }
    for (const bracket of [-.27,.27]) wall.fixture(u+bracket-.026,u+bracket+.026,unit-.16,unit,-.015,.455,dark)
  }
  const wellLeft=12.37,wellRight=13.55
  wall.fixture(wellLeft-.07,wellRight+.069,y(3.65),y(11.42),0,.13,aluminum,21)
  for(let iy=0;iy<29;iy++) for(let ix=0;ix<5;ix++){
    const u=wellLeft+.23*ix,v=y(3.72)+.26*iy
    wall.surface(u+.011,u+.221,v+.014,v+.244,stairGlass.clone().multiplyScalar(.88+((ix*3+iy)%5)*.054),.146,22,.11)
  }
  const roofLine=h-.32
  window(wall,.53,3.29,y(10.89),roofLine-.18,.042,2)
  window(wall,9.30,11.79,y(10.88),roofLine-.17,.041,2)
  const curve=(u:number)=>.11+.72*(1-((u-6.41)/2.78)**2)
  for(let i=0;i<14;i++){
    const a=3.63+5.56*i/14,b=3.63+5.56*(i+1)/14
    const segment=wall.segment([a,curve(a)],[b,curve(b)])
    segment.fixture(0,segment.width,y(9.77),y(10.80),-.063,.043,salmon,21,2.9)
    segment.glass(.012,segment.width-.012,y(10.80),roofLine-.13,glazing,1,.032,1.09)
    segment.fixture(0,segment.width,roofLine-.15,roofLine+.032,-.12,.116,silver)
    if (i%2===0) segment.fixture(0,.033,y(10.77),roofLine-.12,-.02,.068,windowTrim)
  }
  wall.fixture(0,w,roofLine,h,.012,.39,waterproofing,21)
  wall.deck(0,w,roofLine+.08,-.05,.40,white,6,down)
}

const wood=new Color('#8d795b')
function window(wall:Wall,a:number,b:number,sill:number,head:number,depth:number,bars:number) {
  if(head-sill<.24) return
  wall.surface(a-.061,b+.06,sill-.061,head+.061,windowTrim,depth-.010,6)
  wall.glass(a,b,sill,head,glazing,1,depth,1.12)
  wall.fixture(a-.052,b+.053,sill-.067,sill-.01,depth-.019,depth+.17,aluminum)
  for(let i=1;i<bars;i++) {
    const u=a+(b-a)*i/bars
    wall.fixture(u-.024,u+.026,sill,head,depth,depth+.019,silver)
  }
}

export function kuPrintWalkway(batch:GeometryBatch,geo:Geography) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  printPassage(batch,ground)
  const [fx,fz]=printFrontNormal
  const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=printPoint(u,d);return [x,y,z]}
  for(let i=0;i<28;i++){
    const a=14.64*i/28,b=14.64*(i+1)/28
    const A=printFloorLevel(a,ground),B=printFloorLevel(b,ground)
    batch.quad(at(a,-.97,A),at(b,-.97,B),at(b,.14,B),at(a,.14,A),silver,up,8,0,b-a,1.11)
    for(let j=0;j<3;j++){
      const u=a+(b-a)*j/3,v=u+.008
      const h=printFloorLevel(u,ground)+.003
      batch.quad(at(u,-.97,h),at(v,-.97,h),at(v,.06,h),at(u,.06,h),waterproofing,up,6)
    }
    for(let j=0;j<6;j++){
      const d=-.966+j*.174
      batch.quad(at(a,d,A+.002),at(b,d,B+.002),at(b,d+.008,B+.002),at(a,d+.008,A+.002),waterproofing,up,6)
    }
    batch.quad(at(a,-.99,A-.20),at(b,-.99,B-.20),at(b,-.99,B),at(a,-.99,A),aluminum,[fx,0,fz],21,2.9,b-a,.20)
  }
}

function drawRico(wall:Wall,base:number,lintel:number,top:number,offset:number) {
  const {left,right,center,start,run,end,count,rise}=ricoStair
  const violet=new Color('#532345'),pink=new Color('#f143aa'),blue=new Color('#63c8cc')
  const slate=new Color('#444249'),stone=new Color('#756b6e')
  const bottom=base+ricoLevel(end)
  wall.deck(left,right,base,-start,.10,slate,8)
  wall.fixture(left-.055,left,bottom,lintel,-end,0,slate)
  wall.fixture(right,right+.06,bottom,lintel,-end,0,violet)
  wall.fixture(left,right,bottom,base+2.52,-end-.06,-end,slate)
  wall.deck(left,right,base+2.49,-end,.06,slate,6,down)
  for(let i=0;i<count;i++){
    const d=start+i*run,h=base-(i+1)*rise
    wall.deck(left,right,h,-d-run,-d,stone,21)
    wall.surface(left,right,h,h+rise,slate,-d,6)
    wall.deck(left,right,h+.006,-d-run,-d-run+.042,silver,6)
    for(const u of [left+.01,right-.04]) {
      wall.fixture(u,u+.027,h+.21,h+.25,-d-run,-d,u< center?blue:pink)
      if(i%3===0) wall.round(u,-d,h,h+rise+.948,.018,.018,silver)
    }
  }
  const last=start+count*run
  wall.deck(left,right,bottom,-end,-last,stone,21)
  const side=wall.segment([right,-start],[right,-last])
  const rail=(h:number,t:number)=>side.face([[0,h],[side.width,h-count*rise],[side.width,h-count*rise+t],[0,h+t]],.056,silver)
  rail(base+.93,.052)
  const opposite=wall.segment([left,-last],[left,-start])
  opposite.face([[0,bottom+.93],[opposite.width,base+.93],[opposite.width,base+.98],[0,bottom+.98]],.052,silver)
  wall.fixture(left,right,lintel-.145,lintel,-.09,.105,aluminum)
  for(const h of [bottom+.07,bottom+2.18]) wall.fixture(left+.12,right-.12,h,h+.035,-end,-end+.05,pink)
  for(const u of [left+.12,right-.16]) wall.fixture(u,u+.041,bottom+.07,bottom+2.18,-end,-end+.05,blue)
  for(const u of [left+.34,right-.34]){
    wall.fixture(u-.023,u+.023,top-.03,top+.24,.07,.59,dark)
    wall.fixture(u-.14,u+.14,top+.14,top+.24,.47,.64,metal)
    wall.deck(u-.118,u+.118,top+.137,.49,.62,tube,6,down)
  }
  const wing=wall.segment([right,.91],[right,-.05])
  wing.fixture(0,.96,base,lintel,-.029,.035,blue)
  wing.signFace(offset+4,lintel-base-.085,.88,.48,(base+lintel)*.5,.042,true)
  wall.fixture(right+.076,right+.304,base+1.21,base+1.43,.11,.146,blue)
  wall.fixture(left-.01,left+.016,base+1.24,base+2.1,-1.01,-.05,metal)
  const blade=wall.segment([right+.17,.13],[right+.17,1.14])
  blade.fixture(0,1,top+.43,top+2.83,-.075,.075,metal)
  for(const face of [blade,wall.segment([right+.17,1.14],[right+.17,.13])]){
    face.surface(.025,.985,top+.46,top+1.73,dark,.079,6)
    face.surface(.025,.985,top+1.73,top+2.81,white,.079,6)
    face.signFace(offset+2,.90,.33,.5,top+2.23,.083)
  }
}
