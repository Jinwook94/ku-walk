import { tigerCafe,plazaDisk } from './ku-tiger-cafe'
import { Color, ShapeUtils, Vector2 } from 'three'
import type { Geography, Ring } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import { tube } from './traffic-fixtures'
import { tigerPlazaPoint as point,tigerBase as base,tigerSpan as span,tigerRoof as roof,
  tigerOut,tigerStores,tigerFront as front,tigerBack as back,tigerPiers,tigerFurniture,tigerApronDepth,tigerTables,tigerTableDepth } from './ku-tiger-plaza-layout'

const frame=new Color('#293c40'),silver=new Color('#aeb9b8'),pearl=new Color('#ccc9bb')
const slate=new Color('#676c69'),shadow=new Color('#343639'),lamp=new Color('#fff6d8')
const oak=new Color('#a97447'),tile=new Color('#b0aba2'),cream=new Color('#dfd7c6')
const glass=['#609091','#74969a','#7a9c9a','#58858c','#698e94'].map(c=>new Color(c))
const goods=['#8d2427','#e6b341','#729544','#f1e6ca','#54689b','#d5622d'].map(c=>new Color(c))
const at=(u:number,d:number,y:number):Vertex=>{
  const [x,z]=point(u,d)
  return [x,base+y,z]
}

function curtain(w:Wall,l:number,r:number,levels:number[],count:number,d=0){
  const step=(r-l)/count
  for(let i=0;i<count;i++){
    const u=l+i*step
    for(let j=1;j<levels.length;j++){
      const y=levels[j-1],top=levels[j]
      const pane=top===9.88?new Color('#3d5c69'):glass[(i*7+j*3)%glass.length]
      w.surface(u,u+step,y,top,pane,d,22,3.1)
      w.surface(u,u+step,y,y+.041,frame,d+.025,6)
      if((i+j)%4===1)w.surface(u+.086,u+.14,y+.05,top,silver,d+.009,22,1.69)
    }
    w.surface(u,u+.045,levels[0],levels[levels.length-1],frame,d+.038,6)
  }
  w.surface(r-.04,r,levels[0],levels[levels.length-1],frame,d+.038,6)
}

