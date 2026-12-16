import { scienceIndex, scienceSlot } from './ku-sci-signs'
import type {Wall} from './gwanak-facades'

export function lettering(w:Wall,text:string,x:number,y:number,size:number,depth:number,dark=false){
  const pitch=size*1.05
  for(const word of text.split(' ')){
    const width=pitch*word.length
    const index=scienceIndex(word,dark?'#22282b':'#f0f0df')
    w.signFace(scienceSlot(w.scienceSignBase,index).style,width,size*1.12,x+width/2,y+size*.5,depth)
    x+=width+pitch
  }
}
