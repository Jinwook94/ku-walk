import {manbokPoles} from './gaeunsa-utilities-layout'
import {gardenPole} from './gaeunsa-daeheung-layout'
import {hyeinPole} from './gaeunsa-hyein-layout'
import {suitePole} from './gaeunsa-wonyoung-layout'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Pole = readonly [x:number,z:number,height:number,transformer?:boolean]

// The positions and heights are inferred from the July 2026 road views at the
// 고려대로26길 and 개운사길 junctions. Each span connects two modeled supports.
const towerPole:Pole=[-511.68,195.87,9.67,true]
const circuits: readonly (readonly Pole[])[] = [
  [[-500.53,404.47,9.2],[-501,446.1,9.6,true],[-499.1,475.3,8.8],[-496.6,511,8.6]],
  [[-493.59,420.27,9.1],[-491.9,449.7,8.8],[-489.9,475.7,8.3]],
  [[-557.7,-45.8,8.6],[-555.7,-69.5,8.8],[-568.5,-91.6,8.2]],
  [[-562.72,189.58,9.4],[-562.31,155.04,10.2,true],[-562.55,129.35,9.3]],
  [[-550.75,172.70,9.2,true],[-551.47,121.71,8.8]],
  [[-598.42,254.72,8.55],[-578.45,254.92,8.35]],
  [[-552.35,360.84,9.6],[-552.92,348.93,10.3,true],[-553.98,325.55,9.6],[-554.14,314.57,9.23],[-555.05,296.89,10.62,true],[-555.13,292.02,9.46],[-555.73,276.67,9.38],[...suitePole,10.41,true],[...gardenPole,10.38,true],[-558.94,205.91,9.68]],
  [[-544.12,359.53,8.7],[-545.12,341.68,9.43],[-545.95,322.06,9.25],[-546.67,306.02,9.72],[-547.14,292.54,9.32],[-548.52,274.12,9.83],[...hyeinPole,9.77],[...manbokPoles[0],9.81],[...manbokPoles[1],9.54,true]],
  [[-511.46,280.74,9.5,true],[-506.35,258.9,9.85],[-506.03,225.49,10.45,true],
    [-506.28,205.48,9.8],[-506.19,191.07,9.6],[-511.96,180.34,9.32,true],[-506.04,179.94,9.17],[-506.08,168.72,9.46]],
  [[-513.05,167.35,9.7],[-530.49,163.73,9.5],[-540.82,162.91,9.43]],
  [[-513.41,252.63,9.4],[-529.83,261.47,9.6],[-543.94,258.4,9.45]],
  [towerPole],
]
const crossings = [
  [circuits[7][8],circuits[4][0]],
  [circuits[7][7],circuits[6][9]],
  [towerPole,circuits[8][5]],
  [towerPole,circuits[8][4]],
  [circuits[8][7],circuits[9][0]],
  [circuits[8][1],circuits[10][0]],
  [circuits[6][8],circuits[7][6]],
  [circuits[6][7],circuits[7][6]],
  [circuits[6][7],circuits[5][1]],
  [circuits[6][6],circuits[7][5]],
  [circuits[6][4],circuits[7][4]],
  [circuits[6][0],circuits[7][0]],
  [circuits[6][1],circuits[7][1]],
  [circuits[6][2],circuits[7][2]],
  [circuits[0][1],circuits[1][1]],
  [circuits[0][2],circuits[1][2]],
  [circuits[3][1],circuits[4][0]],
] as const

// Jackets at the corners of the 27-gil crossing. The bands follow the
// circumference so their slope survives views from the cross alley.
function hazardWrap(batch:GeometryBatch,x:number,z:number,y:number){
  const amber=new Color('#e8b82d')
  const p=(i:number,j:number):Vertex=>{
    const a=i*Math.PI/12
    return [x+.143*Math.cos(a),y+.18+.158*j+.103*Math.sin(a),z+.143*Math.sin(a)]
  }
  for(let i=0;i<24;i++){
    const a=(i+.5)*Math.PI/12
    for(let j=0;j<8;j++)batch.quad(p(i+1,j),p(i,j),p(i,j+1),p(i+1,j+1),
      j%2?amber:cable,[Math.cos(a),0,Math.sin(a)],20)
  }
}

