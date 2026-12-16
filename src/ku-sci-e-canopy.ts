import type {ScienceContext} from './ku-sci-types'
import {tube} from './traffic-fixtures'
import {normal,world} from './ku-sci-e-layout'
import {box,color,steel,trim,vertex,wall} from './ku-sci-e-geometry'

// The arched roof over the stairs meets the lower east return at E04.
// The edge member, ribs and struts remain visible from under the roof.
export function stairCanopy(ctx:ScienceContext){
  const left=-21.7,width=2.7,count=8
  function point(i:number,v:number,offset=0){
    const t=i/count
    return vertex(left+t*width,v,36.23+1.36*t*(1-t)+offset)
  }
  const batch=ctx.tile(...world(-20.35,-128))
  for(let i=0;i<count;i++){
    const slope=1.36*(1-(2*i+1)/count)/width
    const scale=1/Math.hypot(1,slope)
    const n=normal(-slope*scale,0)
    n[1]=scale
    batch.quad(point(i,-144),point(i,-113),point(i+1,-113),point(i+1,-144),color(trim),n,6)
    batch.quad(point(i,-144,-.06),point(i+1,-144,-.06),point(i+1,-113,-.06),point(i,-113,-.06),
      color('#928879'),[-n[0],-n[1],-n[2]],6)
    for(const v of [-143,-141,-138,-134,-130,-126,-122,-118,-114,-113]){
      batch.quad(point(i,v,-.145),point(i+1,v,-.145),point(i+1,v),point(i,v),color(steel),normal(0,1),6)
      batch.quad(point(i+1,v,-.145),point(i,v,-.145),point(i,v),point(i+1,v),color(steel),normal(0,-1),6)
    }
  }
  for(const u of [left,left+width-.11])box(ctx,[u,u+.11,-144,-113],36.03,36.25,steel,true)
  for(let v=-138;v<=-114;v+=4){
    box(ctx,[-21.55,-21.45,v-.05,v+.05],36.21,37.34,steel)
    tube(batch,vertex(-21.5,v,37.3),vertex(-19.09,v,36.26),.025,color(steel),.025,5)
  }
  box(ctx,[-19,-3,-141,-139],36.03,36.17,trim,true)
  for(let u=-17;u< -3;u+=2){
    const beam=wall(ctx,[u,-141],[u,-139])
    beam.panel(0,2,35.93,36.03,steel,.06,-.06)
    if((u+17)%4)continue
    box(ctx,[u-.05,u+.05,-140.15,-140.05],36.16,36.96,steel)
    for(const v of [-141,-139])tube(ctx.tile(...world(u,v)),vertex(u,-140.1,36.93),
      vertex(u,v,36.18),.026,color(steel),.026,5)
  }
}
