import {CatmullRomCurve3,Mesh,TubeGeometry,Vector3,type Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {upper87} from './chamsari-87-front'
import {row87,shop87,point87,base as y,width,depth,bays,lobby,stalls,desk,mast87,speed87} from './chamsari-87-layout'

function lettering(k:RowKit,r:RowKit){
  const {box,silver,slate,lettering:text}=k
  box(silver,10.602,-.214,y+3.869,7.186,.44,.927)
  k.surface(10.602,-.443,y+3.869,7.173,.922,c=>{
    k.gradient(c,7.18,.93,'#799eaa','#afc0be')
    c.fillStyle='#e0d8bc';c.beginPath();c.arc(1.416,.463,.377,0,Math.PI*2);c.fill()
    text(c,'www.carpos.com',.671,.078,.092,1.202,'#ecead4')
    text(c,'carpos',1.776,.467,.321,1.706,'#e8e0c9',true)
    text(c,'대영자동차공업사',5.237,.344,.334,3.244,'#ede2c8')
    text(c,'926-5587',5.995,.693,.206,1.655,'#f6e8ce')
  })
  box(slate,15.84,-.078,y+2.916,2.86,.268,1.117)
  k.surface(15.81,-.226,y+2.916,2.697,1.057,c=>{
    k.gradient(c,2.71,1.06,'#625e5c','#797471')
    text(c,'제 이 드',1.237,.581,.422,2.022,'#262221')
    text(c,'제 이 드',1.199,.532,.422,2.022,'#e0c9a0')
    c.fillStyle='#464c80';c.fillRect(2.142,.521,.524,.411)
    text(c,'안암로',2.404,.608,.069,.46,'#f4f4ea')
    text(c,'87',2.404,.776,.193,.443,'#fff')
  })
  r.box(r.slate,depth/2,.055,y+1.652,depth,.15,3.843)
  r.surface(depth/2,-.039,y+1.646,depth,3.769,c=>{
    r.gradient(c,depth,3.77,'#746c6a','#242832')
    for(let i=0;i<9;i++){
      c.fillStyle='#15151f25';c.fillRect(i*1.072,0,.012,3.77)
      for(let j=0;j<4;j++){
        c.fillStyle='#d3c9bc17';c.fillRect(i*1.072+.042,1.16+j*.318,.901,.264)
      }
    }
    for(let j=0;j<5;j++){
      c.fillStyle='#17171d5e';c.fillRect(0,.78+j*.706,depth,.017)
    }
    for(const [i,t] of ['대','영','카','센','터'].entries()){
      const x=[.838,.838,2.207,3.574,3.574][i],z=[.514,1.342,.917,.514,1.342][i]
      c.font='900 '+(i===2?1.566:.864)+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
      c.lineWidth=.055;c.strokeStyle='#c9bdb8';c.strokeText(t,x,z)
      c.fillStyle=i===2?'#435ea7':'#b26090';c.fillText(t,x,z)
    }
    c.fillStyle='#274376';c.fillRect(.211,2.565,.733,.228)
    text(c,'안암로',.509,2.665,.109,.516,'white')
  },1,1,139)
}
function front(k:RowKit){
  const {box,grey,silver,slate,dark,glass,wall,lettering}=k
  box(slate,width/2,.075,y+3.042,width,.15,1.04)
  box(dark,width/2,-.087,y+3.533,width+.11,.243,.092)
  for(const [x,w] of [[.16,.32],[3.286,.328],[bays,.314],[lobby,.447],[width-.172,.344]]){
    box(slate,x,.111,y+1.413,w,.312,3.116)
    box(grey,x,-.053,y+2.045,w,.036,.176)
    for(const t of [.592,1.294,2.745])box(dark,x,-.057,y+t,w,.019,.014)
  }
  box(grey,1.659,.131,y+1.244,2.931,.131,2.565)
  const stripes=[k.paint('#87a676'),k.paint('#c38965')]
  for(let i=0;i<34;i++)box(i%9===3?stripes[0]:i%9===4?stripes[1]:silver,1.681,.052,y+.04+i*.074,2.861,.046,.068)
  box(dark,1.689,.012,y+1.257,.046,.052,2.511)
  // Two sliding office leaves stack at the left. The separate lobby is closed.
  frontage(k,3.452,5.418,0,y,y+2.493)
  box(glass,4.939,.018,y+1.138,.995,.016,2.239)
  box(silver,5.404,.01,y+1.143,.048,.073,2.279)
  box(silver,5.238,-.042,y+1.072,.033,.045,.558)
  box(silver,5.036,.055,y+2.265,3.184,.089,.064)
  box(glass,5.984,.057,y+2.403,1.171,.022,.216)
  k.surface(4.432,-.018,y+1.147,1.927,2.164,c=>{
    c.fillStyle='#819290bd';c.fillRect(0,0,1.927,2.164)
    lettering(c,'926-5587',.481,.728,.162,.894,'white')
    for(const [i,t] of [...'대영카센타'].entries())lettering(c,t,1.479,.397+i*.336,.294,.408,'#f7eee8')
  },.856)
  frontage(k,lobby+.22,width-.341,0,y,y+2.411)
  for(const x of [15.688,15.884])box(silver,x,-.078,y+1.033,.036,.054,.873)
  box(k.paint('#87c3b8'),15.239,-.01,y+1.473,.427,.037,.559)
  box(slate,10.581,.284,y+1.279,.159,.467,2.56)
  box(grey,10.581,.071,y+2.613,7.181,.187,.229)
  for(let j=0;j<48;j++)box(k.wood,10.172+k.random()*3.863,-.028,y+2.527+k.random()*.135,.025+k.random()*.114,.023,.067*k.random())
}
function workshop(k:RowKit){
  const {box,slate,grey,dark,wall,lamp,ivory,silver}=k
  box(k.tile,width/2,depth/2,y-.244,width,depth,.487)
  box(slate,width/2,-.441,y-.264,width,.883,.287)
  box(dark,width/2,depth/2,y+3.437,width,depth,.224)
  for(const x of [3.28,bays,lobby])box(wall,x,depth/2,y+1.675,.166,depth,3.351)
  box(wall,width/2,depth-.09,y+1.677,width,.18,3.354)
  box(wall,.08,depth/2,y+1.677,.16,depth,3.354)
  box(grey,5.014,5.741,y+1.683,3.436,.169,3.366)
  box(k.wood,desk[0],desk[1],y+.382,desk[2],desk[3],.764)
  box(dark,4.117,3.472,y+1.124,.178,.781,.499)
  box(k.wood,4.883,3.455,y+.323,.432,.48,.581)
  box(slate,4.883,3.753,y+.747,.514,.108,.716)
  box(k.lamp,5.266,3.118,y+3.259,1.418,.313,.056)
  for(const s of [1.622,3.014,4.396]){
    box(grey,3.391,s,y+1.781,.036,1.24,.86)
    box(ivory,3.425,s,y+1.781,.034,1.167,.78)
  }
  box(k.tile,10.552,3.867,y+.012,6.924,7.507,.021)
  for(let j=0;j<6;j++)box(ivory,3.946,2.52,y+.779+j*.032,.41,.275,.029)
  box(slate,10.574,7.767,y+1.676,7.407,.193,3.353)
  for(let i=0;i<3;i++){
    box(k.red,8.434+i*1.872,7.342,y+.511,1.64,.554,1.021)
    for(let j=0;j<5;j++)box(silver,8.434+i*1.872,7.043,y+.164+j*.157,.83,.046,.021)
  }
  for(let i=0;i<4;i++){
    const x=7.806+i*1.555
    box(silver,x,7.638,y+2.184,1.308,.046,1.369)
    k.surface(x,7.608,y+2.184,1.29,1.352,c=>{
      k.gradient(c,1.3,1.36,'#91938f','#e7e5d9')
      k.lettering(c,['carpos','대영자동차공업사','차량 점검','carpos'][i],.644,.143,.114,1.161,'#284c64')
      for(let j=0;j<10;j++){c.fillStyle=j%2?'#82827a':'#b5afa7';c.fillRect(.079,.302+j*.097,1.121,.027)}
    })
  }
  for(let j=0;j<6;j++){
    box(slate,13.942,4.438,y+.146+j*.491,.788,6.809,.057)
    for(let i=0;i<14;i++)box([k.gold,k.red,k.green,ivory][(j+i)%4],13.955,1.364+i*.455,y+.349+j*.491,.308,.207,.346)
  }
  for(const x of stalls){
    for(const s of [-1,1]){
      const u=x+s*.796
      box(dark,u,3.244,y+.068,.643,5.552,.136)
      box(slate,u,3.244,y+.15,.674,5.581,.046)
      k.f.box(slate,u,y+.032,-.036,.921,.044,.674,Math.PI/2,Math.atan2(.277,.878))
      for(let j=0;j<13;j++)box(grey,u,-.365+j*.067,y-.068+j*.021,.634,.022,.014)
    }
    for(const d of [1.25,4.21,6.83])box(lamp,x,d,y+3.267,1.736,.162,.066)
  }
  for(let j=0;j<10;j++)box(grey,15.89,3.617+j*.257,y+.083*j,2.106,.258,.166)
}
function drops(k:RowKit){
  function cable(points:number[][],radius:number){
    const curve=new CatmullRomCurve3(points.map(([u,d,h])=>new Vector3(u,y+h,-d)))
    const tube=new TubeGeometry(curve,26,radius,6,false)
    k.g.add(new Mesh(tube,k.dark))
    k.resources.push(tube)
  }
  for(const shift of [0,.112,.192]){
    cable([[14.23,-3.581,6.65+shift],[15.771,-2.257,6.052+shift],
      [17.51,-.126,6.327+shift],[17.597,.611,6.402+shift],[17.516,3.44,6.173+shift],
      [17.495,8.714,6.056+shift],[17.492,10.7,5.903+shift],[17.392,13.365,5.152+shift]],.019)
  }
  cable([[14.23,-3.585,6.729],[14.658,-3.59,6.212],[14.399,-3.644,5.738],[14.147,-3.639,6.16],[14.23,-3.598,6.68]],.03)
  for(const d of [.739,4.188,8.685]){
    k.box(k.slate,width+.092,d,y+6.227,.287,.041,.052)
    k.box(k.dark,width+.223,d,y+6.227,.047,.049,.681)
  }
}
function roadside(k:RowKit,sign:RowKit){
  const {box,round,grey,dark,silver,ivory}=k
  const g=y-.169
  round(grey,0,0,g+5.616,.151,11.664)
  for(const h of [.12,1.456,2.224,4.853,6.989,7.661,9.042,10.875])round(silver,0,0,g+h,.161,.067)
  for(let j=0;j<3;j++)round(j%2?k.gold:dark,0,0,g+.265+j*.352,.161,.356)
  box(ivory,0,-.162,g+1.989,.181,.059,.393)
  box(dark,0,0,g+9.163,1.78,.096,.124)
  for(const s of [-1,1]){
    round(silver,s*.467,0,g+9.673,.329,.957)
    round(grey,s*.467,0,g+10.158,.356,.086)
    for(const t of [-.152,.152])round(ivory,s*.467+t,0,g+10.322,.045,.288)
  }
  box(silver,0,0,g+11.049,1.966,.094,.091)
  for(const x of [-.835,0,.835])round(ivory,x,0,g+11.173,.065,.212)
  box(k.slate,-1.264,-.064,g+4.819,2.752,.102,.089)
  box(k.gold,-1.467,0,g+4.222,2.341,.092,1.151)
  k.surface(-1.467,-.052,g+4.222,2.324,1.134,c=>{
    k.gradient(c,2.33,1.14,'#faba23','#f7ac10')
    c.fillStyle='#24222b';c.fillRect(.017,.015,2.295,.403)
    k.lettering(c,'노인보호구역',1.162,.225,.278,2.147,'#ffbb22')
    k.lettering(c,'여기부터',1.548,.769,.241,1.279,'#222333')
    c.fillStyle='#294e94';c.beginPath();c.moveTo(.415,.443);c.lineTo(.79,1.061);c.lineTo(.043,1.061);c.fill()
    for(const x of [.346,.49]){
      c.fillStyle='white';c.beginPath();c.arc(x,.749,.042,0,6.29);c.fill()
      c.strokeStyle='white';c.lineWidth=.029;c.beginPath();c.moveTo(x,.79);c.lineTo(x-.044,.899);c.lineTo(x+.012,.981);c.moveTo(x-.044,.899);c.lineTo(x-.091,.972);c.stroke()
    }
  })
  sign.round(sign.grey,0,0,g+1.904,.056,4.114)
  sign.surface(0,-.093,g+3.651,.872,.872,c=>{
    for(const [r,col] of [[.431,'#c62b27'],[.352,'#fffef6']] as const){
      c.fillStyle=col;c.beginPath();c.arc(.436,.436,r,0,6.284);c.fill()
    }
    sign.lettering(c,'50',.436,.435,.47,.564,'#161a23')
  },.999)
  sign.box(sign.gold,0,-.092,g+2.625,.779,.058,1.092)
  sign.surface(0,-.128,g+2.625,.764,1.076,c=>{
    sign.gradient(c,.77,1.08,'#ffc131','#f3ad17')
    c.fillStyle='#222121';c.fillRect(.179,.055,.299,.193);c.fillRect(.502,.069,.089,.168)
    c.fillStyle='#eeeae0';c.fillRect(0,.826,.77,.25)
    for(const [i,t] of ['단속중','Photo','enforcement','50m'].entries())
      sign.lettering(c,t,.382,[.387,.562,.694,.952][i],[.177,.129,.105,.187][i],.688,'#191919')
  })
}
export function add87(world:Group){
  const {ax,az}=row87
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=point87(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0,ax,az),l=kit(0,depth,-az,ax),r=kit(width,0,az,-ax),back=kit(width,depth,-ax,-az)
  upper87(k,l,r,back);workshop(k);front(k);lettering(k,r)
  const post=([x,z]:[number,number])=>createRowKit(world,{x,z,ax:az,az:-ax,width:1})
  const mast=post(mast87),sign=post(speed87)
  roadside(mast,sign);drops(k)
  const kits=[k,l,r,back,mast,sign]
  for(const m of kits){m.g.name=shop87.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
