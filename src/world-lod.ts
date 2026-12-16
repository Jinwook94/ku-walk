// Perspective projected error in physical screen pixels. Preserve fine
// detail at street distance, even on a low-resolution display. The exit
// distance is longer so small movements cannot toggle the same tile.
export function detailRange(error:number,focalPixels:number,desktop:boolean,pressure=0){
  const tolerance=desktop?1.25:2.85
  return Math.max(80,Math.min(650,error*focalPixels/(tolerance*(1+pressure*.33))))
}

export type WorldDetail={file:string,bytes:number,raw:number,size:number,error:number}
