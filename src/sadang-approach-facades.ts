import { sadangGarage, sadangGarageBuilding } from './naks-shop-layout'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { naksLabels } from './neighborhood-labels'

const ivory = new Color('#d2c9b8')
const concrete = new Color('#aaaead')
const tile = new Color('#c4c7c6')
const coal = new Color('#35383b')
const grey = new Color('#626b6b')
const glass = new Color('#435f70')
const blue = new Color('#45768e')
const teal = new Color('#46847f')
const brick = new Color('#96624d')
const russet = new Color('#74484c')
const white = new Color('#e0dfd9')
const red = new Color('#ae2d32')
const yellow = new Color('#ebc735')
const green = new Color('#438959')
const pink = new Color('#c75c87')

type Label = keyof typeof naksLabels
type Profile = (wall: Wall, offset: number, front: boolean) => void

function window(wall: Wall, l: number, r: number, low: number, high: number, panes: number, tint = glass, depth = .105) {
  wall.panel(l-.038,r+.038,low-.038,high+.038,coal,depth-.025)
  wall.glass(l,r,low,high,tint,1,depth,.67)
  for (let i=1;i<panes;i++) {
    const x=l+(r-l)*i/panes
    wall.panel(x-.022,x+.022,low,high,grey,depth+.013)
  }
}

function rows(wall: Wall, l: number, r: number, bottom: number, top: number, floors: number, bays: number, gaps: number, tint = glass) {
  const rise=(top-bottom)/floors, span=(r-l)/bays
  for (let floor=0;floor<floors;floor++) {
    const base=bottom+floor*rise
    const shade=floor%4===2 ? tint.clone().lerp(grey,.14) : tint
    for(let bay=0;bay<bays;bay++) {
      const x=l+bay*span
      window(wall,x+gaps*.5,x+span-gaps*.5,base+rise*.22,base+rise*.82,2,shade)
    }
  }
}

function shop(wall: Wall, offset: number, left: number, right: number, key: Label, fascia: Color, trim = coal, y = 3.1) {
  const {width:w}=wall, l=w*left, r=w*right, center=(l+r)*.5
  wall.shopfront(l,r,.19,y-.42,center,Math.min(1.25,(r-l)*.46),trim,glass,.14)
  if(right-left>.16) {
    for (const x of [l+(r-l)*.23,r-(r-l)*.23])wall.panel(x-.025,x+.025,.20,y-.45,trim,.184)
  }
  wall.fixture(l-.05,r+.05,y-.35,y+.32,.025,.25,fascia,20)
  wall.naksSign(key,offset,center,y,.272)
}

function lotteria(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,concrete,0,21,2.0)
  if(!front) {
    rows(wall,.22,w-.22,1.2,h-1.3,4,Math.max(1,Math.round(w/4.8)),.64);return
  }
  rows(wall,w*.045,w*.944,3.02,h-1.15,4,5,1.14)
  for(const u of [.045,.367,.684,.958])wall.fixture(w*u-.13,w*u+.13,3.48,h-.29,.019,.21,tile,21)
  shop(wall,offset,.025,.248,'sadangSalmon',ivory,brick)
  shop(wall,offset,.257,.390,'sadangPalm',ivory,grey)
  shop(wall,offset,.401,.552,'sadangShinhan',new Color('#1e5c91'),blue)
  shop(wall,offset,.573,.965,'sadangLotteria',red,red,3.31)
  wall.shopAwning(w*.568,w*.971,2.96,2.64,1.05,red,red)
}

function vinoTower(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,russet,0,21,2.4)
  if(!front) {
    const bands=Math.max(1,Math.round(w/4.4))
    rows(wall,.18,w-.18,2.9,h-.35,7,bands,.72,glass)
    return
  }
  const left=w*.044, right=w*.724
  wall.surface(left,right,3.4,h-.23,glass,.034,20)
  for(let floor=0;floor<7;floor++) {
    const low=3.53+floor*(h-3.87)/7, rise=(h-3.87)/7
    window(wall,left,right,low+.08,low+rise-.18,6,blue)
    wall.fixture(left-.05,right+.07,low+rise-.20,low+rise-.09,.049,.20,grey,21)
    window(wall,w*.807,w*.96,low+.65,low+rise-.36,2,glass)
  }
  shop(wall,offset,.043,.479,'sadangDaiso',white,coal,3.36)
  shop(wall,offset,.497,.961,'sadangVino',coal,coal,3.36)
  wall.naksSign('sadangDental',offset,w*.429,7.26,.155)
}

