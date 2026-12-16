import type { SurveyCrossing, SurveyLine } from './geo'

// The junction is visible from both legs in the September 2026 Naver panoramas.
export const bukaksan31Junction=[-26.8,-401] as const
const eastX=.9604,eastZ=-.2786
const northX=eastZ,northZ=-eastX

export function bukaksan31Point(east:number,north:number):[number,number] {
  return [bukaksan31Junction[0]+east*eastX+north*northX,bukaksan31Junction[1]+east*eastZ+north*northZ]
}

export const bukaksan31Crosswalks:SurveyCrossing[]=[
  [eastX,eastZ,[[
    ...bukaksan31Point(-2.65,3.43),...bukaksan31Point(2.77,3.43),
    ...bukaksan31Point(2.65,6.03),...bukaksan31Point(-2.72,6.03),
  ]],0,{paint:'white',stripes:5}],
  [-northX,-northZ,[[
    ...bukaksan31Point(5.13,-2.88),...bukaksan31Point(7.87,-2.88),
    ...bukaksan31Point(7.93,2.95),...bukaksan31Point(5.12,2.95),
  ]],0,{paint:'yellow-white',stripes:13}],
]

export function trimBukaksan31Curb(line:SurveyLine):SurveyLine[] {
  const [ink,pattern,coords]=line
  if(ink!==1 || pattern!==1) return [line]
  if(coords[0]===-25.19 && coords[1]===-406.54) return []
  if(coords[0]===-60.96 && coords[1]===-517.81) return [[ink,pattern,coords.slice(0,-2)]]
  if(coords[0]===10.62 && coords[1]===-415.31)
    return [[ink,pattern,[...coords.slice(0,-2),...bukaksan31Point(10.05,2.91)]]]
  return [line]
}

export const bukaksan31Posts=[
  {east:-3.51,north:-3.24,height:8.74,radius:.151},
  {east:-3.16,north:-4.52,height:8.46,radius:.139},
  {east:-3.46,north:7.72,height:8.18,radius:.108},
] as const

export function bukaksan31FixtureBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x< -38 || x> -17 || z< -415 || z> -391) return false
  return bukaksan31Posts.some(post=>{
    const [px,pz]=bukaksan31Point(post.east,post.north)
    return Math.hypot(x-px,z-pz)<radius+post.radius && y<terrain(px,pz)+post.height
  })
}

export const bukaksan31EastView=[...bukaksan31Point(10.42,-.16),Math.atan2(-eastX,-eastZ)] as const
export const bukaksan31WestView=[...bukaksan31Point(-11.0,.36),Math.atan2(eastX,eastZ)] as const
export const bukaksan31SouthView=[...bukaksan31Point(.45,-10.20),Math.atan2(northX,northZ)] as const
