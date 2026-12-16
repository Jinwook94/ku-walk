import { Color } from 'three'
import { anamSign, lawRoadSignIndex } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex, Normal } from './meshes'
import { drawClippedCrown } from './ku-library-walk'
import { kuLawCafePoint as point } from './ku-law-cafe-layout'
import {
  lawApproachSection, lawApproachSections, lawArm, lawFlexPosts, lawPots,
  lawDirectory, lawReader, lawSigns, lawStairGuide, lawTable, lawWalkRails,
} from './ku-law-approach-layout'
import { kuCampusBlockPavers, kuRoadAsphalt, kuRoadPaint, kuCrossingPavers, kuTactileGuide } from './ku-street-materials'
import { lawGarage } from './ku-law-garage-layout'
import { tube } from './traffic-fixtures'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,color:Color,kind:number)=>void
const grey=new Color('#929395'),curb=new Color('#b5aea3'),yellow=new Color('#ecb640')
const steel=new Color('#aaaead'),dark=new Color('#403b38'),white=new Color('#eeeae1')
const walkStone=new Color('#747373'), iron=new Color('#6e5245')
const black=new Color('#292928'),red=new Color('#c6472a'),clay=new Color('#94604a')
const up:Normal=[0,1,0]
const [x0,z0]=point(0,0),[x1,z1]=point(1,0)
const along:Normal=[x1-x0,0,z1-z0]
const across:Normal=[along[2],0,-along[0]]