function pharmacy(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,ivory,0,21,2.1)
  if(!front) {
    rows(wall,.27,w-.27,2.4,h-.65,3,Math.max(1,Math.round(w/4.5)),.94,blue);return
  }
  // The blue glazing sweeps inward as it rises between the ivory panels.
  const bands=[[.11,.89],[.14,.84],[.22,.72],[.32,.61],[.39,.55],[.43,.54],[.45,.52]]
  for(let i=1;i<bands.length;i++) {
    const rise=(h-4.37)/(bands.length-1), low=3.38+(i-1)*rise, high=low+rise
    const [l,r]=bands[i-1],[nextL,nextR]=bands[i]
    wall.face([[w*l,low],[w*r,low],[w*nextR,high],[w*nextL,high]],.074,coal,20)
    const panes=4
    for(let pane=0;pane<panes;pane++) {
      const u=pane/panes, v=(pane+1)/panes
      wall.face([
        [w*(l+(r-l)*u)+.029,low+.031],[w*(l+(r-l)*v)-.029,low+.031],
        [w*(nextL+(nextR-nextL)*v)-.029,high-.031],[w*(nextL+(nextR-nextL)*u)+.029,high-.031],
      ],.081,i%2===0?blue:glass,1)
    }
  }
  for(const y of [4.92,8.51,12.04])window(wall,w*.07,w*.135,y,y+.59,1)
  shop(wall,offset,.071,.922,'sadangPeace',white,teal)
}

function imha(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,ivory,0,23,1.7)
  rows(wall,.24,w-.24,front?3.18:1.15,h-.79,3,Math.max(2,Math.round(w/4.9)),1.04)
  if(!front)return
  wall.fixture(0,w,3.42,3.55,.025,.24,white,20)
  shop(wall,offset,.045,.245,'sadangKt',white,teal)
  shop(wall,offset,.361,.599,'sadangCu',white,coal)
  shop(wall,offset,.637,.948,'sadangCompose',yellow,coal)
  wall.naksSign('sadangEton',offset,w*.495,8.83,.154)
}

function optical(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,white,0,21,2.0)
  if(!front) {
    rows(wall,.32,w-.31,1.48,h-.79,3,Math.max(1,Math.round(w/4.1)),1.0)
    return
  }
  wall.fixture(.15,w-.13,4.45,5.62,.032,.166,russet,20)
  for(let y=4.49;y<5.55;y+=.09)wall.panel(.18,w-.17,y,y+.019,coal,.183)
  window(wall,w*.055,w*.918,5.75,h-.92,5,teal)
  shop(wall,offset,.051,.458,'sadangOptical',red,red)
  shop(wall,offset,.488,.951,'sadangShin',white,blue)
}

function nesco(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tile,0,21,2.3)
  if(!front) {
    rows(wall,.30,w-.30,3.0,h-1.1,7,Math.max(1,Math.round(w/4.9)),1.16,blue);return
  }
  const levels=[3.72,8.09,13.05,18.68,24.31,29.94,35.57,41.20]
  for(const [floor,low] of levels.slice(0,-1).entries()) {
    for(const [l,r] of [[.046,.272],[.302,.547],[.578,.799],[.834,.967]]) {
      window(wall,w*l,w*r,low+.46,levels[floor+1]-.37,4,floor%2 ? glass : blue)
    }
  }
  wall.fixture(w*.018,w*.984,3.76,3.86,.035,.262,pink,20)
  wall.naksSign('sadangNescoClinic',offset,w*.686,10.36,.142)
  wall.panel(w*.279,w*.837,6.29,7.05,pink,.136)
  wall.naksSign('sadangNescoScreening',offset,w*.558,6.66,.151)
  shop(wall,offset,.031,.191,'sadangPaik',yellow,yellow)
  shop(wall,offset,.208,.425,'sadangBaek',ivory,coal)
  wall.shopAwning(w*.214,w*.421,2.76,2.55,.91,russet,russet)
  shop(wall,offset,.443,.575,'sadangGolf',coal,coal)
  shop(wall,offset,.59,.782,'sadangDongjin',white,teal)
  wall.shopAwning(w*.585,w*.790,2.74,2.54,.78,green,green)
  shop(wall,offset,.801,.973,'sadangGs',white,teal)
}

