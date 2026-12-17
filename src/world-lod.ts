// Perspective projected error in physical screen pixels. Preserve fine
// detail at street distance, even on a low-resolution display. The exit
// distance is longer so small movements cannot toggle the same tile.
export function detailRange(error:number,focalPixels:number,desktop:boolean,pressure=0){
  // On tablets the outer (1.18x) retention band must also fit the
  // geometry budget when looking across both campuses.
  const tolerance=desktop?1.25:3.58
  return Math.max(desktop?80:74,Math.min(650,error*focalPixels/(tolerance*(1+pressure*.33))))
}

export type WorldDetail={file:string,bytes:number,raw:number,size:number,error:number}
