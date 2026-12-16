import type {Point} from './geo'
import type {ScienceContext} from './ku-sci-types'
import {frame,panel,pigment} from './ku-sci-a-shapes'
import {shrub} from './ku-sci-a-garden'

type Pair=[number,number]
// The 37 existing roadside points stay in the map. Add the younger trees
// north of the junction using the same tree renderer and canopy LOD.
const saplings:Pair[]=[[-737,369],[-731,366],[-728.7,360],[-733,355],[-703,346],[-701.4,340],[-698,334],[-694,328],[-702.5,355],[-700,361],[-703,366],[-697,367],[-690,367],[-683,368],
  [-676,369],[-668,369],[-654,370],[-645,369],[-636,368],[-626,368],[-619,368],
  [-790,368],[-798,366],[-809,364],[-820,362],[-846,362],[-857,363],[-873,365],[-889,363]]
// The worker constructs Geography again from the already enriched map.
export function avenueTrees(existing:Point[]):Point[]{
  return saplings.filter(([x,z])=>!existing.some(p=>p[0]===4&&p[1]===x&&p[2]===z))
    .map(([x,z])=>[4,x,z,'은행나무'])
}
export const avenueSignals=[
  {position:[-725.84,368.09],heads:[[6.2,-3.4,-.077,.997,3,2,0,0],[0,0,1,0,7,1,0,0]]},
  {position:[-919.29,373.89],heads:[[-1.45,7.25,.981,.196,3,2,0,0],[0,0,.25,.968,7,1,0,0]]},
  {position:[-896.35,367.2],heads:[[-6.6,-.66,-.1,.995,3,2,0,0],[0,0,-1,0,7,1,0,0]]}
]
const posts:Pair[]=[[-725,370],[-728,373],[-701,374],[-898,368],[-914,372],[-919,372],[-901,369]]
const dividers:[Pair,Pair][]=[
  [[-688,384.75],[-609,380.85]],
  [[-871,387.8],[-847,387.6]],[[-835,387.5],[-783,387.12]],[[-971,373.9],[-949,378.6]]
]
export function avenueBlocks(x:number,z:number,r:number){
  if(z<366||z>390||x< -973||x> -607)return false
  if(posts.some(([a,b])=>(x-a)**2+(z-b)**2<(r+.09)**2))return true
  return dividers.some(([[a,b],[c,d]])=>{
    const dx=c-a,dz=d-b
    const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    return (x-a-t*dx)**2+(z-b-t*dz)**2<(r+.055)**2
  })
}
export function avenue({tile,pave,geo}:ScienceContext){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  function line(a:Pair,b:Pair){
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]),batch=tile((a[0]+b[0])/2,(a[1]+b[1])/2)
    const k=frame(batch,...a,(b[0]-a[0])/w,(b[1]-a[1])/w)
    function strip(l:number,r:number,h:number,ink:string,kind=6,u=0,v=w){
      pave(batch,[k.point(u,l),k.point(v,l),k.point(v,r),k.point(u,r)],h,pigment(ink),kind)
    }
    function rail(offset:number,height:number,ink:string,step=2.45){
      const n=Math.ceil(w/step)
      for(let i=0;i<n;i++){
        const u=i*w/n,v=(i+1)*w/n,y=ground(...k.point(u,offset)),Y=ground(...k.point(v,offset))
        k.box(ink,u,offset,y,.081,.081,height+.15)
        for(const h of [height*.52,height]){
          panel(batch,ink,k.at(u,offset,y+h),k.at(v,offset,Y+h),k.at(v,offset,Y+h+.06),k.at(u,offset,y+h+.06))
        }
      }
    }
    return {...k,w,strip,rail}
  }
  // Retain the measured ginkgos at the south curb. The default
  // six-lane asphalt extends across the tree pits in this section.
  const verge=line([-675,392.2],[-632,390.1])
  verge.strip(-1,2.56,.201,'#aaa79f',8)
  verge.strip(-1.12,-.89,.218,'#d7d5c8')
  verge.strip(-1.32,-1.2,.182,'#e1b742',5)
  for(const [kind,x,z] of geo.data.points){
    if(kind!==4||x< -675||x> -632||z<390||z>393)continue
    const bed=line([x-.62,z],[x+.62,z])
    bed.strip(-.61,.61,.228,'#68645a')
    bed.strip(-.5,.5,.245,'#524532')
  }
  // East approach. The parking terrace is screened by clipped bushes
  // and a stone retaining edge, visible from the opposite pharmacy.
  for(const [a,b] of [[[-674,365],[-644,364]],[[-644,364],[-615,362]]] as [Pair,Pair][]){
    const k=line(a,b)
    k.strip(-5.3,1.1,.176,'#708353')
    k.rail(1.16,1.14,'#747873')
    for(let j=0;j<k.w;j+=1.65){
      const h=ground(...k.point(j,0))
      k.box('#968e80',j,-.17,h-.44,1.67,.49,1.6)
      for(const offset of [-1.24,-3.4]){
        const [x,z]=k.point(j,offset)
        shrub(k.batch,[x,ground(x,z)+.26,z],1.48,2.26+.51*Math.sin(j+offset),j)
      }
    }
  }
  // Switchback footpath west of the new entrance (mapped route 1091).
  const ramp:Pair[]=[[-761.2,370.4],[-761.3,368.1],[-773.1,368.1],[-773.2,365.6],
    [-761.7,365.5],[-762.1,363],[-770.4,363.3],[-770.4,362.3],[-765,355.9]]
  for(let i=1;i<ramp.length;i++){
    const k=line(ramp[i-1],ramp[i])
    k.strip(-.94,.94,.202,'#bcb7ae')
    if(k.w<4)continue
    for(const side of [-1,1]){
      k.strip(side*.86-.07,side*.86+.07,.225,'#dad6c9')
      k.rail(side*.84,1.12,'#929995',1.75)
    }
  }
  // Arched roadside guard panels along the turn towards 16-gil.
  const bend=line([-944.4,391.2],[-921.2,394.7])
  for(let i=0;i<9;i++){
    const u=i*bend.w/9,w=bend.w/9
    const y=ground(...bend.point(u,0))
    bend.box('#393b39',u,0,y,.102,.105,1.17)
    bend.box('#e4ba4e',u,0,y+.83,.115,.12,.132)
    for(let j=0;j<8;j++){
      const a=u+w*j/8,b=u+w*(j+1)/8
      const h=ground(...bend.point(a,0)),H=ground(...bend.point(b,0))
      const L=h+.89+.22*Math.sin(j*Math.PI/8),R=H+.89+.22*Math.sin((j+1)*Math.PI/8)
      for(const drop of [0,.19,.58])bend.stroke('#b5b9b4',0,a,L-drop,b,R-drop,.039)
      if(j>0)bend.box('#8f9691',a,0,L-.58,.028,.027,.39)
    }
  }
  // Planted bank at the foot of the science hall. Keep the corner
  // crossing clear and leave the existing ginkgo trunks on the outer curb.
  const bank=line([-946,394],[-936,395.5])
  bank.strip(-.92,2.35,.156,'#64744d')
  for(let i=0;i<13;i++){
    const [x,z]=bank.point(i*.8,.55+.38*Math.sin(i*1.7))
    shrub(bank.batch,[x,ground(x,z),z],1.05,1.4+.41*Math.sin(i),i+11)
  }
  const lane=line([-974.8,367.5],[-923.8,378.4])
  lane.strip(-1.43,1.43,.146,'#905c58',4)
  for(const v of [-1.46,1.37])lane.strip(v,v+.09,.171,'#dfce95',5)
  const sign=line([-938,365.5],[-935.4,366])
  const floor=ground(-938,365.5)
  for(const u of [.12,2.47])sign.box('#676865',u,0,floor,.065,.12,1.38)
  sign.box('#e4e0da',1.3,0,floor+.54,2.6,.16,.8)
  sign.face('#b12235',1.3,.1,floor+.55,2.59,.14)
  // Circular covers over the storm drain runs, clear of the tactile band.
  for(const [x,z] of [[-743,374],[-852,374],[-895,371],[-922,369],[-696,371],[-641,370]]){
    const k=frame(tile(x,z),x,z),h=ground(x,z)+.207
    const rim=(j:number)=>k.at(.32*Math.cos(j*Math.PI/8),.32*Math.sin(j*Math.PI/8),h)
    for(let i=0;i<16;i++)k.batch.tri(k.at(0,0,h),rim(i+1),rim(i),pigment(i%2?'#464845':'#535650'),[0,1,0],6)
  }
  // Utility span along the uphill pharmacy frontage and the main corner.
  const cables:Pair[]=[[-909,349],[-911,367],[-935,366],[-955,361]]
  for(let i=0;i<cables.length;i++){
    const [x,z]=cables[i],y=ground(x,z),k=frame(tile(x,z),x,z)
    k.box('#87857e',0,0,y,.24,.24,9.38)
    k.box('#474947',0,0,y+8.92,1.57,.14,.12)
    for(let j=0;j<5;j++)k.box(j%2?'#393b37':'#f0c953',0,0,y+.33+j*.19,.26,.26,.19)
    if(!i)continue
    const cable=line(cables[i-1],cables[i]),Y=ground(...cables[i-1])
    const level=(t:number)=>Y*(1-t)+y*t+9.04-2.28*t*(1-t)
    for(let j=0;j<8;j++)for(const offset of [-.28,0,.28]){
      const a=j/8,b=(j+1)/8
      cable.stroke('#393a39',offset,cable.w*a,level(a),cable.w*b,level(b),.028)
    }
  }
  // Main entrance, with a separate apron beneath the glazed span.
  const drive:Pair[]=[[-713,376],[-714.7,361],[-715.6,346],[-714,336],[-710,328],[-700,315],[-687,300]]
  for(let i=1;i<drive.length;i++){
    const k=line(drive[i-1],drive[i])
    k.strip(-9,8,.143,'#666668',4)
    for(const v of [-8.92,7.7])k.strip(v,v+.15,.176,'#e7b640',5)
    for(let u=.4;u<k.w-2;u+=5){
      for(const v of [-4.8,3.8])k.strip(v,v+.15,.18,'#efece1',5,u,u+2)
    }
    k.strip(-.17,.17,.18,'#e9bd4e',5)
    k.strip(8,10.2,.168,'#b5b2a6')
    k.strip(-12,-9,.168,'#bbb9b1')
  }
  const walks:Pair[][]=[
    [[-895,370],[-883,373],[-853,375],[-820,375],[-791,375],[-781,375]],
    [[-770,375],[-743,375],[-729,374],[-725,369]],
    [[-704,372],[-683,372],[-650,371],[-626,369],[-601,368]],
    [[-975,358],[-946,364],[-924,369],[-916,371]],
    [[-914,369],[-912,348]], [[-899,350],[-900,366]],
    [[-943,392],[-919,395]], [[-879,398],[-855,398],[-830,398]]
  ]
  for(const walk of walks)for(let i=1;i<walk.length;i++){
    const k=line(walk[i-1],walk[i])
    k.strip(-1.86,1.86,.167,'#b8b4ad')
    k.strip(1.66,1.9,.196,'#dfdcd0')
    k.strip(.21,.51,.198,'#d4a948',8)
    for(let u=.4;u<k.w;u+=2)k.strip(-1.85,1.65,.178,'#918f8a',6,u,u+.024)
    for(let u=2;u<k.w-1;u+=13){
      k.strip(1.24,1.63,.2,'#464b48',6,u,u+.8)
      for(let j=0;j<7;j++)k.strip(1.26,1.61,.209,'#96988e',6,u+j*.111,u+j*.111+.04)
    }
  }
  for(const [a,b] of [[[-879,365],[-851,362]],[[-850,362],[-824,362]],[[-822,362],[-792,367]],
    [[-702,364],[-679,365]],[[-894,352],[-896,365]],[[-937,365],[-922,368]]] as [Pair,Pair][]){
    const k=line(a,b)
    k.strip(-1.8,1.2,.182,'#708051')
    k.strip(1.2,1.43,.21,'#c2baac')
    for(let j=0;j<k.w;j+=1.28){
      const [x,z]=k.point(j,.13+.32*Math.sin(j))
      shrub(k.batch,[x,ground(x,z)+.12,z],.9+.2*Math.cos(j),1.05+.36*Math.sin(x),j)
    }
    k.rail(-1.62,1.18,'#656664')
  }
  const eastBank=line([-702,347],[-693,328])
  eastBank.strip(-.75,1.55,.191,'#687b4b')
  eastBank.strip(-.9,-.75,.21,'#ccc8bf')
  for(let i=0;i<16;i++){
    const [x,z]=eastBank.point(1.3*i,.92)
    shrub(eastBank.batch,[x,ground(x,z),z],.87,1.08+.14*Math.sin(i),i)
  }
  for(const [x,z] of saplings){
    const k=line([x-.64,z],[x+.64,z])
    k.strip(-.64,.64,.209,'#78634d')
    const y=ground(x,z)
    for(const s of [-1,1])k.box('#85705a',.64+s*.39,0,y,.07,.07,1.64)
    k.box('#6c5846',.64,0,y+1.34,.88,.08,.09)
  }
  for(const [a,b] of dividers){
    const k=line(a,b)
    k.rail(0,.91,'#444746',2)
    for(let u=0;u<k.w;u+=k.w/Math.ceil(k.w/2))
      k.box('#f4c74e',u,0,ground(...k.point(u,0))+.65,.095,.095,.16)
  }
  const island=line([-846.8,387.6],[-835.2,387.5])
  for(const s of [-1,1])island.strip(s*.82-.07,s*.82+.07,.194,'#ebb539',5)
  for(let u=0;u<9;u+=1.5)pave(island.batch,[island.point(u,-.8),island.point(u+.17,-.8),
    island.point(u+2.12,.8),island.point(u+1.95,.8)],.194,pigment('#ebb539'),5)
  for(const [x,z] of posts){
    const k=frame(tile(x,z),x,z),y=ground(x,z)
    k.box('#383c3c',0,0,y,.17,.17,1.03)
    k.box('#f2c146',0,0,y+.79,.18,.18,.13)
  }
}
