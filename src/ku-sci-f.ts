import {Color} from 'three'
import type {ScienceZone} from './ku-sci-types'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'
import {flight,segment,blocks,surface,trees,rails,climbs,treadWidth,hillRails,annex,type Point} from './ku-sci-f-layout'
import {drawHall} from './ku-sci-f-hall'
import {drawUnion} from './ku-sci-f-union'
import {drawMarket,marketBlocks} from './ku-natural-03'
import {drawCorner} from './ku-sci-f-corner'
import {drawGates} from './ku-sci-f-gates'
import {joint,black,yellow,stone} from './ku-sci-f-shapes'
import type {Vertex} from './meshes'

const pine=new Color('#354b34'),bark=new Color('#574b40'),shrub=new Color('#686337')

const woodland=['#445d32','#567039','#384f34','#536331','#314c32'].map(c=>new Color(c))
export const zone:ScienceZone={
  replaces:b=>{
    const ring=b[5][0]
    return (ring.length===8&&ring[0]===-627.3&&ring[1]===732.2)||
      (b[4]==='자연계 생활관'&&ring.length===112&&ring[0]===-740.3&&ring[1]===596.3)||
      (b[4]==='송현스퀘어'&&ring.length===22&&ring[0]===-718.4&&ring[1]===813.6)
  },
  blocks:(x,z,y,r,h)=>marketBlocks(x,z,r)||blocks(x,z,y,r,h),surface,
  grade(x,z,base){
    const r=((x+746)/48)**2+((z-645)/37)**2
    if(r<1)return base(x,z)+7.4*(1-r)**2
  },
  draw(context){
    const buildings={...context,tile:context.buildingTile??context.tile}
    drawHall(buildings)
    drawUnion(buildings)
    drawGates(context)
    drawCorner(context)
    drawMarket(context)
    const {geo,tile,pave}=context
    const ground=(x:number,z:number)=>geo.meshHeight(x,z)
    const court:Point[]=[[-725.5,546.8],[-703,536],[-705,553],[-719,561],[-728,559]]
    pave(tile(-715,547),court,.184,stone,60)
    const apron=segment([-705,539],[-721,549])
    const paving=(a:number,b:number,l:number,r:number,h:number,tint:Color)=>{
      pave(tile(...apron.at(a,l)),[apron.at(a,l),apron.at(b,l),apron.at(b,r),apron.at(a,r)],h,tint,49)
    }
    for(let j=0;j<10;j++){
      paving(j*1.6,j*1.6+.054,.35,9.6,.223,joint)
      if(j<6)paving(0,14.4,j*1.6,j*1.6+.053,.225,joint)
      if(j%2===1)paving(j*1.6,j*1.6+.79,4.8,5.59,.235,joint)
    }
    // The side path stops inside the pedestrian branch west of road 674.
    pave(tile(-703,556),[[-707,551],[-705,549],[-693.8,563.5],[-695.5,565.4]],.19,stone,49)
    for(const edge of [...rails,...hillRails])for(let i=0;i<edge.length;i+=2){
      const p=(u:number,h:number):Vertex=>{
        const [x,z]=edge.at(u,0)
        return [x,ground(x,z)+h,z]
      }
      const b=tile(...edge.at(i,0))
      if(hillRails.includes(edge)){
        const end=Math.min(i+2,edge.length),wood=new Color('#74533b')
        tube(b,p(i,-.12),p(i,1.12),.075,wood)
        if(end===edge.length)tube(b,p(end,-.12),p(end,1.12),.075,wood)
        for(const h of [.56,1.08])tube(b,p(i,h),p(end,h),h>.6?.052:.024,wood)
        continue
      }
      tube(b,p(i,.1),p(i,1.13),.057,black)
      tube(b,p(i,.81),p(i,.95),.06,yellow)
      for(const h of [.44,.95])tube(b,p(i,h),p(Math.min(i+2,edge.length),h),.035,black)
    }
    // November aerial: the cleared apron reaches the foot of the wooded
    // slope. Keep the terrain below mapped paths and end at the existing
    // hoarding. No inference about access or the building site beyond it.
    const apronSections:[number,number,number][]=[
      [-824,675,700],[-811,669,707],[-799,668,710.58],[-786,673,714.47],
      [-771,680,718.95],[-758,685,722.84],[-743,691,727.32],[-724,690,733],
      [-713,685,726.74],[-701,676,719.91],[-698,697,718.2],[-692,701,714.79],
      [-677,695,706.25],[-666,695,700],
    ]
    const fill=new Color('#b9ac98'),baseCourse=new Color('#aaa293'),earth=new Color('#998566')
    for(let j=1;j<apronSections.length;j++){
      const [x,a,b]=apronSections[j-1],[X,A,B]=apronSections[j]
      const batch=tile((x+X)/2,(a+A+b+B)/4)
      const band=(l:number,r:number,L:number,R:number,color:Color)=>{
        pave(batch,[[x,l],[X,L],[X,R],[x,r]],.038,color,4)
      }
      const m=a+(b-a)*.46,M=A+(B-A)*.46
      band(a,a+1.25,A,A+1.25,earth)
      band(a+1.25,m,A+1.25,M,fill)
      band(m,b,M,B,baseCourse)
    }
    // Bare compacted substrate within the former annex hoarding only.
    pave(tile(-672,655),annex,.055,new Color('#ad9f89'),4)
    const timber=[new Color('#956744'),new Color('#895f42'),new Color('#a27551')]
    for(const edge of climbs){
      const w=treadWidth(edge)
      for(let i=0;i<Math.round(edge.length/w);i++){
        const u=(i+.5)*w,batch=tile(...edge.at(u,0))
        const vertex=(t:number,d:number,h=0):Vertex=>{
          const [x,z]=edge.at(t,d)
          return [x,ground(...edge.at(u,d))+.18+h,z]
        }
        const a=u-w/2,b=u+w/2-.008
        batch.quad(vertex(a,-.98),vertex(b,-.98),vertex(b,.98),vertex(a,.98),timber[i%3],[0,1,0],6)
        const [nx,nz]=edge.at(1,0),[ox,oz]=edge.at(0,0)
        for(const side of [-1,1]){
          const t=side<0?a:b,d=side*.98
          batch.quad(vertex(t,d),vertex(t,-d),vertex(t,-d,-.23),vertex(t,d,-.23),
            bark,[side*(nx-ox),0,side*(nz-oz)],6)
        }
      }
    }
    // Keep the whole crown of low shrubs outside the surveyed paths.
    const paths=geo.segments.filter(s=>s.ax> -825&&s.ax< -660&&s.az>535&&s.az<706)
    function clear(x:number,z:number,r:number){
      return !paths.some(({ax,az,bx,bz,road})=>{
        const dx=bx-ax,dz=bz-az
        const u=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)))
        return (x-ax-u*dx)**2+(z-az-u*dz)**2<(r+road[1]/2)**2
      })
    }
    for(const [i,[x,z]] of trees.entries()){
      const avenue=x>=-669&&x<=-610&&z>=661&&z<=696
      const hill=x< -700&&z>605&&z<695
      const y=ground(x,z),b=tile(x,z),h=hill?10.8+(i*13%9)*.71:avenue?9.1+(i*17%7)*.77:6.4+(i*17%7)*.69
      const crown=hill?woodland[i%woodland.length]:pine
      const fork:Vertex=[x,y+h*.34,z]
      tube(b,[x,y-.2,z],fork,.18,bark,.11,7)
      for(let k=0;k<7;k++){
        const a=i+2.4*k,dx=Math.sin(a),dz=Math.cos(a),r=h*(.28-.031*k)
        const tip:Vertex=[x+dx*r,y+h*(.53+.07*k),z+dz*r]
        tube(b,fork,tip,.087,bark,.027,5)
        if(avenue){
          const width=(i%3===0?1.72:2.26)-.09*k
          cluster(b,tip,width,1.94,width,i%2===0?shrub:pine,i*10+k)
        }else if(hill||i%3===0||i<12||z>670){
          cluster(b,tip,hill?2.98:2.03,hill?2.45:1.42,hill?2.76:2.03,crown,i*10+k)
        }else for(const t of [-1,1]){
          tube(b,tip,[tip[0]+dx+t*dz,tip[1]+1.56,tip[2]+dz-t*dx],.032,bark,.007,4)
        }
      }
      if(z>553&&z<670&&Math.hypot(x+717,z-556)>3&&clear(x,z,1.23))cluster(b,[x,y+.44,z],1.45,.68,1.33,shrub,i)
    }
    for(let i=0;i<119;i++){
      const a=.38+i*.025,x=-746+Math.cos(a)*(45+(i%4)*.7),z=645+Math.sin(a)*(37+i%3)
      if(!clear(x,z,1.3))continue
      cluster(tile(x,z),[x,ground(x,z)+.52,z],1.57,1.17,1.4,shrub,i+51)
    }
    for(const side of [-1,1])for(let j=0;j<18;j++){
      const [x,z]=flight.at(2+j*1.37,side*(2.21+.22*Math.sin(j*1.6)))
      cluster(tile(x,z),[x,ground(x,z)+.38,z],.87,.68+.18*Math.sin(j),1.06,j%3?shrub:pine,430+j+side)
    }
    // F02: low beds hug the curved stone base, behind the public walk.
    for(let i=0;i<24;i++){
      const a=-1.38+i*.051,x=-717+26.5*Math.cos(a),z=586.9+26.5*Math.sin(a)
      if(clear(x,z,.84))cluster(tile(x,z),[x,ground(x,z)+.56,z],1.05,.8,1.04,woodland[i%5],i+217)
    }
    // Low, winter-coloured banks flank the old western stair without crossing it.
    for(let i=0;i<52;i++){
      const x=-776+i*.98,z=663+Math.sin(i*.22)*4+(i%4)*1.38
      if(clear(x,z,1.28))cluster(tile(x,z),[x,ground(x,z)+.75,z],1.68,1.2,1.43,i%3?shrub:pine,81+i)
    }
    for(let i=0;i<64;i++){
      const a=i*2.4,x=-746+Math.cos(a)*(36+i%8),z=645+Math.sin(a)*(24+i%6)
      if(!clear(x,z,1.76))continue
      cluster(tile(x,z),[x,ground(x,z)+.33,z],1.88,.94,1.63,shrub,i*7)
    }
  }
}