function lemmeilleur(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tile,0,21,2.3)
  if(!front) {
    rows(wall,.24,w-.24,3.34,h-.43,14,Math.max(2,Math.round(w/3.44)),.64,blue)
    return
  }
  wall.fixture(w*.01,w*.14,3.29,h-.37,.015,.18,brick,23,1.8)
  rows(wall,w*.143,w*.961,3.36,h-.34,14,7,.53,blue)
  for(let i=0;i<13;i++){
    const y=5.35+i*(h-5.83)/13
    wall.fixture(w*.159,w*.948,y-.039,y+.039,.094,.21,grey,20)
  }
  shop(wall,offset,.034,.338,'sadangRamen',coal,coal)
  shop(wall,offset,.689,.962,'sadangClavi',white,coal)
  wall.naksSign('sadangClavi',offset,w*.73,6.21,.153)
  wall.fixture(w*.351,w*.679,.10,2.95,-.036,.15,grey,21)
  wall.shopfront(w*.409,w*.611,.18,2.81,w*.51,1.67,coal,teal,.204)
}

function dowon(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,brick,0,5,0)
  if(!front) {
    rows(wall,.34,w-.34,1.09,h-.9,8,Math.max(1,Math.round(w/4.9)),1.46)
    return
  }
  rows(wall,w*.047,w*.953,6.92,h-.84,6,5,1.1)
  window(wall,w*.092,w*.718,3.84,6.85,5,glass)
  window(wall,w*.77,w*.924,4.61,6.84,2)
  wall.naksSign('sadangOneRoom',offset,w*.418,5.11,.135)
  shop(wall,offset,.089,.560,'sadangDowon',coal,coal)
  shop(wall,offset,.571,.741,'sadangSeafood',coal,coal)
  window(wall,w*.756,w*.929,.56,2.74,2)
}

function supermarket(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,white,0,21,2)
  if(!front) {
    if(wall.normal[0]<-.85)rows(wall,.32,w-.32,2.65,h-.82,2,Math.max(1,Math.round(w/4.3)),1.15)
    return
  }
  const l=w*.04, r=w*.964, center=(l+r)*.5
  const eaves=h*.70, ridge=h+.10
  wall.fixture(l,r,eaves-.07,eaves+.04,-8.38,.31,grey,20)
  wall.gableRoof(l,r,-8.38,.31,eaves,ridge,grey,white)
  for(let x=l+.07;x<r;x+=.175) {
    const top=eaves+(ridge-eaves)*(1-Math.abs(x-center)/(center-l))
    wall.panel(x,x+.024,h*.62,top-.046,concrete,.322)
  }
  wall.naksSign('sadangGym',offset,w*.627,h*.80,.342)
  window(wall,w*.062,w*.934,3.62,h*.60,7)
  shop(wall,offset,.065,.535,'sadangLotteSuper',white,red)
  shop(wall,offset,.562,.934,'sadangGymSmall',coal,coal)
}

export const sadangJeongseok = '정석빌딩'
export const sadangJeongseokRoofRise = 3.64
export const sadangJeongseokRoof = new Color('#654746')
const brownRoof = sadangJeongseokRoof
const lightStone = new Color('#b8b6ac')
const goldStone = new Color('#bfa47b')

function shinhan(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tile,0,21,2.0)
  if(!front) {
    rows(wall,.21,w-.22,2.65,h-.56,Math.max(2,Math.round((h-2.65)/3.1)),Math.max(1,Math.round(w/3.8)),.65)
    return
  }
  const stories=Math.max(2,Math.round((h-3.5)/3.1))
  const rise=(h-3.63)/stories
  for(let i=0;i<stories;i++) {
    const y=3.67+i*rise
    window(wall,w*.028,w*.968,y+.23,y+rise-.43,7,glass)
    wall.fixture(.018,w-.024,y-.13,y+.026,.012,.23,tile,20)
  }
  wall.shopfront(.44,w-.48,.32,2.96,w*.34,1.45,grey,glass,.16)
  wall.fixture(.081,w-.083,2.91,3.91,-.04,.69,white,20)
  wall.naksSign('sadangSkinDogs',offset,w*.372,3.49,.717)
  wall.naksSign('sadangNursing',offset,w*.54,9.24,.122)
}

