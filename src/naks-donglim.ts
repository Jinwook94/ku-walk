import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { donglimAgu, donglimGukbap, lensmeShop } from './naks-shop-layout'
import { lensme1924 } from './naks-lensme'
import { donglimAguRestaurant } from './naks-donglim-agu'
import { donglimGukbap102 } from './naks-donglim-gukbap'

const stone=new Color('#aaa395')
const pale=new Color('#bcb8aa')
const darkStone=new Color('#7a7971')
const slate=new Color('#333c40')
const charcoal=new Color('#353937')
const frame=new Color('#4a514f')
const aluminum=new Color('#979c96')
const glass=new Color('#577e90')
const darkGlass=new Color('#3e565b')
const silver=new Color('#a3a5a0')
const black=new Color('#262825')

export function donglim1924(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if(normal[2] >= -.78) {
    wall.surface(0,w,0,h,stone,0,21,.64)
    donglimSide(wall)
    return
  }

  const {left,right,floor,soffit}=lensmeShop
  wall.surface(0,w,soffit,h,stone,0,21,.64)
  wall.surface(0,w*donglimGukbap.left,0,soffit,stone,0,21,.64)
  wall.surface(w*donglimGukbap.right,w*left,0,soffit,stone,0,21,.64)
  wall.surface(w*donglimGukbap.left,w*donglimGukbap.right,0,donglimGukbap.floor,stone,0,21,.64)
  wall.surface(w*donglimGukbap.left,w*donglimGukbap.right,donglimGukbap.soffit,soffit,stone,0,21,.64)
  const {hall}=donglimAgu
  wall.surface(w*right,w*hall.left,0,soffit,stone,0,21,.64)
  wall.surface(w*hall.right,w,0,soffit,stone,0,21,.64)
  wall.surface(w*hall.left,w*hall.right,hall.head,soffit,stone,0,21,.64)
  wall.surface(w*left,w*right,0,floor,stone,0,21,.64)
  const podium=.115
  wall.surface(w*podium,w*.837,4.15,25.72,pale,.107,21,.72)
  wall.panel(w*.053,w*.119,4.10,h-.42,pale,.212,21)
  wall.panel(w*.808,w*.872,4.10,h-.45,pale,.208,21)
  verticalStairWindows(wall)
  upperOffices(wall)
  podiumSigns(wall,offset)
  groundFloor(wall,offset,glazing)
}

function verticalStairWindows(wall:Wall) {
  const {width:w,height:h}=wall
  const left=w*.876,right=w*.941
  wall.panel(left,right,3.51,h-.48,slate,.074)
  for(let y=3.68;y<h-.8;y+=2.28) {
    const high=Math.min(h-.55,y+2.15)
    wall.surface(left+.021,right-.021,y,high,glass,.093,22,2.41)
    wall.surface(left+.019,right-.018,y-.11,y+.015,frame,.106,6)
    if (Math.round(y/2.28)%3===1) {
      wall.surface(left+.024,right-.024,y+.31,y+.62,darkGlass,.116,6)
    }
  }
}

function upperOffices(wall:Wall) {
  const {width:w,height:h}=wall
  wall.panel(w*.116,w*.818,23.61,27.15,slate,.151,21)
  const steps=[24.86,24.62,24.31,24.05,23.79,23.48,23.81,24.14,24.53,25.02,25.52,26.04]
  for(const [index,top] of steps.entries()) {
    const left=w*(.116+.702*index/steps.length)
    const right=w*(.116+.702*(index+1)/steps.length)
    wall.surface(left,right,22.56,top,pale,.168,21,.71)
  }

  const columns=[[.135,.254],[.299,.415],[.465,.579],[.647,.796]] as const
  const verticals=[[.258,.291],[.419,.457],[.585,.642]] as const
  const bottom=27.18, pitch=(h-bottom-.89)/11
  for(const [l,r] of verticals) wall.panel(w*l,w*r,bottom,h-.43,darkStone,.121,21)
  for(let level=0;level<11;level++) {
    const sill=bottom+level*pitch+.24
    const head=sill+pitch*.72
    for(const [index,[left,right]] of columns.entries()) {
      const l=w*left,r=w*right
      wall.surface(l-.073,r+.076,sill-.063,head+.059,frame,.042,6)
      wall.surface(l,r,sill,head,glass,.068,22,2.67)
      wall.surface(l,r,sill+pitch*.46,sill+pitch*.484,frame,.092,6)
      wall.surface(l,r,sill+pitch*.22,sill+pitch*.241,frame,.092,6)
      const frameAt=l+(r-l)*(index===3?.32:.70)
      wall.surface(frameAt-.023,frameAt+.023,sill,head,frame,.097,6)
      wall.panel(l-.082,r+.083,sill-.103,sill-.027,aluminum,.128)
    }
    for(const [u,width] of [[.275,.16],[.438,.16],[.615,.22]]) {
      const x=w*u
      wall.fixture(x-width,x+width,sill+.30,sill+.77,.125,.229,silver)
      wall.surface(x-.057,x+.061,sill+.414,sill+.655,frame,.232,6)
    }
  }
  wall.panel(w*.12,w*.817,h-.39,h-.083,stone,.17,21)
}

