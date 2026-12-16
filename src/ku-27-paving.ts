import {Color} from 'three'
import {kuNorthLaneBond as blocks,kuWestLaneBond,kuRoadAsphalt,kuRoadPaint} from './ku-street-materials'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,tint:Color,kind:number)=>void
const red=new Color('#b7595e'),grey=new Color('#77777c'),light=new Color('#b4b1ad')
const gold=new Color('#e6ae32'),black=new Color('#504d49'),tar=new Color('#535256')

// Local coordinates run north from the existing paving, then west from each junction.
export function paintUpperLane(pave:Pave){
  function run(point:(s:number,d:number)=>Point,length:number,branch:boolean){
    const material=branch?kuWestLaneBond:blocks
    const strip=(a:number,b:number,l:number,r:number,y:number,tint:Color,kind=material)=>{
      pave([point(a,l),point(b,l),point(b,r),point(a,r)],y,tint,kind)
    }
    const width=branch?1.85:2.03
    strip(0,length,-3.34,3.34,branch?.179:.181,light)
    strip(0,length,-width,width,.195,grey)
    for(const side of [-1,1]){
      const edge=width*side
      const intervals=branch?[[0,length]]:side<0?[[0,6.88],[17.5,104]]:[[0,6.88],[18,45],[50,61],[65,90],[95,104]]
      for(const [a,b] of intervals){
        const kerb=edge+side*.31
        strip(a,b,edge-.035,edge+.035,.204,light,kuRoadPaint)
        for(let s=a+.21;s<b;s+=4.18)strip(s,Math.min(s+2.78,b),kerb-.065,kerb+.065,.212,gold,kuRoadPaint)
      }
    }
    // Red runs change side at the print court, the two driveways and
    // the approach to the garages. The central trench covers their tips.
    if(!branch){
      for(const [first,side,n] of [[.43,-1,3],[19.37,1,7],[31.62,-1,7],[43.89,1,8],[58.04,-1,7],[70.19,1,5]]){
        for(let i=0;i<n;i++){
          const a=first+i*1.73
          const reach=1.11+.82*Math.sin(Math.PI*(i+.5)/n)
          strip(a,a+.634,side*1.79,side*(1.79-reach),.207,red)
        }
      }
    }else for(let i=0;i<length/1.66;i++){
      const a=.24+1.66*i
      if(a+.61>length)break
      const count=9,side=(Math.floor(i/count)%2===0?-1:1)
      const fraction=.15+.89*Math.sin(Math.PI*((i%count)+.5)/count)
      strip(a,a+.61,side*1.78,side*1.78*(1-fraction),.207,red)
    }
    for(let s=3;s<length;s+=10.8){
      const d=width+.22
      strip(s,s+.54,d-.16,d+.16,.207,black,5)
      for(let i=0;i<7;i++)strip(s+.04+i*.07,s+.064+i*.07,d-.15,d+.15,.213,grey,5)
    }
  }
  run((s,d)=>[-508.95+d,269.74-s],108.6,false)
  run((s,d)=>[-511-s,255.41+.13*s-d],31.2,true)
  // Squared utility cuts between the lower alley's red bands.
  pave([[-519.36,255.86],[-520.53,255.94],[-520.68,257.33],[-519.46,257.4]],.213,tar,kuRoadAsphalt)
  pave([[-524.74,255.92],[-527.44,256.49],[-527.43,257.03],[-524.65,256.63]],.215,grey,kuRoadAsphalt)
  // The side street turns uphill behind the shops. Its asphalt stops at the
  // block-paved junction, where a slim pale strip follows the northbound axis.
  pave([[-506.4,251.24],[-499.03,250.97],[-493.35,246.04],[-487.43,245.92],
    [-487.46,251.1],[-492.5,255.92],[-497.99,260.47],[-505.47,261.1]],.196,tar,kuRoadAsphalt)
  pave([[-512.53,251.63],[-505.49,251.03],[-504.37,252.32],[-504.44,258.61],
    [-505.45,260.02],[-512.34,258.65]],.216,new Color('#79787c'),blocks)
  const line=(x:number,z:number,u:number,v:number)=>{
    const l=Math.hypot(u-x,v-z),dx=.063*(v-z)/l,dz=.063*(x-u)/l
    pave([[x-dx,z-dz],[x+dx,z+dz],[u+dx,v+dz],[u-dx,v-dz]],.224,gold,kuRoadPaint)
  }
  for(const side of [-1,1]){
    const x=-508.95+side*2.34
    line(x,262.51,x,259.15)
    line(x,259.15,x+side*.51,258.42)
    line(x+side*.51,258.42,x+side*1.71,258.18)
  }
  const plate=(x:number,z:number,w:number,h:number,lift:number,tint:Color)=>
    pave([[x,z],[x+w,z],[x+w,z+h],[x,z+h]],lift,tint,5)
  plate(-507.27,255.92,.56,1.27,.219,black)
  plate(-507.24,255.96,.50,1.18,.223,grey)
  for(let i=0;i<13;i++)plate(-507.21,256.01+.085*i,.44,.029,.229,black)
  plate(-511.69,259.49,.35,.72,.218,black)
  for(let i=0;i<9;i++)plate(-511.68,259.52+i*.074,.33,.027,.224,grey)
  // Continue to the red Gaeunsa junction, including the block apron by
  // the restaurant. Stop at the shop doors so the floors remain exposed.
  run((s,d)=>[-511-s,161.1-.009*s-d],39.86,true)
  const paving=(l:number,r:number,a:number,b:number,tint:Color,height=.197,kind=blocks)=>
    pave([[l,a],[r,a],[r,b],[l,b]],height,tint,kind)
  // A long, irregular utility repair covers most of the old red paving on
  // the climb. Only the uphill left edge retains the repeated red bars.
  const concrete=new Color('#bcb7b2'),worn=new Color('#a86964')
  pave([[-510.12,192.44],[-509.95,184.68],[-510.03,179.53],[-509.42,177.13],
    [-509.52,173.19],[-510.2,172.94],[-510.15,168.22],[-508.18,168.24],
    [-508.23,173.33],[-508.55,173.34],[-508.56,177.89],[-507.73,178.86],
    [-507.81,181.49],[-508.46,181.59],[-508.41,192.44]],.207,concrete,kuRoadAsphalt)
  for(let z=173.64;z<192.41;z+=1.68){
    paving(-510.87,-510.11,z,z+.69,worn,.209)
    for(let j=0;j<4;j++){
      const x=-510.83+.16*j
      paving(x,x+.068,z+.119*(j%3),z+.119*(j%3)+.11,grey,.212)
    }
  }
  paving(-508.84,-505.65,177.46,180.05,tar,.21,kuRoadAsphalt)
  paving(-505.91,-505.46,180.28,189.57,new Color('#428980'),.218,5)
  for(const [r,level,tint] of [[1.09,.215,light],[.94,.22,red]] as const)
    pave(Array.from({length:40},(_,i)=>[-509.96+r*Math.cos(i*Math.PI/20),165.39+r*Math.sin(i*Math.PI/20)]),level,tint,blocks)
  // Dark side ramp at No. 42 and the uneven block apron across from it.
  paving(-506.12,-494.84,176.767,180.146,tar,.199,kuRoadAsphalt)
  paving(-506.14,-505.65,168.94,176.735,light,.199)
  paving(-506.12,-505.49,180.17,190.99,light,.198)
  paving(-513.11,-512.269,170.97,180.01,light,.199)
  for(const z of [171.94,176.33,178.51]){
    paving(-512.95,-512.46,z,z+.73,black,.215,5)
    for(let j=0;j<10;j++)paving(-512.93,-512.48,z+.021+j*.073,z+.048+j*.073,grey,.221,5)
  }
  // Service lane between RUGO and the recessed balconies. The parking
  // forecourt opposite changes from grey pavers to smaller variegated units.
  paving(-505.72,-493.76,218.62,226.085,tar,.199,kuRoadAsphalt)
  paving(-506.06,-505.51,205.91,218.575,light,.201)
  paving(-515.306,-512.276,229.674,242.17,new Color('#b6aba0'),.201)
  paving(-522.11,-512.271,219.88,229.658,new Color('#b59b89'),.198)
  for(let i=0;i<18;i++)for(let j=0;j<25;j++){
    const x=-515.29+i*.166,z=221.775+j*.287
    if((i*7+j*13+i*j)%5<2)paving(x,x+.164,z,z+.281,(i+j)%3?light:grey,.201)
  }
  for(const [x,z] of [[-512.28,225.94],[-506.53,212.19],[-505.31,219.08]]){
    paving(x,x+.324,z,z+.729,black,.213,5)
    for(let i=0;i<12;i++)paving(x+.016,x+.306,z+.017+i*.058,z+.036+i*.058,grey,.219,5)
  }
  // Parking apron at 35–37 and the narrower path on the other side.
  paving(-520.45,-512.11,195.47,199.28,concrete,.198,kuRoadAsphalt)
  paving(-520.44,-512.23,209.61,211.69,light,.198,kuRoadAsphalt)
  paving(-512.89,-512.27,179.92,195.45,light,.201)
  paving(-505.98,-505.49,191.12,203.97,light,.201)
  for(const z of [196.18,199.16,210.13,218.35]){
    paving(-511.94,-511.49,z,z+.738,black,.212,5)
    for(let i=0;i<11;i++)paving(-511.92,-511.51,z+.018+i*.065,z+.042+i*.065,grey,.22,5)
  }
  // Shutter apron and grate below the florist steps.
  paving(-512.41,-511.16,267.43,269.7,grey,.198)
  paving(-512.38,-511.56,264.81,267.43,light,.198)
  paving(-511.43,-511.04,268.47,269.13,black,.215,5)
  for(let j=0;j<13;j++)paving(-511.42,-511.05,268.48+j*.049,268.496+j*.049,grey,.222,5)
  // No. 20 has a grated cross drain and an asphalt drive behind the lintel.
  paving(-506.16,-492.71,269.72,272.625,new Color('#47454a'),.199,kuRoadAsphalt)
  paving(-506.17,-505.12,266.84,269.72,grey,.201,kuRoadAsphalt)
  paving(-505.74,-505.22,272.63,281.49,light,.201)
  paving(-506.47,-506.08,269.12,270.09,black,.217,5)
  for(let j=0;j<19;j++)paving(-506.46,-506.09,269.139+j*.049,269.154+j*.049,grey,.224,5)
  paving(-506.46,-506.15,270.1,270.86,grey,.215,5)
  paving(-550.88,-531.68,162.93,164.247,light)
  paving(-550.88,-547.025,164.247,173.88,light)
  paving(-550.87,-547.12,153.16,158.87,new Color('#a97871'))
  paving(-550.98,-550.76,162.93,173.88,grey,.203,5)
  paving(-551.14,-551.04,164.1,173.86,gold,.207,kuRoadPaint)
  paving(-550.76,-550.22,163.12,163.72,gold,.209,9)
  paving(-547.89,-547.42,163.29,164.06,black,.211,5)
  for(let i=0;i<10;i++)paving(-547.87,-547.44,163.313+i*.074,163.339+i*.074,grey,.216,5)
  // Short, offset remnants of white marking on the approach to the crossing.
  const paint=new Color('#d4d2c8')
  paving(-547.13,-546.77,161.25,162.76,paint,.221,kuWestLaneBond)
  paving(-546.74,-546.41,161.12,161.88,paint,.222,kuWestLaneBond)
  pave([[-538.83,257.37],[-539.25,257.44],[-539.02,259.68],[-538.59,259.56]],.222,paint,kuWestLaneBond)
  pave([[-539.06,259.63],[-538.62,259.56],[-538.47,260.55],[-538.87,260.57]],.222,grey,kuRoadAsphalt)
}
