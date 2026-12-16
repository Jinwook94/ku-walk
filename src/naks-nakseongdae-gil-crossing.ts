import type { SurveyCrossing, WorldData } from './geo'

// Seoul road-marking polygon 06-0000004238, at the south mouth of Nakseongdae-yeok-gil.
// Match the published corners independent of the polygon's starting vertex or winding.
const southCorners = [[-132.08,26.02],[-129.96,22.95],[-139.29,18.39],[-140.44,22.08]] as const

export function nakseongdaeGilCrossingMarkings(markings:WorldData['markings']) {
  if (!markings) return markings
  const crossings = markings.crossings.map((crossing):SurveyCrossing=>{
    const [dx,dz,outline,centerGap]=crossing
    const ring=outline[0]
    const matches=southCorners.every(([x,z])=>ring.some((at,index)=>
      index%2===0 && Math.abs(at-x)<.03 && Math.abs(ring[index+1]-z)<.03))
    return matches ? [dx,dz,outline,centerGap,{paint:'yellow',stripes:9}] : crossing
  })
  return {...markings,crossings}
}
