import type { Road, SurveyArrow, SurveyCrossing, SurveyLine } from './geo'

const root=[56,-423.8] as const
const east=[.9799,-.1995] as const
const south=[.1995,.9799] as const
const north=[-.1995,-.9799] as const
type Ground=[number,number]

export const gaeunsanJunction=root

export function gaeunsanPoint(across:number,along:number):Ground {
  return [root[0]+across*east[0]+along*south[0],root[1]+across*east[1]+along*south[1]]
}

export function gaeunsanRoadSection(road:Road,z:number) {
  if(road[5]!=='종암로'||road[6][0]!==30.7||road[6][1]!==-535.9||z<=-485||z>=-348) return
  const coverage=Math.min(1,(z+485)/30,(-348-z)/28)
  const leftEdge=-5-7.18*coverage,rightEdge=5+8.16*coverage
  const section:Road=[...road]
  section[1]=rightEdge-leftEdge
  section[2]=coverage>.68 ? 6 : 3
  return {road:section,leftEdge,rightEdge}
}

export function surveyedGaeunsanCrossing(crossing:SurveyCrossing):SurveyCrossing {
  const first=crossing[2][0][0]
  if(first===46.88) return [crossing[0],crossing[1],crossing[2],0,{paint:'white',stripes:29}]
  if(first===39.91) return [crossing[0],crossing[1],crossing[2],0,{paint:'white',stripes:13}]
  return crossing
}

const line=(ink:number,style:number,points:Ground[]):SurveyLine=>[ink,style,points.map(([e,s])=>gaeunsanPoint(e,s)).flat()]
export const gaeunsanLines:SurveyLine[]=[
  line(3,0,[[-10.85,17.45],[-.58,17.64]]),
  line(3,0,[[.58,30.87],[10.7,31.22]]),
  line(1,2,[[0,-44],[0,20.71]]),
  line(1,2,[[0,29.1],[0,50]]),
  ...[-8.38,-4.23,4.1,8.12].flatMap(e=>{
    const west=e<0
    return west ? [line(0,1,[[e,-44],[e,-3.46]]),line(0,0,[[e,-3.46],[e,17.48]]),
      line(0,1,[[e,29.1],[e,50]])]
      : [line(0,1,[[e,-44],[e,20.92]]),line(0,0,[[e,31.07],[e,40.9]]),line(0,1,[[e,40.9],[e,50]])]
  }),
  line(2,1,[[-12.15,-34.7],[-11.74,-7.05]]),
  line(2,1,[[-11.68,5.53],[-11.82,19.66]]),
  line(2,1,[[11.71,-38],[11.7,19.84]]),
  line(2,1,[[11.71,30.25],[11.01,49.0]]),
]

export function isGaeunsanOldLine([ink,,coords]:SurveyLine) {
  return [
    [3,58.3,-406.31],[0,52.47,-420.13],[0,62.96,-416.87],
    [0,67.62,-392.79],[2,56.61,-392.87],[2,56.48,-393.77],
  ].some(([type,x,z])=>ink===type && coords[0]===x && coords[1]===z)
}

export const gaeunsanArrows:SurveyArrow[]=[
  [...gaeunsanPoint(-2.37,11.15),...south,3.05,7],
  [...gaeunsanPoint(-6.26,11.05),...south,3.05,7],
  [...gaeunsanPoint(2.33,38.7),...north,3.09,7],
  [...gaeunsanPoint(6.14,38.8),...north,3.09,7],
]

export const gaeunsanVehiclePosts=[
  {position:gaeunsanPoint(-13.82,28.62),height:5.74,heads:[
    [9.57,-1.53,...north,2,2,0,0],
    [0,0,...east,7,1,0,0],
  ]},
  {position:gaeunsanPoint(12.96,19.59),height:5.66,heads:[
    [-9.22,1.48,...south,2,2,0,0],
    [0,0,-east[0],-east[1],7,1,0,0],
  ]},
]

export const gaeunsanStreetsidePosts=[
  {position:gaeunsanPoint(-13.32,5.51),radius:.108,height:7.75},
  {position:gaeunsanPoint(-14.12,-5.79),radius:.118,height:8.10},
  {position:gaeunsanPoint(-14.69,4.98),radius:.046,height:.83},
  {position:gaeunsanPoint(-17.31,4.86),radius:.049,height:.84},
  {position:gaeunsanPoint(-13.73,5.92),radius:.054,height:2.98},
]

export function gaeunsanFixtureBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<35||x>78||z< -435||z> -380) return false
  for(const {position:[px,pz],height} of gaeunsanVehiclePosts) {
    if(Math.hypot(x-px,z-pz)<radius+.117 && y<terrain(px,pz)+height) return true
  }
  return gaeunsanStreetsidePosts.some(({position:[px,pz],radius:r,height})=>
    Math.hypot(x-px,z-pz)<radius+r && y<terrain(px,pz)+height)
}

export const gaeunsanSouthView=[...gaeunsanPoint(-6.12,36.24),Math.atan2(north[0],north[1])-.34] as const
export const gaeunsanWestView=[...gaeunsanPoint(-27.3,-.82),Math.atan2(east[0],east[1])-.10] as const
export const gaeunsanNorthView=[...gaeunsanPoint(-5.7,-21.9),Math.atan2(south[0],south[1])-.22] as const
