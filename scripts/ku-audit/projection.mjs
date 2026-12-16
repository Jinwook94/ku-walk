// Heading 0 reproduces the destination camera. Ordinary road samples
// retain the original compass sweep starting towards negative Z.
export function aimCamera(camera,{x,y,z,yaw,pitch=0,zoom=1},i,{headings,eyeHeightM}){
  if(camera.zoom!==zoom){
    camera.zoom=zoom
    camera.updateProjectionMatrix()
  }
  const angle=i*2*Math.PI/headings
  const dx=yaw===undefined?Math.sin(angle):Math.sin(yaw+angle)
  const dz=yaw===undefined?-Math.cos(angle):Math.cos(yaw+angle)
  camera.position.set(x,y+eyeHeightM,z)
  camera.lookAt(x+dx*10,y+1.7-pitch*9,z+dz*10)
  camera.updateMatrixWorld(true)
}
