import { studentUnionCafeteriaMesh } from './ku-student-union-cafeteria'
import { studentUnionMidRise, studentUnionSecondFlight, studentUnionUpperHall, studentUnionUpperRise } from './ku-student-union-cafeteria-layout'
import { Color } from 'three'
import { studentUnionDiningSignIndex } from './anam-signs'
import { studentUnionCounters, studentUnionDedication, studentUnionDiningLabels, studentUnionStairs } from './ku-student-union-dining-layout'
import type { Wall } from './gwanak-facades'
import type { Normal } from './meshes'

const plaster = new Color('#e9e6dc')
const stairsGrey = new Color('#6a6d6a')
const stairRiser = new Color('#626462')
const coldWall = new Color('#b9c2c1')
const porcelain = new Color('#e3e4dd')
const brushedSteel = new Color('#abaeaa')
const oak = new Color('#af997b')
const green = new Color('#294d41')
const ribs = new Color('#3e6351')
const olive = new Color('#638174')
const frame = new Color('#363b39')
const graphite = new Color('#303735')
const kitchenBack = new Color('#5d6259')
const glass = new Color('#566e73')
const monitor = new Color('#455d69')
const menuWhite = new Color('#dddace')
const bronze = new Color('#777063')
const brass = new Color('#ad9668')
const posterRed = new Color('#873d31')
const down: Normal = [0,-1,0]

export function studentUnionDiningMesh(wall:Wall,floor:number,soffit:number,storefrontCount:number) {
  const signIndex=studentUnionDiningSignIndex(storefrontCount)
  for(const [index,counter] of studentUnionCounters.entries()) {
    const {left,right,near,far,kiosk,kioskDepth,menu}=counter
    const isPizza=counter.id==='papaJohns'
    const {width,height}=studentUnionDiningLabels[index]
    wall.fixture(left,right,2.41,soffit,-far,-near,green)
    wall.signFace(signIndex+index,width,height,(left+right)/2,2.77,-near+.014)
    wall.fixture(left,right,floor,.95,-far,-near,isPizza?green:olive)
    wall.fixture(left-.038,right+.038,.95,1.017,-far-.025,-near+.041,isPizza?green:brushedSteel,33)
    wall.fixture(left,right,floor,floor+.12,-far,-near+.017,graphite)
    for(let u=left+.048;u<right;u+=.078) {
      wall.surface(u,u+.017,floor+.14,.944,isPizza?ribs:brushedSteel,-near+.016,6)
    }
    wall.surface(left,right,1.018,2.41,kitchenBack,-far-.48,21)
    wall.fixture(left+.08,left+.76,1.03,2.39,-far-.47,-far-.20,graphite)
    wall.surface(left+.13,left+.69,1.19,2.30,glass,-far-.183,22,.85)
    wall.fixture(right-.71,right-.17,1.04,1.27,-far-.39,-far-.07,brushedSteel,33)
    wall.fixture(right-.88,right-.35,1.38,1.42,-far-.44,-far-.11,brushedSteel,33)
    wall.glass(right-(isPizza?1.08:.54),right-.08,1.033,2.40,glass,2,-near+.013,1.1)
    wall.fixture(right-.095,right+.025,1.01,2.44,-near-.11,-near+.022,brushedSteel,33)
    for(const u of menu) {
      wall.fixture(u-.36,u+.36,2.09,2.37,-far-.22,-far-.14,graphite)
      wall.surface(u-.323,u+.323,2.12,2.33,monitor,-far-.131,33,.17)
      for(let row=0;row<3;row++) {
        const y=2.16+row*.045
        wall.surface(u-.27,u+.22,y,y+.012,menuWhite,-far-.125,6)
      }
    }
    wall.fixture(left+.37,left+.81,1.014,1.40,-far+.17,-far+.52,porcelain)
    wall.surface(left+.40,left+.77,1.09,1.36,graphite,-far+.527,6)
    wall.fixture(left+.81,left+1.19,1.02,1.12,-near-.38,-near-.16,brushedSteel,33)
    kioskMesh(wall,kiosk,kioskDepth,floor,isPizza)
  }
  const badge=studentUnionDiningLabels[2]
  wall.signFace(signIndex+2,badge.width,badge.height,8.65,1.97,-studentUnionCounters[1].near+.024)
  wall.fixture(9.59,10.18,floor,.98,-7.47,-7.00,brushedSteel)
  wall.surface(9.62,10.15,.24,.91,posterRed,-6.989,6)
  wall.fixture(2.15,2.72,floor,.644,-8.14,-7.58,porcelain)
  wall.round(2.45,-7.83,.637,.87,.195,.136,porcelain)
  wall.leaves(2.45,-7.83,.82,.46,.86)
  wall.leaves(2.57,-7.85,.88,.29,.59)

  stairwell(wall,floor,soffit)
  dedication(wall,floor,soffit,signIndex)
  ceilingDetail(wall,soffit,signIndex)
  studentUnionCafeteriaMesh(wall,floor,storefrontCount)
}

