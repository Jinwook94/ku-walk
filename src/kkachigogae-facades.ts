import { kkachiNorthFacade, kkachiNorthFacadeNames } from './kkachi-north-facades'
import { sadangSchoolChurchFacade, sadangSchoolNorthFacade } from './sadang-school-facades'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'

const ivory=new Color('#d2cec0')
const slate=new Color('#3c4449'), stone=new Color('#9e9f97')
const aluminum=new Color('#a1a69e'), coal=new Color('#383c3a')
const glass=new Color('#4e788b'), paleGlass=new Color('#6c8b93')
const light=new Color('#e2dfcc'), navy=new Color('#354754')

const apartmentName='제창그로힐아파트'
const churchName='해오름교회'
const miraeName='미래아파트'
const electricName='한국전기기술인협회'
const urimChurchName='우림교회'
const sadangSchoolNorthName='남부순환로 2029'
const youngrakName='남부순환로 1956'
const botapName='남부순환로 1958'
const daisoName='남부순환로 1960'
const artHillName='정호진아트힐'
const tandyName='탠디빌딩'
const inheonCladName='남부순환로 1964'
export const kkachiFacadeNames=new Set([churchName,miraeName,electricName,apartmentName,urimChurchName,sadangSchoolNorthName,youngrakName,botapName,daisoName,artHillName,tandyName,inheonCladName,...kkachiNorthFacadeNames])

function frames(wall:Wall,left:number,right:number,sill:number,head:number,depth:number,count:number,tint=glass) {
  wall.glass(left,right,sill,head,tint,1,depth,.76)
  const {width}=wall
  for(let i=0;i<=count;i++){
    const x=left+(right-left)*i/count
    wall.panel(Math.max(0,x-.024),Math.min(width,x+.024),sill,head,coal,depth+.025)
  }
  for(const y of [sill,head]){
    wall.panel(left,right,y-.025,y+.029,coal,depth+.025)
  }
}

function equipment(wall:Wall,x:number,y:number,depth:number) {
  wall.fixture(x-.245,x+.245,y,y+.32,depth,depth+.22,aluminum,20)
  for(let i=0;i<4;i++) wall.panel(x-.17,x+.17,y+.07+i*.052,y+.082+i*.052,slate,depth+.232)
}

function mirae(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const front=wall.normal[2]<-.8 && w>15
  wall.surface(0,w,-.08,h,slate,0,21,.7)
  if(!front){
    for(let row=0;row<6;row++){
      const sill=.68+row*(h-.27)/6
      for(const u of [.205,.53,.81]){
        frames(wall,w*(u-.077),w*(u+.077),sill,sill+.92,.029,2,paleGlass)
      }
    }
    return
  }
  wall.fixture(0,w,2.61,3.20,-.04,.515,slate,21,.5)
  wall.naksSign('kkachiMirae',offset,w*.55,2.91,.527)
  frames(wall,w*.08,w*.84,.22,2.50,.04,7)
  wall.panel(w*.33,w*.35,.22,2.58,aluminum,.12)
  wall.panel(w*.66,w*.68,.22,2.58,aluminum,.12)
  wall.panel(w*.47,w*.53,.22,2.53,coal,.10)
  wall.fixture(w*.04,w*.96,3.19,3.27,-.02,.38,stone)
  for(let row=0;row<5;row++){
    const y=3.48+row*(h-3.73)/5
    const head=Math.min(h-.16,y+1.30)
    wall.panel(w*.454,w*.546,y-.06,head+.09,navy,.031,21)
    for(const u of [.13,.86]){
      frames(wall,w*(u-.083),w*(u+.083),y+.23,head-.20,.041,2)
    }
    for(const u of [.35,.65]){
      const l=w*(u-.094),r=w*(u+.094)
      frames(wall,l,r,y+.22,head,.071,3)
      wall.fixture(l-.12,r+.12,y-.035,y+.13,-.021,.79,slate,21)
      wall.fixture(l-.09,r+.08,y+.11,y+.148,.73,.80,aluminum)
      wall.fixture(l-.09,r+.08,y+.71,y+.751,.735,.80,aluminum)
      for(let j=0;j<=15;j++){
        const x=l+(r-l)*j/15
        wall.fixture(x-.012,x+.015,y+.126,y+.733,.747,.779,aluminum)
      }
      equipment(wall,r-.29,y+.16,.39)
    }
  }
}

