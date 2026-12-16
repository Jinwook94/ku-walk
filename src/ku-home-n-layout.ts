import type { Building } from './geo'
import { bukaksan31Point } from './ku-bukaksan-31-crossing-layout'

export const homeNName='homeN'
export const homeNWidth=11.56
export const homeNDepth=13.48
export const homeNHeight=17.8
const siteU=4.46,siteD=4.78

export function homeNPoint(u:number,d:number):[number,number] {
  return bukaksan31Point(siteU+u,siteD+d)
}

const outline=[
  homeNPoint(.65,0),homeNPoint(homeNWidth,0),homeNPoint(homeNWidth,homeNDepth),
  homeNPoint(0,homeNDepth),homeNPoint(0,.68),
].flat()
export const homeNBuilding:Building=[homeNHeight,6,0,5,homeNName,[outline]]

// The source map represented the corner block with only a small roof rectangle.
const oldRoof=[-20.4,-417.3,-18.9,-413.4,-11.8,-416.1,-13.3,-420]
export function isHomeNRoof([height,,,,name,[ring]]:Building) {
  return height===4 && !name && ring.length===oldRoof.length && ring.every((value,index)=>value===oldRoof[index])
}

export const homeNPlanter:readonly [number,number][]=[
  [-.48,1.40],[-.57,.74],[-.39,.21],[-.035,-.14],[.52,-.34],[1.34,-.33],[.65,.025],[.02,.70],[.02,1.40],
]
export const homeNPlanterShape=[homeNPlanter.map(([u,d])=>homeNPoint(u,d)).flat()]
export const homeNPlanterTree=homeNPoint(.23,.13)
export const homeNRails=[
  {u:6.89,d:-1.53,width:.89},{u:9.18,d:-1.55,width:.93},
] as const

export function homeNRailsBlock(x:number,z:number,radius:number) {
  return homeNRails.some(rail=>{
    const [px,pz]=homeNPoint(rail.u,rail.d),dx=x-px,dz=z-pz
    return Math.abs(dx*.9604-dz*.2786)<radius+rail.width*.50 && Math.abs(dx*.2786+dz*.9604)<radius+.05
  })
}

export const homeNCornerView=[...homeNPoint(-6.55,-12.78),2.70] as const
export const homeNShopView=[...homeNPoint(7.13,-5.35),-2.86] as const
export const homeNEntranceView=[...homeNPoint(-5.51,5.11),1.84] as const
