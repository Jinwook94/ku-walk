import { dakjangPlaneTrees } from './ku-dakjang-layout'
import { kuMemorialSaplings } from './ku-memorial-hall-layout'
import { woodangCanopies, woodangGardenPoint } from './ku-woodang-garden-layout'

// The broad crowns over the benches overlap, but leave the portal clear.
// Dimensions approximate the silhouettes seen from the brick plaza.
export const woodangTrees=woodangCanopies.map(({u,depth,height},i)=>{
  const [x,z]=woodangGardenPoint(u,depth)
  const width=[9.7,10.3,10.9,9.6,13.6,9.8,10.2][i]
  return {x,z,height,lift:.26,diameter:height*.043,width,depth:width*.89,
    yaw:1.28+i*2.39,bark:.27,baseBark:.12,leaves:.73+.115*Math.sin(i*1.74),
    innerCrownYaw:1.72+.32*Math.cos(i*2.42),
    leanX:.035*Math.cos(i),leanZ:.04*Math.sin(i)}
})

// Both detail levels must cover the same trees when the shared group switches.
export const plazaTrees=[...dakjangPlaneTrees,...kuMemorialSaplings,...woodangTrees]
export const plazaTreeAnchors=[dakjangPlaneTrees[0],kuMemorialSaplings[0],woodangTrees[3]]