function electric(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const front=wall.normal[2]<-.82 && w>12
  wall.surface(0,w,-.08,h,ivory,0,21,.67)
  if(!front){
    for(let i=0;i<7;i++){
      const y=.84+i*(h-.5)/7
      for(const u of [.22,.50,.80]){
        frames(wall,w*(u-.057),w*(u+.057),y,y+1.05,.027,2)
      }
    }
    return
  }
  wall.fixture(0,w,0,3.38,-.062,.22,slate,21,.8)
  frames(wall,w*.063,w*.735,.13,2.78,.24,7,paleGlass)
  for(const u of [.27,.55]){
    wall.fixture(w*u-.035,w*u+.035,.12,2.89,.23,.37,coal)
    wall.fixture(w*u+.19,w*u+.24,.96,1.31,.324,.371,aluminum)
  }
  wall.panel(w*.755,w*.982,.11,2.86,coal,.236)
  wall.fixture(w*.74,w*.985,2.74,3.03,.22,.37,ivory)
  wall.naksSign('kkachiElectricDoor',offset,w*.27,3.01,.265)
  wall.fixture(0,w,3.34,3.55,-.019,.377,slate)
  const step=(h-4.9)/6
  for(let i=0;i<6;i++){
    const sill=4.20+i*step
    frames(wall,w*.153,w*.868,sill,sill+1.41,.052,12)
    frames(wall,w*.038,w*.100,sill-.06,sill+1.41,.056,1,navy)
  }
  wall.naksSign('kkachiElectric',offset,w*.576,h-.88,.095)
}

function church(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const front=wall.normal[2]>.75 && w>17
  wall.surface(0,w,0,h,ivory,0,21,.63)
  if(!front){
    if(w>7){
      frames(wall,w*.24,w*.62,2.12,h*.78,.047,3,navy)
      wall.panel(w*.69,w*.84,1.28,h*.84,light,.11,21)
    }
    return
  }
  for(const [l,r] of [[.055,.208],[.380,.538],[.574,.743]]){
    for(let i=0;i<4;i++){
      const sill=1.94+i*(h-3.86)/4
      frames(wall,w*l,w*r,sill,sill+2.39,.116,2,paleGlass)
      wall.panel(w*l-.10,w*r+.10,sill-.18,sill,stone,.215,21)
    }
  }
  const center=w*.287
  wall.round(center,.15,1.20,h-.16,w*.077,w*.077,ivory,light,21)
  for(let floor=0;floor<4;floor++){
    const sill=2.08+floor*(h-4.00)/4
    for(let bay=0;bay<8;bay++){
      const angle=(bay-3.5)*.275
      const radius=w*.078
      const x=center+Math.sin(angle)*radius
      const depth=.17+Math.cos(angle)*radius
      wall.surface(x-.13,x+.13,sill,sill+2.42,glass,depth,22)
    }
  }
  wall.fixture(w*.758,w*.895,0,h-.19,-.07,.49,ivory,21,.6)
  wall.naksSign('kkachiChurch',offset,w*.827,h*.69,.511,true)
  frames(wall,w*.901,w*.981,2.56,h*.70,.054,2,navy)
  wall.fixture(w*.06,w*.40,1.80,1.94,-.05,.88,light)
}

function growhill(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const front=wall.normal[2]>.85&&w>32
  const plinth=front?3.35:1.08
  wall.surface(0,w,-.14,plinth,stone,0,21,.74)
  wall.surface(0,w,plinth,h,ivory,0,21,.62)
  const stacks=Math.max(1,Math.round(w/4.15))
  const span=w/stacks
  for(let row=0;row<6;row++){
    const y=plinth+.22+row*(h-plinth)/6
    const high=Math.min(y+1.43,h-.11)
    for(let column=0;column<stacks;column++){
      const l=span*(column+.108),r=span*(column+.884)
      const balcony=column%4!==2
      const slat=balcony?.30:.045
      frames(wall,l,r,y,high,slat,balcony?4:2,paleGlass)
      if(!balcony)continue
      wall.fixture(l-.07,r+.06,y-.10,y-.007,-.04,.45,ivory,21,.61)
      wall.fixture(l,r,y+.405,y+.432,.365,.42,aluminum)
      for(let j=0;j<11;j++){
        const x=l+(r-l)*j/10
        wall.fixture(x-.012,x+.012,y+.025,y+.41,.388,.419,aluminum)
      }
      if((row+column)%3!==1)equipment(wall,r-.29,y+.10,.342)
    }
  }
  if(front){
    frames(wall,w*.12,w*.383,.10,2.84,.064,6)
    wall.fixture(w*.12,w*.383,2.56,2.91,.08,.165,navy)
    wall.naksSign('kkachiGs25',offset,w*.25,2.73,.180)
    wall.panel(w*.59,w*.89,.07,2.54,coal,.032)
    wall.fixture(w*.577,w*.90,2.53,2.79,-.02,.24,stone)
    wall.panel(w*.705,w*.718,.10,2.52,ivory,.083)
  }
}