export function drawLawApproach(batch:GeometryBatch,geo:Geography,pave:Pave){
  const labels=geo.data.storefronts?.length ?? 0
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const local=(u:number,d:number,lift:number)=>{
    const a=at(u,d,lift)
    return new Wall(batch,a,[a[0]+along[0],a[1],a[2]+along[2]],across,3)
  }
  const patch=(pts:Point[],h:number,c:Color,k:number)=>pave(pts.map(([u,d])=>point(u,d)),h,c,k)
  const rect=(a:number,b:number,l:number,r:number,h:number,c:Color,k:number)=>
    patch([[a,l],[b,l],[b,r],[a,r]],h,c,k)
  const stripe=(a:number,b:number,l:number,r:number)=>rect(a,b,l,r,.201,white,kuRoadPaint)
  const [entry,top,end,exit]=lawTable
  const stops=[...lawApproachSections.map(([u])=>u),...lawTable,lawGarage.corner,-15.7,14.10,20.61].sort((a,b)=>a-b)
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],b=stops[i],first=lawApproachSection(a),last=lawApproachSection(b)
    const center=(a+b)/2
    const raised=center>entry && center<exit
    const taper=(u:number)=>Math.min(1,(22.46-u)/1.85)
    const road=(u:number)=>.175+taper(u)*(.015+.073*Math.max(0,Math.min(1,(u-entry)/(top-entry),(exit-u)/(exit-end))))
    const la=first.center-first.half,lb=last.center-last.half
    const ra=first.center+first.half,rb=last.center+last.half
    // The two transitions cross a full block course; interpolate both ends.
    const ribbon=(l:number,r:number,m:number,n:number,h1:number,h2:number,c:Color,k:number)=>{
      if(Math.abs(h1-h2)<.0001)patch([[a,l],[b,m],[b,n],[a,r]],h1,c,k)
      else batch.quad(at(a,l,h1),at(b,m,h2),at(b,n,h2),at(a,r,h1),c,up,k)
    }
    ribbon(la,ra,lb,rb,road(a),road(b),raised ? curb : grey,raised ? kuCampusBlockPavers : kuRoadAsphalt)
    const walk=(u:number)=>.175+.088*taper(u)
    if(center>lawGarage.corner)ribbon(la-3.02,la,lb-3.02,lb,walk(a),walk(b),walkStone,kuCrossingPavers)
    if(center< -15.7 || center>9){
      // The cafe forecourt already covers the strip from d=-3.82 to the facade.
      const limit=center>9 && center<14.10 ? -3.82 : 0
      ribbon(ra,Math.min(limit,ra+3.14),rb,Math.min(limit,rb+3.14),.175+.032*taper(a),.175+.032*taper(b),curb,kuCampusBlockPavers)
    }
    if(center< -15.7)ribbon(ra+1.05,ra+1.38,rb+1.05,rb+1.38,.231,.231,yellow,kuTactileGuide)
    if(center<lawGarage.corner)continue
    ribbon(la-1.42,la-1.12,lb-1.42,lb-1.12,walk(a)+.009,walk(b)+.009,yellow,kuTactileGuide)
    ribbon(la-.15,la,lb-.15,lb,walk(a)+.004,walk(b)+.004,curb,8)
    batch.quad(at(a,la,.10),at(b,lb,.10),at(b,lb,walk(b)),at(a,la,walk(a)),curb,across,6)
    if(!raised)ribbon(la,la+.16,lb,lb+.16,road(a)+.004,road(b)+.004,curb,8)
  }
  for(const u of [top,end])rect(u-.06,u+.06,-8.14,-3.82,.271,steel,8)
  const {axis,inner,outer,through}=lawStairGuide
  const ridge=new Color('#e7b444'), joint=new Color('#ae833e')
  for(const [lo,hi] of [[inner,through-.15],[through+.15,outer]]) {
    const count=Math.round((hi-lo)/.30)
    for(let i=0;i<count;i++){
      const a=lo+(hi-lo)*i/count,b=lo+(hi-lo)*(i+1)/count
      rect(axis-.15,axis+.15,a,b,.274,yellow,6)
      rect(axis-.15,axis+.15,a,a+.006,.276,joint,6)
      for(let k=0;k<4;k++){
        const x=axis-.1125+k*.075
        rect(x-.017,x+.017,a+.018,b-.018,.281,ridge,6)
      }
    }
  }
  for(let i=-2;i<=2;i++){
    const center=axis+i*.30
    rect(center-.149,center+.149,outer,outer+.30,.274,yellow,6)
    const tile=local(center,outer,.274)
    for(let j=0;j<4;j++)for(let k=0;k<4;k++)
      tile.round(-.1125+j*.075,.0375+k*.075,-.004,.008,.021,.016,ridge,yellow)
  }
  // Cast-iron inspection cover on the asphalt between the cabinet and arm.
  const cover=local(-10.03,-7.50,.196)
  for(const [r,c] of [[.321,iron],[.296,dark],[.276,iron],[.157,dark],[.14,iron]] as const){
    const h=.199+(.33-r)*.014
    const edge=(j:number)=>at(-10.03+r*Math.cos(j*Math.PI/16),-7.50+r*Math.sin(j*Math.PI/16),h)
    for(let j=0;j<32;j++)batch.tri(at(-10.03,-7.50,h),edge(j),edge(j+1),c,up,6)
  }
  for(let n=0;n<24;n++){
    const a=n*Math.PI/12
    cover.round(.222*Math.cos(a),.222*Math.sin(a),.003,.01,.017,.016,dark)
  }
  // Drain beside the far end of the raised crossing.
  const drain=local(-18.97,-7.924,.232)
  drain.deck(-.30,.30,.034,-.194,.194,dark,6)
  for(let i=0;i<=16;i++)drain.deck(-.30+i*.036,-.277+i*.036,.04,-.194,.194,steel,6)
  for(const d of [-.195,-.006,.18])drain.deck(-.30,.30,.043,d,d+.016,steel,6)

  stripe(-8.62,-8.32,-8.06,-4.37)
  stripe(-5.05,-2.49,-6.09,-5.87)
  patch([[-5.92,-5.98],[-4.84,-6.37],[-4.84,-5.59]],.202,white,kuRoadPaint)
  const text=(u:number,d:number)=>at(2.66-3.56*u,-7.55+3.14*d,.208)
  for(let j=0;j<6;j++)for(let i=0;i<8;i++){
    const l=i/8,r=(i+1)/8,b=j/6,t=(j+1)/6
    const label=lawRoadSignIndex(labels)
    batch.tri(text(b,l),text(b,r),text(t,r),white,up,15,label,[[l,b],[r,b],[r,t]])
    batch.tri(text(b,l),text(t,r),text(t,l),white,up,15,label,[[l,b],[r,t],[l,t]])
  }
  const diamond=(s:number,w:number):Point[]=>[[7-s,-5.98],[7,-5.98+w],[7+s,-5.98],[7,-5.98-w]]
  const border=diamond(1.86,.78),inset=diamond(1.3,.47)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    patch([border[i],border[j],inset[j],inset[i]],.202,white,kuRoadPaint)
  }
  for(const [a,b,d] of lawWalkRails){
    const bays=Math.ceil((b-a)/1.93)
    for(let i=0;i<=bays;i++){
      const u=a+i*(b-a)/bays,next=a+(i+1)*(b-a)/bays
      const post=local(u,d,.235)
      post.fixture(-.055,.055,0,1.04,-.055,.055,dark)
      post.fixture(-.058,.058,.95,1.00,-.058,.058,yellow)
      post.fixture(-.072,.072,1.04,1.08,-.072,.072,dark)
      if(i<bays)for(const h of [.40,.63,.89,1.14])tube(batch,at(u,d,h),at(next,d,h),.024,steel,.024,7)
    }
  }
  for(const [u,d] of lawFlexPosts){
    tube(batch,at(u,d,.216),at(u,d,.87),.054,red,.038,9)
    for(const h of [.58,.7,.80])tube(batch,at(u,d,h),at(u,d,h+.037),.046,white,.045,9)
  }
  for(const [i,u] of lawPots.entries()){
    const pot=local(u,-4.33,.19)
    pot.fixture(-.42,.42,0,.36,-.25,.25,clay)
    pot.fixture(-.44,.44,.34,.385,-.27,.27,dark)
    for(let k=-3;k<=3;k++)pot.fixture(k*.11-.006,k*.11+.006,.02,.34,-.258,.258,dark)
    drawClippedCrown(batch,at(u,-4.33,.97),.405,.59,21+i)
  }
  // Dense planting backs the rail opposite the colonnade. Keep the stair mouth clear.
  for(let i=0;i<23;i++){
    const u=-10.2+i*1.09,d=lawApproachSection(u).center-5.43
    drawClippedCrown(batch,at(u,d,.71),.87,.78+.12*Math.sin(i),i+12)
    if(i%3===0)drawClippedCrown(batch,at(u,d-.56,1.32),1.12,1.24,i+17)
  }
  const board=local(lawDirectory.u,lawDirectory.d,.263)
  const {width,height,center}=lawDirectory
  const graphite=new Color('#434044')
  for(const side of [-1,1]){
    const axis=side*(width/2+.039)
    board.fixture(axis-.042,axis+.042,-.18,center+height/2+.055,-.073,.062,graphite)
    board.fixture(axis-.086,axis+.086,-.082,.023,-.104,.098,steel)
  }
  board.fixture(-width/2,width/2,center-height/2-.06,center+height/2+.06,-.07,.049,graphite)
  // Short hedge and stone edging continue to the service driveway beyond the sign.
  const earth=new Color('#504339'),stone=new Color('#757166')
  rect(-24.86,-18.91,-14.24,-11.16,.203,earth,6)
  for(let i=0;i<12;i++){
    const u=-24.53+i*.54
    const rock=local(u,-11.38,.22)
    rock.round(0,0,-.16,.15+.05*Math.sin(i*3.1),.33,.21,stone,dark,21)
    const low=u> -20.8
    drawClippedCrown(batch,at(u,-11.91,low ? .56 : .70),.72,(low ? .44 : .55)+.10*Math.sin(i*2.46),i+90,true)
    if(i%2===0 && !low)drawClippedCrown(batch,at(u,-12.59,.91),.87,.63,i+113,true)
  }
  const {u,base,end:tip}=lawArm
  const drive=local(u,base,.256)
  drive.fixture(-.24,.24,-.03,.075,-.24,.24,dark)
  drive.fixture(-.205,.205,.075,1.12,-.2,.20,white)
  drive.fixture(-.21,.21,1.12,1.145,-.21,.21,steel)
  const sensor=drive.segment([.21,.20],[.21,-.20])
  sensor.surface(.025,.375,.94,1.01,black,.006,6)
  sensor.disc(.20,.75,.018,.086,black)
  sensor.disc(.20,.75,.022,.044,steel)
  sensor.disc(.20,.75,.025,.031,black)
  drive.fixture(.37,.67,-.06,.09,-.13,.09,white)
  const kiosk=local(lawReader.u,lawReader.d,.263)
  rect(u-.27,lawReader.u+.85,-9.24,-8.29,.269,new Color('#b4a58e'),kuRoadAsphalt)
  kiosk.fixture(-.17,.17,0,.19,-.22,.22,black)
  kiosk.fixture(-.18,.18,.19,1.46,-.24,.24,white)
  kiosk.fixture(.17,.26,1.38,1.46,-.24,.24,white)
  const reader=kiosk.segment([.184,.24],[.184,-.24])
  reader.surface(.042,.438,.56,1.38,dark,.005,6)
  reader.surface(.065,.415,1.03,1.337,black,.01,6)
  reader.surface(.078,.402,1.041,1.323,steel,.015,6)
  reader.surface(.22,.39,.84,.99,yellow,.015,6)
  reader.surface(.27,.35,.871,.963,black,.018,6)
  for(const y of [.63,.71,.79])reader.surface(.075,.396,y,y+.014,steel,.014,6)
  for(let i=0;i<7;i++)reader.surface(.05+i*.056,.083+i*.056,1.402,1.438,black,.085,6)
  kiosk.fixture(.47,.79,0,.42,-.28,.28,steel)
  kiosk.ramp(.47,.79,-.28,.28,.49,.39,steel)
  tube(batch,at(lawReader.u+.37,-8.49,.27),at(lawReader.u+.37,-8.49,4.98),.021,steel,.014,8)
  drive.fixture(-.045,.045,.84,.946,.18,tip-base,white)
  const front=drive.segment([.046,tip-base],[.046,.18])
  front.surface(1.40,2.95,.784,.968,red,.006,6)
  front.signFace(anamSign('lawVehicleGate',labels),1.48,.15,2.17,.878,.012)
  for(const d of [.03,1.29,3.04])front.surface(d,d+.05,.84,.946,black,.01,6)
  for(const [i,[u,d]] of lawSigns.entries()){
    tube(batch,at(u,d,.21),at(u,d,2.62),.043,steel,.041,9)
    const face=local(u,d,.20).segment([.05,.38],[.05,-.38])
    if(i){
      face.disc(.38,2.12,.02,.33,red)
      face.disc(.38,2.12,.024,.277,white)
      face.signFace(anamSign('lawTwenty',labels),.37,.28,.38,2.12,.031)
    }else{
      batch.tri(at(u-.056,d-.37,2.175),at(u-.056,d+.37,2.175),at(u-.056,d,2.79),steel,[-along[0],0,-along[2]],6)
      for(const [size,c] of [[.37,red],[.295,yellow]] as const){
        const z=size*.34
        batch.tri(at(u+.08-z*.1,d-size,2.30-z),at(u+.08-z*.1,d+size,2.30-z),
          at(u+.08-z*.1,d,2.30+size*1.32),c,along,6)
      }
      for(let j=0;j<12;j++){
        const a=j*Math.PI/12,b=(j+1)*Math.PI/12
        const edge=(t:number)=>at(u+.094,d+.17*Math.cos(t),2.29+.106*Math.sin(t))
        batch.tri(at(u+.094,d,2.29),edge(a),edge(b),black,along,6)
      }
    }
  }
}
