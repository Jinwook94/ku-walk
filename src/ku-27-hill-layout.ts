// No. 40. u runs downhill and d is measured east from the red brick face.
export const tigerName='정후 골목 · 한림타워 · 어흥식당'
export const tigerX=-505.48,tigerZ=180.16,tigerY=31.48,tigerDepth=12.35,tigerWidth=10.89
export const tigerSteps=15,tigerStart=.74,tigerTread=.253,tigerRise=.167
export const tigerEnd=tigerStart+tigerSteps*tigerTread,tigerFloor=tigerY-tigerSteps*tigerRise
export const tigerDoor=[6.22,7.81]
export const tigerTables=[1.79,4.58].flatMap(u=>[6.33,10.58].map(d=>[u,d]))
export const tigerSeats=[6.3,7.03,7.76,8.49,9.22]
export const tigerFixtures=[
  ...tigerTables.map(([u,d])=>[u-1.08,u+1.08,d-.83,d+.83]),
  [8.39,10.72,5.48,11.99],[5.99,10.52,10.91,12.16],
  [5.89,6.3,4.73,5.31],[.18,5.61,8.38,8.48],
]
export function tigerStair(u:number,d:number){
  return u<tigerDoor[0]||u>tigerDoor[1]?0:
    -Math.min(tigerSteps,Math.max(0,Math.floor((d-tigerStart)/tigerTread)+1))*tigerRise
}
export function tigerHeight(x:number,z:number,prev:number){
  const u=z-tigerZ,d=x-tigerX
  if(u<.15||u>tigerWidth-.15||d<-.24||d>tigerDepth-.15)return
  if(d>=tigerEnd&&Math.abs(prev-tigerFloor)<.67)return tigerFloor
  if(d<1.72&&u>3.09&&u<5.65&&Math.abs(prev-tigerY)<.67)return tigerY
  if(u<tigerDoor[0]||u>tigerDoor[1])return
  const h=tigerY+tigerStair(u,d)
  if(Math.abs(h-prev)<.67)return h
}
export function tigerAllows(x:number,z:number,y:number,r:number,head:number){
  const u=z-tigerZ,d=x-tigerX,h=tigerHeight(x,z,y)
  if(h===undefined||Math.abs(h-y)>.32||head>2.22||r>.43)return false
  if(u-r>3.1&&u+r<5.63&&d+r<1.71)return true
  if(d-r<tigerEnd+.08)return u-r>tigerDoor[0]+.07&&u+r<tigerDoor[1]-.07
  if(u-r<.17||u+r>tigerWidth-.17||d+r>tigerDepth-.17)return false
  return !tigerFixtures.some(([l,b,a,f])=>u+r>l&&u-r<b&&d+r>a&&d-r<f)
}
export const washX=-505.65,washZ=168.9,washY=32.51
export const washDoor=[4.17,5.53]
export const washEquipment=[
  {left:.17,right:1.13,near:.49,far:6.92},
  {left:2.36,right:3.29,near:.91,far:3.74},
  {left:6.37,right:7.71,near:1.19,far:6.61},
  {left:1.13,right:7.67,near:6.42,far:7.47},
  {left:5.57,right:6.18,near:.11,far:1.05},
]
export function hillFixtures(x:number,z:number,y:number,r:number){
  if(x< -514-r||x> -504+r||z<168||z>192)return false
  const u=z-washZ,d=x-washX
  if(u+r>6.47&&u-r<7.55&&d+r>-.61&&d-r<0&&y<washY+.81)return true
  const a=z-tigerZ,b=x-tigerX
  if(a+r>.19&&a-r<2.88&&b+r>-.73&&b-r<0&&y<tigerY+1.25)return true
  if(a+r>8.61&&a-r<10.52&&b+r>-.64&&b-r<0&&y<tigerY+1.18)return true
  if(a+r>-.45&&a-r<0&&b+r>.34&&b-r<4.77&&y<tigerY+1.56)return true
  if(Math.abs(z-177.21)<r+.07&&x> -505.52-r&&x< -497.1+r&&y<34.6)return true
  return [171.33,179.56].some(t=>Math.hypot(x+512.64,z-t)<.197+r)&&y<33.17
}