const paleBrick=new Color('#c2c4c2'), shopStone=new Color('#bab9ad')
const tileGrey=new Color('#b5b4ad'), wineBrick=new Color('#694139'), daisoRed=new Color('#9b1423')
const metalTeal=new Color('#70a4b9'), displayGlass=new Color('#577277'), loadingBay=new Color('#292d2c')
const facesRoad=(wall:Wall)=>wall.normal[2]<-.78

function youngrak(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,paleBrick,0,23,1.26)
  const front=facesRoad(wall)
  if(front){
    wall.surface(0,w,0,3.24,tileGrey,.04,21,.43)
    wall.fixture(.12,w-.12,2.63,3.36,-.016,.19,navy)
    wall.naksSign('kkachiYoungrak',offset,w*.52,2.99,.202)
    frames(wall,w*.13,w*.31,.79,1.62,.06,2,displayGlass)
    for(let u=w*.135;u<w*.31;u+=.075)wall.panel(u,u+.015,.79,1.62,aluminum,.106)
    wall.shopfront(w*.61,w*.93,.09,2.44,w*.79,1.21,slate,displayGlass,.103)
  }
  for(const [row,base] of [4.21,7.22,10.18].entries()){
    for(const u of front?[.245,.529,.818]:[.26,.69]){
      const low=w*(u-.068),high=w*(u+.068)
      frames(wall,low,high,base,base+.90,.036,2,row===1?displayGlass:paleGlass)
      if(row===1&&front){
        for(let y=base+.10;y<base+.85;y+=.137)wall.panel(low+.033,high-.033,y,y+.020,metalTeal,.068)
      }
    }
  }
}

function botap(wall:Wall) {
  const {width:w,height:h}=wall
  const front=facesRoad(wall)
  const step=(h-3.10)/3
  wall.surface(0,w,0,h,shopStone,0,21,.58)
  if(front){
    wall.fixture(.09,w-.09,.02,2.62,-.01,.12,slate,21,.55)
    wall.shopfront(w*.09,w*.60,.13,2.61,w*.34,1.10,slate,paleGlass,.128)
    wall.fixture(w*.58,w*.985,.12,2.64,-.018,.156,loadingBay)
    for(let y=.20;y<2.5;y+=.143)wall.panel(w*.60,w*.966,y,y+.012,aluminum,.172)
    wall.fixture(w*.04,w*.39,2.65,3.23,-.036,.18,navy)
    wall.fixture(w*.38,w*.44,3.08,h-.19,-.018,.11,shopStone)
    frames(wall,w*.07,w*.388,3.13,h-.44,.076,3,paleGlass)
    for(let base=3.55;base<h-.6;base+=1.13)wall.panel(w*.07,w*.388,base,base+.042,slate,.121)
  }
  for(let row=0;row<3;row++){
    const y=3.06+row*step
    const rows=front?[.65,.85]:[.24,.56,.81]
    if(row===2)wall.surface(front?w*.46:0,w,y-.06,h,wineBrick,.015,23,.94)
    for(const u of rows){
      frames(wall,w*(u-.069),w*(u+.069),y+.26,y+1.36,.048,2)
    }
  }
}

function daiso(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  const front=facesRoad(wall)
  wall.surface(0,w,0,h,paleBrick,0,23,1.21)
  if(front){
    wall.shopfront(.17,w-.16,.10,2.79,w*.47,1.96,slate,displayGlass,.095)
    wall.fixture(.10,w-.10,2.75,3.36,-.032,.27,light)
    wall.fixture(.10,w-.10,2.72,2.84,.20,.32,daisoRed)
    wall.naksSign('kkachiDaiso',offset,w*.48,3.10,.287)
    wall.fixture(w*.744,w*.864,h-.2,h+.75,-.15,.15,shopStone,21,.55)
    wall.naksSign('kkachiDaisoTower',offset,w*.803,h-.56,.10)
  }
  const floors=(h-3.48)/3
  for(let row=0;row<3;row++){
    const y=3.52+row*floors
    for(const u of front?[.19,.50,.79]:[.27,.70]){
      frames(wall,w*(u-.081),w*(u+.081),y+.26,y+1.25,.054,2,displayGlass)
      wall.panel(w*(u-.082),w*(u+.083),y+.204,y+.26,aluminum,.089)
    }
  }
}