const concrete = new Color('#858780')
const steel = new Color('#5a605e')
const cable = new Color('#242927')
const label = new Color('#b9b2a0')
const insulator = new Color('#494d49')

export function anamUtilityBlocks(x:number,z:number,radius=0) {
  return circuits.some(line=>line.some(([px,pz])=>Math.hypot(x-px,z-pz)<radius+.132))
}

function cylinder(batch:GeometryBatch,x:number,y:number,z:number,height:number,base:number,tip:number,tone:Color) {
  const sides = 10
  for (let i=0;i<sides;i++) {
    const a = Math.PI*2*i/sides, b = Math.PI*2*(i+1)/sides, mid = (a+b)*.5
    const corner = (yaw:number,lift:number,radius:number):Vertex => [x+Math.cos(yaw)*radius,y+lift,z+Math.sin(yaw)*radius]
    batch.quad(corner(b,0,base),corner(a,0,base),corner(a,height,tip),corner(b,height,tip),
      tone,[Math.cos(mid),0,Math.sin(mid)],20)
  }
}

function cableSpan(batch:GeometryBatch,geo:Geography,a:Pole,b:Pole,offset:number,drop:number,sag:number) {
  const dx = b[0]-a[0], dz = b[1]-a[1], length = Math.hypot(dx,dz)
  const nx = -dz/length, nz=dx/length
  const highA = geo.meshHeight(a[0],a[1])+a[2]-drop
  const highB = geo.meshHeight(b[0],b[1])+b[2]-drop
  const radius = .014
  const strip = (t:number,across:number,lift:number):Vertex => [
    a[0]+dx*t+nx*(offset+across),
    highA*(1-t)+highB*t-4*sag*t*(1-t)+lift,
    a[1]+dz*t+nz*(offset+across),
  ]
  const normal: Normal = [nx,0,nz]
  const steps = Math.ceil(length/3)
  for (let i=0;i<steps;i++) {
    const s=i/steps,t=(i+1)/steps
    batch.quad(strip(s,-radius,0),strip(t,-radius,0),strip(t,radius,0),strip(s,radius,0),cable,[0,1,0],6)
    batch.quad(strip(s,0,-radius),strip(t,0,-radius),strip(t,0,radius),strip(s,0,radius),cable,normal,6)
  }
}

export function anamUtilities(batch:GeometryBatch,geo:Geography,
 drawBox:(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void) {
  for (const line of circuits) {
    for (const [i,pole] of line.entries()) {
      const [x,z,height,transformer] = pole
      const y = geo.meshHeight(x,z)
      cylinder(batch,x,y,z,height,.13,.085,concrete)
      if(pole===towerPole||pole===circuits[8][5]||pole===circuits[8][6]||pole===circuits[8][0]||pole===circuits[10][0]||pole===circuits[8][1]||pole===circuits[8][3])hazardWrap(batch,x,z,y)
      cylinder(batch,x,y+1.54,z,.26,.134,.134,label)
      cylinder(batch,x,y+height-.47,z,.07,.097,.097,steel)
      drawBox(x,y+height-.71,z,1.02,.08,.10,steel)
      for (const shift of [-.44,.44]) cylinder(batch,x+shift,y+height-.67,z,.19,.056,.045,insulator)
      drawBox(x+.13,y+2.64,z,.21,.44,.31,label)
      if (transformer) {
        cylinder(batch,x-.27,y+height-1.71,z-.18,.81,.24,.235,steel)
        drawBox(x-.22,y+height-1.78,z-.16,.75,.07,.26,steel)
      }
      if (i+1===line.length) continue
      const next = line[i+1]
      for (const offset of [-.41,0,.41]) cableSpan(batch,geo,pole,next,offset,.43,.86)
      for (const offset of [-.12,.12]) cableSpan(batch,geo,pole,next,offset,2.04,1.1)
    }
  }
  for (const [a,b] of crossings) cableSpan(batch,geo,a,b,0,2.35,.3)
}
