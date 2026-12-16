import {Color} from 'three'
import {axes,corner,segment,type Point} from './ku-sci-f-layout'
import {frame,lettering,white,stone,silver,black,metal,glass,red,yellow,brick,asphalt,cream} from './ku-sci-f-shapes'
import {cluster} from './ku-forest'
import type {ScienceContext} from './ku-sci-types'

// September 2026. Local t follows the lane south, q follows its east branch.
// The backs behind closed shop fronts and the depth of the court are inferred.
const lane=axes(-623.6,749.2,Math.atan2(49,-20))
const {at}=lane
const gold=new Color('#ffc457'),leaf=new Color('#547039')
const smoke=new Color('#324349'),clay=new Color('#ab6c57'),wood=new Color('#604338')
function row(t:number,q:number,end:number,right:number,depth:number,levels:number,wall:Color,name=''){
  const edge=segment(at(t,q),at(end,right))
  return {...edge,depth,levels,wall,name}
}
// Service lane #363. The court beyond the fence is obscured in the street views.
const back=segment([-582.1,765.7],[-619.1,794.3])
const fenceRuns=[[3.4,11.6],[17.2,31.6]]
const rows=[
  row(-3.1,-3.45,-13.2,-1.95,10,5,stone,'행운돈까스'),
  row(-6,5.4,-6,20.8,10,5,cream,'청국장 순두부'),
  row(14.7,-3.7,3.02,-3.7,12,5,stone,'Mr.WANG'),
  row(29.7,-3.24,15.35,-3.24,10.6,5,clay),
  row(34.3,-3.1,30,-3.1,2.55,1,white),
  row(22,8.7,22,22,9,4,stone),
  row(3.16,22.8,3.16,8.6,9,4,white,'화궁방 마라탕'),
  row(3.14,34.3,3.14,23.25,8,4,cream,'라멘'),
  row(36,3.45,46.9,3.45,9.6,1,wood),
  row(47,3.45,53.2,3.45,1.15,1,wood),
  row(22.9,24.7,12,31.1,1.3,3,stone),
  {...segment(back.at(5,6.3),back.at(15.4,6.3)),depth:7.6,levels:3,wall:stone,name:''},
  {...segment(back.at(17.4,5.7),back.at(30.8,5.7)),depth:8.4,levels:4,wall:clay,name:''},
  {...segment(back.at(32.7,5.6),back.at(40.6,5.6)),depth:2.9,levels:1,wall:cream,name:''},
]
const poles=[[-1.83,3.35],[17,3.35],[34,-2.51],[46,-2.35],[2.45,28]]
// Static bays visible in Qk1 / Qk4. Keep the entrances and junction clear.
export const marketCars:readonly (readonly [number,number,string])[]=[
  [-3.38,7.27,'#36383d'],[-3.38,14.92,'#ebeae9'],[-3.38,17.47,'#343336'],
  [4.34,5.93,'#c3c3c0'],[6.87,5.93,'#343739'],[11.89,5.93,'#e4e2da'],
] as const
const rearBays=[42.2,44.8,47.4]
export const parkedMarket=marketCars.map(([t,q,paint])=>{
  const [x,z]=at(t,q)
  return {x,z,angle:Math.atan2(-20,49)-(t>0?Math.PI/2:0),model:'sportage' as const,paint,followGrade:true}
}).concat(rearBays.map((s,i)=>{
  const [x,z]=back.at(s,4.01)
  return {x,z,angle:Math.atan2(-28.6,-37),model:'sportage' as const,paint:['#dfded9','#eceae3','#797b81'][i],followGrade:true}
}))

