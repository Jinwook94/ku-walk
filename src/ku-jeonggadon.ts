import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch,Vertex } from './meshes'
import { anamSign } from './anam-signs'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { jeongMenuPost,jeongPoint,jeongNormal,jeongBase,jeongFloor,jeongTables,house,hill,landing,uphillLeft,uphillRight,uphillRise } from './ku-jeonggadon-layout'

const c=(s:string)=>new Color(s)
const gray=c('#7e7a71'),paving=c('#494747'),joint=c('#332e2c'),stone=c('#c7c0b5'),tread=c('#aca69e')
const brick=c('#864337'),trim=c('#f1eada'),dark=c('#312522'),iron=c('#373233'),glass=c('#495458')
const steel=c('#99928a'),light=c('#fff3c7'),wood=c('#784833'),gold=c('#e9b336'),black=c('#1f2024')
type Sign=(key:Parameters<typeof anamSign>[0])=>number
type At=(u:number,d:number,h:number)=>Vertex

function approach(w:Wall,b:GeometryBatch,at:At,sign:Sign){
  const {half,start,count,run,rise}=hill
  const end=start+count*run
  w.ramp(uphillLeft(-.38),uphillRight(-.38),-start,.38,0,0,paving,1,uphillLeft(start),uphillRight(start))
  for(let i=0;i<count;i++){
    const a=start+i*run,d=a+run,y=i*rise
    w.fixture(-half,half,y-.022,y+rise,-d,-a,tread,21)
    w.deck(-half+.008,half-.008,y+rise+.002,-d+.013,-a,stone,21)
    w.deck(-half+.022,half-.022,y+rise+.005,-a-.079,-a-.038,gray,6)
    w.deck(-.005,.005,y+rise+.006,-d,-a,gray,6)
    for(const side of [-1,1]){
      const left=side<0?uphillLeft:()=>half,right=side<0?()=>-half:uphillRight
      w.ramp(left(a),right(a),-d,-a,y+rise,y,paving,1,left(d),right(d))
      for(const t of [0,.5]){
        const u=a+run*t,h=y+t*rise
        w.ramp(left(u),right(u),-u-.011,-u,h+.009,h+.005,joint)
        for(let k=half+.115+((i+t*2)%2)*.17;k<Math.abs(side<0?left(u+.245):right(u+.245));k+=.34){
          w.ramp(k*side,k*side+.011,-u-.245,-u,h+rise*.5+.005,h+.005,joint)
        }
      }
    }
  }
  w.ramp(uphillLeft(end),uphillRight(end),-10.63,-end,landing,landing,paving,1,uphillLeft(10.63),uphillRight(10.63))
  w.fixture(-2.32,house.right,1.01,landing,-house.front,-10.62,paving,21)
  w.fixture(house.left,-2.32,1.01,landing,-house.front,-12.84,paving,21)
  w.fixture(-.91,house.right,landing,jeongFloor,-house.front,-house.front+.51,tread,21)
  for(let i=0;i<9;i++){
    const a=1.12+i*1.05,d=a+1.05
    const side=w.segment([uphillRight(d),-d],[uphillRight(a),-a])
    side.surface(0,side.width,-.12,uphillRise(a,false),gray,0,21)
  }
  w.fixture(1.38,1.49,landing,landing+1.56,-house.front,-10.62,stone)
  w.fixture(1.34,1.51,landing+1.56,landing+1.65,-house.front,-10.62,wood)
  w.fixture(-2.32,-2.21,landing,landing+.33,-12.84,-10.62,gray)
  for(let i=0;i<19;i++){
    const a=.33+i*.54,d=a+.54,u=uphillLeft(a),y=uphillRise(a,false)
    w.fixture(u-.23,u+.087,-.26,y+.52,-d,-a,stone,21)
    w.fixture(u-.25,u+.105,y+.52,y+.57,-d,-a,trim)
    if(i%3===1){
      w.round(u,-a,y+.53,y+1.07,.03,.03,steel)
      drawClippedCrown(b,at(u-.25,d,y+.87),.41,.43,i)
    }
    tube(b,at(u,a,y+1.06),at(uphillLeft(d),d,uphillRise(d,false)+1.06),.034,steel)
  }
  // Pole, cable bands, service boxes and diagonal hazard sleeve beside the patio.
  w.round(-2.72,-.31,-.24,9.45,.204,.133,gray,stone,21)
  w.round(-2.72,-.31,0,2.09,.215,.202,iron)
  for(let i=0;i<4;i++){
    const y=.07+i*.21
    w.face([[-2.92,y],[-2.92,y+.105],[-2.53,y+.32],[-2.53,y+.215]],-.091,gold)
  }
  for(const y of [2.1,3.12,4.74,5.61,7.51,8.32])w.round(-2.72,-.31,y,y+.041,.203,.203,steel)
  for(const y of [4.42,5.23,6.1])w.fixture(-3.05,-2.72,y,y+.44,-.26,-.012,stone)
  for(const y of [5.2,6.11,7.44,7.5,7.61]){
    for(const dir of [-1,1]){
      let prev=at(-2.72,.31,y)
      for(let k=1;k<=8;k++){
        const next=at(-2.72+dir*k*1.38,.31-dir*k*.64,y-.35*Math.sin(k*Math.PI/8))
        tube(b,prev,next,.017,black)
        prev=next
      }
    }
  }
  const {u:post,d:inset}=jeongMenuPost
  for(const a of [post-.31,post+.31])w.fixture(a-.034,a+.034,-.16,4.48,-inset-.04,-inset+.04,steel)
  w.fixture(post-.354,post+.354,.61,4.44,-inset-.07,-inset+.07,trim)
  for(const back of [true,false])w.signFace(sign('jeongMenu'),3.8,.69,post,2.523,-inset+(back?-.081:.081),true,back)
  w.fixture(-1.447,-.893,.07,.92,.84,.91,iron)
  w.signFace(sign('jeongBoard'),.795,.51,-1.17,.494,.925,true)
  for(const u of [-1.42,-.92])tube(b,at(u,-.9,.9),at(u,-.57,-.08),.021,iron)
}

