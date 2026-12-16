import { Color } from 'three'
import type { Wall } from './gwanak-facades'

export const kuLyceumName = '라이시움'
export const kuLyceumLabel = {
  text:'Korea University Lyceum',background:'transparent',ink:'#51262b',width:9.1,height:.72,
} as const

const stone = new Color('#b7b4a9')
const baseStone = new Color('#a19f94')
const smoothEdge = new Color('#c5c2b7')
const deepStone = new Color('#807f75')
const cap = new Color('#88918d')
const metal = new Color('#697c77')
const upperGlass = new Color('#577e7c')
const lowerGlass = new Color('#455d5e')
const doorGlass = new Color('#35524f')

type Point = readonly [number,number]

const streetDoorZ = -51.2
const upperDoor = [9.2,-48.7] as const

export function kuLyceumWall(wall:Wall,start:Point,end:Point,signIndex:number,frontGround:number) {
  const {width:w,height:h,normal} = wall
  const z = (start[1]+end[1])*.5
  const street = normal[0] > .60
  const entry = street && Math.abs(z-streetDoorZ)<.9
  const thirdFloorDoor = !street && Math.hypot(end[0]-upperDoor[0],end[1]-upperDoor[1])<.3
  const terminalPier = street && z < -79 && z > -95
  if (w < 1.3 || h < 6) {
    wall.surface(0,w,0,h,stone,0,21,1)
    return
  }

  const podium = h*.60
  const band = h*.172
  const glazingBack = street && !terminalPier ? -.66 : -.22
  const lip = h-.33
  const left = w*.17, right = w*.85
  const platform = Math.max(.10,Math.min(podium*.13,frontGround+.14))
  const head = platform+2.87
  if (entry) {
    wall.surface(0,left,0,podium,stone,0,21,1)
    wall.surface(right,w,0,podium,stone,0,21,1)
    wall.surface(left,right,0,platform,stone,0,21,1)
    wall.surface(left,right,head,podium,stone,0,21,1)
    wall.fixture(0,left,0,.74,-.05,.08,baseStone,21,1)
    wall.fixture(right,w,0,.74,-.05,.08,baseStone,21,1)
  } else {
    wall.surface(0,w,0,podium,stone,0,21,1)
    wall.fixture(0,w,0,.74,-.05,.08,baseStone,21,1)
  }
  wall.surface(0,w,podium,h,terminalPier ? stone : deepStone,glazingBack-.055,21,1)
  wall.fixture(0,w,podium-.10,podium+.16,glazingBack-.12,.134,smoothEdge,21,1)

  if (terminalPier) {
    wall.fixture(0,w,podium-.20,h+.40,-.11,.34,stone,21,1)
    const bays = 3, pitch = w/bays
    for (let i=0;i<bays;i++) {
      const center = (i+.5)*pitch
      const half = Math.min(.90,pitch*.33)
      wall.fixture(center-half-.20,center+half+.20,podium*.33,h*.75,.24,.45,deepStone,21,1)
      wall.glass(center-half,center+half,podium*.37,h*.73,lowerGlass,5,.465,.44)
      wall.fixture(center-half-.17,center+half+.17,h*.72,h*.77,.32,.53,smoothEdge,21,1)
    }
  } else {
    const split = podium+band
    for (const [low,high] of [[podium+.23,split-.13],[split+.19,lip-.20]]) {
      wall.glass(.12,w-.12,low,high,upperGlass,3,glazingBack,.56)
    }
    wall.fixture(0,w,split-.10,split+.20,glazingBack-.16,glazingBack+.16,metal,21,1)
    wall.fixture(0,w,lip-.17,h+.08,glazingBack-.13,.11,cap,21,1)
  }

  const count = Math.max(1,Math.round(w/(street ? 2.38 : 2.8)))
  const cell = w/count
  for (let bay=0;bay<count;bay++) {
    const center = (bay+.5)*cell
    const clearL = center-cell*.25, clearR = center+cell*.25
    const groundDoorBay = entry && Math.abs(center-w*.51)<Math.min(w*.46,2.28)
    for (let floor=0;floor<3;floor++) {
      if (floor===0 && groundDoorBay) continue
      if (floor===2 && thirdFloorDoor && bay===count-1) continue
      const y = floor*podium/3
      const low = y+podium*.09, high = y+podium*.26
      wall.fixture(clearL-.08,clearR+.08,low-.13,high+.09,0,.072,deepStone,21,1)
      wall.glass(clearL,clearR,low,high,lowerGlass,2,.088,.42)
      wall.fixture(clearL-.139,clearR+.139,low-.18,low-.05,.01,.16,smoothEdge,21,1)
    }
  }

  if (entry) {
    wall.fixture(left-.32,right+.30,platform-.11,platform,-.05,1.36,smoothEdge,21,1)
    wall.entrance(left,right,platform,head,.58,deepStone,smoothEdge)
    wall.shopfront(left+.13,right-.13,platform+.03,head-.09,w*.51,2.15,metal,doorGlass,-.54)
    wall.fixture(left-.21,right+.21,head,head+.23,-.02,1.13,cap,21,1)
    for (const x of [left-.11,right+.11]) wall.fixture(x-.061,x+.061,platform,head,.91,1.03,metal)
  }

  if (thirdFloorDoor) {
    const y = podium*.67
    wall.fixture(w-2.3,w-.18,y-.20,y+.18,-.12,.75,smoothEdge,21,1)
    wall.shopfront(w-2.19,w-.25,y+.01,Math.min(podium-.08,y+2.36),w-1.21,1.54,metal,doorGlass,.086)
  }

  // This span faces Anam-ro and sits between the curved southern corner and the entrance.
  if (street && Math.abs(z+40.9)<.6) {
    wall.fixture(.27,w-.14,podium-.45,podium+.14,-.04,.21,smoothEdge,21,1)
    wall.signFace(signIndex,Math.min(kuLyceumLabel.width,w-.56),kuLyceumLabel.height,w*.51,podium-.43,.24)
  }
}

export function kuLyceumForecourt(pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  // Apron between the street-facing footprint and the mapped pedestrian line.
  const paving = new Color('#afaaa0')
  pave([[31.25,-35.3],[35.82,-45.9],[44.10,-46.5],[41.24,-35.6]],.16,paving,8)
  pave([[35.82,-45.9],[39.69,-56.5],[46.71,-59.1],[44.10,-46.5]],.16,paving,8)
  pave([[39.69,-56.5],[42.03,-65.6],[48.15,-66.0],[46.71,-59.1]],.16,paving,8)
}