function clinic2065(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,white,0,21,2.5)
  if(!front) {
    rows(wall,.18,w-.16,2.52,h-.4,2,Math.max(1,Math.round(w/3.8)),.56)
    return
  }
  for(const [i,y] of [3.80,7.24].entries()) {
    window(wall,w*.087,w*.331,y,y+1.29,2,teal)
    window(wall,w*.41,w*.69,y,y+1.29,3,teal)
    window(wall,w*.808,w*.928,y+.02,y+1.25,1,glass)
    if(i===0)wall.naksSign('sadangChoi',offset,w*.532,y+1.56,.16)
  }
  shop(wall,offset,.04,.675,'sadangLee',white,grey)
  wall.shopfront(w*.713,w*.955,.18,2.72,w*.857,1.13,teal,teal,.163)
  wall.fixture(w*.016,w*.984,.03,.18,-.03,.49,lightStone,20)
}

function jeongseok(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  if(!front) {
    wall.surface(0,w,0,h,concrete,0,23,1.8)
    rows(wall,.20,w-.20,2.95,h-.87,5,Math.max(1,Math.round(w/3.4)),.68,glass)
    return
  }
  const roofBase=h
  const coreHeight=h+sadangJeongseokRoofRise
  wall.surface(0,w,0,roofBase,concrete,0,23,1.8)
  wall.surface(0,w*.183,roofBase,coreHeight-1.61,coal,0,20)
  const coreL=w*.017,coreR=w*.166,coreMid=(coreL+coreR)*.5
  let previous:[number,number]=[coreL,.14]
  const panels=10
  for(let index=1;index<=panels;index++) {
    const angle=index*Math.PI/panels
    const current:[number,number]=[coreMid-(coreR-coreMid)*Math.cos(angle),.14+1.06*Math.sin(angle)]
    const span=wall.segment(current,previous)
    span.surface(0,span.width,.38,coreHeight-1.55,coal,0,20)
    for(let level=0;level<8;level++) {
      const step=(coreHeight-2.1)/8, y=.48+level*step
      window(span,.013,span.width-.013,y,y+step-.116,1,glass,.045)
    }
    previous=current
  }
  const archBottom=coreHeight-1.60, archRise=2.23
  for(let i=0;i<12;i++) {
    const l=i/12,r=(i+1)/12
    const peak=(v:number)=>archBottom+archRise*Math.sqrt(1-(v*2-1)**2)
    const x=coreL+(coreR-coreL)*l,x2=coreL+(coreR-coreL)*r
    wall.face([[x,archBottom],[x2,archBottom],[x2,peak(r)],[x,peak(l)]],.269,coal,20)
    const a=l+.011, b=r-.011
    wall.face([[x+.039,archBottom+.016],[x2-.039,archBottom+.016],[x2-.039,peak(b)-.12],[x+.039,peak(a)-.12]],.284,glass,1)
  }
  const roofL=w*.184,roofR=w*.991
  wall.fixture(roofL-.07,roofR+.095,roofBase-.20,roofBase+.013,-.07,.49,coal,20)
  for(let i=0;i<7;i++) {
    const x=roofL+(roofR-roofL)*(i+.57)/7, half=.64
    const y=roofBase+.21
    wall.fixture(x-half,x+half,y,y+1.09,-1.38,.464,coal)
    wall.gableRoof(x-half-.115,x+half+.115,-1.63,.56,y+1.07,y+1.62,brownRoof,coal)
    window(wall,x-half+.12,x+half-.12,y+.12,y+1.04,2,glass,.486)
  }
  for(let floor=0;floor<4;floor++) {
    const y=3.48+floor*(roofBase-3.57)/4
    const rise=(roofBase-3.57)/4
    window(wall,w*.189,w*.976,y+.14,y+rise-.62,15,floor===0?teal:glass)
    wall.fixture(w*.18,w*.979,y+rise-.65,y+rise-.15,.026,.245,concrete,23,1.7)
  }
  shop(wall,offset,.184,.500,'sadangBakery',new Color('#364d59'),coal)
  wall.shopAwning(w*.183,w*.504,2.73,2.50,.83,brownRoof,brownRoof)
  shop(wall,offset,.508,.749,'sadangIdeco',coal,coal)
  shop(wall,offset,.755,.981,'sadangMg',coal,blue)
  wall.shopAwning(w*.756,w*.981,2.73,2.45,.91,blue,blue)
  wall.naksSign('sadangStarDance',offset,w*.40,10.79,.270)
  wall.naksSign('sadangKiku',offset,w*.40,13.97,.270)
}

