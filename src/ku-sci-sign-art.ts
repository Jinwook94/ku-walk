import {bannerArt} from './ku-sci-banner-art'
import type { scienceLabels } from './ku-sci-signs'

// Measure visible ink rather than the em box. In particular the baseline
// and side bearings of Korean, Japanese and Latin fallback fonts differ.
export function drawScienceSign(ctx:CanvasRenderingContext2D,label:typeof scienceLabels[number],
  x:number,y:number,width:number,height:number){
  if('name' in label)return bannerArt(ctx,label.name,label.section,x,y,width,height)
  const {text,weight,ink}=label
  const family=ink==='#e8c16d' ? '"AppleMyungjo", "Songti SC", "Noto Serif CJK KR", serif'
    : ink==='#202123' ? '"Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    : 'system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
  ctx.save()
  ctx.font=weight+' 64px '+family
  ctx.textAlign='left'
  ctx.textBaseline='alphabetic'
  ctx.fillStyle=ink
  const m=ctx.measureText(text)
  const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight
  const h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
  if(!(w>0&&h>0))throw Error('Empty KU sign '+text)
  ctx.translate(x+width*.5,y+height*.5)
  ctx.scale(width*.87/w,height*.80/h)
  ctx.fillText(text,m.actualBoundingBoxLeft-w*.5,m.actualBoundingBoxAscent-h*.5)
  ctx.restore()
}
