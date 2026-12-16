// Survey ring from the Hyundai end to the southwest lawn corner. d is positive outdoors.
export const frontSpan=Math.hypot(59.2,60.6)
export const frontAxis=[-59.2/frontSpan,60.6/frontSpan] as const
const [dx,dz]=frontAxis
export const poscoGate={center:45.5,radius:3.22,y:32.67,glass:-2.72,back:-6.38,door:1.24}
export function frontPoint(a:number,d:number):[number,number]{
  return [-6.1+dx*a-dz*d,-78.4+dz*a+dx*d]
}
export const frontBearing=Math.atan2(dz,-dx)
export const frontView=[...frontPoint(51,50),frontBearing] as const
export const cornerView=[...frontPoint(92,28),frontBearing+.797] as const
export const portalView=[...frontPoint(poscoGate.center,13),frontBearing] as const
export function gateLocal(x:number,z:number){
  const u=x+6.1,v=z+78.4
  return [u*dx+v*dz-poscoGate.center,v*dx-u*dz] as const
}
export function gateSurface(x:number,z:number){
  if(x< -46 || x> -28 || z< -55 || z> -36)return
  const [a,d]=gateLocal(x,z)
  if(d>=poscoGate.back && d<1.16 && Math.abs(a)<=poscoGate.radius)return poscoGate.y
}
export function gateAllows(x:number,z:number,y:number,r:number,h:number){
  const {glass,back,radius,door}=poscoGate
  if(Math.abs(y-poscoGate.y)>.15 || h>2.68)return false
  const [a,d]=gateLocal(x,z)
  if(d<back+.13+r || d>1.16 || Math.abs(a)>radius-.12-r)return false
  if(d<glass+.14+r && d>glass-1.17-r && Math.abs(a)>door-.12-r)return false
  return true
}
