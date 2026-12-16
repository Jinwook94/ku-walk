import { Color } from 'three'
import type { Wall } from './gwanak-facades'

const frame=new Color('#293339')
const graphite=new Color('#383a3d')
const aluminum=new Color('#aab2b2')
const spandrel=new Color('#3a505e')
const leftGlass=new Color('#3f6677')
const rightGlass=new Color('#55768b')
const bankGlass=new Color('#92b4ba')
const red=new Color('#a32531')
const lobbyGlass=new Color('#364e50')
const clinicGlass=new Color('#adbec0')

export function keTower(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.80 && w>19
  if(!front) {
    keTowerSecondary(wall)
    return
  }

  const core=w*.813
  wall.surface(0,w,0,h,graphite,0,21,.38)
  wall.surface(core,w,5.12,h,graphite,.11,21,.34)
  for(const y of [7.64,11.90,16.30,20.60,24.94,29.32,33.65]) {
    wall.surface(core,w,y,y+.030,aluminum,.124,6)
    if(y<32) {
      wall.panel(w*.882,w*.925,y+1.62,y+2.16,frame,.133)
      wall.surface(w*.887,w*.920,y+1.67,y+2.11,rightGlass,.144,22,3.06)
    }
  }

  keCurtainWall(wall,core,h)
  keTowerPodium(wall,offset,core)
}

function keCurtainWall(wall:Wall,core:number,h:number) {
  const low=8.34, left=.075, high=h-.24
  const rail=(y:number)=>core*(.578-.322*(y-low)/(high-low))
  const levels=[low,11.9,15.96,20.12,24.20,28.34,32.46,high]
  for(const [index,sill] of levels.slice(0,-1).entries()) {
    const head=levels[index+1]
    const near=rail(sill), far=rail(head)
    wall.face([[left,sill],[near,sill],[far,head],[left,head]],.36,leftGlass,22,3.22)
    wall.face([[near,sill],[core,sill],[core,head],[far,head]],.152,rightGlass,22,3.04)
    wall.face([[near-.04,sill],[near+.055,sill],[far+.055,head],[far-.04,head]],.381,aluminum)
    // Setback closes the joint behind the raised part of the curtain wall.
    wall.face([[near+.038,sill],[near+.182,sill],[far+.182,head],[far+.038,head]],.205,spandrel)
    for(let n=1;n<8;n++) {
      const a=left+(near-left)*n/8, b=left+(far-left)*n/8
      wall.face([[a-.012,sill],[a+.012,sill],[b+.012,head],[b-.012,head]],.365,frame)
    }
    for(let n=1;n<9;n++) {
      const a=near+(core-near)*n/9, b=far+(core-far)*n/9
      wall.face([[a-.013,sill],[a+.013,sill],[b+.013,head],[b-.013,head]],.161,frame)
    }
    wall.surface(left,near,sill+.027,sill+.065,frame,.367,6)
    for(const fraction of [.10,.21,.34,.81]) {
      const y=sill+(head-sill)*fraction
      wall.surface(rail(y)+.16,core-.023,y,y+.081,frame,.216,6)
    }
    for(const fraction of [.44,.70]) {
      const y=sill+(head-sill)*fraction
      wall.surface(left,rail(y)-.054,y,y+.031,frame,.368,6)
    }
  }
  wall.panel(left,rail(high),high-.052,high+.025,aluminum,.382)
  wall.panel(rail(high),core,high-.42,high-.196,graphite,.36)
}

function keTowerPodium(wall:Wall,offset:number,core:number) {
  const {width:w}=wall
  const pier=core-.74
  wall.panel(.04,core,8.13,8.35,graphite,.23)
  wall.surface(.09,pier,4.19,8.12,clinicGlass,.121,22,1.91)
  for(let i=0;i<11;i++) {
    const x=.12+(pier-.12)*i/11
    wall.panel(x-.029,x+.029,4.19,8.12,graphite,.149)
    for(let y=4.51;y<7.57;y+=.121) {
      wall.surface(x+.087,x+(pier-.12)/11-.085,y,y+.020,aluminum,.126,6)
    }
  }
  for(const u of [.28,.52,.77]) {
    wall.surface(pier*u-.105,pier*u+.22,4.41,7.32,frame,.139,6)
  }
  wall.naksSign('naksKeTowerHair',offset,w*.115,7.81,.170)
  wall.naksSign('naksPainClinic1931',offset,w*.476,7.87,.173)
  wall.naksSign('naksKeTowerClinicUpper',offset,w*.650,10.62,.255)

  wall.surface(.12,pier,.37,4.12,bankGlass,.105,22,1.94)
  for(let i=0;i<=8;i++) {
    const x=.12+(pier-.12)*i/8
    wall.panel(x-.029,x+.029,.36,4.18,frame,.139)
  }
  wall.panel(.12,pier,.14,.36,new Color('#a4a5a0'),.136,21)
  wall.panel(.09,pier,4.06,4.30,frame,.165)
  wall.naksSign('naksKeTowerBank',offset,w*.25,3.80,.172)
  wall.panel(pier,core+.34,.09,4.38,red,.238,21)
  wall.panel(core+.27,w-.17,4.07,4.43,red,.24)
  wall.shopfront(core+.43,w-.15,.29,3.97,w*.917,1.31,graphite,lobbyGlass,.104)
  wall.panel(core+.04,w-.11,4.45,5.50,frame,.235,21)
  wall.naksSign('naksKTower',offset,w*.918,4.91,.248)
  wall.fixture(core+.41,w-.15,.022,.259,.03,.45,aluminum,20)
  wall.panel(w*.831,w*.861,.32,2.46,graphite,.165,21)
  for(let y=.58;y<2.32;y+=.22) {
    wall.surface(w*.836,w*.855,y,y+.063,aluminum,.177,6)
  }
}

function keTowerSecondary(wall:Wall) {
  const {width:w,height:h,normal}=wall
  const east=normal[0]>.75
  const stone=new Color(east?'#a9a9a3':'#797d7a')
  wall.surface(0,w,0,h,stone,0,21,.41)
  if(east) {
    wall.surface(w*.73,w,0,h,graphite,.033,21)
    for(const y of [5.16,9.30,13.45,17.60,21.84,26.01,30.25]) {
      wall.panel(w*.24,w*.307,y,y+.68,frame,.069)
      wall.panel(w*.49,w*.55,y+.16,y+.71,frame,.079)
    }
    return
  }
  for(let y=4.98;y<h-3.2;y+=4.16) {
    wall.glass(w*.19,w*.73,y,y+1.64,spandrel,1,.061,1.93)
  }
}