function podiumSigns(wall:Wall,offset:number) {
  const w=wall.width
  const rows=[
    {y:11.67,labels:['naksNail1924','naksDonglimBilliards']},
    {y:9.96,labels:['naksDonglimArchitect','naksDonglimAguRail']},
    {y:8.24,labels:['naksHan1924','naksDonglimSkin']},
  ] as const
  const railShadow=new Color('#4d5553')
  const railFace=new Color('#a6aaa4')
  for(const {y,labels} of rows) {
    for(const [index,[left,right]] of [[.137,.431],[.471,.794]].entries()) {
      const l=w*left,r=w*right
      wall.fixture(l,r,y-.08,y+.036,.154,.269,railShadow)
      wall.fixture(l+.014,r-.014,y+.017,y+.087,.214,.299,railFace)
      for(const end of [l+.036,r-.036]) {
        wall.fixture(end-.020,end+.020,y-.081,y+.092,.224,.303,frame)
      }
      wall.naksSign(labels[index],offset,(l+r)*.5,y+.38,.229)
    }
  }
  const skinBay=w*.632
  for(const x of [skinBay-1.27,skinBay+1.27]) {
    wall.fixture(x-.48,x+.48,8.45,8.76,.124,.169,new Color('#a9b6a9'))
  }
  wall.fixture(w*.132,w*.800,12.87,13.41,.109,.224,charcoal)
  wall.naksSign('naksGymboxx1924',offset,w*.295,13.28,.257)
  wall.naksSign('naksGymboxxHangul1924',offset,w*.666,13.35,.251)
  wall.naksSign('naksDonglimGymFloor',offset,w*.797,12.91,.244)
  wall.naksSign('naksClinic1924',offset,w*.449,7.58,.127)
  wall.fixture(w*.232,w*.684,7.25,7.318,.113,.228,aluminum)
  clinicWindows(wall,offset)
}

function clinicWindows(wall:Wall,offset:number) {
  const w=wall.width
  const transoms=[new Color('#4e6361'),new Color('#3f5857'),new Color('#536865')]
  const clinicGlass=new Color('#344e4d')
  for(const [left,right,paneCount] of [[.124,.424,4],[.482,.803,5]]) {
    const l=w*left,r=w*right
    wall.fixture(l-.039,r+.037,4.96,7.14,.113,.178,frame)
    for(let pane=0;pane<paneCount;pane++) {
      const p=l+(r-l)*pane/paneCount,q=l+(r-l)*(pane+1)/paneCount
      wall.surface(p+.018,q-.018,4.99,6.52,clinicGlass,.185,22,1.45)
      wall.surface(p+.018,q-.018,6.58,7.10,transoms[pane%transoms.length],.185,22,1.38)
      wall.surface(p+.024,q-.027,6.489,6.53,slate,.194,6)
    }
  }
  wall.naksSign('naksDonglimClinicGlass',offset,w*.681,6.008,.200)
  for(const [u,span] of [[.156,.52],[.212,.58],[.277,.46],[.389,.52],[.524,.54],[.601,.60],[.666,.58],[.745,.55]]) {
    const x=w*u
    wall.fixture(x-span*.5,x+span*.5,5.03,5.47,.151,.366,silver)
    wall.disc(x,5.25,.145,.370,aluminum)
    wall.disc(x,5.25,.114,.372,frame)
    wall.disc(x,5.25,.061,.374,slate)
  }
}

function groundFloor(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  wall.panel(w*.128,w*.821,4.58,5.16,charcoal,.51,21)
  wall.naksSign('naksDonglim',offset,w*.494,4.88,.531)
  lensme1924(wall,offset,glazing)
  donglimGukbap102(wall,offset,glazing)
  donglimAguRestaurant(wall,offset,glazing)
  wall.naksSign('naksDonglimAguStreet',offset,w*.748,4.11,.244)
  wall.shopfront(w*.809,w-.20,.19,3.15,w*.883,1.18,silver,darkGlass,.111)
  wall.panel(w*.683,w-.15,3.13,3.85,black,.226)
  wall.naksSign('naksGymEntry1924',offset,w*.820,3.51,.240)
  wall.fixture(w*.931,w*.985,4.37,9.14,.095,.335,black)
  wall.naksSign('naksDonglimGymVertical',offset,w*.958,6.96,.349,true)
  wall.naksSign('naksDonglimGymFoot',offset,w*.958,4.62,.350)
  wall.fixture(w*.938,w*.977,9.34,9.69,.085,.237,new Color('#878080'))
  wall.surface(w*.940,w*.974,9.432,9.482,new Color('#9e534c'),.239,6)
}

function donglimSide(wall:Wall) {
  const {width:w,height:h,normal}=wall
  const west=normal[0]<-.80 && normal[2]<-.30
  if(west) {
    wall.surface(w*.266,w*.362,11.80,h-5.50,darkStone,.030,21)
    wall.surface(w*.429,w*.507,7.80,h-5.50,darkStone,.038,21)
    for(let row=0;row<5;row++) {
      const y=h-26.15+row*4.66
      wall.surface(w*.052,w*.254,y,y+1.52,darkStone,.048,21)
      wall.surface(w*.580,w*.892,y,y+1.40,darkStone,.043,21)
      wall.surface(w*.604,w*.871,y+.13,y+.93,darkGlass,.056,22,1.12)
    }
    wall.panel(w*.015,w*.078,2.68,h-.63,pale,.103,21)
    return
  }
  for(let y=5.42;y<h-2.20;y+=3.64) {
    for(const [left,right] of [[.132,.244],[.504,.656],[.741,.896]]) {
      wall.glass(w*left,w*right,y,y+1.52,darkGlass,1,.059,.53)
    }
  }
}
