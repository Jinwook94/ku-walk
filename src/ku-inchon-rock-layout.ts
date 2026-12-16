type Point = readonly [number,number]
type Terrain = (x:number,z:number)=>number

// Front curb and rock toe aligned to the September 2026 panoramas and mapped catchment.
export const inchonRockSections = [
  {z:1.85,edge:-377.63,toe:-375.92,crown:1.15},
  {z:5.45,edge:-377.08,toe:-374.31,crown:2.65},
  {z:9.20,edge:-376.80,toe:-373.08,crown:4.75},
  {z:12.00,edge:-376.46,toe:-372.12,crown:5.45},
  {z:14.65,edge:-375.93,toe:-371.66,crown:5.18},
  {z:16.58,edge:-375.29,toe:-371.28,crown:4.37},
  {z:18.24,edge:-373.77,toe:-369.97,crown:2.80},
  {z:20.00,edge:-371.65,toe:-368.78,crown:1.64},
  {z:22.12,edge:-370.23,toe:-367.50,crown:1.23},
  {z:24.05,edge:-366.85,toe:-365.32,crown:.82},
] as const

export const inchonRockTrees = [
  [-372.65,6.82,5.4],[-371.08,9.45,7.8],[-368.36,12.79,7.7],[-367.33,17.49,6.1],
  [-366.25,20.41,6.4],[-363.53,23.67,5.7],[-364.09,19.21,8.4],
] as const

export function inchonRockSection(z:number) {
  if(z<inchonRockSections[0].z || z>inchonRockSections.at(-1)!.z) return
  const i=inchonRockSections.findIndex(section=>section.z>z)
  if(i<0) return inchonRockSections.at(-1)
  const a=inchonRockSections[i-1],b=inchonRockSections[i]
  const t=(z-a.z)/(b.z-a.z)
  return {z,edge:a.edge+(b.edge-a.edge)*t,toe:a.toe+(b.toe-a.toe)*t,crown:a.crown+(b.crown-a.crown)*t}
}

export function inchonRockCurbHeight(x:number,z:number,terrain:Terrain) {
  return terrain(x-.38,z)+.36
}

export function inchonRockBlocks(x:number,z:number,radius:number,ground:number,terrain:Terrain) {
  if(x< -378-radius || x> -362+radius || z<1.85-radius || z>24.05+radius) return false
  const section=inchonRockSection(Math.max(1.85,Math.min(24.05,z)))
  if(!section || x<section.edge-.03-radius || x>section.toe+1.35+radius) return false
  const curb=inchonRockCurbHeight(section.edge,section.z,terrain)
  const limit=x<section.toe-.78 ? curb+.20 : curb+section.crown
  return ground<limit
}

export function inchonRockPavingHeight(x:number,z:number,terrain:Terrain) {
  if(x< -384 || x> -366 || z<1.85 || z>24.05) return
  const section=inchonRockSection(z)
  if(!section) return
  const distance=section.edge-x
  if(distance<0 || distance>4.7) return
  return terrain(x,z)+.186*Math.min(1,(4.7-distance)/.68)
}

export function inchonRockPavingClearance(x:number,z:number) {
  if(x< -378 || z<1.85 || z>24.05) return 1
  const section=inchonRockSection(z)
  return section ? section.edge+.04-x : 1
}

export function inchonRockOpenings() {
  return inchonRockSections.slice(1).map((b,i)=>{
    const a=inchonRockSections[i]
    const points:readonly Point[]=[[a.edge+.09,a.z],[a.toe+1.32,a.z],[b.toe+1.32,b.z],[b.edge+.09,b.z]]
    const planes=points.map(([x,z],index):[number,number,number]=>{
      const [nextX,nextZ]=points[(index+1)%points.length]
      const nx=z-nextZ,nz=nextX-x
      return [nx,nz,x*nx+z*nz]
    })
    const bounds:[number,number,number,number]=[Math.min(a.edge,b.edge)+.09,a.z,Math.max(a.toe,b.toe)+1.32,b.z]
    return {bounds,planes}
  })
}