function kioskMesh(wall:Wall,u:number,d:number,floor:number,whiteKiosk:boolean) {
  const shade=whiteKiosk?porcelain:graphite
  wall.fixture(u-.28,u+.28,floor,floor+.065,-d-.31,-d+.31,shade)
  wall.fixture(u-.115,u+.115,floor+.03,1.21,-d-.15,-d+.14,shade,33)
  wall.fixture(u-.23,u+.23,1.00,1.62,-d-.16,-d+.13,shade)
  wall.surface(u-.196,u+.196,1.06,1.56,graphite,-d+.14,6)
  wall.surface(u-.171,u+.171,1.115,1.529,monitor,-d+.147,33,.18)
  wall.surface(u-.13,u+.13,1.185,1.204,menuWhite,-d+.150,6)
  wall.surface(u-.13,u+.113,1.259,1.278,menuWhite,-d+.150,6)
  wall.surface(u-.11,u+.11,1.47,1.487,olive,-d+.150,6)
  wall.fixture(u-.136,u+.136,.92,1.014,-d-.045,-d+.18,brushedSteel)
}

function stairwell(wall:Wall,floor:number,soffit:number) {
  const s=studentUnionStairs
  const shutter=-s.entrance
  const doorTop=2.28
  const high=floor+studentUnionUpperRise+2.80
  wall.fixture(s.left,s.doorLeft,floor,soffit,shutter-.12,shutter+.12,oak,44)
  wall.fixture(s.doorRight,2.93,floor,soffit,shutter-.12,shutter+.12,oak,44)
  wall.fixture(s.doorLeft,s.doorRight,doorTop,soffit,shutter-.12,shutter+.12,oak,44)
  for(const u of [s.doorLeft,s.doorRight]) wall.fixture(u-.026,u+.026,floor,doorTop,shutter-.095,shutter+.145,brushedSteel)
  wall.fixture(s.doorLeft,s.doorRight,doorTop-.06,doorTop+.033,shutter-.10,shutter+.139,brushedSteel)
  wall.fixture(s.doorLeft-.045,s.doorLeft+.021,floor+.024,doorTop-.044,shutter+.058,-8.56,porcelain)
  wall.fixture(s.doorRight-.024,s.doorRight+.038,floor+.024,doorTop-.044,shutter+.058,-8.56,porcelain)
  for(const u of [s.doorLeft,s.doorRight]) {
    wall.fixture(u-.05,u+.037,1.02,1.13,-8.66,-8.56,brushedSteel)
    wall.fixture(u-.022,u+.025,2.13,2.18,-8.80,-8.59,brushedSteel)
  }

  wall.surface(s.left,s.right,floor,high,coldWall,-s.back,21)
  const upperHall=-studentUnionUpperHall.far
  wall.side(s.left,floor,high,-s.back,upperHall,1,coldWall,6)
  wall.side(s.right,floor,high,-s.back,upperHall,-1,coldWall,6)
  wall.side(s.left,floor,soffit,upperHall,shutter,1,coldWall,6)
  wall.side(s.right,floor,soffit,upperHall,shutter,-1,coldWall,6)
  wall.deck(s.left,s.right,high,-s.back,shutter,plaster,21,down)
  const stepRun=(s.landing-s.firstNose)/s.treads
  for(let i=0;i<s.treads;i++) {
    const near=s.firstNose+i*stepRun,far=near+stepRun
    const y=floor+(i+1)*s.riser
    wall.deck(s.stairLeft,s.stairRight,y,-far,-near,stairsGrey,8)
    wall.surface(s.stairLeft,s.stairRight,y-s.riser,y,stairRiser,-near,20)
    wall.deck(s.stairLeft,s.stairRight,y+.005,-near-.033,-near-.009,brushedSteel,6)
  }
  const top=floor+studentUnionMidRise
  const second=studentUnionSecondFlight
  wall.deck(s.stairLeft,second.right,top,-s.back,-s.landing,stairsGrey,8)
  for(let i=0;i<s.treads;i++) {
    const far=s.landing-i*stepRun,near=far-stepRun
    const y=top+(i+1)*s.riser
    wall.deck(second.left,second.right,y,-far,-near,stairsGrey,8)
    wall.surface(second.left,second.right,y-s.riser,y,stairRiser,-far,20)
    wall.deck(second.left,second.right,y+.005,-far+.008,-far+.038,brushedSteel,6)
  }
  for(const u of [second.left+.014,second.right-.024]) {
    wall.stairRail(u,-s.landing,-s.firstNose,top+.93,top+studentUnionMidRise+.93,brushedSteel)
    for(let step=0;step<=s.treads;step+=2) {
      const d=s.landing-step*stepRun,y=top+step*s.riser
      wall.fixture(u-.015,u+.015,y,y+.95,-d-.020,-d+.020,brushedSteel)
    }
  }
  wall.fixture(s.stairRight,s.right,floor,top+.092,-s.landing,-s.firstNose+.18,coldWall,21)
  for(let row=0;row<7;row++) {
    wall.surface(.56,1.02,.43+row*.025,.442+row*.025,frame,-s.firstNose+.186,6)
  }
  for(const u of [s.stairLeft+.036,s.stairRight-.032]) {
    wall.stairRail(u,-s.firstNose+.05,-s.landing,floor+1.04,top+.93,brushedSteel)
    for(let step=0;step<=s.treads;step+=2) {
      const d=s.firstNose+step*stepRun
      wall.fixture(u-.016,u+.016,floor+step*s.riser,floor+step*s.riser+.96,-d-.022,-d+.022,brushedSteel)
    }
  }
}

