// September 2022, Ga_vqCLkV9f1DcAfOz0oIg (-53 degrees) and
// brRdD5617469QGGc_Z6RQw (-82 degrees). u runs parallel to Jayu Maru.
// The clear gap between the second and third seats continues the brick walk.
const ux=.661,uz=-Math.sqrt(1-ux*ux)
export function wisteriaPoint(u:number,d:number):[number,number] {
  return [-334.8+ux*u-uz*d,269.6+uz*u+ux*d]
}

export const rootBeds=[-7.55,7.55]
export const trellisPosts=[-7.98,-1.85,1.85,7.98]
export const wisteriaBenches=[-4.68,-2.32,1.37,4.05,6.52]
export const benchEnds=[-1,1]
export const postDepth=2.37
export const plazaCabinet={u:-6.24,d:-1.58}
export const blueBin={u:plazaCabinet.u-.29,d:plazaCabinet.d+1.33}
export const plazaBin={u:8.6,d:-5.44}

export function wisteriaBlocks(x:number,z:number,radius=0,height=0,headroom=1.8) {
  if(Math.abs(x+334.8)>24+radius || Math.abs(z-269.6)>24+radius) return false
  for(const tree of plazaPlanes) {
    if(height>tree.height) continue
    const r=radius+(height<.28?1.04:tree.diameter*.5)
    if((x-tree.x)**2+(z-tree.z)**2<r*r) return true
  }
  if(height>4.1) return false
  const u=(x+334.8)*ux+(z-269.6)*uz
  const depth=(z-269.6)*ux-(x+334.8)*uz
  if(height<1.11 && Math.abs(u-plazaBin.u)<.52+radius && Math.abs(depth-plazaBin.d)<.29+radius) return true
  if(height<2.25 && Math.abs(u-plazaCabinet.u)<.59+radius && Math.abs(depth-plazaCabinet.d)<1.07+radius) return true
  if(height<.64 && Math.hypot(u-blueBin.u,depth-blueBin.d)<.28+radius) return true
  const d=Math.abs(depth)
  if(Math.abs(u)>9.3+radius || d>3.35+radius) return false
  if(height+headroom>2.57 && Math.abs(u)<8.45+radius && d<2.8+radius) return true
  if(trellisPosts.some(p=>Math.hypot(u-p,d-postDepth)<.075+radius)) return true
  if(Math.hypot(Math.abs(u)-7.55,d-1.65)<.37+radius) return true
  return height<.59 && wisteriaBenches.some(p=>Math.hypot(Math.max(0,Math.abs(u-p)-.223),
    Math.max(0,.63-d,d-2.52))<=radius)
}

export const wisteriaView=[...wisteriaPoint(1,-16),Math.atan2(-uz,ux)] as const

// Matched to the 2022 sight lines down the paved strip and across the plaza.
// The tall pair stands beyond the pergola ends. The second row frames the
// opening to Jayu Maru. Heights and crown diameters are photographic estimates.
export const plazaPlanes=[
  [-17.5,-.55,15.1,.88,12.3,11.7,1.82],
  [17.65,.65,16.2,.82,12.8,12.2,4.77],
  [-17.95,-13.2,13.5,.64,10.8,10.4,2.43],
  [-6.4,-13.35,14.7,.73,11.2,10.5,.34],
  [6.6,-13.18,15.5,.71,11.6,11.4,3.68],
  [17.83,-13.43,14.9,.77,12.1,11.4,5.32],
].map(([u,d,height,diameter,width,depth,yaw],i)=>{
  const [x,z]=wisteriaPoint(u,d)
  return {x,z,u,d,height,diameter,width,depth,yaw,lift:.124,bark:.26,baseBark:.14,
    leaves:.27+.03*(i%3),leanX:Math.sin(yaw)*.035,leanZ:Math.cos(yaw)*.027}
})

// Keep the scanned twig cards inside the dense outer crown. Its silhouette
// is rendered by summerCrown independently of the tree detail level.
export const plazaBranches=plazaPlanes.map(tree=>({
  ...tree,width:tree.width*.75,depth:tree.depth*.75,height:tree.height*.95,
}))
