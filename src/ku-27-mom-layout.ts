// No. 25 has a south storefront and two east stairs. u increases north,
// d increases west. Both stairs open into the space behind or above Cheolnam.
export const east25='정후 골목 · 짜오차이족발덮밥'
export const south25='정후 골목 · 철남'
export const x25=-512.55,z25=247.76,y25=30.29
export const run25=.233,rise25=.17,start25=.432
export const up25={l:.14,r:1.514,n:19,dir:1},down25={l:1.736,r:3.124,n:15,dir:-1}
export const momFloor=y25+up25.n*rise25,pigFloor=y25-down25.n*rise25
export const end25=(lane:typeof up25)=>start25+lane.n*run25
export const momTables=[1.18,3.21,5.24].map(d=>[-2.766,d])
  .concat([[.287,6.496],[-.882,1.386]])
export const pigTables=[1.169,3.246,5.342].flatMap(d=>[[-2.732,d],[-.323,d]])
export const momKitchen=[1.739,3.993,1.071,7.41],pigKitchen=[3.301,4.117,.181,7.427]
export const seats25=(upper:boolean)=>[upper?momKitchen:pigKitchen,...(upper?momTables:pigTables)
  .map(([u,d])=>[u-.724,u+.724,d-.869,d+.869])]
export function stairs25(u:number,d:number){
  const lane=u<1.627?up25:down25
  return lane.dir*rise25*Math.max(0,Math.min(lane.n,Math.floor((d-start25)/run25)+1))
}
export function levelMom(x:number,z:number,previous:number){
  const u=z25-z,d=x25-x
  if(u< -3.82||u>4.3||d<-.25||d>7.6)return
  for(const lane of [up25,down25]){
    if(u<lane.l||u>lane.r||d>end25(lane))continue
    const step=y25+stairs25(u,d)
    if(Math.abs(previous-step)<.61)return step
  }
  if(d<.09)return
  if(Math.abs(previous-momFloor)<.61)return momFloor
  if(Math.abs(previous-pigFloor)<.61)return pigFloor
}
export function pass25(x:number,z:number,y:number,r:number,head:number){
  const u=z25-z,d=x25-x,a=levelMom(x,z,y)
  if(a===undefined||Math.abs(a-y)>.32||head>2.269||r>.425)return false
  if(u-r< -3.648||u+r>4.126||d+r>7.434)return false
  const upper=a>y25, lane=upper?up25:down25
  if(d-r<end25(lane)+.07&&u-r>lane.l+.075&&u+r<lane.r-.075&&Math.abs(a-y25-stairs25(u,d))<.01)return true
  // Flat entrance pads share the same height for both stairs.
  if(a===y25&&d<start25&&u-r>up25.l+.075&&u+r<up25.r-.075)return true
  if(a!==momFloor&&a!==pigFloor||d-r<.172)return false
  if(d-r<end25(lane)+.064&&u+r>lane.l-.089)return false
  return !(upper?momFixtures:pigFixtures).some(([l,b,n,f])=>u+r>l&&u-r<b&&d+r>n&&d-r<f)
}
const momFixtures=seats25(true),pigFixtures=seats25(false)
export const outside25=[
  [-3.54,-3.111,-.481,-.04],[-2.961,-2.129,-.551,-.05],[-2.054,-1.245,-.489,-.06],
  [1.475,1.77,-.912,-.21],[3.173,3.953,-1.451,-1.041],[4.01,4.531,-.576,-.062],
]
export function blocks25(x:number,z:number,y:number,r:number){
  if(x<x25-r||x>x25+1.5+r||z<242.8||z>251.85||y>y25+1.95)return false
  const u=z25-z,d=x25-x
  return outside25.some(([l,b,n,f])=>u+r>l&&u-r<b&&d+r>n&&d-r<f)
}

export const dongBase=30.23,dongDepth=10.49,dongSteps=15,dongRun=.241,dongStart=.317
export const dongFloor=dongBase-dongSteps*rise25
export const dongDoor=[2.73,4.347]
export const dongTables=[[1.23,4.917],[1.23,6.75],[1.23,8.55],[3.604,7.324]]
export function dongLevel(_u:number,d:number){
  return -rise25*Math.max(0,Math.min(dongSteps,Math.floor((d-dongStart)/dongRun)+1))
}
