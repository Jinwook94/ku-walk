import {houseWalls} from './ku-sci-d-verge'
import {Color} from 'three'
import type {ScienceContext} from './ku-sci-types'
import type {Point} from './ku-sci-d-layout'
import {tube} from './traffic-fixtures'
import {cluster} from './ku-forest'
import {kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers} from './ku-street-materials'

const road=new Color('#706c69'), curb=new Color('#bdb9b1'), line=new Color('#efbd48')
const grate=new Color('#363638'),leaf=new Color('#526837'),white=new Color('#efece4')
const axis=(z:number)=>z<403?-593.8:z<496?-593.8+(z-403)*4.13/93:-589.67+(z-496)*.0123

// The separate hill model supplies its own paint, retaining wall and parking.
export function drawLane({geo,tile,pave}:ScienceContext){
  for(const [start,end] of [[388,474],[516.3,669]]){
    for(let z=start;z<end;z+=2){
      const b=Math.min(end,z+2),x=axis(z),batch=tile(x,z)
      const strip=(a:number,c:number,h:number,color:Color,kind:number,l=z,r=b)=>{
        const p=(v:number,d:number):Point=>[axis(v)+d,v]
        pave(batch,[p(l,a),p(l,c),p(r,c),p(r,a)],h,color,kind)
      }
      const west=z<422?-2.6:z<474?-3.15:z<540?-2.1:-2.34
      const east=z<474?3.22:3.05
      const junction=[403,598,657].some(v=>Math.abs(z+1-v)<4)
      strip(west,east,.164,road,kuRoadAsphalt)
      strip(west-.49,west,.18,curb,kuSidewalkPavers)
      if(!junction){
        strip(east,east+1.44,.166,curb,kuSidewalkPavers)
        strip(east-.26,east-.14,.182,line,kuRoadPaint)
        strip(east-.06,east+.07,.194,curb,kuRoadPaint)
      }
      if(Math.round(z-start)%16===4){
        strip(west-.42,west-.08,.198,grate,kuRoadPaint,z+.3,z+.98)
        for(let i=0;i<8;i++)strip(west-.41,west-.09,.206,curb,kuRoadPaint,z+.33+i*.08,z+.36+i*.08)
      }
      if(z>574&&z<618){
        const u=x+west-.52
        cluster(batch,[u,geo.meshHeight(u,z)+.57,z],.48,.56,1.2,leaf,Math.round(z))
      }
    }
  }
  for(const z of [411,440,467,535,561,588,613,648]){
    const x=axis(z)+.84
    for(const [radius,lift,tint] of [[.37,.179,grate],[.322,.184,curb],[.303,.19,grate]] as const){
      const ring=Array.from({length:16},(_,i):Point=>[x+radius*Math.cos(i*Math.PI/8),z+radius*Math.sin(i*Math.PI/8)])
      pave(tile(x,z),ring,lift,tint,kuRoadPaint)
    }
  }
  // Northbound 30 marking and arrow beyond the parked row.
  const paint=(x:number,z:number,w:number,d:number)=>pave(tile(x,z),[[x,z],[x+w,z],[x+w,z+d],[x,z+d]],.188,white,kuRoadPaint)
  for(const x of [-588.63,-587.51]){
    for(const z of [619.6,621.85])paint(x,z,.85,.16)
    paint(x+.69,619.6,.16,2.4)
  }
  paint(-588.63,620.72,.85,.16)
  paint(-587.51,619.6,.16,2.4)
  paint(-587.72,616.8,.18,1.95)
  pave(tile(-588,616),[[-588.26,616.84],[-587.63,615.51],[-587,616.84]],.19,white,kuRoadPaint)
  for(let i=0;i<9;i++){
    const z=619+i*1.49,x=-584.1+.25*Math.sin(i*3)
    cluster(tile(x,z),[x,geo.meshHeight(x,z)+.62,z],.69,.74,.98,leaf,31+i)
  }
  // Diagonal paint on the hump just uphill of the 26-gil turn.
  for(let i=0;i<12;i++){
    const a=-590.75+i*.43
    pave(tile(a,581),[[a,580],[a+.43,580],[a+1.03,582.2],[a+.6,582.2]],.191,i%2?line:white,kuRoadPaint)
  }
  for(const [z,x,end,slope] of [[402.7,-590.6,-554,.012],[598.6,-585.4,-543,-.028],[657.3,-584.7,-567,.024]]){
    const w=z>650?2.51:2.23
    for(let u=x;u<end;u+=2){
      const v=Math.min(end,u+2)
      const at=(a:number,b:number):Point=>[a,z+(a-x)*slope+b]
      pave(tile(u,z),[at(u,-w),at(v,-w),at(v,w),at(u,w)],z>650?.212:.16,road,kuRoadAsphalt)
      for(const d of [-w,w])pave(tile(u,z),[at(u,d),at(v,d),at(v,d+.18),at(u,d+.18)],z>650?.224:.175,curb,kuSidewalkPavers)
    }
  }
  // Low parking boundary and capped brickwork on the residential side.
  for(const [start,end,x,h,color] of houseWalls){
    const tint=new Color(color)
    for(let z:number=start;z<end;z+=1.8){
      const v=Math.min(end,z+1.8),a=geo.meshHeight(x,z),b=geo.meshHeight(x,v),batch=tile(x,z)
      batch.quad([x,a-.1,z],[x,b-.1,v],[x,b+h,v],[x,a+h,z],tint,[-1,0,0],20,8.2,v-z,h)
      tube(batch,[x,a+h,z],[x,b+h,v],.096,curb,.096,4)
      tube(batch,[x,a,z],[x,a+h,z],.084,tint,.084,4)
    }
  }
}
