type Ground=[number,number]
const start:Ground=[-148.7,44.6]
const alongX=-.4711
const alongZ=Math.sqrt(1-alongX**2)
export const yeokgilAnchor=start
export const yeokgilAxis:Ground=[alongX,alongZ]

export function yeokgilPoint(along:number,across:number):Ground {
  return [start[0]+alongX*along+alongZ*across,start[1]+alongZ*along-alongX*across]
}

export function yeokgilLocal(x:number,z:number):Ground {
  const dx=x-start[0],dz=z-start[1]
  return [dx*alongX+dz*alongZ,dx*alongZ-dz*alongX]
}

export const yeokgilRails=[
  [-9.4,-2.96],[-7.02,-2.96],[-4.49,-2.99],[-1.63,-3.03],
  [1.01,-3.01],[3.83,-3.00],[6.44,-3.01],[9.07,-3.01],
  [11.69,-3.045],[14.31,-3.052],[16.68,-3.08],[19.38,-3.13],
  [29.24,-3.15],[31.94,-3.14],[34.81,-3.15],[37.63,-3.14],[40.48,-3.14],
] as const
export const yeokgilPoles=[
  {along:-10.74,across:-4.43,height:10.29,transformer:false},
  {along:15.89,across:-4.19,height:11.28,transformer:false},
] as const

export function yeokgilFixtureBlocks(x:number,z:number) {
  const [along,across]=yeokgilLocal(x,z)
  return yeokgilRails.some(([u,v])=>Math.abs(along-u)<.493 && Math.abs(across-v)<.088) ||
    yeokgilPoles.some(pole=>Math.hypot(along-pole.along,across-pole.across)<.181)
}

export const yeokgilHumps=[
  {center:4.83,halfLength:1.25,halfWidth:2.58},
  {center:23.58,halfLength:1.24,halfWidth:2.53},
] as const

export function yeokgilHumpRise(x:number,z:number) {
  const [along,across]=yeokgilLocal(x,z)
  for(const hump of yeokgilHumps) {
    const distance=Math.abs(along-hump.center)/hump.halfLength
    if(distance<1 && Math.abs(across)<hump.halfWidth) return .093*(1-distance**2)
  }
  return 0
}
