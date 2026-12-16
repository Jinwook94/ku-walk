interface StationCanopy {
  direction: readonly [number,number]
  width: number
  bays: readonly number[]
  rearHeight: number
  sill: number
  steps: number
  stairLanding?: {after:number; length:number}
  rearVents?: boolean
}

const even1380 = [1.38,1.38,1.38,1.38,1.38,1.38,1.38] as const
const mostly1400 = [1.35,1.4,1.4,1.4,1.4,1.4,1.4] as const
const even1500 = [1.5,1.5,1.5,1.5,1.5,1.5,1.5] as const

// Seoul Metro front and side elevation sheets A-07 and B-07.
// The axes follow the entrance arrangement in the location plans and the mapped street.
export const stationCanopies: Readonly<Record<string,StationCanopy>> = {
  '낙성대|2': {direction:[-.897,-.442],width:3.976,bays:even1380,rearHeight:2.345,sill:1.05,steps:1,
    stairLanding:{after:14,length:1.19}},
  '낙성대|3': {direction:[.897,.442],width:3.976,bays:mostly1400,rearHeight:2.330,sill:.95,steps:2},
  '낙성대|6': {direction:[.897,.442],width:3.976,bays:even1380,rearHeight:2.345,sill:1.25,steps:1,
    stairLanding:{after:14,length:1.19},rearVents:true},
  '낙성대|7': {direction:[-.897,-.442],width:3.976,bays:mostly1400,rearHeight:2.330,sill:.85,steps:2},
  '서울대입구|7': {direction:[-.3164,-.9486],width:3.810,bays:even1500,rearHeight:2.434,sill:1.34,steps:2},
  '서울대입구|8': {direction:[.3164,.9486],width:3.810,bays:even1500,rearHeight:2.434,sill:1.34,steps:2},
  '사당|6': {direction:[-.8187,-.5742],width:3.710,bays:[1.5,1.5,1.5,1.5,1.5,1.390,1.391,1.456],rearHeight:2.048,sill:1.14,steps:1},
}

export const canopyHead = 3.8
export const canopyPortal = .60
export const canopyFront = 1.96
export const canopySignAlong = canopyFront-.62
export const canopySignHeight = 3.19
export const canopySignHalfHeight = .18
export const canopyRiser = .165
export const canopyGlazingPrefix = 'Station canopy glazing '

export function canopySidePlaque(spec:StationCanopy) {
  const near = canopyFront - .97 - spec.bays[0]
  return {near, far:near-.66, across:spec.width*.5-.066, low:spec.sill+.12, high:spec.sill+1.32}
}

export interface NaksPoweredEntrance {
  direction: readonly [number,number]
  roofDepth: number
  front: number
  approachY: number
  beltStart: number
  beltSpeed: number
  beltWidth: number
  lane: number
  riseOverRun?: number
  postAcross: number
  postAlong: number
  raisedThreshold?: boolean
}

export interface NaksFlatEntrance extends NaksPoweredEntrance {
  roof: number
  sill: number
}

export const naksExit4Label = '낙성대|4'
export const naksExit4 = {
  direction:[-.897,-.442] as const,
  roofDepth:8.85, front:.93, roof:2.93, rear:.94, sill:.58,
  approachY:.192, beltStart:.46, beltSpeed:.43, beltWidth:.80, lane:.55, riseOverRun:Math.tan(Math.PI/6),
  postAcross:-1.98, postAlong:1.63,
}

export const naksExit1Label = '낙성대|1'
export const naksExit5Label = '낙성대|5'
export const naksExit8Label = '낙성대|8'
export const naksFlatEntries:Readonly<Record<string,NaksFlatEntrance | undefined>> = {
  [naksExit1Label]: {
    direction:[.897,.442],roofDepth:9.65,front:1.20,roof:2.86,sill:.67,raisedThreshold:true,
    approachY:.31,beltStart:.45,beltSpeed:.43,beltWidth:1.20,lane:.705,riseOverRun:Math.tan(Math.PI/6),
    postAcross:2.10,postAlong:2.35,
  },
  [naksExit5Label]: {
    direction:[-.897,-.442],roofDepth:9.35,front:1.08,roof:2.79,sill:.61,raisedThreshold:true,
    approachY:.34,beltStart:.46,beltSpeed:.43,beltWidth:.80,lane:.55,riseOverRun:Math.tan(Math.PI/6),
    postAcross:2.01,postAlong:2.09,
  },
  [naksExit8Label]: {
    direction:[.897,.442],roofDepth:8.82,front:1.18,roof:3.01,sill:.88,
    approachY:.23,beltStart:.38,beltSpeed:.43,beltWidth:1.20,lane:.705,
    postAcross:-2.05,postAlong:2.67,
  },
}

export const naksPoweredEntries:Readonly<Record<string,NaksPoweredEntrance | undefined>> = {
  ...naksFlatEntries,[naksExit4Label]:naksExit4,
}

export const naksWalkThroughExits = new Set(['낙성대|2','낙성대|3','낙성대|6','낙성대|7',...Object.keys(naksPoweredEntries)])

export function canopyDepth(spec:StationCanopy) {
  return canopyPortal+spec.bays.reduce((sum,bay)=>sum+bay,0)-canopyFront
}