function sallet(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,ivory,0,21,2.1)
  rows(wall,.16,w-.16,front?3.19:1.2,h-.30,front?2:3,Math.max(1,Math.round(w/2.7)),.48,teal)
  if(!front)return
  shop(wall,offset,.075,.925,'sadangSallet',white,grey,2.76)
  wall.fixture(0,w-.03,h-.21,h,-.01,.19,coal,20)
}

function jinyoung(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,lightStone,0,21,2.2)
  if(!front) {
    rows(wall,.22,w-.22,1.01,h-.6,6,Math.max(1,Math.round(w/3.5)),.8,teal)
    return
  }
  const rise=(h-3.76)/5
  for(let i=0;i<5;i++) {
    const y=3.79+i*rise
    window(wall,.29,w-.27,y+.44,y+rise-.67,9,i%2===0?glass:blue)
    wall.fixture(.21,w-.21,y+.22,y+.38,.021,.155,grey,20)
  }
  shop(wall,offset,.032,.598,'sadangKolping',coal,coal)
  shop(wall,offset,.634,.955,'sadangPiano',lightStone,grey)
  wall.naksSign('sadangDxnce',offset,w*.522,6.66,.154)
}

function sarang(wall: Wall, _offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,lightStone,0,23,1.74)
  rows(wall,.32,w-.32,1.48,h-.65,9,Math.max(1,Math.round(w/3.2)),.68)
  if(!front||w<7.2)return
  for(const u of [.055,.945])wall.fixture(w*u-.09,w*u+.09,.12,h-.27,.024,.17,grey,20)
}

function yonghun(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,goldStone,0,21,2.0)
  if(!front) {
    rows(wall,.20,w-.20,2.40,h-.45,8,Math.max(1,Math.round(w/3.6)),.60,teal)
    return
  }
  wall.fixture(w*.034,w*.966,3.62,h-.46,.008,.47,goldStone,21,2.0)
  const rise=(h-4.11)/8
  for(let i=0;i<8;i++) {
    const y=3.75+i*rise
    window(wall,w*.078,w*.921,y+.25,y+rise-.53,7,i===5?glass:teal,.522)
    wall.fixture(w*.053,w*.948,y+.051,y+.163,.405,.583,goldStone,20)
  }
  shop(wall,offset,.053,.571,'sadangYang',ivory,coal,3.19)
  wall.shopfront(w*.62,w*.948,.27,3.01,w*.79,1.40,grey,teal,.182)
  wall.ramp(w*.606,w*.957,.10,1.06,3.21,3.11,grey)
  wall.naksSign('sadangIam',offset,w*.646,23.71,.614)
}

function architectureHall(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,ivory,0,21,2.1)
  if(!front) {
    rows(wall,.21,w-.21,2.83,h-1.04,7,Math.max(1,Math.round(w/3.9)),.92,glass)
    return
  }
  const rise=(h-4.95)/7
  for(let i=0;i<7;i++) {
    const y=3.58+i*rise
    for(const u of [.156,.377,.609,.825]) {
      const half=w*(i%3===0?.065:.078)
      wall.fixture(w*u-half-.078,w*u+half+.078,y+.34,y+rise-.35,-.014,.126,grey,21)
      window(wall,w*u-half,w*u+half,y+.59,y+rise-.76,2,glass,.15)
    }
  }
  wall.naksSign('sadangArchitecture',offset,w*.510,h-1.18,.134)
  wall.naksSign('sadangM',offset,w*.726,10.20,.142)
  shop(wall,offset,.04,.554,'sadangDream',white,blue)
  wall.shopAwning(w*.035,w*.560,2.73,2.47,1.13,blue,blue)
  wall.shopfront(w*.582,w*.944,.21,2.89,w*.775,1.48,grey,teal,.16)
}

function seniorCenter(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tile,0,21,2.2)
  if(!front) {
    rows(wall,.21,w-.24,3.1,h-.51,9,Math.max(1,Math.round(w/2.46)),.56,teal)
    return
  }
  const rise=(h-4.14)/9
  const l=w*.209,r=w*.953
  wall.fixture(l,r,5.17,h-.408,.022,.114,grey,20)
  for(let i=0;i<9;i++) {
    const y=3.71+i*rise
    window(wall,l+.058,r-.049,y+.18,y+rise-.056,5,i%3===1?glass:teal,i===0?.18:.395)
    if(i===1||i===4||i===7)wall.fixture(l-.076,r+.082,y+.06,y+.22,.056,.55,grey,20)
    window(wall,w*.03,w*.171,y+.33,y+rise-.36,2,blue)
  }
  shop(wall,offset,.052,.942,'sadangSenior',new Color('#6d827a'),coal,3.23)
  wall.ramp(w*.056,w*.94,.125,1.28,2.84,2.77,grey)
}