function shops(w:Wall,g:Wall,offset:number){
  w.deck(21.9,34.87,.005,back,front,tile,20)
  w.deck(21.9,34.87,3.13,back,front,cream,20,[0,-1,0])
  w.surface(21.9,34.87,0,3.14,cream,back,20)
  for(const u of [21.9,28.08,34.87])w.fixture(u-.05,u+.05,0,3.13,back,front,pearl)
  for(const {left,right,door,sign} of tigerStores){
    const emart=sign==='tigerEmart',c=emart?23.64:31.61
    const fascia=emart?shadow:new Color('#443329')
    w.fixture(left,right,2.42,3.15,front-.08,front+.097,fascia)
    w.signFace(anamSign(sign,offset),emart?2.11:3.13,.49,c,2.78,front+.127)
    w.surface(left,right,2.44,2.513,goods[1],front+.12,6)
    for(const [l,r] of [[left,door-.86],[door+.86,right]]){
      g.surface(l,r,.1,2.42,glass[0],front,38,.21)
      for(const y of [.033,1.08,2.33])w.fixture(l,r,y,y+.068,front-.03,front+.062,silver)
      const n=Math.ceil((r-l)/1.55)
      for(let i=0;i<=n;i++){
        const u=l+(r-l)*i/n
        w.fixture(u-.04,u+.04,0,2.45,front-.043,front+.076,silver)
      }
    }
    for(const side of [-1,1]){
      const u=door+side*.86
      g.side(u,.05,2.35,front-.77,front,-side,glass[2],38,.29)
      w.fixture(u-.04,u+.04,0,2.41,front-.81,front-.74,silver)
      for(const y of [.05,2.31])w.fixture(u-.04,u+.04,y,y+.07,front-.81,front,silver)
      w.fixture(u-.061,u+.061,.89,1.32,front-.68,front-.61,frame)
    }
    for(let u=left+.87;u<right;u+=1.52){
      for(const d of [-6.97,-5.1,-3.36])w.fixture(u-.51,u+.51,3.054,3.118,d-.066,d+.066,lamp)
    }
    for(let u=left+.62;u<right;u+=.62)w.deck(u,u+.009,.011,back,front,slate,6)
  }
  for(let d=back+.62;d<front;d+=.62)w.deck(21.9,34.87,.012,d,d+.009,slate,6)
  for(const [i,[l,r,b,f]] of tigerFurniture.entries()){
    if(i<2){
      w.fixture(l,r,0,.22,b,f,slate)
      for(let k=0;k<(i?4:6);k++){
        const y=.23+k*.318
        w.fixture(l,r,y,y+.048,b,f,pearl)
        for(let j=0;j<8;j++){
          const d=b+.04+(f-b-.06)*j/8
          for(const u of [l+.048,r-.204])
            w.fixture(u,u+.148,y+.05,y+.208+.039*((j+k)%3),d,d+.174,goods[(j+3*k+i)%6])
        }
      }
    }else{
      w.fixture(l,r,0,.84,b,f,i===2?slate:oak)
      w.fixture(l-.015,r+.015,.84,.92,b-.016,f+.016,cream)
      if(i===2||i===4)w.fixture(l+.12,l+.54,.93,1.31,f-.38,f-.221,shadow)
    }
  }
  for(let j=0;j<5;j++){
    const u=23.01+j*.97
    w.fixture(u,u+.944,.1,2.34,back,back+.19,frame)
    w.surface(u+.06,u+.87,.28,2.23,glass[0],back+.2,22,1.87)
    for(let k=0;k<5;k++)w.surface(u+.06,u+.88,.4+k*.371,.43+k*.371,silver,back+.21,6)
  }
  // Bottle facings, door gaskets, and pull handles inside the refrigerated cases.
  for(let i=0;i<5;i++){
    const u=23.01+i*.97
    w.fixture(u+.799,u+.838,.82,1.65,back+.218,back+.266,silver)
    for(let j=0;j<5;j++)for(let k=0;k<6;k++){
      const x=u+.10+k*.113,y=.44+j*.371
      const tone=goods[(2*i+3*j+Math.floor(k/2))%goods.length]
      w.surface(x,x+.088,y,y+.199,tone,back+.218,6)
      w.surface(x+.018,x+.072,y+.199,y+.239,cream,back+.218,6)
      w.surface(x+.004,x+.084,y+.05,y+.104,pearl,back+.222,6)
    }
  }
  for(let j=0;j<3;j++){
    const l=31.12+j*1.19
    w.fixture(l,l+1.138,1.56,2.38,back+.046,back+.12,shadow)
    w.surface(l+.047,l+1.091,1.61,2.33,cream,back+.134,6)
    for(const [y,h,tint] of [[1.78,.068,goods[1]],[1.848,.08,oak],[1.928,.031,goods[2]],[1.959,.041,goods[0]],[2,.09,goods[1]]] as const)
      w.surface(l+.29,l+.83,y,y+h,tint,back+.144,6)
    w.surface(l+.137,l+1.003,1.68,1.715,shadow,back+.149,6)
  }
  for(let i=0;i<5;i++){
    const u=33.63+i*.164
    w.fixture(u,u+.126,.93,1.13,-6.14,-6.01,cream)
    w.fixture(u-.01,u+.136,1.13,1.155,-6.15,-6,shadow)
    w.fixture(u+.046,u+.071,1.155,1.24,-6.07,-6.05,goods[0])
  }
  for(let i=0;i<18;i++)w.surface(31.49+i*.18,31.51+i*.18,.07,.84,shadow,-5.632,6)
  w.surface(28.13,34.81,0,3.07,new Color('#554940'),back+.03,20)
  w.signFace(anamSign('tigerMoms',offset),2.55,.43,29.63,2.12,back+.06)
}

