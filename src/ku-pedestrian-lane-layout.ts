// Centre of the dark block paving, measured north from the CU crossing.
// Widths exclude the light stone gutters and vary at the rear-gate bend.
const survey=[
  [-476.4,375.5,2.66],[-479.78,367.7,1.94],[-484.26,357,2.01],
  [-491.2,342.9,1.93],[-496.7,330.75,1.82],[-499.3,325,1.79],
  [-502.13,319.1,1.76],[-504.54,314.36,1.72],[-505.7,308.66,1.72],
  [-506.03,301.05,1.76],[-506.72,291.7,1.82],[-507.74,280,1.86],[-508.95,269.74,1.88],
] as const
const normals=survey.slice(1).map(([x,z],i)=>{
  const dx=x-survey[i][0],dz=z-survey[i][1],span=Math.hypot(dx,dz)
  return {nx:-dz/span,nz:dx/span,span}
})
let chainage=0
export const laneNodes=survey.map(([x,z,width],i)=>{
  if(i>0)chainage+=normals[i-1].span
  const a=normals[i-1]??normals[0],b=normals[i]??a
  const scale=1/(1+a.nx*b.nx+a.nz*b.nz)
  return {x,z,width,s:chainage,nx:(a.nx+b.nx)*scale,nz:(a.nz+b.nz)*scale}
})
export const laneEnd=laneNodes[laneNodes.length-1].s
export function laneAt(s:number){
  const i=laneNodes.findIndex(n=>n.s>s)
  const end=i<0?laneNodes.length-1:Math.max(1,i)
  const a=laneNodes[end-1],b=laneNodes[end]
  const t=(s-a.s)/(b.s-a.s)
  const mix=(l:number,r:number)=>l+(r-l)*t
  const x=mix(a.x,b.x),z=mix(a.z,b.z),nx=mix(a.nx,b.nx),nz=mix(a.nz,b.nz)
  return {x,z,nx,nz,width:mix(a.width,b.width),
    point:(offset:number):[number,number]=>[x+nx*offset,z+nz*offset]}
}
export function laneView(s:number,reverse=false,offset=0):[number,number,number]{
  const {point,nx,nz}=laneAt(s)
  return [...point(offset),Math.atan2(nz,-nx)+(reverse?Math.PI:0)]
}

// Bars shorten before moving to the opposite edge, with an asphalt repair
// across the centre at the gate. Fractions run from the edge to the centre.
export const barRuns=[
  {start:8.66,side:-1,lengths:[.88,.9,.9,.91,.94,.99,.92,.68,.39,.18]},
  {start:28.05,side:1,lengths:[.24,.47,.7,.95,1.05,1,.91,.48]},
  {start:41.9,side:-1,lengths:[.23,.45,.84,1.04,1.05,1.08,.92,.72,.41]},
  {start:60.04,side:1,lengths:[.38,.67,.92,1.05,1.09,1,.72,.42]},
  {start:73.88,side:-1,lengths:[.36,.61,.93,1.07,1.1,1.06,.94,.69,.4]},
  {start:91.18,side:1,lengths:[.32,.58,.91,1.07,1.06,.95,.61,.32]},
  {start:105.02,side:-1,lengths:[.31,.54,.86,1.05]},
] as const
export const laneBars=barRuns.flatMap(({start,side,lengths})=>lengths.map((ratio,i)=>({
  at:start+i*1.73,side,ratio,
}))).filter(({at})=>at+.65<laneEnd)

export const gateBoards=[[-1.61,-1.21],[2.03,-2.46]] as const
export const lanePosts=[
  {at:53.42,side:1,offset:.22,radius:.113,height:.81},
  {at:69.12,side:-1,offset:.44,radius:.172,height:.89},
  {at:84.12,side:-1,offset:.58,radius:.168,height:.82},
].map(post=>{
  const section=laneAt(post.at)
  const [x,z]=section.point(post.side*(section.width+post.offset))
  return {...post,x,z}
})

export function laneFixtureBlocks(x:number,z:number,y:number,r:number,ground:(x:number,z:number)=>number,gatePoint:(u:number,d:number)=>[number,number]){
  if(x< -510-r||x> -493+r||z<295-r||z>331+r)return false
  for(const post of lanePosts){
    if(Math.hypot(x-post.x,z-post.z)<post.radius+r && y<ground(post.x,post.z)+.2+post.height)return true
  }
  for(const [u,d] of gateBoards){
    const [a,b]=gatePoint(u,d),[p,q]=gatePoint(u+1,d)
    const across=(x-a)*(p-a)+(z-b)*(q-b),along=(x-a)*(q-b)-(z-b)*(p-a)
    if(Math.abs(across)<.50+r&&Math.abs(along)<.24+r&&y<ground(a,b)+.88)return true
  }
  return false
}

// Keep the adjoining arterial markings. Only the complete dashed polylines
// inside this lane are superseded by the kerb-relative strokes.
export function replacesLaneDash(coords:readonly number[]){
  return [[-487.05,359.97,-484.35,364.52],[-504.43,305.02,-500.16,319.52],
    [-504.58,279.48,-504,301.61],[-494.98,327.52,-486.86,348.24],
    // These surveyed kerb dashes cross the new lane centres at the junction.
    [-494.07,255.12,-505.13,260.12],[-529.86,256.31,-508.2,299.4]].some(([x,z,bx,bz])=>
      coords[0]===x && coords[1]===z && coords.at(-2)===bx && coords.at(-1)===bz)
}