function dedication(wall:Wall,floor:number,soffit:number,signIndex:number) {
  const {left,right,near,far}=studentUnionDedication
  const side=wall.segment([right,-near],[right,-far])
  side.surface(0,side.width,floor+.095,soffit-.15,bronze,.024,33)
  side.surface(0,side.width,floor,floor+.10,porcelain,.027,21)
  side.surface(0,side.width,soffit-.16,soffit,porcelain,.027,21)
  side.panel(.35,.44,.10,soffit-.16,brass,.039,33)
  for(const u of [1.18,2.20]) side.surface(u,u+.017,floor+.1,soffit-.15,brass,.029,6)
  const title=studentUnionDiningLabels[3]
  side.signFace(signIndex+3,title.width,title.height,1.66,2.566,.031)
  for(let i=4;i<=9;i++) {
    const label=studentUnionDiningLabels[i]
    side.signFace(signIndex+i,label.width,label.height,1.60,i===9?.59:1.87-(i-4)*.224,.031)
  }
  wall.side(left,floor,soffit,-far,-near,-1,oak,44)
  wall.surface(left,right,floor,soffit,bronze,-near,33)
}

function ceilingDetail(wall:Wall,soffit:number,signIndex:number) {
  const vent=wall.segment([4.32,-3.3],[5.50,-3.3])
  vent.deck(0,1.18,soffit-.039,-1.13,0,porcelain,21,down)
  vent.deck(.080,1.10,soffit-.048,-1.035,-.091,brushedSteel,6,down)
  for(let u=.17;u<1.03;u+=.064) vent.deck(u,u+.015,soffit-.054,-.903,-.236,graphite,6,down)
  wall.fixture(.69,1.09,soffit-.32,soffit-.035,-6.84,-6.77,porcelain)
  const label=studentUnionDiningLabels[10]
  wall.signFace(signIndex+10,label.width,label.height,.89,soffit-.178,-6.759)
}
