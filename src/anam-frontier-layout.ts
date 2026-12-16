export const frontierDorm='안암학사 프런티어관'
export const oldDorm='안암학사 남학생동 1동'
export const portico={west:-583,east:-561,ceiling:62.48}
export const pillars=[-581.6,-575.3,-568.7,-562.4].flatMap(x=>
  [-135.18,-128.95,-122.94].map(z=>({x,z,r:.49})))
export const canopyPosts=[-575.3,-568.7].flatMap(x=>[-140,-149.7].map(z=>({x,z,r:.32})))
export const stops=[-574.5,-573,-570.9,-569.4].map(x=>({x,z:-138.2,r:.22}))
const supports=[...pillars,...canopyPosts,...stops]
export function frontierBlocks(x:number,z:number,r:number){
  if(x< -588 || x> -526 || z< -152 || z> -120)return false
  if(courtTrees.some(([a,b])=>(a-x)**2+(b-z)**2<(.17+r)**2))return true
  return supports.some(p=>(p.x-x)**2+(p.z-z)**2<(p.r+r)**2)
}
export function underFrontier(x:number,r:number,head:number){
  return x-r>portico.west && x+r<portico.east && head<portico.ceiling
}

export const courtTrees=[
  [-586,-139,6.9],[-551,-141,7.5],[-544,-140.6,8.2],[-535,-141,6.9],[-528,-141,5.6],
  [-582,-149.5,7.3],[-564,-149.8,7.6],[-558,-149.7,8.1],[-552,-150,6.1],[-544,-150,8.5],
] as const
