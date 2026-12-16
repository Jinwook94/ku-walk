import type {ShopFront} from './naks-shop-layout'

export const shop27WestX=-515.32
export const shabuZ=242.18,printZ=233.8
export const shabuSeats=[1.79,2.64,3.49,4.34,5.19,6.04]
export const copierRows=[1.61,3.24,4.87]
export const quanRise=.168,quanSteps=14,quanTread=.262,quanStart=.806
export const quanEnd=quanStart+quanSteps*quanTread,quanBase=31.17,quanFloor=quanBase-quanSteps*quanRise
export const quanDepth=12.83
export const quanTables=[5.56,7.321,9.082,10.843].map(d=>[1.079,d])
  .concat([7.321,9.082,10.843].map(d=>[4.019,d]))
export function quanLevel(_u:number,d:number){
  return -Math.min(quanSteps,Math.max(0,Math.floor((d-quanStart)/quanTread)+1))*quanRise
}
export const shops27={
  'SHABURO 21':{door:[3.18,4.86],fixtures:[
    [.13,2.67,.07,7.56],[2.73,3.13,1.32,6.53],[5.07,6.61,1.31,6.54],[7.15,8.21,1.31,6.54],[2.67,8.23,6.64,7.47],
  ]},
  'PRINT CAFE':{door:[1.26,2.78],fixtures:[
    [.14,.97,.74,5.78],[3.12,3.97,.74,5.78],[.14,3.98,6.21,7.47],
  ]},
  '백호카츠':{door:[7.19,8.55],fixtures:[
    [.13,4.63,.08,10.78],[4.74,6.66,1.27,9.74],[9.26,11.57,1.27,9.74],[4.61,12.52,9.86,10.77],
  ]},
  '효이당':{door:[2.59,4.04],fixtures:[
    [.14,1.48,.08,7.46],[1.55,2.16,1.35,6.37],[4.59,6.82,1.3,6.37],[1.49,7.58,6.46,7.46],
  ]},
  'QUAN BUI':{door:[3.17,4.56],fixtures:[
    [.13,3.17,.03,quanEnd],[4.56,4.97,.03,quanEnd],[.13,4.97,11.766,12.74],
    ...quanTables.map(([u,d])=>[u-.82,u+.82,d-.78,d+.78]),[4.349,4.954,4.91,5.51],
  ]},
}
export function layoutDining27(label:string,front:ShopFront){
  const room=shops27[label as keyof typeof shops27]
  if(!room)return
  if(label==='QUAN BUI')front.plan.basement={bottom:quanFloor-quanBase,floorAt:quanLevel}
  const [l,r]=room.door
  Object.assign(front.plan,{doorLeft:l,doorRight:r,
    obstacles:room.fixtures.map(([left,right,near,far])=>({left,right,near,far}))})
}
// Local u and depth for street objects. Keep clear aisles through both courts.
export const forecourt27=[
  ['SHABURO 21',2.54,3.02,-.81,-.16],
  ['SHABURO 21',1.17,1.95,-3.12,-2.79],
  ['PRINT CAFE',-2.335,-2.189,-2.39,-1.3],
  ['PRINT CAFE',3.064,3.21,-2.39,-1.3],
  ['PRINT CAFE',10.819,11.063,-1.06,-.815],
  ['PRINT CAFE',10.518,13.774,-2.127,-1.809],
  ['PRINT CAFE',-.38,.32,-.76,-.34],
  ['PRINT CAFE',3.4,4.15,-2.92,-2.52],
  ['백호카츠',4.84,6.63,-.58,-.04],
  ['백호카츠',9.56,12.4,-.62,-.05],
  ['백호카츠',5.17,5.94,-1.61,-1.28],
  ['효이당',4.41,7.32,-.59,-.03],
] as const
const outside=forecourt27.map(([name,l,r,a,b])=>{
  const west=name==='SHABURO 21'||name==='PRINT CAFE'
  const z=name==='SHABURO 21'?shabuZ:name==='PRINT CAFE'?printZ:name==='효이당'?226.1:205.9
  const x=west?shop27WestX:name==='백호카츠'?-505.5:-505.45
  return west?[x-b,x-a,z-r,z-l]:[x+a,x+b,z+l,z+r]
})
export const bollards27=[224.76,227.64,229.32]
export function dining27Blocks(x:number,z:number,y:number,r:number){
  if(x< -523.5||x> -505||z<205||z>243||y>33.3)return false
  if(bollards27.some(t=>Math.hypot(x+512.36,z-t)<r+.065))return true
  if(x-r< -513.29&&x+r> -522.73&&z-r<220.56&&z+r>219.81)return true
  if(x-r< -521.81&&x+r> -522.81&&z-r<229.66&&z+r>220.37)return true
  return outside.some(([l,h,a,b])=>x+r>l&&x-r<h&&z+r>a&&z-r<b)
}
