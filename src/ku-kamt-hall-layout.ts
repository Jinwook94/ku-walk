import type { Building } from './geo'
import { jongam39Normal, jongam39Point } from './ku-jongam39-layout'

export const kamtName='대한임상병리사협회회관'
export const kamtWidth=13.12
export const kamtDepth=12.58
export const kamtHeight=26.60
export const kamtNormal=jongam39Normal

export function kamtPoint(u:number,d=0):[number,number] {
  return jongam39Point(15.24+u,.42+d)
}

const outline=[kamtPoint(0),kamtPoint(kamtWidth),kamtPoint(kamtWidth,kamtDepth),kamtPoint(0,kamtDepth)].flat()
export const kamtBuilding:Building=[kamtHeight,6,0,5,kamtName,[outline]]

const heading=Math.atan2(-kamtNormal[0],-kamtNormal[2])
export const kamtStreetView=[...kamtPoint(7.1,-30.9),heading+.08] as const
export const kamtSouthView=[...kamtPoint(-6.2,-22.4),heading-.42] as const
export const kamtFrontView=[...kamtPoint(9.73,-4.31),heading] as const