export function tigerPlazaMesh(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,ring:Ring){
  const offset=geo.data.storefronts?.length??0
  const wall=(b:GeometryBatch)=>new Wall(b,at(0,0,0),at(span,0,0),tigerOut,roof)
  const w=wall(batch),g=wall(glazing)
  const polygon:Vector2[]=[]
  for(let i=0;i<ring.length;i+=2)polygon.push(new Vector2(ring[i],ring[i+1]))
  const vertex=(i:number,h:number):Vertex=>[polygon[i].x,base+h,polygon[i].y]
  const orientation=Math.sign(ShapeUtils.area(polygon))
  for(const [a,b,c] of ShapeUtils.triangulateShape(polygon,[])){
    batch.tri(vertex(a,roof),vertex(b,roof),vertex(c,roof),slate,[0,1,0],20)
  }
  for(let i=1;i<polygon.length;i++){
    const k=(i+1)%polygon.length,a=polygon[i],b=polygon[k],s=a.distanceTo(b)
    const side=new Wall(batch,vertex(i,0),vertex(k,0),[orientation*(b.y-a.y)/s,0,orientation*(a.x-b.x)/s],roof)
    side.surface(0,s,-3,.1,slate,0,20)
    curtain(side,0,s,[.1,2.72,4.14,5.63,7.23,8.52,9.88,11.34,12.76,roof],Math.max(1,Math.round(s/1.54)))
  }
  // A two-storey cut in the curtain wall, with the upper gallery open to the street.
  w.surface(0,21.91,-2.42,.65,slate,-.047,20)
  curtain(w,0,14.25,[.06,2.71,4.14],10)
  curtain(w,15.89,21.9,[.06,2.71,4.14],4)
  curtain(w,0,8.76,[4.14,5.66,7.23],6)
  curtain(w,0,span,[7.23,8.52,9.88,11.34],24)
  // Pale vertical blinds behind the south end and dark narrow sash panels above the gallery.
  for(let i=0;i<6;i++){
    const l=i*1.46
    for(const [y,h] of [[.06,2.71],[2.71,4.14],[4.14,5.66],[5.66,7.23]]){
      w.surface(l+.28,l+.73,y+.052,h-.012,glass[1],.015,22,1.67)
      w.surface(l+.73,l+.806,y+.052,h-.012,frame,.016,22,1.67)
    }
  }
  for(let i=0;i<24;i++){
    const l=i*span/24
    if(i%5!==2)w.surface(l+.25,l+.558,8.61,9.81,shadow,.019,22,1.67)
    if(i%3!==0)w.surface(l+.96,l+1.02,8.61,9.81,frame,.021,6)
  }
  curtain(w,18.4,span,[11.34,12.76,roof],12)
  w.fixture(0,span,roof-.16,roof,-.35,.072,silver)
  w.fixture(0,18.4,13.54,roof-.1,-1.1,.04,glass[2])
  w.signFace(anamSign('tigerRoof',offset),5.48,.58,5.39,13.76,.104)
  for(let i=0;i<15;i++)w.deck(i*1.23,i*1.23+.025,13.53,-1.1,0,frame,6,[0,-1,0])
  w.deck(0,18.4,11.34,-2.1,0,pearl,20)
  for(let i=0;i<6;i++){
    const u=.98+i*3.12
    tube(batch,at(u,-.41,13.23),at(u+1.39,-1.31,11.34),.052,silver)
  }
  curtain(w,5.0,18.4,[11.35,12.71,13.97],9,-1.91)
  for(let u=.98;u<18;u+=3.12)tube(batch,at(u,-.41,11.31),at(u,-.41,13.68),.15,pearl)
  const gold=new Color('#bd7921')
  for(let i=0;i<12;i++){
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12
    tube(batch,at(1.15,-.85,12.22-.86*Math.cos(a)),at(1.15,-.85,12.22-.86*Math.cos(b)),.86*Math.sin(a),gold,.86*Math.sin(b),18)
  }
  w.side(8.76,4.14,7.23,-3.42,0,1,glass[0],22,2.9)
  w.deck(8.76,21.9,4.14,-3.43,0,tile,20)
  w.deck(8.76,span,7.22,-3.43,0,pearl,20,[0,-1,0])
  for(let u=8.79;u<span;u+=.19)w.deck(u,u+.012,7.207,-3.37,0,slate,6,[0,-1,0])
  curtain(w,8.76,16.24,[4.14,6.54,7.22],5,-3.41)
  curtain(w,17.46,21.9,[4.14,6.54,7.22],3,-3.41)
  w.signFace(anamSign('tigerEdiya',offset),3.15,.45,16.77,6.83,-3.32)
  w.side(21.9,0,4.14,front,0,1,glass[0],22,3.12)
  w.fixture(21.91,span,3.13,4.33,front-.34,front,pearl)
  tigerCafe(batch,w,g,geo,offset)
  w.surface(21.91,span,6.92,7.22,pearl,front,20)
  w.side(span-.025,0,7.22,front,0,-1,silver,20)
  w.side(34.87,0,3.13,front,0,1,pearl,20)
  for(const u of tigerPiers)tube(batch,at(u,-.34,u<22?4.14:0),at(u,-.34,7.23),.21,pearl,.21,16)
  for(const h of [4.27,4.48,4.69,4.9,5.13]){
    tube(batch,at(8.76,-.077,h),at(21.9,-.077,h),h>5?.044:.019,silver)
    tube(batch,at(21.9,-.077,h),at(21.9,front,h),.025,silver)
  }
  for(let i=0;i<=10;i++){
    const u=8.76+1.314*i
    tube(batch,at(u,-.077,4.14),at(u,-.077,5.15),.026,silver)
  }
  shops(w,g,offset)
  patio(batch,w,geo)
  w.deck(21.9,span,0,front,0,tile,20)
  const edge=(u:number):Vertex=>{
    const [x,z]=point(u,tigerApronDepth)
    return [x,geo.meshHeight(x,z)+.175,z]
  }
  for(let i=0;i<18;i++){
    const a=21.9+(span-21.9)*i/18,b=21.9+(span-21.9)*(i+1)/18
    batch.quad(at(a,0,0),at(b,0,0),edge(b),edge(a),i%3?tile:pearl,[0,1,0],45,0,b-a,tigerApronDepth)
  }
}

