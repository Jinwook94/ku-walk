import {ExtrudeGeometry,Mesh,Shape} from 'three'
import type {RowKit} from './ku-anam138'
import {width,depth,core,mid,base as y,mala,fixtures35} from './chamsari-ediya-layout'
import {stone} from './chamsari-stone'

const ivory='#f3f0e8',ink='#1c2127',navy='#213b60'
function pane(k:RowKit,x:number,b:number,w:number,h:number,count:number){
  const {box,slate,silver}=k
  box(slate,x,-.04,b,w+.124,.096,h+.132)
  k.surface(x,-.097,b,w,h,c=>{
    k.gradient(c,w,h,'#26414e','#8399a0')
    for(let i=0;i<count;i++){
      const t=w/count
      c.fillStyle=i%2?'#c2d3cc39':'#0f203555';c.fillRect(i*t,0,t,h)
      if(i===0||i===count-1)for(let j=.012;j<t;j+=.049){
        c.fillStyle='#d5dcd240';c.fillRect(i*t+j,0,.025,h)
      }
      c.fillStyle='#c3d1d220';c.beginPath();c.moveTo(i*t,.34*h);c.lineTo((i+1)*t,.12*h)
      c.lineTo((i+1)*t,.492*h);c.lineTo(i*t,.74*h);c.fill()
    }
  },1,1,143)
  for(let j=0;j<=count;j++)box(silver,x-w/2+j*w/count,-.122,b,.043,.059,h+.045)
  box(silver,x,-.14,b-h/2-.028,w+.117,.178,.053)
}
function brick(k:RowKit,w:number,h:number){
  k.surface(w/2,-.012,y+h/2-.102,w,h,c=>{
    k.gradient(c,w,h,'#a59889','#817469')
    const shades=['#6c4540','#74534c','#603937','#6b4842','#623f39']
    for(let j=0;j<h/.084;j++)for(let i=-(j%2)*.113;i<w;i+=.226){
      c.fillStyle=shades[Math.floor(k.random()*shades.length)];c.fillRect(i,j*.084,.217,.077)
    }
  },1,1,104)
}
function upper(k:RowKit,left:RowKit,right:RowKit,rear:RowKit){
  const {box,round,dark,grey,slate,silver}=k
  const bottom=y+6.59,top=y+12.9,offset=2.545
  // A stepped-back north wall and a taller stair head on the south.
  const shape=new Shape()
  shape.moveTo(.019,bottom);shape.lineTo(width,bottom);shape.lineTo(width,top)
  shape.lineTo(offset,top);shape.lineTo(offset,top-2.93);shape.lineTo(.019,top-2.93);shape.closePath()
  const body=new Mesh(new ExtrudeGeometry(shape,{depth,bevelEnabled:false}),k.wall)
  body.position.z=-depth;k.g.add(body);k.resources.push(body.geometry)
  stone(k,.02,width,bottom,top-2.93)
  stone(k,offset,width,top-2.93,top)
  box(dark,(width+offset)/2,depth/2,top+.045,width-offset+.154,depth+.116,.09)
  box(grey,offset/2,depth/2,top-2.902,offset+.143,depth+.124,.098)
  for(let j=0;j<2;j++){
    const b=bottom+1.591+j*2.949
    pane(k,3.493+j*.126,b,1.853-j*.196,1.573-j*.154,3)
    pane(k,5.871,b,1.959,1.573-j*.154,3)
    pane(right,4.013,b,1.21,1.398,2)
    pane(rear,3.268,b,2.034,1.427,3)
  }
  brick(left,depth,6.713);brick(right,depth,6.719);brick(rear,width,6.72)
  stone(right,0,depth,bottom,top)
  stone(rear,0,width,bottom,top-2.93)
  stone(rear,0,width-offset,top-2.93,top)
  pane(left,4.691,mala+1.599,1.821,1.431,2)
  pane(right,4.042,mala+1.566,1.007,1.557,1)
  pane(right,4.563,y+1.554,.776,.831,1)
  pane(rear,1.671,mala+1.614,1.074,1.311,2)
  box(k.tile,.103,depth/2,bottom+1.572,.148,depth,3.133)
  for(let j=0;j<9;j++){
    const d=.496+j*.967
    box(j%2?slate:grey,.015,d,bottom+1.394,.084,.927,2.681)
    box(grey,-.049,d-.47,bottom+1.409,.064,.041,2.703)
  }
  for(let i=0;i<29;i++)box(silver,-.134,.15+i*.299,bottom+.513,.035,.033,1.028)
  box(grey,-.138,depth/2,bottom+1.057,.092,depth,.068)
  box(k.wall,8.535,1.788,top+.523,2.59,3.577,1.047)
  box(slate,8.535,1.788,top+1.094,2.745,3.72,.133)
  stone(k,core,8.012,y+2.882,bottom)
  stone(k,8.872,width,y+2.882,bottom)
  box(dark,8.442,.109,y+8.076,.98,.133,10.768)
  const sill=y+3.33,pitch=1.447
  box(grey,8.445,-.094,sill-.023,.929,.601,.103)
  for(let i=0;i<7;i++){
    const h=sill+(i+.5)*pitch
    const panel=k.surface(8.443,-.018,h,1.355,pitch,c=>{
      const g=c.createLinearGradient(0,0,1.355,0)
      for(const [p,t] of [[0,'#0f242e'],[.27,'#274657'],[.56,'#6195a4'],[.79,'#97bac4'],[1,'#334853']] as const)g.addColorStop(p,t)
      c.fillStyle=g;c.fillRect(0,0,1.357,pitch)
      c.fillStyle='#16212941'
      for(let j=0;j<6;j++)c.fillRect(.041+j*.22,.548-i*.014,.179,.506)
      c.fillStyle='#e5f4fd36';c.fillRect(.948,0,.019,pitch)
    },1,24,142)
    const vertices=panel.geometry.getAttribute('position')
    for(let j=0;j<vertices.count;j++){
      const a=vertices.getX(j)*Math.PI/1.355
      vertices.setXYZ(j,.43*Math.sin(a),vertices.getY(j),.43*Math.cos(a))
    }
    round(dark,8.443,-.018,h+pitch/2,.445,.061)
  }
  for(const u of [8.008,8.878])box(slate,u,-.047,y+8.056,.057,.117,10.63)
  for(const [a,b] of [[3.618,y+4.916],[6.06,y+2.544]]){
    right.box(right.slate,a,-.276,b,.716,.491,.631)
    for(let i=0;i<11;i++)right.box(right.grey,a,-.541,b-.244+i*.049,.632,.062,.02)
  }
  right.round(right.silver,6.564,-.141,y+6.327,.091,12.739)
  for(let j=0;j<9;j++)right.box(right.grey,6.562,-.088,y+.46+j*1.47,.256,.197,.042)
}
function ediya(k:RowKit,left:RowKit){
  const {box,dark,silver,lettering:text}=k
  const blue=k.paint('#223957'),shade=k.paint('#4e5052')
  box(blue,core/2,-.174,y+2.921,core,.536,1.081)
  box(blue,3.545,-.469,y+2.966,5.917,.171,.985)
  for(const h of [2.482,3.447])box(silver,3.543,-.548,y+h,5.965,.072,.055)
  k.surface(3.545,-.562,y+2.959,5.859,.917,c=>{
    k.gradient(c,5.866,.921,'#334e70','#192b42')
    c.fillStyle='#a4adb5';c.fillRect(.174,.384,5.528,.184)
    for(const [i,t] of [ivory,navy,ivory].entries()){
      c.fillStyle=t;c.beginPath();c.arc(.621,.459,.321-i*.074,0,Math.PI*2);c.fill()
    }
    text(c,'E',.62,.461,.232,.238,navy)
    for(const [i,t] of [ink,ivory].entries()){
      text(c,'EDIYA COFFEE',3.311-i*.038,.497-i*.054,.489,4.478,t)
    }
    text(c,'이디야커피',.628,.832,.065,.588,ivory)
    text(c,'고대점',5.148,.796,.084,.432,ivory)
    for(let i=0;i<140;i++){
      c.fillStyle='#080e210f';c.fillRect(k.random()*5.84,0,.009,k.random()*.363)
    }
  })
  const w=5.886
  for(let i=0;i<16;i++)box(shade,3.518,-.213-i*.07,y+2.464-i*.018,w,.074,.036)
  box(shade,3.518,-1.295,y+2.098,w,.06,.177)
  k.surface(3.518,-1.331,y+2.098,w,.172,c=>{
    k.gradient(c,w,.18,'#37383c','#646367')
    text(c,'이디야커피',.445,.085,.103,.764,ivory);text(c,'EDIYA COFFEE',5.278,.087,.104,1.112,ivory)
  })
  box(blue,.473,-.58,y+2.913,.17,1.065,1.431)
  const sideLogo=(c:CanvasRenderingContext2D)=>{
    k.gradient(c,1.03,1.4,'#314f83','#183465')
    c.translate(.521,.688);c.rotate(Math.PI/2)
    text(c,'EDIYA',0,-.163,.303,1.261,ivory)
    text(c,'COFFEE',0,.165,.199,1.14,ivory)
  }
  left.surface(depth+.585,.38,y+2.913,1.03,1.397,sideLogo)
  k.surface(.566,-.585,y+2.913,1.03,1.397,sideLogo).rotation.y=Math.PI/2
  for(const [i,[u,d,w,l]] of fixtures35.entries()){
    if(i===1){
      box(dark,u,d,y+.222,w,l,.534)
      k.round(k.wood,u,d,y+.854,.029,.911)
      for(let j=0;j<36;j++){
        const t=j*2.398
        box(j%3?k.green:k.leaf,u+.192*Math.cos(t),d+.179*Math.sin(t),y+1.043+k.random()*.729,.209,.147,.058,t)
      }
      continue
    }
    box(dark,u,d,y+.921,w,l,1.943)
    k.surface(u,d-l/2-.012,y+.921,w-.034,1.899,c=>{
      if(!i){
        k.gradient(c,.78,1.91,'#fffdf4','#dbd3c9')
        text(c,'EDIYA COFFEE',.384,.1,.078,.691,ink)
        for(let a=0;a<4;a++)for(let b=0;b<8;b++){
          const x=.064+a*.175,v=.196+b*.208
          c.fillStyle=['#905636','#b5744c','#aac37d','#d6a963'][(a+b)%4];c.fillRect(x,v,.103,.131)
          c.fillStyle=ink;c.fillRect(x-.014,v+.151,.131,.011)
        }
      }else{
        k.gradient(c,.67,1.91,'#114236','#e7704d')
        text(c,'디카페인 커피',.317,.287,.107,.608,ivory)
        c.fillStyle='#703020';c.fillRect(.146,.816,.372,.604)
        c.fillStyle='#e7d7bd';c.fillRect(.138,.791,.389,.072)
      }
    })
  }
  for(const [i,u] of [1.541,2.209,4.665,5.306].entries()){
    k.surface(u,.042,y+1.437,.522,.763,c=>{
      k.gradient(c,.53,.77,['#dba774','#b1cba9','#efcdb5','#a78faa'][i],ivory)
      text(c,i%2?'NEW':'EDIYA',.262,.111,.095,.431,navy)
      c.fillStyle=['#613b26','#96a560','#db9139','#b47274'][i];c.fillRect(.14,.241,.242,.413)
      c.fillStyle=ivory;c.fillRect(.122,.234,.276,.044)
    })
  }
}
function restaurant(k:RowKit,left:RowKit){
  const {box,dark,slate,silver,lettering:text}=k
  const red=k.paint('#97382c')
  box(slate,.891,.068,mala+1.62,1.782,.198,3.24)
  box(slate,6.521,.068,mala+1.62,.319,.198,3.24)
  box(dark,4.074,.056,mala+.271,4.59,.117,.542)
  box(slate,core/2,.024,mala+2.829,core,.17,.951)
  for(const [x,w,h,b] of [[.88,1.762,3.21,mala+1.601],[4.213,4.934,.947,mala+2.829]]){
    k.surface(x,-.047-(w>3?.021:0),b,w,h,c=>{
      k.gradient(c,w,h,'#62646a','#919599')
      for(let i=0;i<w*173;i++){
        c.fillStyle=i%3?'#3534360e':'#bbbaba15';c.fillRect(k.random()*w,0,.016,k.random()*h*.713)
      }
    },1,1,118)
  }
  for(let i=0;i<7;i++){
    const x=5.721+i*.098,a=i%2?1.409:-1.409
    k.f.box(k.glass,x,mala+1.456,.238,.631,1.824,.023,a)
    for(const b of [.572,2.342])k.f.box(dark,x,mala+b,.238,.658,.045,.051,a)
    box(dark,x,-.562,mala+1.456,.037,.041,1.814)
  }
  for(let i=0;i<3;i++){
    box(k.wall,2.442+i*1.288,.113,mala+2.187,1.277,.04,.331)
    box(silver,2.442+i*1.288,.106,mala+2.026,1.277,.06,.024)
  }
  box(dark,4.066,-.107,mala+.541,4.682,.274,.054)
  box(red,3.334,-.151,mala+2.808,6.409,.234,.151)
  k.surface(3.314,-.279,mala+2.893,6.321,.755,c=>{
    c.fillStyle='#ab472d';c.fillRect(.004,.371,6.31,.146)
    for(let i=0;i<3;i++){
      c.fillStyle=['#d4a15a','#a73221','#ddd0a4'][i];c.beginPath();c.arc(.679,.394,.351-i*.067,0,2*Math.PI);c.fill()
    }
    text(c,'麵',.681,.402,.314,.388,'#953123')
    text(c,'신룽푸',1.884,.397,.486,1.564,'#1e221f')
    for(const [i,t] of [...'마라탕'].entries()){
      const x=2.902+i*.558
      c.fillStyle='#a3312d';c.beginPath();c.arc(x,.401,.291,0,Math.PI*2);c.fill()
      text(c,t,x,.399,.286,.446,'#f2daa3')
    }
    c.fillStyle='#dda15c';c.fillRect(4.361,.137,1.612,.558)
    text(c,'鑫龍福 麻辣燙',5.169,.295,.179,1.518,ink)
    text(c,'고대점  02-6404-2014',5.169,.562,.122,1.524,'#81321f')
  },.998)
  box(silver,.329,-.732,mala+1.582,.132,1.299,2.543)
  const blade=(c:CanvasRenderingContext2D)=>{
    k.gradient(c,1.25,2.47,ivory,'#d5d0c7')
    text(c,'신룽푸',.627,.239,.232,.972,ink)
    for(const [i,t] of [...'마라탕'].entries())text(c,t,.621,.731+.536*i,.45,.59,ink)
    c.fillStyle='#942620';c.fillRect(0,2.096,1.25,.386)
    text(c,'2F  고대점',.616,2.297,.162,.98,ivory)
  }
  left.surface(depth+.728,.251,mala+1.582,1.241,2.467,blade)
  k.surface(.404,-.728,mala+1.582,1.241,2.467,blade).rotation.y=Math.PI/2
}
function makerSign(k:RowKit){
  const {box,lettering:text}=k
  box(k.silver,mid,-.233,y+2.796,width-core,.364,.945)
  k.surface(mid,-.425,y+2.796,width-core-.067,.889,c=>{
    k.gradient(c,3.09,.89,'#f4f2f1','#dbd9d8')
    c.fillStyle='#922f29'
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5
      c.fillRect(.368+.198*Math.cos(a)-.054,.392+.198*Math.sin(a)-.053,.11,.106)
    }
    c.beginPath();c.arc(.368,.392,.213,0,2*Math.PI);c.fill()
    c.fillStyle='#f5f2e9';c.beginPath();c.arc(.368,.387,.132,0,2*Math.PI);c.fill()
    c.fillRect(.314,.429,.113,.168);c.fillStyle='#922f29';c.fillRect(.289,.642,.166,.024)
    text(c,'메이커그라운드',1.816,.359,.331,2.152,ink)
    text(c,'3D 프린터 · 메이커교육 · 제작공간',1.822,.668,.116,2.133,ink)
  })
  box(k.dark,mid,.056,y+2.214,2.237,.153,.208)
  k.surface(mid,-.027,y+2.214,2.176,.193,c=>{
    k.gradient(c,2.18,.193,'#272628','#121519');text(c,'TEN     빌딩',1.094,.097,.128,.962,ivory)
  })
  k.surface(width-.242,-.016,y+1.106,.443,2.134,c=>{
    k.gradient(c,.45,2.14,'#e9dfd3','#b66749')
    for(const [i,t] of [...'신룽푸 마라탕'].entries())text(c,t,.222,.167+i*.297,.221,.386,ink)
  })
}
export function front35(k:RowKit,left:RowKit,right:RowKit,rear:RowKit){
  upper(k,left,right,rear);ediya(k,left);restaurant(k,left);makerSign(k)
}
