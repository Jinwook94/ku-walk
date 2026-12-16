import {ShapeUtils,Vector2} from 'three'
import type {ScienceContext,ScienceZone} from './ku-sci-types'
import {frame,panel,pigment} from './ku-sci-a-shapes'
import {scienceFace} from './ku-sci-signs'
import {avenue,avenueBlocks} from './ku-natural-05-road'

type Point=[number,number]
type Mass={ring:Point[],base:number,top:number,finish:string}
const stone='#d8d4cb',metal='#c3cbd0',dark='#38474e'
function slab(ring:Point[],top:number,finish=stone,base=30):Mass{
  return {ring,top,finish,base}
}
// South edge of #11. The Overture duplicate #556 has the same street wall.
// Keep the uphill building on the original contour behind the new wing.
const ward=slab([[-882.3,349.8],[-827.5,344.8],[-821.4,350.3],[-772,344],[-762,329],[-745,323],
  [-725,300],[-711,282],[-760.6,231.7],[-795.4,271.3],[-839.1,233.1],
  [-860,256.9],[-877.5,276.7],[-868.2,284.9],[-881.4,299.9],[-862.6,316.3],
  [-872.7,327.8],[-872.3,331.8],[-883.8,332.8]],60,'#dbcbb9')
const arc:Point[]=Array.from({length:9},(_,i)=>{
  const a=Math.PI*.25*i/8
  return [-741+10*Math.sin(a),326+10*Math.cos(a)]
})
const curtain:Point[]=[[-774,345],...arc,[-695,291]]
const podium=slab([...curtain,[-715,273],[-775,318]],60,'#477182',53)
const lobby=slab([[-773,344],[-736,334],[-726,325],[-728,316],[-762,325]],53,dark)
const tower=slab([[-718,267],[-695,291],[-678,273],[-701,249]],76.5,'#598192',53)
const eastCore=slab([[-712,303],[-695,290],[-679,272],[-694,264],[-721,294]],59,'#657880')
const parking=slab([[-681,343],[-653,355],[-611,327],[-639,272],[-674,308]],49,'#c1c1b8')
const oldTower=slab([[-861,300],[-781,297],[-786,270],[-853,271]],77,'#e3e0d8')
const clinical=slab([[-891,351],[-828,345],[-830,319],[-893,324]],60,'#e2cebf')
const pharmacy=slab([[-927,365],[-912,368],[-910,349],[-925,347]],66,'#d4cdc7')
// The old station footprint stood in the forecourt ahead of GRILLBOX.
const station=slab([[-605.4,399.9],[-605.4,403.9],[-599.9,403.9],[-599.9,399.9]],44,'#514549')
const shops=[
  slab([[-937,362],[-927,364.4],[-924.5,350],[-934.2,348.4]],58.2,'#b6a38c'),
  slab([[-946,360],[-937.3,361.9],[-934.7,349],[-943.6,347]],56.7,'#ddd3c7'),
  slab([[-966,355.6],[-946.4,359.8],[-943.8,346],[-962,342]],64.7,'#b5b4ac')
]
const baekdu=slab([[-663,397],[-676,398],[-679,400],[-679,406],[-663,406]],56,'#c3bfbb')
const masses=[baekdu,ward,lobby,podium,tower,clinical,pharmacy,eastCore,parking,oldTower,...shops]
function solid({ring,base,top}:Mass,x:number,z:number,y:number,r:number,head:number){
  if(y+head<base||y>=top)return false
  let inside=false
  for(let i=0;i<ring.length;i++){
    const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],dx=c-a,dz=d-b
    if((b>z)!==(d>z)&&x<a+(z-b)*dx/dz)inside=!inside
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    if((x-a-t*dx)**2+(z-b-t*dz)**2<r*r)return true
  }
  return inside
}
function draw(ctx:ScienceContext){
  const tile=ctx.buildingTile??ctx.tile
  function edge([x,z]:Point,[X,Z]:Point){
    const w=Math.hypot(X-x,Z-z)
    return {w,...frame(tile((x+X)/2,(z+Z)/2),x,z,(X-x)/w,(Z-z)/w)}
  }
  for(const {ring,top,base,finish} of masses){
    for(let i=0;i<ring.length;i++){
      const k=edge(ring[i],ring[(i+1)%ring.length])
      k.face(finish,k.w/2,0,base,k.w,top-base)
    }
    const roof=tile(...ring[0])
    for(const [a,b,c] of ShapeUtils.triangulateShape(ring.map(p=>new Vector2(...p)),[])){
      const v=(i:number,h:number):[number,number,number]=>[ring[i][0],h,ring[i][1]]
      roof.tri(v(c,top),v(b,top),v(a,top),pigment('#aab3b3'),[0,1,0],6)
      if(base>30)roof.tri(v(a,base),v(b,base),v(c,base),pigment(dark),[0,-1,0],6)
    }
  }
  function glazing(a:Point,b:Point,base:number,floors:number,pitch:number,fins=false){
    const k=edge(a,b),n=Math.max(1,Math.round(k.w/1.56)),bay=k.w/n
    for(let j=0;j<floors;j++){
      const y=base+j*pitch
      for(let i=0;i<n;i++){
        const u=(i+.5)*bay
        k.face(['#537987','#638d9a','#4c7281','#7597a1'][(i*7+j*3)%4],u,.035,y,bay-.05,pitch-.09,22)
        if(fins&&i%3===1)k.face('#243843',u,.055,y+.55,bay*.64,1.65)
      }
      k.face('#314c58',k.w/2,.078,y,k.w,.52)
      for(let i=1;i<=3;i++)k.face('#a4bac1',k.w/2,.105,y+i*pitch/4,k.w,.072)
    }
    for(let i=0;i<n;i++){
      if(fins)k.box(metal,i*bay,.19,base,.32,.48,floors*pitch)
      else k.face('#b4c3c7',i*bay,.124,base,.075,floors*pitch)
    }
    for(const y of [base,base+pitch*floors-.42])k.box(metal,k.w/2,.14,y,k.w+.025,.38,.42)
    return k
  }
  for(let i=1;i<curtain.length;i++){
    const k=glazing(curtain[i-1],curtain[i],53,2,3.5)
    k.box('#dce2e3',k.w/2,.31,57.78,k.w+.055,.68,.33)
    k.face(dark,k.w/2,.37,57.46,k.w,.31)
  }
  glazing(lobby.ring[0],lobby.ring[1],44,2,4.5)
  glazing(lobby.ring[1],lobby.ring[2],44,2,4.5)
  const fins=glazing(tower.ring[0],tower.ring[1],60,5,3.3,true)
  const high=glazing(tower.ring[1],tower.ring[2],53,7,23.5/7)
  high.box(stone,12,.44,73.5,17,.42,2.9)
  scienceFace(high.batch,'고려대학교 안암병원','#632534',high.at(4.5,.7,73.9),high.at(19.5,.7,73.9),2)
  // Aluminium ribs turn from the roof of the podium up the end wall.
  for(let i=0;i<=16;i++){
    const u=fins.w-i*1.95
    for(let j=0;j<10;j++){
      const a=j*Math.PI/20,b=(j+1)*Math.PI/20
      const rib=(r:number,t:number)=>fins.at(u,5.5-r*Math.sin(t),65.5-r*Math.cos(t))
      const tint=i===0?'#e3e5e4':'#87999f'
      panel(fins.batch,tint,rib(5,a),rib(5,b),rib(5.38,b),rib(5.38,a))
      panel(fins.batch,tint,rib(5.38,a),rib(5.38,b),rib(5,b),rib(5,a))
    }
  }
  for(const [m,i] of [[parking,0],[parking,1],[oldTower,0]] as const){
    const k=edge(m.ring[i],m.ring[i+1])
    const garage=m===parking
    for(let level=0;level<(garage?3:4);level++){
      const h=m.top-3.2-level*3.44
      k.face(garage?'#303c41':'#53616a',k.w/2,.05,h,k.w,2.34)
      k.box(stone,k.w/2,.19,h-.26,k.w,.42,.38)
    }
    for(let u=.4;u<k.w;u+=garage?6:1.68)
      k.box(stone,u,.18,m.top-(garage?12:14),.35,.62,garage?12:14)
  }
  for(const [x,z] of [[-726,326],[-730,330],[-704,298],[-696,289]]){
    const post=frame(tile(x,z),x,z)
    post.box('#aaaead',0,0,41,1.12,1.16,12)
  }
  // Glazed ground-floor returns face the separating island.
  glazing(eastCore.ring[0],eastCore.ring[1],49,2,4.9)
  glazing(eastCore.ring[1],eastCore.ring[2],49,2,4.9)
  const door=edge(lobby.ring[0],lobby.ring[1])
  door.box(metal,25,1.6,49.4,16,3.7,.52)
  for(const u of [18,32])door.box(stone,u,3,43,.44,.44,6.4)
  for(let i=0;i<6;i++){
    door.box(dark,21+i*1.55,.36,44,1.54,.33,5.4)
    door.face('#719095',21+i*1.55,.54,45,1.44,4.2,22)
  }
  // Older west wing, stepped garden side and return towards 17-gil.
  for(const [m,i] of [[clinical,0],[clinical,3],[ward,2],[ward,3],[ward,4],[ward,5]] as const){
    const k=edge(m.ring[i],m.ring[i+1]??m.ring[0])
    const bays=Math.floor(k.w/3.3)
    for(let y=m.top-3;y>45;y-=3.7){
      k.face('#b2a397',k.w/2,.05,y-.27,k.w,.16)
      for(let j=0;j<bays;j++){
        const u=(j+.5)*k.w/bays
        k.face('#41565c',u,.07,y,2.87,1.53,22)
        k.face('#bac0bb',u,.1,y,.085,1.53)
      }
    }
  }
  for(let i=0;i<4;i++){
    const k=edge(pharmacy.ring[i],pharmacy.ring[(i+1)%4])
    for(let j=0;j<5;j++){
      const y=49.7+j*3.27
      for(let u=2;u<k.w-1;u+=3.65){
        k.face('#657878',u,.04,y,1.94,1.63,22)
        k.face(metal,u,.08,y,.082,1.63)
        k.box('#e9e4dd',u,.1,y-.12,2.14,.28,.12)
      }
    }
    if(i>1)continue
    k.box('#f6f4eb',k.w/2,.2,48,k.w,.4,1.33)
    k.box('#488783',k.w/2,.49,47.8,k.w,1,.23)
    scienceFace(k.batch,'가까운동문약국','#263c67',k.at(1,.42,48.13),k.at(10,.42,48.13),1.06)
    for(let u=1;u<k.w;u+=2){
      k.face('#384e53',u,.05,44.5,1.91,3.25,22)
      k.face('#f1ede8',u,.09,45.4,1.91,1.42)
      if(u%4===1)scienceFace(k.batch,'약','#ac2734',k.at(u-.48,.115,45.55),k.at(u+.48,.115,45.55),1.08)
    }
    k.box('#a32130',1,.23,63.1,2,.5,2.1)
    scienceFace(k.batch,'약','#ffffff',k.at(.16,.51,63.3),k.at(1.84,.51,63.3),1.7)
  }
  // Eastbound panorama east2 shows the red fascia wrapping the chamfer.
  for(const i of [0,1,2]){
    const k=edge(baekdu.ring[i],baekdu.ring[i+1])
    const n=Math.max(1,Math.round(k.w/3.25))
    for(let h=44.6;h<55;h+=3.1){
      k.face('#a29e9a',k.w/2,.06,h-.29,k.w,.064)
      for(let j=0;j<n;j++){
        const u=k.w*(j+.5)/n
        k.face('#394958',u,.086,h,k.w/n-.63,1.63,22)
        k.face('#c4bdb7',u,.12,h,.087,1.63)
      }
    }
    k.box('#8e2831',k.w/2,.27,43,k.w,.54,1.22)
    k.face('#2d424a',k.w/2,.075,38.5,k.w,4.5,22)
    for(let u=.12;u<k.w;u+=1.54)k.box('#762c32',u,.15,38.5,.1,.15,4.52)
    if(i===0)scienceFace(k.batch,'백두산약국','#ffffff',k.at(2,.56,43.11),k.at(11,.56,43.11),1.02)
    else scienceFace(k.batch,'약','#ffffff',k.at(.7,.56,43.1),k.at(1.81,.56,43.1),1.04)
  }
  // The shop row steps down westward. Follow the slope in separate bays
  // instead of extending the pharmacy floor over the change in grade.
  for(const m of shops){
    const k=edge(m.ring[0],m.ring[1]),n=Math.round(k.w/3.2)
    const y=ctx.geo.meshHeight(...k.point(k.w/2,0))
    for(let h=y+4.1;h<m.top-1.7;h+=3.3){
      k.face('#bab7ae',k.w/2,.05,h-.19,k.w,.12)
      for(let j=0;j<n;j++){
        const u=k.w*(j+.5)/n
        k.face('#364c59',u,.08,h,2.31,1.54,22)
        k.face('#b6b3a9',u,.12,h,.11,1.54)
        k.box('#d5d1c6',u,.12,h-.14,2.5,.32,.14)
      }
    }
    k.box('#535553',k.w/2,.38,y+2.9,k.w,.84,.16)
    k.box('#e7e4d9',k.w/2,.25,y+3.06,k.w,.47,.69)
    for(let i=0;i<n*2;i++){
      const u=k.w*(i+.5)/(n*2)
      k.face('#34464b',u,.09,y-.8,k.w/(n*2)-.07,3.7,22)
      k.box('#98958c',i*k.w/(2*n),.12,y-.8,.074,.21,3.7)
      if(i%4===1)k.box('#b8b7ac',u,.16,y+.91,.052,.09,.58)
      else k.face('#d8d6cb',u,.13,y+.86,k.w/(n*2)-.09,.29)
    }
    for(let j=0;j<2;j++)k.box('#9c9b94',k.w*.6+j*1.6,-2,m.top,1.32,1.17,.91)
  }
  avenue(ctx)
}
export const hospital={
  replaces:b=>{
    const [x,z]=b[5][0]
    return b[4]==='고려대학교 안암병원'||(x===-877.5&&z===276.7)||
      (x===-597.5&&z===392.3)||(x===-771.9&&z===244.6)||(x===-683.1&&z===345.2)||(x===-934.8&&z===357.5)||(x===-947.6&&z===350.7)
  },
  blocks:(x,z,y,r,h)=>{
    if(avenueBlocks(x,z,r))return true
    if(x>-681&&x<-661&&z>395&&z<408)return solid(baekdu,x,z,y,r,h)
    if(x>-607&&x<-599&&z>398&&z<405)return solid(station,x,z,y,r,h)
    return x>-968&&x<-609&&z>230&&z<370&&masses.some(m=>solid(m,x,z,y,r,h))
  },
  draw
} satisfies ScienceZone