function patio(batch:GeometryBatch,w:Wall,geo:Geography){
  const level=(u:number,d:number)=>geo.meshHeight(...point(u,d))-base
  const top=(u:number,d:number):Vertex=>at(u,d,level(u,d)+.225)
  const road=(u:number,d:number):Vertex=>at(u,d,level(u,d)+.126)
  const up:[number,number,number]=[0,1,0]
  for(let i=0;i<57;i++){
    const a=-.25+i*.74,b=a+.74
    batch.quad(road(a,0),road(b,0),road(b,8.6),road(a,8.6),slate,up,47)
    if(i>=30)continue
    const c=Math.min(b,21.9)
    for(let j=0;j<5;j++){
      const d=j*.64
      batch.quad(top(a,d),top(c,d),top(c,d+.64),top(a,d+.64),(i+j)%4?tile:pearl,up,20)
    }
    batch.quad(top(a,3.2),top(c,3.2),road(c,3.2),road(a,3.2),slate,tigerOut,6)
  }
  for(const u of [21.9,span]){
    const end=edgeHeight(u)
    batch.quad(at(u,0,0),at(u,tigerApronDepth,end),at(u,tigerApronDepth,-1.83),at(u,0,-1.83),slate,tigerOut,20)
  }
  function edgeHeight(u:number){return level(u,tigerApronDepth)+.175}
  for(const [i,u] of tigerTables.entries()){
    const d=tigerTableDepth,y=level(u,d)+.225
    tube(batch,at(u,d,y),at(u,d,y+2.49),.033,frame)
    tube(batch,at(u,d,y+.728),at(u,d,y+.785),.414,oak,.414,18)
    plazaDisk(batch,u,d,y+.785,.414,oak,18)
    tube(batch,at(u,d,y),at(u,d,y+.067),.226,shadow)
    plazaDisk(batch,u,d,y+.067,.226,shadow)
    const edge=(j:number,r:number,h:number)=>at(u+r*Math.cos(j*Math.PI/4+i),d+r*Math.sin(j*Math.PI/4+i),y+h)
    for(let j=0;j<8;j++){
      const a=edge(j,1.26,2.04),b=edge(j+1,1.26,2.04)
      batch.tri(at(u,d,y+2.48),a,b,j%2?pearl:cream,up,20)
      batch.quad(a,b,edge(j+1,1.26,1.951),edge(j,1.26,1.951),pearl,tigerOut,6)
      tube(batch,at(u,d,y+2.44),a,.013,silver,.013,5)
    }
    for(const sign of [-1,1]){
      const c=u+sign*.791
      w.fixture(c-.21,c+.21,y+.411,y+.46,d-.23,d+.23,oak)
      const x=c+sign*.199
      w.fixture(x-.03,x+.03,y+.632,y+.882,d-.216,d+.216,oak)
      for(const side of [-1,1])for(const offset of [-.186,.186]){
        const h=side===sign?.895:.415
        tube(batch,at(c+side*.193,d+offset,y-.09),at(c+side*.193,d+offset,y+h),.016,frame,.016,6)
      }
    }
  }
}
