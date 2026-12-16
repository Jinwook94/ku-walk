import type {ScienceContext} from './ku-sci-types'
import {bridge,deck,world} from './ku-sci-e-layout'
import {black,blue,color,lid,steel,stone,trim,vertex,wall} from './ku-sci-e-geometry'

export function drawBridge(ctx:ScienceContext){
  const batch=ctx.tile(...world(-40,-214))
  for(const [y,down,tint] of [[deck-.45,true,'#838482'],[deck,false,'#beb8ab'],
    [deck+3.25,true,stone],[deck+3.55,false,trim]] as const){
    const ring=bridge.map(p=>vertex(...p,y))
    if(!down)ring.reverse()
    for(let i=1;i<ring.length-1;i++)batch.tri(ring[0],ring[i],ring[i+1],color(tint),[0,down?-1:1,0],6)
  }
  for(const [i,a] of bridge.entries()){
    const b=bridge[(i+1)%bridge.length],inside=wall(ctx,b,a),w=inside.w
    // Only the inner faces are visible where the two buildings meet the deck.
    if(i===2||i===4){
      const d=i===4?.4:.32,m=w/2
      inside.face(0,w,deck,deck+3.25,stone,d)
      inside.grid(m-1.22,m+1.22,deck+.04,deck+2.8,2,1,d+.03,blue,black)
      for(const t of [m-.1,m+.1])inside.face(t-.025,t+.025,deck+.8,deck+1.31,stone,d+.1)
      continue
    }
    const outside=wall(ctx,a,b)
    outside.face(0,w,deck-.45,deck,trim)
    outside.face(0,w,deck+3.25,deck+3.55,stone)
    for(const side of [inside,outside]){
      side.face(0,w,deck,deck+.6,stone)
      side.face(0,w,deck+.6,deck+3.25,blue,0,13)
      const n=Math.ceil(w/1.3)
      for(let k=0;k<=n;k++){
        const t=k*w/n
        side.face(Math.max(0,t-.033),Math.min(w,t+.033),deck+.6,deck+3.25,steel,.038)
      }
      for(const y of [.6,1.08,2.66,3.17])side.face(0,w,deck+y,deck+y+.08,steel,.055)
    }
    inside.panel(.08,w-.08,deck+1.1,deck+1.15,trim,.12,.055)
  }
  for(let u=-48;u< -32.5;u+=2.4)lid(ctx,[u,u+.42,-214,-212.8],deck+3.23,'#f1e9d0',true,true)
  const [x,z]=bridge[4]
  for(let u=x+.2;u< -32.1;u+=.192){
    const limit=-210+Math.max(0,(u+40)/(x+40))*(z+210)
    lid(ctx,[u,u+.024,-217,limit],deck-.465,black,true)
  }
}