const beigeMetal = new Color('#8e8171')
const cloud = new Color('#d5cfc1')
const darkBrick = new Color('#5f554e')
const purple = new Color('#743458')
const awningRed = new Color('#b95048')

function daejeong(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,ivory,0,21,2.2)
  if(front) {
    wall.fixture(.02,w-.012,h-.24,h-.12,.022,.17,white,20)
    wall.surface(0,w,.018,2.95,concrete,.029,21,2.0)
    window(wall,.22,w*.24,.24,2.54,4,glass)
    for(const u of [.362,.72])window(wall,w*u,w*(u+.16),.32,2.41,3,glass)
    wall.naksSign('sadangAurora',offset,w*.655,3.43,.118)
    for(const u of [.055,.772,.928])wall.fixture(w*u-.055,w*u+.055,3.19,h-.165,.013,.13,lightStone,20)
  }else if(w>6&&normal[2]<-.5)rows(wall,.16,w-.16,1.2,h-.68,3,Math.max(1,Math.round(w/4.2)),1.24)
}

function wbSkin(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,grey,0,21,2.0)
  if(!front) {
    rows(wall,.2,w-.2,2.1,h-.54,5,Math.max(1,Math.round(w/4.0)),.99,teal)
    return
  }
  const l=w*.192,r=w*.872
  wall.surface(l,r,1.90,h-.10,teal,.029,20)
  const total=19, rise=(h-3.22)/total
  for(let row=0;row<total;row++) {
    const y=2.97+row*rise
    window(wall,l,r,y,y+rise-.026,26,row%4===1?teal:blue,.085)
  }
  for(const [from,to] of [[0,.150],[.889,1]]) {
    wall.fixture(w*from,w*to,2.81,h-.03,-.039,.427,concrete,21)
    for(let x=w*from+.055;x<w*to-.015;x+=.18)wall.panel(x,x+.023,3.14,h-.09,grey,.448)
  }
  for(const u of [.154,.877])window(wall,w*u,w*(u+.027),1.68,h-.52,1,blue,.168)
  wall.fixture(w*.032,w*.43,2.33,3.18,-.018,.46,ivory,20)
  wall.shopfront(w*.071,w*.445,.19,2.28,w*.382,1.37,coal,glass,.155)
  wall.shopfront(w*.716,w*.979,.22,2.76,w*.798,1.45,coal,teal,.174)
  wall.naksSign('sadangWbSkin',offset,w*.09,h-.73,.482)
}

function serviceGarage(wall: Wall, offset: number, front: boolean) {
  const {width:w,height:h}=wall
  const {left,right,floor,soffit,depth,centerPost,tireRack,rearBench,landing}=sadangGarage
  wall.surface(0,w,front?soffit:0,h,beigeMetal,0,20)
  for(let y=front?soffit+.09:.35;y<h-.13;y+=.29) {
    wall.panel(0,w,y,y+.017,lightStone,.041)
    wall.panel(0,w,y+.149,y+.169,darkBrick,.043)
  }
  if(!front) {
    if(w>4)window(wall,.74,w-.76,4.57,5.89,3,teal)
    return
  }
  const l=w*left,r=w*right
  wall.surface(0,l,0,soffit,beigeMetal,0,20)
  wall.surface(r,w,0,soffit,beigeMetal,0,20)
  wall.deck(l,r,floor,-depth,.10,grey,20)
  wall.deck(l,r,soffit,-depth,0,coal,20,[0,-1,0])
  wall.surface(l,r,floor,soffit,coal,-depth,20)
  wall.side(l,floor,soffit,-depth,0,1,darkBrick,20)
  wall.side(r,floor,soffit,-depth,0,-1,darkBrick,20)
  wall.ramp(l,r,.12,.12+landing.run,floor,floor-landing.rise,grey)
  wall.fixture(w*centerPost.left,w*centerPost.right,.025,soffit,-centerPost.far,.06,grey)
  const rackLeft=w*tireRack.left,rackRight=w*tireRack.right
  wall.fixture(rackLeft,rackRight,.25,.35,-tireRack.far,-tireRack.near,grey)
  for(let i=0;i<3;i++) {
    for(let j=0;j<3;j++) {
      const tire=wall.segment([rackLeft,-3.76-i*.56],[rackRight,-3.76-i*.56])
      tire.disc(tire.width*.5,.66+j*.53,.04,.238,coal)
      tire.disc(tire.width*.5,.66+j*.53,.053,.116,grey)
    }
  }
  wall.fixture(w*rearBench.left,w*rearBench.right,floor,.98,-rearBench.far,-rearBench.near,darkBrick,20)
  for(const d of [1.55,4.12])wall.deck(l+.24,r-.26,soffit-.036,-d-.065,-d+.06,ivory,42,[0,-1,0])
  serviceGarageFront(wall,offset)
}

