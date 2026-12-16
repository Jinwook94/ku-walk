import type { VehicleModel } from './vehicle-catalog'
import { yeokgilAxis, yeokgilLocal, yeokgilPoint } from './naks-yeokgil-layout'

export const samhoBuilding='삼호맨숀'
export const samhoGate={from:21.15,to:27.13,across:-4.92,halfPier:.46}
export const samhoFence=[
  [15.45,samhoGate.from-samhoGate.halfPier],
  [samhoGate.to+samhoGate.halfPier,43.75],
] as const

export function samhoFixtureBlocks(x:number,z:number) {
  const [along,across]=yeokgilLocal(x,z)
  const {from,to,halfPier,across:edge}=samhoGate
  if(Math.abs(across-edge)<.54 &&
    (Math.abs(along-from)<halfPier || Math.abs(along-to)<halfPier)) return true
  if(Math.abs(across-edge)<.145 && samhoFence.some(([a,b])=>along>=a && along<=b)) return true
  return samhoCars.some(car=>{
    const dx=x-car.x,dz=z-car.z
    const u=dx*Math.cos(car.angle)-dz*Math.sin(car.angle)
    const v=dx*Math.sin(car.angle)+dz*Math.cos(car.angle)
    return Math.abs(u)<car.halfWidth && Math.abs(v)<car.halfLength
  })
}

export const samhoTrees=[
  [...yeokgilPoint(18.25,-6.56),4.61,'은행나무'],
  [...yeokgilPoint(33.3,-6.75),3.37,'무궁화'],
  [...yeokgilPoint(40.15,-6.48),3.72,'은행나무'],
] as const

function parkingPlace(along:number,across:number,model:VehicleModel,paint:string,halfWidth:number,halfLength:number,turn:number) {
  const [x,z]=yeokgilPoint(along,across)
  return {x,z,model,paint,halfWidth,halfLength,angle:Math.atan2(-yeokgilAxis[1],yeokgilAxis[0])+turn}
}

export const samhoCars=[
  parkingPlace(18.91,-8.8,'avante','#24292e',.88,2.26,1.55),
  parkingPlace(21.46,-10.78,'ray','#e6e3d8',.78,1.78,.33),
  parkingPlace(27.88,-12.32,'sonata-the-edge','#eeeee6',.94,2.41,.15),
  parkingPlace(30.14,-10.25,'sportage','#e5e7e2',.93,2.31,.07),
]
