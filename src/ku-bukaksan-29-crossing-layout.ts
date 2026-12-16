import type { SurveyCrossing, SurveyLine } from './geo'

// Crosswalks surveyed from the four September 2026 Naver panoramas at the junction.
export const bukaksan29Junction=[-63.6,-390.2] as const
const eastX=.9604,eastZ=-.2786
const northX=eastZ,northZ=-eastX

export function bukaksan29JunctionPoint(east:number,north:number):[number,number] {
  return [bukaksan29Junction[0]+east*eastX+north*northX,bukaksan29Junction[1]+east*eastZ+north*northZ]
}

export const bukaksan29Crosswalks:SurveyCrossing[]=[
  [eastX,eastZ,[[
    ...bukaksan29JunctionPoint(-3.19,-8.20),...bukaksan29JunctionPoint(1.95,-8.20),
    ...bukaksan29JunctionPoint(2.17,-5.20),...bukaksan29JunctionPoint(-3.09,-5.20),
  ]],0,{paint:'white',stripes:5}],
  [eastX,eastZ,[[
    ...bukaksan29JunctionPoint(-2.58,5.90),...bukaksan29JunctionPoint(2.75,5.90),
    ...bukaksan29JunctionPoint(2.72,8.79),...bukaksan29JunctionPoint(-2.58,8.79),
  ]],0,{paint:'white',stripes:6}],
  [-northX,-northZ,[[
    ...bukaksan29JunctionPoint(-8.76,-2.51),...bukaksan29JunctionPoint(-5.80,-2.51),
    ...bukaksan29JunctionPoint(-5.80,2.66),...bukaksan29JunctionPoint(-8.76,2.66),
  ]],0,{paint:'white',stripes:5}],
  [-northX,-northZ,[[
    ...bukaksan29JunctionPoint(5.53,-2.52),...bukaksan29JunctionPoint(8.43,-2.52),
    ...bukaksan29JunctionPoint(8.43,2.59),...bukaksan29JunctionPoint(5.53,2.59),
  ]],0,{paint:'white',stripes:5}],
]

// The old southeast edge trace runs through the surveyed crosswalk instead of around the curb.
export function isBukaksan29OldCurb([ink,pattern,points]:SurveyLine) {
  return ink===1 && pattern===1 && points.length===16 &&
    points[0]===-54.24 && points[1]===-389.62 && points[14]===-61.34 && points[15]===-383.94
}

export const bukaksan29JunctionPosts={
  mirror:[-3.65,-5.83],
  streetSign:[-4.79,3.48],
  bus:[-9.24,3.11],
} as const

export function bukaksan29JunctionBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x< -79 || x> -51 || z< -404 || z> -376) return false
  return Object.values(bukaksan29JunctionPosts).some(([e,n])=>{
    const [px,pz]=bukaksan29JunctionPoint(e,n)
    return Math.hypot(x-px,z-pz)<radius+.083 && Math.abs(y-terrain(px,pz)-1.47)<1.73
  })
}

const north=Math.atan2(northX,northZ)
export const bukaksan29SouthView=[...bukaksan29JunctionPoint(-.73,-27.3),north] as const
export const bukaksan29WestView=[...bukaksan29JunctionPoint(-12.35,.42),Math.atan2(eastX,eastZ)] as const
export const bukaksan29NorthView=[...bukaksan29JunctionPoint(.12,13.8),north+Math.PI] as const