// Local u,d limits in the south gate frame. Stop short of the #749 end wall.
const ends=[
  [-27.3,-9.2,4.37,11.9,4],
  [-17.9,-5.69,-45,-32.4,6],
  [5.62,15,-49.1,-42.65,3],
]
export function marketBlocks(x:number,z:number,r:number){
  if(x< -677||x> -578||z<725||z>852)return false
  if(z>790){
    const [u,d]=corner.local(x,z)
    if(ends.some(([l,h,a,b])=>u>l-r&&u<h+r&&d>a-r&&d<b+r))return true
    if(u> -12.65-r&&u< -4.97+r&&d> -31.8-r&&d< -27.5+r)return true
    if(u> -5.83-r&&u< -5.15+r&&d> -26.64-r&&d< -23.29+r)return true
    if(Math.hypot(u+27,d-3.65)<.15+r)return true
    if(Math.abs(u-4.8)<.15+r&&Math.min(Math.abs(d+33),Math.abs(d+48))<.15+r)return true
    for(let j=0;j<5;j++)if(Math.hypot(u+13.75+j*2.7,d+10.34)<.17+r)return true
    if(Math.abs(u+4.72)<.28+r&&Math.abs(d+29.5)<2.35+r)return true
    if(Math.hypot(u+7.1,d-3.65)<.17+r)return true
  }
  if(z>808)return false
  const [s,v]=back.local(x,z)
  if(rearBays.some(a=>Math.abs(s-a)<.945+r&&Math.abs(v-4.01)<2.34+r))return true
  if(s>31.8-r&&s<46.4+r&&v< -3.15+r&&v> -5.38-r)return true
  if(s>40.94-r&&s<53.54+r&&v>6.48-r&&v<8.96+r)return true
  if(s>49.5-r&&s<54.4+r&&v>2.33-r&&v<4.48+r)return true
  if(Math.abs(v-2.85)<r+.13&&fenceRuns.some(([a,b])=>s>a-r&&s<b+r))return true
  for(const row of rows){
    const [u,d]=row.local(x,z)
    if(u> -r&&u<row.length+r&&d> -r&&d<row.depth+r)return true
  }
  const [t,q]=lane.local(x,z)
  if(marketCars.some(([a,b])=>Math.abs(t-a)<(a<0?2.34:.944)+r&&Math.abs(q-b)<(a<0?.944:2.34)+r))return true
  if(t>24-r&&t<35+r&&q>5.89-r&&q<6.67+r)return true
  if(t>12.7-r&&t<21.4+r&&q>7.5-r&&q<8.7+r)return true
  return poles.some(([a,b])=>Math.hypot(t-a,q-b)<r+.15)
}

type Face=ReturnType<typeof frame>
function storefront(f:Face,w:number,name:string){
  const {box,front,bar,vertex:v}=f
  const wang=name==='Mr.WANG',hot=name==='화궁방 마라탕',rice=name==='청국장 순두부'
  const band=wang?black:hot?red:name==='라멘'?wood:white
  box(0,w,-.18,.01,2.65,3.74,band)
  if(hot)for(let h=2.7;h<3.74;h+=.18)box(0,w,-.192,-.18,h,h+.012,wood)
  front.glass(.1,w-.1,.32,2.64,smoke,1,.08,.56)
  for(let i=0;i<w-.2;i+=2.15){
    box(i,i+.09,-.135,0,.18,2.66,band)
    box(i+.12,Math.min(w,i+2.1),-.105,-.09,.77,.93,wang?gold:white)
    if(hot||rice)box(i+.16,Math.min(w,i+.65),-.12,-.1,1.14,1.83,i<4?gold:red)
  }
  const mid=rice?Math.min(3.78,w*.5):w*.5
  for(const a of [mid-.94,mid,mid+.94])box(a-.04,a+.04,-.16,0,.24,2.65,black)
  for(const a of [mid-.13,mid+.13])bar(v(a,-.21,1),v(a,-.21,1.79),.024,silver)
  for(let j=0;j<2;j++)box(mid-1.17,mid+1.17,-.64+j*.25,0,.03,.27+j*.13,stone)
  const size=wang?.81:hot?.57:.54
  lettering(f,name,mid-name.length*size*.525,-.22,3.18-size*.5,size,wang||name==='라멘'?gold:hot?white:black)
  if(hot){
    lettering(f,'고려대점',mid+2.5,-.23,2.89,.41,gold)
    for(let i=0;i<2;i++){
      const x=w-2+i*.81
      box(x,x+.72,-.33,-.17,3.75,5.78,red)
      const word=i?'양꼬치':'마라탕'
      front.fixture(x,x+.72,5.77,5.8,.19,.36,black)
      lettering(f,word,x+.03,-.35,4.34,.21,white)
    }
  }
  if(!wang){
    const l=rice?mid-3:.04,r=rice?mid+3:w-.06
    front.ramp(l,r,.18,1.1,2.72,2.38,rice||hot?red:cream)
    box(l,r,-1.1,-1.07,2.24,2.39,rice||hot?red:cream)
  }
}