function serviceGarageFront(wall:Wall,offset:number) {
  const {width:w,height:h}=wall
  wall.shopAwning(w*.026,w*.510,3.49,2.91,1.06,awningRed,awningRed)
  wall.fixture(w*.045,w*.487,2.80,3.07,1.021,1.078,ivory,20)
  wall.naksSign('sadangGarageAwning',offset,w*.266,2.928,1.093)
  shop(wall,offset,.523,.795,'sadangGarageOffice',new Color('#bd9b39'),coal,2.88)
  window(wall,w*.831,w*.971,.38,2.65,3,glass)
  for(const center of [.197,.388,.572])window(wall,w*center-.58,w*center+.58,4.86,5.95,2,teal)
  wall.fixture(w*.096,w*.755,4.83,5.06,.031,.257,purple,20)
  wall.naksSign('sadangTire',offset,w*.471,4.999,.272)
  wall.fixture(w*.600,w*.979,h-1.42,h-.49,.030,.214,darkBrick,20)
  wall.fixture(0,w,h-.183,h+.021,.025,.17,white,20)
}

function hanil(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,cloud,0,21,2.3)
  if(!front) {
    rows(wall,.21,w-.22,1.39,h-.61,3,Math.max(1,Math.round(w/3.1)),.74)
    return
  }
  for(const y of [3.89,7.13]) {
    window(wall,w*.042,w*.734,y,y+1.39,7,glass)
    window(wall,w*.821,w*.951,y,y+1.41,2,blue)
  }
  wall.fixture(w*.744,w*.795,.20,h-.12,.015,.197,cloud,21)
  shop(wall,offset,.033,.493,'sadangBoseok',ivory,russet)
  shop(wall,offset,.516,.964,'sadangHanil',coal,new Color('#868073'))
}

function kettler(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,concrete,0,23,1.9)
  if(!front) {
    rows(wall,.20,w-.20,1.30,h-.54,3,Math.max(1,Math.round(w/3.35)),.81,teal)
    return
  }
  window(wall,w*.062,w*.246,2.68,h-.41,2,glass)
  for(const y of [3.70,7.34])window(wall,w*.304,w*.928,y,y+1.65,5,teal)
  wall.fixture(w*.274,w*.301,.05,h-.32,.018,.16,concrete,21)
  wall.naksSign('sadangKettler',offset,w*.631,7.28,.145)
  shop(wall,offset,.292,.957,'sadangKettler',white,blue)
  wall.fixture(w*.285,w*.960,.045,.202,-.032,.63,ivory,20)
  wall.fixture(w*.285,w*.960,.188,.285,-.026,.40,ivory,20)
}

function dongjin(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,tile,0,21,2.25)
  if(!front) {
    rows(wall,.17,w-.18,2.01,h-.49,5,Math.max(1,Math.round(w/3.5)),.78,glass)
    return
  }
  const rise=(h-4.03)/4
  for(let i=0;i<4;i++){
    const y=3.67+i*rise
    window(wall,w*.076,w*.872,y+.17,y+rise-.18,5,blue)
    wall.fixture(w*.057,w*.883,y+.06,y+.14,.028,.174,grey,20)
    window(wall,w*.913,w*.965,y+.34,y+rise-.44,1,glass)
  }
  shop(wall,offset,.404,.858,'sadangEmart',new Color('#aeb1b1'),blue)
  wall.shopAwning(w*.399,w*.868,2.79,2.64,.66,blue,blue)
  wall.shopfront(w*.876,w*.973,.20,2.72,w*.930,.89,grey,glass,.147)
  wall.fixture(w*.059,w*.380,.19,2.74,-.020,.094,new Color('#98755a'),20)
}

