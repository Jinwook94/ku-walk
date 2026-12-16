type Site=[number,number]
// The marked crossings meet the diagonal west edge, the south edge and the narrow service road.
export const jegiWalk:Site[]=[[-224.82,358.28],[-220.43,352.13],[-212.77,341.34],[-207.17,340.51],
  [-207.08,343.56],[-206.52,345.67],[-210.95,346.63],[-217.34,355.35],[-214.11,355.19],[-213.94,358.32],[-224.5,358.77]]
export const jegiGrass:Site[][]=[
  [[-212.77,341.34],[-202.83,327.3],[-204.55,331.66],[-206.67,337.27],[-207.17,340.51]],
  [[-206.52,345.67],[-205.12,349.67],[-203.25,353.19],[-199.64,357.78],[-213.94,358.32],[-214.11,355.19],[-217.34,355.35],[-210.95,346.63]],
]
export const jegiPostSites:Site[]=[[-214.72,353.91],[-213.44,357.12],[-216.53,347.79],[-221.97,357.81],[-208.63,351.2],[-205.44,332.61]]
export const jegiPosts=jegiPostSites.map((point,i)=>({point,r:[.089,.218,.185,.091,.148,.185][i]}))
export const jegiRing=jegiWalk.flat()

// Cycle rack on the planted edge. Its long axis is parallel to the diagonal crossing path.
export const jegiCycles=Array.from({length:5},(_,i)=>({
  u:-214.53+.48*i,d:352.05-.658*i,angle:.621+.054*Math.sin(2.5*i),
}))
for(const {u,d,angle} of jegiCycles)for(const t of [-.61,0,.61]){
  jegiPosts.push({point:[u+t*Math.cos(angle),d+t*Math.sin(angle)],r:.182})
}