export function drawMarket({geo,tile,buildingTile,pave}:ScienceContext){
  const ground=(p:Point)=>geo.meshHeight(...p)
  for(const [index,row] of rows.entries()){
    const {length:w,depth:d,wall,levels,name}=row
    const base=ground(row.at(w/2,0)),batch=(buildingTile??tile)(...row.at(w/2,d/2))
    const f=frame(batch,row.at,base),{box}=f,h=3.95+(levels-1)*3
    box(0,w,0,d,-1,h,wall)
    box(-.08,w+.08,-.08,d+.08,h,h+.22,metal)
    box(.12,w-.12,.12,d-.12,h+.21,h+.34,stone)
    if(levels>1)box(w*.25,w*.55,d*.51,d*.94,h+.26,h+2.4,wall)
    const faces=[f.front,f.face(w,0,w,d),f.face(w,d,0,d),f.face(0,d,0,0)]
    for(const [k,face] of faces.entries()){
      const width=k%2?d:w
      if(width<3)continue
      const bays=Math.max(1,Math.round(width/3.45)),step=width/bays
      for(let j=1;j<levels;j++){
        const y=1.33+3*j
        if(wall!==clay)face.surface(0,width,y-.38,y-.34,silver,.018,6)
        if(index===2&&j===1&&k===0){
          face.glass(.14,width-.14,y-.39,y+2.12,smoke,1,.09,.47)
          continue
        }
        for(let i=0;i<bays;i++){
          const a=step*(i+.19),b=step*(i+.81),top=y+(k?1.21:1.58)
          face.fixture(a-.08,b+.08,y-.09,top+.09,0,.058,k?silver:metal)
          face.glass(a,b,y,top,(i+j)%3?glass:smoke,1,.075,.29)
          face.fixture(a-.1,b+.1,y-.12,y-.055,0,.145,white)
          if((index===0||index===3)&&k<2&&(i+j)%3===0){
            face.fixture(a,a+.79,y-.74,y-.17,0,.41,white)
            for(let g=0;g<5;g++)face.surface(a+.09,a+.63,y-.64+g*.084,y-.605+g*.084,metal,.42,6)
          }
        }
      }
      face.fixture(0,width,.12,.29,0,.06,metal)
      if(k===0&&name)storefront(f,w,name)
      else if((index===0||index===1)&&k===3)storefront(frame(batch,(u,v)=>row.at(v,d-u),base),d,name)
      else if(wall===wood){
        for(let i=.04;i<width;i+=.24)face.surface(i,i+.019,.26,h,black,.025,6)
        face.fixture(0,width,.28,2.12,0,.06,stone)
        face.glass(.59,width-.59,1,1.83,smoke,1,.09)
        face.ramp(0,width,0,.46,2.31,2.09,metal)
      }else{
        face.glass(.32,width-.28,.62,2.54,glass,1,.05,.34)
        face.fixture(.51,1.92,.2,2.75,0,.13,black)
        face.glass(.64,1.81,.31,2.55,smoke,1,.15,.43)
        face.fixture(.73,.77,1,1.68,.16,.23,silver)
        face.fixture(.24,2.22,2.71,2.84,0,.54,metal)
      }
    }
    if(index===0||index===1){
      // Two-sided hanging signs above the turning radius.
      const sign=index?'청국장':'행운돈까스'
      const u=index?1.24:1.32
      box(u,u+.15,-1.22,0,3.62,6.44,white)
      for(const y of [3.61,6.44])box(u-.02,u+.18,-1.25,0,y,y+.05,metal)
      for(const side of [-1,1]){
        const blade=frame(batch,(a,b)=>row.at(u+(side>0?.15:0)-side*b,-.61+side*a),base)
        for(const [n,ch] of [...sign].entries())lettering(blade,ch,-.223,-.02,5.86-n*.49,.45,black)
      }
    }
    if(index===1){
      // Red chairs at the entrance, and a narrow green valance at the far window.
      f.front.ramp(7.03,w-.23,.18,1.01,2.71,2.38,leaf)
      box(7.03,w-.23,-1.01,-.96,2.19,2.4,leaf)
      for(const a of [5.17,5.94]){
        box(a,a+.43,-1.07,-.64,.62,.7,red)
        box(a,a+.43,-.72,-.64,.69,1.1,red)
        for(const x of [a,a+.38])for(const z of [-1.03,-.72])box(x,x+.05,z,z+.05,.1,.64,red)
      }
    }
    if(index===2||index===1){
      for(const i of index===1?[.56,7.03,w-2]:[1.5,3.1,w-2]){
        box(i,i+.56,-.84,-.31,.07,.65,wood)
        cluster(batch,f.vertex(i+.27,-.56,1.07),.42,.75,.43,leaf,Math.round(i*18))
      }
    }
  }
  // Street returns flanking #749 and the final approach to Anam-ro.
  for(const [i,[l,r,a,b,levels]] of ends.entries()){
    const point=corner.at
    const edge=i===0?segment(point(l,a),point(r,a)):i===1?segment(point(r,a),point(r,b)):segment(point(l,b),point(l,a))
    const w=edge.length,d=i===0?b-a:r-l,h=levels*3.14+.48
    const f=frame((buildingTile??tile)(...edge.at(w/2,d/2)),edge.at,ground(edge.at(w/2,0)))
    f.box(0,w,0,d,-.83,h,i===2?clay:stone)
    f.box(-.08,w+.08,-.08,d+.08,h,h+.17,metal)
    for(const face of [f.front,f.face(w,0,w,d),f.face(w,d,0,d),f.face(0,d,0,0)]){
      const count=Math.round(face.width/3.2),span=face.width/count
      for(let j=0;j<levels;j++){
        const y=.96+j*3.14
        face.surface(0,face.width,y-.62,y-.55,silver,.02,6)
        for(let k=0;k<count;k++){
          const u=k*span,left=u+.54,right=u+span-.54
          face.fixture(left-.09,right+.09,y-.08,y+1.55,0,.05,metal)
          face.glass(left,right,y,y+1.46,glass,1,.07,.33)
          face.fixture(left-.13,right+.13,y-.13,y-.06,0,.18,white)
        }
      }
      face.fixture(0,face.width,.04,.48,0,.06,metal)
    }
    if(i!==1){
      f.box(.32,w-.32,-.25,0,2.47,3.2,i?wood:white)
      f.front.glass(.3,w-.3,.33,2.43,smoke,1,.19,.54)
      for(let j=.31;j<w-.31;j+=1.53)f.box(j,j+.08,-.25,0,.23,2.49,black)
      f.box(.23,2.1,-.6,0,.02,.24,stone)
    }
  }
  for(let u=1;u<60;u+=3){
    const end=u+3,batch=tile(...back.at(u,0))
    pave(batch,[back.at(u,-2.26),back.at(end,-2.26),back.at(end,2.74),back.at(u,2.74)],.171,asphalt,47)
    for(const d of [-2.25,2.44])pave(batch,[back.at(u,d),back.at(end,d),back.at(end,d+.2),back.at(u,d+.2)],.206,stone,49)
  }
  for(const [start,end] of fenceRuns){
    const count=Math.ceil((end-start)/1.87)
    for(let j=0;j<count;j++){
      const length=(end-start)/count,a=start+j*length
      const o=back.at(a,2.85),b=tile(...o)
      const f=frame(b,(u,d)=>back.at(a+u,2.85+d),ground(o))
      f.box(0,length,-.1,.1,-.1,.62,stone)
      f.box(0,length,-.12,.12,.6,.69,silver)
      f.box(-.045,.045,-.056,.056,.62,1.63,metal)
      for(const h of [.76,1.51])f.box(0,length,-.04,.04,h,h+.04,metal)
      for(let i=1;i<=8;i++)f.box(length*i/8-.018,length*i/8+.018,-.023,.023,.78,1.53,metal)
      cluster(b,f.vertex(.84,.81,.77),1.12,.68,.64,leaf,j+Math.round(start))
      if(j===1||j===5){
        f.bar(f.vertex(.35,1.49,-.14),f.vertex(.35,1.49,3.6),.127,wood)
        for(let i=0;i<4;i++)cluster(b,f.vertex(.35+.74*Math.cos(i*2),1.49+.62*Math.sin(i*2),3.33+i*.57),1.3,1.45,1.18,leaf,19*j+i)
      }
    }
  }
  // Spur1/2, April 2026. The metal siding, ribbon windows, low brick
  // enclosure and parking opening are visible behind the coffee shop.
  const rearFrame=(a:number,b:number,sign:number)=>frame(tile(...back.at(a,b)),
    (u,d)=>back.at(a+sign*u,b+sign*d),ground(back.at(a,b)))
  const west=rearFrame(46.4,-3.23,-1),east=rearFrame(40.94,6.52,1)
  for(const f of [west,east]){
    const w=f===west?14.6:12.6,levels=f===west?5:4
    f.box(0,w,0,2.17,-.66,levels*3.07+3.28,stone)
    f.box(0,w,-.09,2.2,levels*3.07+3.27,levels*3.07+3.47,metal)
    for(let j=0;j<levels;j++){
      const y=3.72+j*3.07
      f.box(.22,w-.22,-.064,0,y,y+1.38,metal)
      f.front.glass(.27,w-.27,y+.08,y+1.31,j%2?glass:smoke,1,.081,.38)
      for(let n=0;n<3;n++)f.front.surface(0,w,y+1.58+n*.51,y+1.61+n*.51,silver,.015,6)
    }
    for(const a of [.17,w-.17])f.bar(f.vertex(a,-.11,.03),f.vertex(a,-.11,levels*3.07+3.23),.068,silver)
  }
  west.box(.04,11,-.09,.04,-.23,2.67,clay,21)
  west.box(0,11.12,-.17,.08,2.66,2.79,metal)
  for(const a of [1.4,4,5.12,8]){
    west.box(a,a+.87,-.42,0,2.81,3.5,white)
    for(let j=0;j<5;j++)west.box(a+.12,a+.69,-.44,-.42,2.94+.088*j,2.98+.088*j,metal)
  }
  east.front.glass(.16,12.41,.36,2.82,black,1,.07,.13)
  for(const u of [.06,2.65,5.3,7.91,10.45,12.33])east.box(u,u+.19,-.13,.02,-.19,3.13,stone)
  pave(east.batch,[back.at(40.9,1.6),back.at(54.5,1.6),back.at(54.5,6.52),back.at(40.9,6.52)],.18,stone,49)
  const yard=rearFrame(49.5,2.36,1)
  yard.box(0,4.9,0,2.1,-.28,.62,clay,21)
  yard.box(0,4.9,1.61,1.81,.59,2.08,wood)
  for(let j=0;j<14;j++)yard.box(0,4.9,1.57,1.62,.61+j*.108,.67+j*.108,brick)
  for(let j=0;j<5;j++)cluster(yard.batch,yard.vertex(.48+j,.74,.86),.54,.53,.51,leaf,32+j)
  yard.bar(yard.vertex(2.1,1.14,.43),yard.vertex(2.1,1.14,4.83),.09,wood)
  for(let j=0;j<4;j++)cluster(yard.batch,yard.vertex(2.1+Math.sin(j*2),1.14,4.15+j*.39),.78,.62,.63,leaf,15+j)
  const menu=rearFrame(49.72,2.68,1)
  menu.box(-.12,.12,0,1.91,3.13,4.14,white)
  const placard=rearFrame(49.62,2.63,1)
  placard.box(-.43,.43,0,.19,.12,4.64,black)
  for(const [i,c] of [...'제육볶음'].entries())lettering(placard,c,-.3,-.02,3.65-i*.72,.56,white)
  const sign=frame(yard.batch,(u,d)=>back.at(49.86-d,2.68+u),ground(back.at(49.72,2.68)))
  lettering(sign,"Joe's Grill",.05,-.012,3.55,.156,black)
  // #96 has a dark recessed strip and rails facing the narrow lane.
  const office=frame(tile(...at(29,6)),(u,d)=>at(24+u,6.12+d),ground(at(29,6)))
  office.box(0,11,0,.58,-.52,3.84,stone)
  office.box(0,11,-.21,.06,2.64,3.61,new Color('#be9990'))
  office.front.glass(.1,10.9,.36,2.63,smoke,1,.055,.15)
  for(let j=0;j<5;j++)office.box(j*2.65,j*2.65+.27,-.15,0,.17,2.68,metal)
  for(let j=0;j<4;j++){
    const a=.23+j*2.73
    for(const x of [a,a+2.23])office.bar(office.vertex(x,-.22,.04),office.vertex(x,-.22,.82),.044,silver)
    office.bar(office.vertex(a,-.22,.82),office.vertex(a+2.23,-.22,.82),.047,white)
    office.bar(office.vertex(a+.84,-.22,.82),office.vertex(a+1.39,-.22,.82),.051,red)
  }
  for(const r of [rows[8],rows[9]]){
    const g=frame(tile(...r.at(0,0)),r.at,ground(r.at(r.length/2,0)))
    g.bar(g.vertex(.03,-.26,2.15),g.vertex(r.length,-.26,2.15),.108,silver)
    g.bar(g.vertex(.17,-.26,2.15),g.vertex(.17,-.26,.1),.095,metal)
    for(let u=.5;u<r.length;u+=2.2)g.box(u,u+.07,-.39,0,2.08,2.23,metal)
  }
  // Paint follows terrain instead of a horizontal slab across the grade.
  function patch(a:number,b:number,l:number,r:number,c:Color,h=.21,kind=48){
    pave(tile(...at(a,l)),[at(a,l),at(b,l),at(b,r),at(a,r)],h,c,kind)
  }
  for(let i=-4;i<48;i+=4)patch(i,i+4,-3.02,3.03,asphalt,.164,47)
  for(let i=0;i<36;i+=4)patch(-.91,3,i,i+4,asphalt,.17,47)
  for(let i=0;i<6;i++)patch(-6.46,-5.95,5.6+i*2.55,7.7+i*2.55,stone,.218,49)
  patch(-5.92,-.9,3.14,21.5,asphalt,.176,47)
  patch(3,22,3.03,8.6,asphalt,.178,47)
  patch(22,36,3.03,6.46,stone,.181,49)
  for(let i=0;i<7;i++){
    const q=3.45+2.55*i
    patch(-5.54,-1.02,q,q+.09,white)
    patch(-5.57,-5.33,q+.6,q+1.96,metal,.242)
  }
  for(let i=3;i<=21;i+=2.55)patch(i,i+.086,3.25,i<12?8.47:7.42,white)
  patch(3,12.35,8.3,8.5,stone,.25,49)
  for(const q of [-2.64,2.58])for(let t=q<0?-5:3;t<47;t+=4)patch(t,t+3.95,q,q+.105,yellow)
  patch(2.64,2.75,3.15,35,yellow)
  for(const t of [5,20,43]){
    patch(t,t+2.6,-.12,.12,white)
    pave(tile(...at(t,0)),[at(t-1,0),at(t+.19,.63),at(t+.19,-.63)],.218,white,48)
    if(t===5)patch(t+.87,t+1.15,0,1.7,white)
    patch(t+.5,t+1.2,-2.57,-2.17,metal)
    for(let i=0;i<6;i++)patch(t+.56+i*.1,t+.6+i*.1,-2.53,-2.2,black,.228)
    const p=at(t+2,.98),b=tile(...p)
    for(const [r,c,h] of [[.37,metal,.214],[.31,silver,.221],[.28,metal,.227]] as const)
      pave(b,Array.from({length:14},(_,i)=>at(t+2+r*Math.cos(i*.449),.98+r*Math.sin(i*.449))),h,c,48)
  }
  // White stop bars on the west service entrance and a broken diamond.
  for(let i=-2;i<=2;i++)patch(i*.83-.2,i*.83+.2,-5.5,-3.64,white,.225)
  for(const sign of [-1,1])for(const side of [-1,1]){
    pave(tile(...at(11,0)),[at(11,side*.65),at(11+sign*1.6,0),at(11+sign*1.31,0),at(11,side*.51)],.222,white,48)
  }
  // Stair landings and steel fire escape facing the parking court.
  const stair=rows[5],base=ground(stair.at(0,0))
  const s=frame(tile(...stair.at(0,0)),(u,d)=>stair.at(d,9-u),base)
  for(let i=0;i<3;i++){
    const y=.24+i*3.12,a=i%2?7:2,dir=i%2?-1:1
    for(let j=0;j<=16;j++){
      const u=a+j*dir*.31,h=y+j*.195
      s.box(u-.16,u+.16,-1.16,0,h-.09,h,metal)
      if(j%2===0)s.bar(s.vertex(u,-1.12,h),s.vertex(u,-1.12,h+.96),.024,black)
    }
    for(const h of [.5,.96])s.bar(s.vertex(a,-1.12,y+h),s.vertex(a+dir*4.96,-1.12,y+h+3.12),.035,black)
    s.box(dir===1?6.99:.86,dir===1?8.12:2.01,-1.16,0,y+3,y+3.12,metal)
  }
  for(const [i,[t,q]] of poles.entries()){
    const o=at(t,q),f=frame(tile(...o),(u,d)=>at(t+u,q+d),ground(o))
    const {bar,vertex:v,box}=f
    bar(v(0,0,-.25),v(0,0,11.5),.165,stone)
    for(let j=0;j<6;j++)bar(v(0,0,.21+j*.24),v(0,0,.45+j*.24),.174,j%2?yellow:black)
    for(const y of [7,9.4,10.7])box(-.08,.08,-1,1,y,y+.08,metal)
    if(i<2)bar(v(0,.52,8),v(0,.52,9.12),.33,silver)
    bar(v(0,0,6.38),v(0,q>0?-1.6:1.6,6.61),.048,metal)
    const side=q>0?-1:1
    box(-.15,.15,side*1.6-.31,side*1.6+.31,6.5,6.65,white)
    if(i===3)continue
    const [a,b]=poles[i===4?0:i+1]
    for(let j=0;j<6;j++){
      const point=(k:number)=>{
        const p=at(t+(a-t)*k,q+(b-q)*k+(j%3-1)*.76)
        return [p[0],ground(o)*(1-k)+ground(at(a,b))*k+(j<3?7.12:10.82)-1.9*k*(1-k),p[1]] as [number,number,number]
      }
      for(let k=0;k<4;k++)bar(point(k/4),point((k+1)/4),j===1?.047:.019,black)
    }
  }
}
