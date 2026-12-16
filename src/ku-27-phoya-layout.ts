// Shared west-facing street frame, u increases uphill, depth into the building.
export const bridgeName='정후 골목 · BE:BRIDGE',funName='정후 골목 · 퍼니펀플스방'
export const bridgeX=-512.45,bridgeZ=280.5,bridgeBase=30.31
export const first=.38,tread=.245,steps=20,riser=.17,landing=first+steps*tread
export const phoyaFloor=bridgeBase+steps*riser
export const tables=[1.06,4.82].flatMap(u=>[1.21,3.31].map(d=>[u,d]))
export const counter=[.15,4.17,5.67,7.44]
export function phoyaHeight(x:number,z:number,previous:number){
  const u=bridgeZ-z,d=bridgeX-x
  if(u<.15||u>8.64||d<-.28||d>7.44)return
  if(u>6.07){
    const step=Math.min(steps,Math.max(0,1+Math.floor((d-first)/tread)))
    const y=bridgeBase+step*riser
    if(Math.abs(y-previous)<.69)return y
  }else if(Math.abs(previous-phoyaFloor)<.69)return phoyaFloor
}
export function phoyaPassage(x:number,z:number,y:number,r:number,head:number){
  const u=bridgeZ-z,d=bridgeX-x,floor=phoyaHeight(x,z,y)
  if(floor===undefined||Math.abs(y-floor)>.32||r>.45||head>2.36)return false
  if(u-r<.16||u+r>8.57||d+r>7.43)return false
  if(u-r>6.19)return true
  if(d-r<.21||d-r<landing+.05&&u+r>5.78)return false
  const [l,b,a,f]=counter
  if(u+r>l&&u-r<b&&d+r>a&&d-r<f)return false
  return !tables.some(([px,pz])=>Math.abs(u-px)<.72+r&&Math.abs(d-pz)<.85+r)
}
