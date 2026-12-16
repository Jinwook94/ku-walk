import {ExtrudeGeometry,Mesh,Shape} from 'three'
import type {RowKit} from './ku-anam138'
import {stone} from './chamsari-stone'
import {width,depth,core,mid,burger as y,chicken,lobby,fixtures37} from './chamsari-frank-layout'

const cream='#fff5df',ink='#191b28',green='#12412e'
function windows(k:RowKit,x:number,b:number,w:number,h:number,count:number,clear=false){
  const {box,dark,grey}=k
  box(clear?k.glass:dark,x,-.051,b,w,.058,h)
  k.surface(x,-.088,b,w,h,c=>{
    k.gradient(c,w,h,clear?'#203239':'#36565f',clear?'#131922':'#71939e')
    for(let i=0;i<count;i++){
      const u=i*w/count,l=w/count
      c.fillStyle=i%2?'#d5e1cd24':'#12232d43';c.fillRect(u,0,l,h)
      c.fillStyle='#c7d2dd26';c.beginPath();c.moveTo(u,.34*h);c.lineTo(u+l,.138*h)
      c.lineTo(u+l,h*.539);c.lineTo(u,.703*h);c.fill()
      if(!clear&&i>0&&i<count-1)for(let t=.04;t<l;t+=.052){
        c.fillStyle='#aec5c731';c.fillRect(u+t,.021,.024,h)
      }
    }
  },clear?.45:1,1,127)
  for(let i=0;i<=count;i++)box(dark,x-w/2+i*w/count,-.109,b,.054,.08,h)
  for(const s of [-1,1])box(dark,x,-.111,b+s*h/2,w+.072,.103,.077)
  box(grey,x,-.137,b-h/2-.063,w+.139,.189,.068)
}
function upper(k:RowKit,left:RowKit,right:RowKit,back:RowKit){
  const {box,dark,slate,grey,wall}=k
  const from=chicken+3.28,to=chicken+9.864,slope=3.038
  stone(k,0,2.063,chicken-.12,from)
  stone(k,2.063,5.796,chicken-.12,chicken+.385)
  stone(k,2.063,5.796,chicken+2.692,from)
  stone(k,5.796,6.796,chicken-.12,from)
  windows(k,3.929,chicken+1.536,3.724,2.303,3,true)
  k.surface(5.207,-.143,chicken+2.273,.803,.309,c=>{
    k.gradient(c,.81,.31,'#172422','#1c3331')
    k.lettering(c,'OPEN',.401,.161,.161,.727,'#f4edbd')
  })
  // The north face pulls back above the second floor. Extrude the actual
  // section to keep the diagonal edge continuous across both ends.
  const shape=new Shape()
  shape.moveTo(0,from);shape.lineTo(width,from);shape.lineTo(width,to);shape.lineTo(slope,to);shape.closePath()
  const geo=new ExtrudeGeometry(shape,{depth,bevelEnabled:false})
  const body=new Mesh(geo,wall);body.position.z=-depth;k.g.add(body);k.resources.push(geo)
  const len=Math.hypot(slope,to-from),angle=Math.atan2(to-from,slope)
  box(k.paint('#513836'),slope/2-.03,depth/2,(from+to)/2,len,depth+.077,.151,angle)
  for(let i=0;i<24;i++)box(k.tile,slope/2-.085,.094+i*.4,(from+to)/2+.033,len,.024,.045,angle)
  box(dark,(width+slope)/2,depth/2,to+.056,width-slope+.18,depth+.14,.12)
  for(let j=0;j<2;j++){
    const x=1.61+j*1.526
    box(grey,(x+6.72)/2,-.063,from+3.302+j*3.164,6.72-x,.119,.092)
    windows(k,4.213+j*.44,from+1.673+j*3.158,3.457-j*.574,2.134-j*.618,4)
  }
  stone(k,8.641,width,chicken-.09,to+.97)
  stone(k,6.697,8.649,to-.215,to+.973)
  for(let i=0;i<4;i++){
    const b=chicken+1.342+i*2.791
    windows(k,7.728,b,1.803,2.738,1)
    box(dark,7.724,-.147,b+.956,1.843,.09,.067)
    box(grey,7.728,-.18,b+1.215,.057,.066,.488)
  }
  for(const s of [-1,1])box(dark,7.856+s*.759,-.168,to+.723,1.688,.139,.102,-s*.327)
  box(wall,7.89,1.974,to+.486,2.685,3.915,.976)
  for(const s of [-1,1])box(slate,7.884+s*.681,1.91,to+1.162,1.571,4.118,.127,-s*.316)
  stone(left,0,depth,y-.066,chicken-.081,true)
  stone(left,0,depth,chicken-.081,from)
  windows(left,5.189,chicken+1.64,1.329,1.54,2)
  stone(right,0,depth,lobby-.12,to)
  stone(back,0,width,lobby-.13,from)
  for(let i=0;i<3;i++){
    windows(back,3.041,chicken+1.466+3.228*i,2.449,1.362,3)
    windows(right,5.936,chicken+1.534+3.221*i,1.393,1.391,2)
  }
  // Dormer and balcony visible above the parking bay.
  box(k.tile,1.676,5.423,from+4.278,2.818,5.721,3.006)
  box(slate,1.724,5.417,from+5.832,3.209,5.948,.147)
  box(k.glass,.246,5.411,from+4.318,.067,5.328,2.444)
  for(let i=0;i<=6;i++)box(grey,.199,2.763+i*.882,from+4.306,.116,.051,2.539)
  box(slate,.44,5.389,from+2.943,1.266,5.654,.146)
  box(grey,-.139,5.386,from+3.936,.072,5.627,.064)
  for(let i=0;i<33;i++)box(grey,-.139,2.619+i*.173,from+3.427,.039,.031,.991)
}
function burgerIcon(c:CanvasRenderingContext2D,x:number,b:number,r:number){
  c.save();c.translate(x,b);c.scale(r,r)
  c.fillStyle='#8fb873';c.beginPath();c.arc(0,-.08,.935,Math.PI,2*Math.PI);c.fill()
  for(const s of [-1,0,1]){
    c.fillStyle=green;c.beginPath();c.arc(s*.346,-.478-.089*(1-Math.abs(s)),.067,0,2*Math.PI);c.fill()
  }
  c.fillStyle=cream;c.fillRect(-.981,-.086,1.962,.367)
  c.fillStyle=green;c.fillRect(-.981,.325,1.962,.219)
  c.fillStyle='#a2ca73';c.fillRect(-.861,.63,1.722,.216)
  c.restore()
}
function frank(k:RowKit,left:RowKit){
  const {box,slate,dark,green:forest,grey,lettering:text}=k
  box(slate,core/2,-.239,y+2.802,core,.506,.933)
  k.surface(core/2,-.499,y+2.802,core,.918,c=>{
    k.gradient(c,core,.918,'#464750','#262933')
    for(const [x,label] of [[2.387,'FRANK'],[4.903,'BURGER']] as const){
      text(c,label,x+.019,.581,.454,2.064,'#090916')
      text(c,label,x,.548,.454,2.064,cream)
    }
    burgerIcon(c,3.554,.488,.384)
    text(c,'프랭크',3.554,.536,.101,.616,green)
    text(c,'고대안암점  02-928-6289',5.473,.097,.092,1.488,cream)
    text(c,'가맹문의 1544-7253',5.536,.206,.075,1.157,cream)
  })
  left.box(left.slate,depth+.238,.164,y+2.804,.493,.484,.937)
  box(forest,.178,-.643,y+2.865,.136,.743,.724)
  left.surface(depth+.642,.101,y+2.865,.688,.707,c=>{
    left.gradient(c,.688,.707,'#144529','#0d2b22')
    text(c,'FRANK',.342,.28,.129,.62,cream)
    text(c,'BURGER',.342,.439,.119,.62,cream)
  })
  box(forest,3.232,-.144,y+2.27,6.261,.311,.238)
  k.surface(3.219,-.306,y+2.27,6.208,.23,c=>{
    k.gradient(c,6.208,.23,green,'#132523')
    text(c,'www.frankburger.co.kr',1.557,.131,.086,1.394,cream)
    text(c,'가맹문의 1544-7253',5.26,.12,.089,1.384,cream)
  })
  for(const [x,w] of [[.663,1.124],[5.164,.677],[6.203,.594],[1.526,.662]]){
    const offset=x===1.526?-.684:-.072
    k.surface(x,offset,y+1.116,w,1.964,c=>{
      k.gradient(c,w,1.966,x===5.164?'#eee5ce':'#205538',x===6.203?'#668840':'#174427')
      if(x<1){
        text(c,'FRANK',w/2,.284,.271,w-.04,cream)
        text(c,'LUNCH',w/2,.567,.271,w-.04,cream)
      }else text(c,'FRANK BURGER',w/2,.176,.089,w-.069,x===5.164?ink:cream)
      for(let i=0;i<(x<1?1:4);i++){
        const b=x<1?1.244:.477+i*.379
        for(const [j,color] of ['#e3a452','#855037','#e7bf3e','#7cac43','#cf8938'].entries()){
          c.fillStyle=color
          c.beginPath();c.ellipse(w/2,b+(j-2)*w*.081,w*.388,w*.072,0,0,2*Math.PI);c.fill()
        }
      }
    }).scale.y=x===1.526?.765:1
  }
  const [x,d]=fixtures37[0]
  box(k.ivory,x,d,y+.279,.441,.464,.681)
  k.round(k.wood,x,d,y+.966,.041,.906)
  for(let i=0;i<37;i++)box(i%3?forest:k.leaf,x+(k.random()-.5)*.42,d+(k.random()-.5)*.36,y+1.16+k.random()*.783,.203,.203,.174,k.random()*3)
  box(forest,1.526,-.456,y+1.116,.69,.411,1.524)
  box(dark,1.526,-.456,y+.139,.14,.133,.452)
  box(dark,1.526,-.456,y-.069,.684,.416,.045)
  box(dark,5.263,-.315,y+.404,.411,.265,.928)
  box(grey,5.263,-.464,y+.438,.369,.047,.793)
  k.surface(5.263,-.499,y+.438,.344,.767,c=>{
    k.gradient(c,.345,.768,'#19322c','#27282c')
    for(const [i,t] of ['FRANK','BURGER','OPEN'].entries())text(c,t,.171,.18+i*.181,.075,.313,cream)
  })
}
function arch(k:RowKit){
  const {box,dark,silver,lettering:text}=k
  const radius=1.63,b=lobby+2.631
  const shape=new Shape()
  shape.moveTo(-radius,0);shape.absarc(0,0,radius,Math.PI,0,true);shape.closePath()
  const geometry=new ExtrudeGeometry(shape,{depth:.913,bevelEnabled:false,curveSegments:36})
  const mesh=new Mesh(geometry,k.paint('#86273a'))
  mesh.position.set(mid,b,.039);k.g.add(mesh);k.resources.push(geometry)
  k.surface(mid,-.963,b+radius/2,2*radius,radius,c=>{
    c.save();c.beginPath();c.arc(radius,radius,radius,Math.PI,2*Math.PI);c.clip()
    k.gradient(c,2*radius,radius,'#9d354f','#6f152b')
    c.fillStyle='#f9d1ca33';c.beginPath();c.moveTo(1.363,radius);c.lineTo(2.501,0)
    c.lineTo(2.796,0);c.lineTo(1.691,radius);c.fill()
    for(const [i,t] of [...'노래연습장'].entries()){
      const a=(i-2)*.598
      c.save();c.translate(radius+Math.sin(a)*1.197,radius-Math.cos(a)*1.197);c.rotate(a)
      text(c,t,.032,.029,.524,.61,ink);text(c,t,0,0,.515,.609,'#eddfce');c.restore()
    }
    c.font='900 .351px sans-serif';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'
    c.lineWidth=.128;c.strokeStyle='#e1dbca';c.strokeText('청개구리',radius,1.185,1.58)
    c.lineWidth=.091;c.strokeStyle='#304f8e';c.strokeText('청개구리',radius,1.185,1.58)
    c.fillStyle='#cce2fa';c.fillText('청개구리',radius,1.185,1.58)
    c.restore()
  },.998)
  for(let i=0;i<48;i++){
    const t=Math.PI*(i+.5)/48
    box(i%2?dark:silver,mid+radius*Math.cos(t),-.956,b+radius*Math.sin(t),.108,.095,.049,t+Math.PI/2)
  }
  box(dark,mid,-.506,b,3.342,1.094,.068)
  box(k.ivory,mid,-.242,lobby+2.414,2.132,.323,.345)
  k.surface(mid,-.414,lobby+2.414,2.126,.341,c=>{
    k.gradient(c,2.13,.345,cream,'#dbcdb9')
    text(c,'청개구리',.63,.17,.251,1.165,'#191e38')
    text(c,'노래방',1.637,.17,.247,.816,'#a11f27')
  })
  for(const [u,label] of [[6.559,'청개구리노래방'],[9.062,'안암아줌마치킨']] as const){
    k.surface(u,-.044,lobby+1.084,.394,2.206,c=>{
      k.gradient(c,.395,2.21,u<mid?'#f0cb35':cream,u<mid?'#dfa348':'#cbc6be')
      for(const [i,t] of [...label].entries())text(c,t,.197,.167+i*.306,.249,.34,u<mid?'#ac281a':ink)
    })
  }
  k.surface(9.687,-.02,lobby+1.234,.844,2.368,c=>{
    k.gradient(c,.848,2.373,'#273540','#41434c')
    text(c,'안암아줌마치킨',.419,.222,.119,.797,cream)
    text(c,'크러시',.419,.799,.128,.593,cream)
    c.fillStyle='#b1926e';c.fillRect(.357,1.11,.116,.337);c.fillRect(.262,1.428,.307,.927)
    text(c,'KRUSH',.418,1.829,.091,.306,cream)
  })
  k.surface(9.339,-.058,lobby+2.603,.314,.252,c=>{
    k.gradient(c,.314,.252,'#20233b','#232643');text(c,'37',.157,.129,.164,.283,cream)
  })
}
function chickenSigns(k:RowKit,right:RowKit){
  const {box,silver,lettering:text}=k
  box(silver,3.922,-.26,chicken+2.875,4.469,.284,.867)
  k.surface(3.922,-.409,chicken+2.875,4.439,.854,c=>{
    k.gradient(c,4.44,.86,'#ddddeb','#b9c1d2')
    text(c,'안암',.639,.376,.443,1.142,ink)
    c.fillStyle='#724436';c.beginPath();c.arc(1.453,.356,.194,0,Math.PI*2);c.fill()
    c.fillStyle='#f1c0a1';c.beginPath();c.arc(1.453,.39,.151,0,Math.PI*2);c.fill()
    for(const s of [-1,1]){
      c.fillStyle=ink;c.beginPath();c.arc(1.452+s*.058,.382,.015,0,Math.PI*2);c.fill()
      c.fillStyle='#e99195';c.beginPath();c.arc(1.452+s*.095,.422,.018,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#fcf6f0'
    for(let i=0;i<3;i++){c.beginPath();c.arc(1.36+i*.092,.218,.076,0,Math.PI*2);c.fill()}
    text(c,'◡',1.452,.431,.119,.217,ink)
    text(c,'아줌마치킨',2.993,.358,.431,2.469,ink)
    text(c,'고대점  925-0420',3.411,.708,.145,1.727,ink)
  })
  box(silver,width-.107,-.738,chicken+5.718,.176,1.197,4.459)
  for(const kit of [right,k]){
    const isSide=kit===right
    const x=isSide?-.742:width-.107,d=isSide?.006:-1.347,w=isSide?1.161:.162
    kit.surface(x,d,chicken+5.718,w,4.447,c=>{
      kit.gradient(c,w,4.45,'#e6e4ed','#bcbdd6')
      if(isSide){
        for(const [i,t] of [...'안암아줌마치킨'].entries())text(c,t,w/2,.348+i*.526,.414,.724,ink)
        text(c,'고대점',w/2,3.991,.171,.994,ink)
        text(c,'925-0420',w/2,4.242,.175,1.034,ink)
      }
    },1,1,154)
  }
}
function utilities(k:RowKit){
  const {round,box,grey,dark}=k
  const x=-3.021,d=-.426
  round(grey,x,d,y+4.721,.151,9.651)
  for(const h of [1.612,2.901,3.04,4.33,4.541,6.814,8.064])round(dark,x,d,y+h,.163,.051)
  box(grey,x+.137,d-.123,y+4.247,.266,.264,.768)
  box(dark,x+.103,d-.099,y+6.534,1.871,.085,.096)
  for(let i=0;i<3;i++){
    const v=x-.489+i*.588
    round(k.ivory,v,d-.107,y+6.689,.072,.22)
  }
  for(const [height,end] of [[3.287,1.481],[3.498,2.15],[6.938,8.782],[7.261,9.038]]){
    const z=(t:number)=>height-.316*Math.sin(Math.PI*t)
    for(let j=0;j<9;j++){
      const a=j/9,b=(j+1)/9,w=(end-x)/9,h=z(b)-z(a)
      box(dark,x+(j+.5)*w,d+.083,y+(z(a)+z(b))/2,Math.hypot(w,h)+.012,.019,.021,Math.atan2(h,w))
    }
    box(dark,end,-.137,y+height,.036,.456,.038)
  }
}
export function frankFront(k:RowKit,left:RowKit,right:RowKit,back:RowKit){
  upper(k,left,right,back);frank(k,left);arch(k);chickenSigns(k,right);utilities(k)
}
