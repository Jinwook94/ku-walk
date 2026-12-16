import { scienceFace } from './ku-sci-signs'
import type {Wall} from './ku-sci-e-geometry'

export function lettering(w:Wall,text:string,y:number,d:number,height:number,tint:string){
  // Wall coordinates increase towards the viewer's left.
  const half=height*text.length*.5
  const [x,,z]=w.point(w.w/2,y,d)
  const bottom=y-height*.06
  scienceFace(w.tile(x,z),text,tint,w.point(w.w/2+half,bottom,d),w.point(w.w/2-half,bottom,d),height*1.12)
}
