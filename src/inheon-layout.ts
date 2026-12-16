// Surveyed against the market photos and neighboring building frontages.
export const inheonInfoBoard = {x:190.78,z:198.65,nx:.055,nz:-.99849,halfWidth:.56,halfDepth:.21}
export const inheonSculpture = {x:181.23,z:175.46,nx:.46,nz:-.88792,halfWidth:2.08,halfDepth:.73}

export function inheonObstacle(x: number,z: number) {
  if (x<178 || x>193 || z<172 || z>201) return false
  for (const object of [inheonInfoBoard,inheonSculpture]) {
    const dx=x-object.x,dz=z-object.z
    const along=dx*object.nz-dz*object.nx
    const depth=dx*object.nx+dz*object.nz
    if (Math.abs(along)<object.halfWidth+.12 && Math.abs(depth)<object.halfDepth+.12) return true
  }
  return false
}

export function inheonAmbience(x: number,z: number) {
  if (x<168 || x>216 || z<170 || z>356) return 0
  const center=187.4+Math.max(0,z-195.2)*.029
  const across=Math.max(0,1-Math.max(0,Math.abs(x-center)-3.5)/13)
  return across*Math.min(1,(z-170)/34,(356-z)/23)
}