function yunga(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,brick,0,23,1.7)
  if(!front) {
    rows(wall,.13,w-.13,.72,h-.44,3,Math.max(1,Math.round(w/2.8)),.60,teal)
    return
  }
  for(const y of [3.82,7.16]){
    window(wall,w*.058,w*.526,y,y+1.45,4,teal)
    window(wall,w*.585,w*.935,y+.15,y+1.46,3,glass)
  }
  shop(wall,offset,.031,.493,'sadangYunga',darkBrick,russet)
  shop(wall,offset,.515,.934,'sadangRadio',white,grey)
  wall.shopAwning(w*.056,w*.491,2.82,2.61,.75,awningRed,awningRed)
}

function musicAnnex(wall:Wall) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,brick,0,23,1.73)
  if(w>3.1)rows(wall,.16,w-.16,1.28,h-.56,3,Math.max(1,Math.round(w/2.8)),.74,glass)
}

function neotis(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,lightStone,0,21,2.13)
  if(!front) {
    rows(wall,.19,w-.18,2.96,h-.67,6,Math.max(1,Math.round(w/3.2)),1.07)
    return
  }
  const columns=[.182,.272,.359,.446,.538]
  for(let i=0;i<6;i++){
    const y=4.17+i*(h-4.91)/6
    for(const u of columns)window(wall,w*u-.4,w*u+.4,y,y+1.07,1,glass)
    window(wall,w*.757,w*.930,y-.27,y+1.48,3,teal)
  }
  wall.surface(w*.749,w*.941,.44,h-.46,glass,.039,20)
  for(let i=0;i<14;i++){
    const y=.51+i*(h-.95)/14
    window(wall,w*.764,w*.925,y+.034,y+(h-.95)/14-.035,4,teal)
  }
  window(wall,w*.106,w*.135,4.74,h-.40,1,blue)
  wall.shopfront(w*.503,w*.661,.26,2.94,w*.588,1.35,coal,teal,.153)
  wall.naksSign('sadangNeotis',offset,w*.584,3.44,.145)
  window(wall,w*.048,w*.412,.48,2.91,6,glass)
}

function animalHospital(wall:Wall,offset:number,front:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,grey,0,23,1.76)
  if(!front) {
    rows(wall,.16,w-.16,1.31,h-.49,3,Math.max(1,Math.round(w/3)),.74,glass)
    return
  }
  window(wall,w*.127,w*.884,4.15,5.71,3,glass)
  window(wall,w*.154,w*.903,7.22,8.92,3,glass)
  shop(wall,offset,.055,.948,'sadangVet',new Color('#777a69'),teal)
}

const profiles = new Map<string, readonly [number, Profile]>([
  ['대정빌딩',[1,daejeong]], ['유일빌딩',[1,wbSkin]], [sadangGarageBuilding,[1,serviceGarage]],
  ['남부순환로 2041',[1,hanil]], ['남부순환로 2043',[1,kettler]], ['동진빌딩',[1,dongjin]],
  ['남부순환로 2047',[1,yunga]], ['남부순환로 2047-1',[1,musicAnnex]],
  ['네오티스빌딩',[1,neotis]], ['남부순환로 2051',[1,animalHospital]],
  ['남부순환로 2053',[1,shinhan]], ['남부순환로 2065',[1,clinic2065]], [sadangJeongseok,[1,jeongseok]],
  ['남부순환로 2069',[1,sallet]], ['진영빌딩',[1,jinyoung]], ['사랑의 뜨락',[1,sarang]],
  ['용훈빌딩',[1,yonghun]], ['건축회관',[1,architectureHall]], ['사당어르신종합복지관',[1,seniorCenter]],
  ['남부순환로 2055',[1,lotteria]], ['남부순환로 2057',[1,vinoTower]],
  ['남부순환로 2059',[1,pharmacy]], ['임하빌딩',[1,imha]],
  ['남부순환로 2062',[-1,optical]], ['네스코N타워',[-1,nesco]],
  ['르메이에르강남타워',[-1,lemmeilleur]], ['도원회관',[-1,dowon]],
  ['남부순환로 2074',[-1,supermarket]],
])

export const hasSadangApproachFacade = (name: string) => profiles.has(name)

export function sadangApproachFacade(wall: Wall, name: string, offset: number) {
  const profile=profiles.get(name)
  if(profile) profile[1](wall,offset,wall.normal[2]*profile[0]>.90&&wall.width>(name==='남부순환로 2069'||name==='남부순환로 2051'?5.1:7.2))
}