function restaurant(w:Wall,g:GeometryBatch,b:GeometryBatch,at:At,sign:Sign){
  const {front,back,door,height,left,right}=house
  const f=w.raisedBy(jeongFloor)
  f.fixture(left,right,-1.16,0,-back,-front,gray,21)
  f.fixture(left,right,2.77,2.95,-back,-front+.19,stone)
  f.deck(left,right,2.77,-back,-front+.19,trim,6,[0,-1,0])
  f.fixture(left,left+.14,0,2.78,-back,-front,brick,21,9.39)
  f.fixture(right-.16,right,0,2.78,-back,-front,brick,21,9.39)
  f.fixture(left,right,0,2.78,-back,-back+.14,brick,21,9.39)
  f.fixture(left,-1.31,0,2.78,-front-.14,-front,brick,21,9.39)
  for(const u of [-4.01,-1.96]){
    f.fixture(u-.5,u+.5,1.43,2.11,-front,-front+.062,trim)
    f.glass(u-.45,u+.45,1.49,2.05,glass,1,-front+.073,.16)
    f.fixture(u-.019,u+.019,1.48,2.06,-front+.067,-front+.09,trim)
  }
  f.fixture(-3.42,-2.49,0,2.57,-front,-front+.039,gray)
  f.signFace(sign('jeongPoster'),.839,.68,-2.95,1.62,-front+.055)
  for(const [a,z] of [[-1.31,-door],[door,right]])f.fixture(a,z,0,2.79,-front-.16,-front+.07,dark)
  f.fixture(-1.62,right,2.23,height,-front-.18,-front+.21,trim)
  f.signFace(sign('jeongMain'),2.35,.815,-.406,2.7,-front+.224)
  f.fixture(-1.72,right+.12,height,height+.108,-front-.32,-front+.67,steel)
  for(let k=0;k<5;k++)f.round(-1.31+k*.62,-front+.51,height-.036,height,.08,.08,light)
  f.signFace(sign('jeongPoster'),.57,.72,1.04,1.7,-front+.085)
  const leaf=f.segment([-door,-front],[-door,-front-1.18])
  leaf.translucentPane(g,.04,1.13,.086,2.14,glass,0,.22)
  for(const u of [0,1.12])leaf.fixture(u,u+.06,.01,2.24,-.03,.03,iron)
  for(const y of [.01,2.14])leaf.fixture(0,1.18,y,y+.083,-.03,.03,iron)
  leaf.fixture(.94,.98,.83,1.43,-.09,.09,steel)
  for(const u of [-.99,.99]){
    f.round(u,-front+.34,0,.47,.146,.207,trim)
    f.round(u,-front+.34,.43,1.24,.034,.018,wood)
    for(let i=0;i<3;i++)drawClippedCrown(b,at(u,-.34+front,jeongFloor+.73+.27*i),.234-i*.031,.26,i)
  }
  f.fixture(left+.14,right-.16,.01,1.1,-back+.14,-back+.86,wood)
  f.fixture(.76,right-.16,0,1,-back+.86,-front-.51,wood)
  f.fixture(.71,right-.14,1,1.08,-back+.84,-front-.47,stone)
  f.fixture(left+.12,right-.14,1.1,1.17,-back+.1,-back+.93,stone)
  for(const u of [-3.85,-2.44,-1.03,.38]){
    f.fixture(u-.56,u+.56,1.31,2.44,-back+.14,-back+.185,wood)
    for(let j=0;j<5;j++)f.surface(u-.52+j*.21,u-.49+j*.21,1.33,2.4,dark,-back+.194,6)
    for(const y of [1.44,1.94])f.fixture(u-.54,u+.54,y,y+.044,-back+.17,-back+.49,dark)
    for(let k=0;k<6;k++)f.round(u-.42+k*.16,-back+.35,1.99,2.12,.043,.07,trim)
  }
  for(const [u,d] of jeongTables){
    f.fixture(u-.34,u+.34,.73,.81,-d-.39,-d+.39,wood)
    f.round(u,-d,0,.74,.13,.058,iron)
    for(const a of [d-.597,d+.597]){
      f.round(u,-a,0,.41,.126,.046,iron)
      f.round(u,-a,.41,.475,.184,.184,wood)
    }
    f.round(u,-d,2.19,2.77,.013,.013,black)
    f.round(u,-d,2.05,2.19,.19,.051,light)
  }
}

export function jeongMesh(batch:GeometryBatch,g:GeometryBatch,geo:Geography){
  const base=jeongBase((x,z)=>geo.meshHeight(x,z))
  const at:At=(u,d,h)=>{const [x,z]=jeongPoint(u,d);return [x,base+h,z]}
  const w=new Wall(batch,at(0,0,0),at(1,0,0),[...jeongNormal],jeongFloor+house.height)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length??0)
  approach(w,batch,at,sign)
  restaurant(w,g,batch,at,sign)
}