function artHill(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const road=facesRoad(wall)
  wall.surface(0,w,0,h,shopStone,0,21,.66)
  if(road||normal[0]>.78){
    const base=road?4.94:3.78
    wall.surface(.065,w-.065,base,h-.095,metalTeal,.022,22,4.2)
    if(road){
      wall.fixture(.11,w-.13,2.73,4.94,-.024,.18,shopStone,21,.66)
      frames(wall,.28,w*.772,3.26,4.67,.209,12,paleGlass)
      wall.fixture(.14,w*.780,2.86,3.41,.121,.253,slate)
      wall.naksSign('kkachiCuckoo',offset,w*.46,3.63,.268)
      wall.shopfront(.26,w*.806,.18,2.80,w*.357,1.47,slate,displayGlass,.124)
      wall.fixture(w*.818,w-.045,.06,2.75,-.02,.13,loadingBay)
      wall.fixture(w*.807,w-.04,2.67,2.91,-.027,.215,shopStone)
      wall.naksSign('kkachiArthill',offset,w*.86,h-.91,.058)
    }
    return
  }
  for(let i=0;i<7;i++){
    const base=1.47+i*(h-2)/7
    for(const u of [.21,.50,.79]) frames(wall,w*(u-.069),w*(u+.069),base,base+1.27,.045,2,paleGlass)
  }
}

const tandyGlass=new Color('#6b97aa'), stoneWhite=new Color('#b4b5ac')
const wrap=new Color('#b8c3c2'), joint=new Color('#9ba8a7'), post=new Color('#6f5145')

function inheonCladding(wall:Wall) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tileGrey,0,21,.57)
  if(!facesRoad(wall))return
  const top=h-.76
  wall.fixture(.01,w-.01,3.05,top,-.038,.17,wrap,21,.21)
  for(let y=3.26;y<top-.09;y+=.89){
    wall.surface(.03,w-.03,y,y+.032,joint,.176,6)
  }
  for(let x=1.28;x<w-.38;x+=2.76){
    wall.fixture(x-.018,x+.018,2.81,top+.07,.18,.22,joint)
    wall.fixture(x-.097,x+.097,.01,3.16,.029,.153,post)
  }
  const panels=Math.max(1,Math.round(w/4.45))
  for(let i=0;i<panels;i++){
    const a=w*(i+.08)/panels,b=w*(i+.94)/panels
    frames(wall,a,b,.19,2.87,.06,i%3===0?2:3,displayGlass)
  }
  wall.fixture(.051,w-.051,2.86,3.161,.058,.202,joint)
}

function tandy(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const road=facesRoad(wall)
  const showGlass=road||normal[0]<-.78
  wall.surface(0,w,0,h,stoneWhite,0,21,.74)
  if(!showGlass){
    for(let i=0;i<5;i++){
      const height=1.88+i*(h-2.5)/5
      for(const u of [.22,.50,.78])frames(wall,w*(u-.073),w*(u+.073),height,height+1.32,.056,2,paleGlass)
    }
    return
  }
  const left=w*.085,right=w*.936,base=4.97,top=h-2.09
  wall.surface(left,right,base,top,tandyGlass,.054,22,4.5)
  wall.fixture(left-.13,right+.13,base-.34,base,.015,.241,stoneWhite,21,.57)
  wall.fixture(left-.13,right+.13,top,top+.092,.01,.154,slate)
  if(w>13)wall.naksSign('kkachiTandy',offset,w*.49,h-1.03,.164)
  if(road)wall.naksSign('kkachiTandySale',offset,w*.35,9.82,.115)
  for(const [l,r] of [[.065,.395],[.431,.715],[.75,.943]]){
    frames(wall,w*l,w*r,.40,3.22,.073,5,paleGlass)
    wall.fixture(w*l,w*r,3.24,4.36,.02,.111,stoneWhite,21,.65)
  }
}

export function kkachiFacade(wall:Wall,name:string,offset:number) {
  if(kkachiNorthFacadeNames.has(name)) kkachiNorthFacade(wall,name,offset)
  else if(name===miraeName) mirae(wall,offset)
  else if(name===electricName) electric(wall,offset)
  else if(name===churchName) church(wall,offset)
  else if(name===urimChurchName) sadangSchoolChurchFacade(wall,offset)
  else if(name===sadangSchoolNorthName) sadangSchoolNorthFacade(wall,offset)
  else if(name===youngrakName) youngrak(wall,offset)
  else if(name===botapName) botap(wall)
  else if(name===daisoName) daiso(wall,offset)
  else if(name===artHillName) artHill(wall,offset)
  else if(name===tandyName) tandy(wall,offset)
  else if(name===inheonCladName) inheonCladding(wall)
  else growhill(wall,offset)
}
