import {Color} from 'three'
import type {FootFlight} from './ku-footways-layout'
import type {GeometryBatch,Vertex} from './meshes'
import {tube} from './traffic-fixtures'
import {kuRoadAsphalt,kuSidewalkPavers,kuForecourtAggregate,kuBridgeConcrete} from './ku-street-materials'

export const footFinishes=new Map<string,[Color,number]>([
  ['asphalt',[new Color('#666767'),kuRoadAsphalt]],
  ['paving_stones',[new Color('#aaa69c'),kuSidewalkPavers]],
  ['paved',[new Color('#aaa49b'),kuForecourtAggregate]],
  ['concrete',[new Color('#aaa9a2'),kuBridgeConcrete]],
  ['unpaved',[new Color('#92785c'),4]],
  ['wood',[new Color('#866046'),21]],
])
const rail=new Color('#676c6d'),trim=new Color('#c0bfb6'),woodTrim=new Color('#ad8766')
const stone=new Color('#aaa79f'),skirt=new Color('#726e68')

export function drawFootFlight(batch:GeometryBatch,f:FootFlight,ground:(x:number,z:number)=>number) {
  const {edges,dx,dz,half,y,length}=f
  const wood=f.tags.surface==='wood'
  const [finish,kind]=footFinishes.get(f.tags.surface)??[stone,kuForecourtAggregate]
  const point=(t:number,u:number,h:number):Vertex=>{
    const [x,z]=f.at(t,u)
    return [x,h,z]
  }
  const line=(a:number,b:number,h:number,c:Color,k:number,style=0)=>{
    batch.quad(point(a,-half,h),point(a,half,h),point(b,half,h),point(b,-half,h),c,[0,1,0],k,style,half*2,length*(b-a))
  }
  const ascending=y(1)>y(0)
  // The trim owns the upper band of each riser, including the end cap.
  const trimHeight=.029
  for(let i=0;i<edges.length-1;i++){
    const a=edges[i],b=edges[i+1],h=y(i),run=(b-a)*length
    const boards=wood?Math.max(1,Math.round(run/.145)):1
    for(let j=0;j<boards;j++){
      const start=a+(b-a)*j/boards,end=a+(b-a)*(j+1)/boards
      const tint=finish.clone().multiplyScalar(.97+.015*((i*7+j)%5))
      line(start,end,h,tint,kind,wood?8.55:0)
      if(wood)line(start,start+.005/length,h+.002,skirt,6)
    }
    const lip=.029/length
    line(ascending?a:b-lip,ascending?a+lip:b,h+.004,wood?woodTrim:trim,6)
    // A projecting front edge remains visible when looking uphill at eye level.
    const nose=ascending?a:b
    batch.quad(point(nose,-half,h),point(nose,half,h),point(nose,half,h-trimHeight),point(nose,-half,h-trimHeight),
      wood?woodTrim:trim,ascending?[-dx,0,-dz]:[dx,0,dz],6)
    if(i){
      batch.quad(point(a,-half,Math.min(y(i-1),h)),point(a,half,Math.min(y(i-1),h)),
        point(a,half,Math.max(y(i-1),h)-trimHeight),point(a,-half,Math.max(y(i-1),h)-trimHeight),
        wood?finish:stone,ascending?[-dx,0,-dz]:[dx,0,dz],wood?21:20,wood?8.55:0,half*2,Math.abs(h-y(i-1)))
    }
    for(const side of [-1,1]){
      const u=side*half
      const edge=(t:number)=>ground(...f.at(t,u))
      const top=(t:number)=>Math.max(h+.045,edge(t)+.06)
      const inner=u-.065*side
      batch.quad(point(a,u,top(a)),point(a,inner,top(a)),point(b,inner,top(b)),point(b,u,top(b)),
        wood?finish:trim,[0,1,0],6)
      batch.quad(point(a,inner,h),point(b,inner,h),point(b,inner,top(b)),point(a,inner,top(a)),
        wood?skirt:stone,[dz*side,0,-dx*side],6)
      batch.quad(point(a,u,top(a)),point(b,u,top(b)),point(b,u,edge(b)-.45),point(a,u,edge(a)-.45),
        skirt,[-dz*side,0,dx*side],6)
    }
  }
  for(const t of [0,1]){
    const h=f.height(t)-(t===(ascending?0:1)?trimHeight:0)
    batch.quad(point(t,-half,h),point(t,half,h),point(t,half,ground(...f.at(t,half))-.35),
      point(t,-half,ground(...f.at(t,-half))-.35),skirt,[dx*(2*t-1),0,dz*(2*t-1)],6)
  }
  const timber=f.tags.material==='wood' && wood
  for(const u of f.rails){
    const n=Math.ceil(length/1.25)
    const post=(t:number,lift:number)=>point(t,u,f.height(t)+lift)
    for(let i=0;i<=n;i++){
      const t=i/n
      tube(batch,post(t,-.04),post(t,.95),timber?.081:.026,timber?finish:rail,timber?.081:.026,timber?4:8)
      if(i)for(const h of [.48,.95])tube(batch,post((i-1)/n,h),post(t,h),timber?.055:h>.5?.035:.018,timber?finish:rail)
    }
  }
}
