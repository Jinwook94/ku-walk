// No. 20, Goryeodae-ro 27-gil. One parcel with three independent entrances.
// Local u increases south along the facade, d east into the parcel.
export const teaName='정후 골목 · Cafe BYEOLCHAE'
export const teaX=-505.2,teaZ=272.62,teaBase=30.76,teaWidth=8.86,teaDepth=12.5
export const teaFirst=.42,teaTread=.235,teaSteps=20,teaRiser=.168
export const teaEnd=teaFirst+teaSteps*teaTread
export const dragonFloor=teaBase+teaSteps*teaRiser,nabiFloor=teaBase-teaSteps*teaRiser
export const cafeDoor=[5.62,6.92]
export const cafeTables=[4.69,7.83].flatMap(u=>[1.83,4.32,6.81].map(d=>[u,d]))
export const dragonTables=[4.84,7.64].flatMap(u=>[1.29,3.65,7.25].map(d=>[u,d]))
export const dragonCounter=[.2,5.31,8.79,12.33]
export const cafeCounter=[3.98,8.68,10.36,12.33]
export const nabiAisle=[8.57,9.93]
export const nabiRooms=[
  ...[[.18,1.35],[1.35,2.52],[3.66,5.33],[5.33,7],[7,8.68]].map(([l,r])=>({l,r,near:6.22,far:nabiAisle[0],dir:1})),
  ...Array.from({length:5},(_,i)=>({l:.18+1.7*i,r:.18+1.7*(i+1),near:nabiAisle[1],far:12.32,dir:-1})),
]
export function teaStair(u:number,d:number){
  const n=Math.min(teaSteps,Math.max(0,Math.floor((d-teaFirst)/teaTread)+1))
  return u<2?n*teaRiser:u<3.89?-n*teaRiser:0
}
export function teaHeight(x:number,z:number,previous:number){
  const u=z-teaZ,d=x-teaX
  if(u<.14||u>teaWidth-.14||d<-.28||d>teaDepth-.14)return
  const stair=teaBase+teaStair(u,d)
  if(u<3.89&&d<teaEnd&&Math.abs(stair-previous)<.69)return stair
  if(Math.abs(previous-dragonFloor)<.69)return dragonFloor
  if(Math.abs(previous-nabiFloor)<.69)return nabiFloor
  if(u>3.89&&Math.abs(previous-teaBase)<.69)return teaBase
}
export function teaPassage(x:number,z:number,y:number,r:number,head:number){
  const u=z-teaZ,d=x-teaX,floor=teaHeight(x,z,y)
  if(floor===undefined||Math.abs(y-floor)>.32||r>.45||head>2.36)return false
  if(u-r<.17||u+r>teaWidth-.17||d+r>teaDepth-.17)return false
  const up=u+r<1.86&&u-r>.27,down=u-r>2.13&&u+r<3.75
  if(d-r<teaEnd+.05&&(up||down)&&Math.abs(teaBase+teaStair(u,d)-floor)<.01)return true
  if(floor===nabiFloor){
    if(d-r<teaEnd+.05)return false
    if(d+r<6.22)return true
    if(u-r>2.56&&u+r<3.62&&d+r<nabiAisle[1])return true
    if(d-r>nabiAisle[0]&&d+r<nabiAisle[1])return true
    return nabiRooms.some(({l,r:right,near,far,dir})=>{
      if(u-r<l+.044||u+r>right-.044)return false
      const door=dir>0?far:near
      const depth=(door-d)*dir
      return depth>=-r&&depth+r<.89&&Math.abs(u-(l+right)/2)+r<.51
    })
  }
  const dining=floor===dragonFloor
  if(!dining&&floor!==teaBase)return false
  if((!dining||d-r<teaEnd+.05)&&u-r<3.99)return false
  if(d-r<.22&&(dining||u-r<cafeDoor[0]||u+r>cafeDoor[1]))return false
  const [l,b,a,f]=dining?dragonCounter:cafeCounter
  if(u+r>l&&u-r<b&&d+r>a&&d-r<f)return false
  return !(dining?dragonTables:cafeTables).some(([px,pz])=>Math.abs(u-px)<.73+r&&Math.abs(d-pz)<.91+r)
}

// Planters, the stool and the steel service stair sit outside the envelope.
export function teaOutside(x:number,z:number,y:number,r:number){
  const u=z-teaZ,d=x-teaX
  if(d< -1.42-r||d>6.36+r||u< -2.88-r||u>8.71+r||y<teaBase-.85)return false
  if(u+r>-.78&&u-r<0&&d+r>1.19&&d-r<6.36)return y<teaBase+4.18
  if(d-r>0)return false
  if(u+r>4.01&&u-r<5.52||u+r>7.01&&u-r<8.54)return d+r>-.87&&y<teaBase+1.38
  if(u+r>4.3&&u-r<5.26&&d+r> -1.37)return y<teaBase+.29
  if(u+r>3.65&&u-r<4.17&&d+r>-.41)return y<teaBase+2.18
  return u+r>-.17&&u-r<.32&&d+r>-.43&&y<teaBase+2.38
}
