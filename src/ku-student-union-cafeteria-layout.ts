import { studentUnionStairs as stairs } from './ku-student-union-dining-layout'

export const studentUnionSecondFlight = {left:.08,right:1.48} as const
export const studentUnionMidRise = stairs.treads*stairs.riser
export const studentUnionUpperRise = studentUnionMidRise*2

export const studentUnionCafeteria = {
  left:-10.42,right:10.52,near:.71,far:9.17,doorLeft:-.44,doorRight:1.46,ceiling:2.83,
} as const
export const studentUnionUpperHall = {
  left:-3.38,right:3.26,near:studentUnionCafeteria.far,far:10.61,
} as const
export const studentUnionUpperThreshold = {
  left:studentUnionSecondFlight.left,right:studentUnionSecondFlight.right,
  near:studentUnionUpperHall.far,far:stairs.firstNose,
} as const

export const studentUnionServingCounters = [
  {left:-9.76,right:-2.0,near:1.48,far:2.22},
  {left:-1.86,right:1.75,near:1.55,far:2.68},
] as const

export const studentUnionCafeteriaTables = [3.56,5.53,7.56].flatMap((depth,row)=>
  [-7.63,-4.20,3.61,7.44].map((center,column)=>({
    center,depth,width:row===2 && column===3 ? 2.34 : 2.70,
  })))

const run=(stairs.landing-stairs.firstNose)/stairs.treads
const accepted=(u:number,d:number,rect:{left:number;right:number;near:number;far:number})=>
  u>=rect.left && u<=rect.right && d>=rect.near && d<=rect.far

export function studentUnionStairRise(u:number,d:number) {
  if (d>=stairs.landing && d<=stairs.back && u>=stairs.stairLeft && u<=studentUnionSecondFlight.right) return studentUnionMidRise
  if (d<stairs.firstNose || d>=stairs.landing) return
  if (u>=stairs.stairLeft && u<=stairs.stairRight) {
    return Math.min(stairs.treads,Math.floor((d-stairs.firstNose)/run)+1)*stairs.riser
  }
  if (u>=studentUnionSecondFlight.left && u<=studentUnionSecondFlight.right) {
    return studentUnionMidRise+Math.min(stairs.treads,Math.floor((stairs.landing-d)/run)+1)*stairs.riser
  }
}

export function studentUnionRoomRise(u:number,d:number,previousRise:number) {
  const rise=studentUnionStairRise(u,d)
  if (rise!==undefined && Math.abs(previousRise-rise)<.56) return rise
  if (Math.abs(previousRise-studentUnionUpperRise)>=.56) return
  if (accepted(u,d,studentUnionCafeteria) || accepted(u,d,studentUnionUpperHall) ||
      accepted(u,d,studentUnionUpperThreshold)) return studentUnionUpperRise
}

export function studentUnionUpperPassage(u:number,d:number,rise:number,radius:number,headroom:number) {
  const a=studentUnionSecondFlight
  const s=stairs
  if (rise<.04) return false
  if (headroom>studentUnionCafeteria.ceiling-.04) return false
  const stairRise=studentUnionStairRise(u,d)
  if (stairRise!==undefined && Math.abs(stairRise-rise)<.225) {
    if (u-radius<s.stairLeft || u+radius>a.right || d+radius>s.back) return false
    if (d-radius>=s.landing) return true
    if (d>=s.landing) return u+radius<s.stairRight || u-radius>a.left
    if (u<=s.stairRight) return u+radius<s.stairRight
    return u-radius>a.left
  }
  if (Math.abs(rise-studentUnionUpperRise)>=.225) return false
  const {left,right,near,far,doorLeft,doorRight}=studentUnionCafeteria
  const hall=studentUnionUpperHall
  if (d>=hall.far) {
    return d<=s.firstNose && u-radius>a.left && u+radius<a.right
  }
  if (d+radius>far && d-radius<far && (u-radius<doorLeft || u+radius>doorRight)) return false
  if (d>=far) return u-radius>hall.left && u+radius<hall.right
  if (u-radius<left || u+radius>right || d-radius<near) return false
  if (d+radius>far-.89 && d-radius<far-.13 &&
      (Math.abs(u-doorLeft+.075)<radius+.035 || Math.abs(u-doorRight-.075)<radius+.035)) return false
  const obstacles=studentUnionServingCounters.some(counter=>u+radius>counter.left && u-radius<counter.right &&
    d+radius>counter.near && d-radius<counter.far)
  if (obstacles) return false
  return !studentUnionCafeteriaTables.some(({center,depth,width})=>
    Math.abs(u-center)<width*.5+radius+.045 && Math.abs(d-depth)<.74+radius)
}

export const studentUnionCafeteriaLabels = [
  {text:'213',background:'#363735',ink:'#f3f1e6',width:.40,height:.17},
  {text:'1905 고대한상',background:'#edece6',ink:'#34312b',width:.69,height:.23},
  {text:'故 이영철 기부자',background:'#c6a16b',ink:'#49351f',width:.47,height:.71,artwork:'kuCafeteriaMemorial'},
] as const
