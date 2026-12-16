import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {alleyShell} from './chamsari-alley-shell'
import {frontage} from './chamsari-glazing'
import {hotRow,hotShop,hotFloor as floor,booths,seats} from './chamsari-hoyeon-layout'

const y=floor(0)

function upper(k:RowKit){
  const {box,dark,wall,ivory,silver,glass,surface,lettering,gradient}=k
  const blue=k.paint('#317faf'),pale=k.paint('#81a7b6'),tile=k.paint('#d6bfb0')
  // Return the glazing around both corners, keeping its curved reveal above the shop.
  for(let n=1;n<=3;n++){
    const b=floor(n),low=n===1?.54:1.02,high=n===1?2.49:2.91
    const strip=(u:number,d:number,w:number,a:number,window:boolean)=>{
      const band=(m:typeof wall,t:number,h:number,l=.134)=>k.f.box(m,u,b+t,-d,w,h,l,a)
      if(window){
        band(wall,low/2,low)
        band(wall,(3.42+high)/2,3.42-high)
        band(n===1?glass:pale,(high+low)/2,high-low,.034)
        for(const t of [low,high])band(silver,t,.064,.17)
      }else band(tile,1.71,3.42)
      surface(u-.078*Math.sin(-a),d-.078*Math.cos(a),b+1.71,w,3.42,c=>{
        c.fillStyle='#786659'
        for(let j=0;j<w/.206;j++)c.fillRect(j*.206,0,.009,3.42)
        for(let j=0;j<19;j++)c.fillRect(0,j*.18,w,.01)
        if(window)c.clearRect(0,3.42-high,w,high-low)
      },.53,1,88).rotation.y=a
    }
    strip(3.745,.09,5.69,0,true)
    for(const sign of [-1,1]){
      for(let i=0;i<7;i++){
        const a=sign*(i+.5)*Math.PI/14
        strip(3.745+sign*2.84+.824*Math.sin(a),.914-.824*Math.cos(a),.188,a,true)
      }
    }
    strip(.081,5.67,9.54,-Math.PI/2,false)
    for(const d of [2.19,5.76,8.44]){
      box(dark,-.013,d,b+1.79,.087,2.18,1.46)
      for(const s of [-1,1])box(pale,-.069,d+s*.514,b+1.79,.028,.982,1.36)
    }
    for(let i=0;i<=6;i++)box(silver,.905+i*.946,.065,b+(high+low)/2,.066,.141,high-low)
    if(n===1)for(let i=0;i<58;i++){
      if(i>16&&i<30)continue
      box(i%2?ivory:silver,.91+i*.098,.223,b+1.476,.103,.044,1.81+.068*Math.sin(i))
    }
    strip(8.082,.147,1.26,0,true)
    strip(8.909,.153,.39,0,false)
    strip(10.171,.153,.398,0,false)
    box(dark,9.532,.085,b+1.71,.916,.152,3.42)
    box(pale,9.532,-.002,b+1.71,.831,.046,3.226)
    k.f.box(dark,9.532,b+1.61,.128,.868,.94,.052,0,.032)
    box(glass,9.532,-.168,b+1.61,.794,.04,.837)
    box(silver,9.532,-.238,b+1.138,.944,.54,.058)
  }
  box(blue,3.743,-.294,y+6.001,5.89,.772,.178)
  box(dark,3.74,-.039,y+6.117,5.88,.165,.074)
  surface(3.742,-.125,y+6.719,5.67,.929,c=>{
    gradient(c,5.68,.94,'#d5cabb','#ede2d5')
    lettering(c,'모리헤어',2.46,.428,.589,3.04,'#252125')
    lettering(c,'M O R I   H A I R',4.834,.686,.132,1.452,'#392b20')
    for(let i=0;i<8;i++)c.fillRect(.598+i*.052,.12,.024,.326)
  })
  box(dark,3.745,.413,floor(4)+.218,6.468,.98,.082)
}

function lanterns(k:RowKit){
  const {box,dark,ivory,lamp,surface,gradient,lettering,glass}=k
  frontage(k,.36,7.31,3.42,y,y+2.53)
  for(const u of [.23,4.434,7.377]){
    box(ivory,u,-.052,y+1.32,.422,.469,2.64)
    box(dark,u,-.393,y+1.929,.102,.243,.106)
    box(lamp,u,-.516,y+1.899,.131,.111,.216)
    for(const a of [-1,1]){
      box(dark,u+a*.073,-.573,y+1.899,.019,.019,.226)
      box(dark,u,-.52,y+1.9+a*.124,.202,.171,.048)
    }
    k.round(dark,u,-.52,y+2.094,.044,.14)
  }
  for(const u of [.5,1.22,1.99,2.64,4.19,4.7,5.33,6.01,6.66,7.16])
    box(dark,u,-.012,y+1.287,.079,.154,2.574)
  for(const d of [1.23,2.97,4.71,6.45,8.19,9.67]){
    box(glass,.061,d,y+1.29,.044,1.73,2.58)
    for(const t of [-.836,0,.836])box(dark,.061,d+t,y+1.29,.112,.068,2.58)
  }
  box(ivory,.073,.198,y+1.28,.146,.396,2.56)
  box(ivory,.073,5.22,y+2.911,.146,10.44,.734)
  box(k.wall,.07,5.22,y-1.71,.14,10.44,3.42)
  box(dark,3.74,-.303,y+3.19,7.56,.936,1.332)
  const sign=(c:CanvasRenderingContext2D)=>{
    gradient(c,7.58,1.35,'#805b54','#20191f')
    for(let i=0;i<120;i++){
      c.fillStyle=i%3?'#ebbc9c12':'#1d0f1f22'
      c.fillRect(0,i*.011,7.56,.004)
    }
    lettering(c,'虎 燕 情',1.599,.365,.192,1.21,'#e7e5eb')
    lettering(c,'훠 궈',5.979,.929,.228,.856,'#eee8e7')
    for(const [i,t] of [...'호연정'].entries()){
      const x=2.591+i*1.421
      for(let j=0;j<10;j++)lettering(c,t,x-.048+j*.005,.746-j*.008,.782,1,'#95151d')
      lettering(c,t,x,.671,.722,.96,'#fff6ee')
    }
  }
  surface(3.74,-.781,y+3.19,7.55,1.331,sign)
  surface(-.051,-.303,y+3.19,.939,1.325,c=>{
    gradient(c,.94,1.33,'#805b54','#20191f');lettering(c,'훠궈',.469,.67,.389,.857,'#fff')
  }).rotation.y=-Math.PI/2
  box(k.tile,3.748,-.819,y-.108,7.496,1.638,.216)
  for(let i=0;i<=15;i++)box(k.grey,i*.498,-.82,y+.002,.008,1.64,.005)
  for(let i=0;i<4;i++)box(k.grey,3.744,-.406*i,y+.002,7.488,.009,.005)
  box(k.wood,6.31,-.52,y+.68,1.69,.785,.072)
  for(const u of [5.55,7.08])for(const d of [-.21,-.833])box(dark,u,d,y+.33,.045,.05,.66)
  for(const [i,[u,d]] of [[.71,-1.54],[6.48,-1.46],[7.32,-1.06]].entries()){
    box(ivory,u,d,y+.596,.602,.093,1.17)
    for(const s of [-1,1])box(dark,u+s*.232,d+.177,y+.431,.036,.044,.853)
    surface(u,d-.053,y+.596,.593,1.154,c=>{
      gradient(c,.6,1.16,i===2?'#bf293b':'#faf2e5',i===2?'#67202d':'#eee4cd')
      lettering(c,'호연정',.299,.123,.117,.55,i===2?'#fff':'#76212c')
      lettering(c,i===2?'리뷰 이벤트':'훠궈 무한리필',.296,.327,.085,.565,i===2?'#fff':'#b51c22')
      c.fillStyle='#622321';c.beginPath();c.ellipse(.294,.722,.265,.231,0,0,7);c.fill()
      for(let j=0;j<28;j++){
        c.fillStyle=['#68a04b','#f2d9b2','#ae3221'][j%3]
        c.fillRect(.268+.189*Math.cos(j*2.39),.696+.15*Math.sin(j*3.72),.049,.043)
      }
    })
  }
}

function abbey(k:RowKit){
  const {box,dark,wood,silver,lamp,surface,gradient,lettering}=k
  const teal=k.paint('#476762')
  box(dark,8.93,1.261,y+1.263,.133,.055,2.526)
  for(const u of [7.58,10.219])box(dark,u,3.52,y+1.248,.023,6.966,2.496)
  box(k.slate,8.93,4.404,y+1.302,.126,6.219,2.604)
  box(dark,9.62,7.391,y+1.21,1.224,.069,2.786)
  surface(9.62,7.351,y+1.46,1.207,.836,c=>{
    gradient(c,1.21,.84,'#182237','#0e1225')
    c.strokeStyle='#ddd';c.lineWidth=.11
    for(const a of [-1,1]){
      c.beginPath();c.moveTo(.01,.419+a*.411);c.lineTo(1.2,.419-a*.411);c.stroke()
      c.strokeStyle='#eee'
    }
    c.fillStyle='#ddd';c.fillRect(.476,0,.25,.84);c.fillRect(0,.29,1.21,.25)
    c.fillStyle='#9e292b';c.fillRect(.536,0,.131,.84);c.fillRect(0,.353,1.21,.131)
  })
  for(const u of [7.813,10.023]){
    box(silver,u,.084,y+1.05,.041,.067,2.088)
    box(k.glass,u,.399,y+1.031,.022,.682,2.024)
    box(silver,u,.713,y+1.05,.041,.047,2.088)
  }
  box(teal,9.03,-.42,y+2.739,2.764,1.12,.374)
  const ar=(c:CanvasRenderingContext2D)=>{
    gradient(c,2.52,1.37,'#454349','#242427')
    lettering(c,'Lounge   Club',1.177,.222,.159,1.53,'#ead58f')
    lettering(c,'AR',1.266,.734,.848,1.61,'#f3f2f4')
    lettering(c,'AR',1.266,.734,.768,1.51,'#2878bd')
    lettering(c,'ABBEY ROAD',1.517,1.197,.103,1.23,'#ddd')
  }
  box(dark,9.042,-.273,y+3.692,2.51,.533,1.361)
  surface(9.042,-.548,y+3.692,2.508,1.356,ar)
  box(dark,8.89,.025,y+2.282,2.57,.146,.466)
  surface(8.89,-.066,y+2.282,2.564,.464,c=>{c.scale(1,.347);ar(c)})
  box(silver,8.93,.154,y+1.003,.059,.072,2.006)
  box(lamp,9.44,-.59,y+2.222,.211,.216,.201)
  box(dark,9.44,-.59,y+2.41,.126,.13,.172)
  box(wood,10.86,-1.03,y+.63,.693,1.852,.083)
  for(const d of [-.261,-1.79])box(dark,10.86,d,y+.23,.59,.072,.748)
  box(dark,10.781,-1.04,y+2.338,.164,1.268,1.723)
  for(const s of [-1,1])surface(10.781+s*.088,-1.04,y+2.338,1.261,1.716,c=>{
    gradient(c,1.27,1.72,'#2f2c2b','#14141a')
    c.strokeStyle='#88868b';c.lineWidth=.043
    for(let i=0;i<4;i++){c.beginPath();c.arc(.767,.878,.17+.089*i,-1.82,1.79);c.stroke()}
    lettering(c,'Live Pub',.402,.221,.149,.644,'#daca8d')
    lettering(c,'ABBEY',.423,.556,.254,.82,'#fff')
    lettering(c,'ROAD',.427,.86,.263,.78,'#fff')
    lettering(c,'T.6403-0053',.784,1.542,.134,.886,'#eee')
  }).rotation.y=s*Math.PI/2
  surface(10.242,-.201,y+1.826,.329,.283,c=>{
    gradient(c,.33,.29,'#335976','#132839')
    lettering(c,'고려대로26길',.164,.059,.034,.305,'#fff')
    lettering(c,'42-4',.164,.174,.121,.305,'#fff')
  })
}

function rooms(k:RowKit){
  const {box,round,dark,wood,lamp,silver,red,ivory,gold,glass,surface,gradient,lettering}=k
  const leather=k.paint('#693432'),charcoal=k.paint('#292626'),mirror=k.paint('#92a5a6')
  for(const u of [.152,7.388]){
    box(charcoal,u,u<3?5.15:3.71,floor(-1)+1.598,.051,u<3?10.22:7.34,3.19)
    for(let i=0;i<(u<3?42:31);i++)box(i%4?charcoal:leather,u+(u<3?.04:-.04),.243+i*.234,floor(-1)+1.629,.045,.127,3.19)
  }
  for(const d of [2.61,5.15,7.68]){
    box(wood,7.355,d,y+1.829,.081,1.77,1.148)
    surface(7.309,d,y+1.829,1.632,1.043,c=>{
      gradient(c,1.64,1.05,'#f0debf','#ccac91')
      lettering(c,'虎 燕 情',.817,.386,.247,1.32,'#681919')
      lettering(c,'호 연 정   훠 궈',.817,.754,.145,1.41,'#462414')
    }).rotation.y=-Math.PI/2
  }
  box(leather,3.734,10.264,y+1.596,7.183,.048,3.191)
  surface(4.93,10.231,y+2.122,3.37,1.027,c=>{
    gradient(c,3.38,1.03,'#622427','#3a161d')
    lettering(c,'호  연  정',1.684,.427,.41,2.51,'#f6e6c9')
    lettering(c,'虎 燕 情',1.684,.818,.143,1.3,'#f5c89a')
  })
  box(wood,5.32,9.232,y+.465,3.96,1.936,.93)
  box(silver,5.32,9.232,y+.948,3.971,1.937,.051)
  for(let i=0;i<9;i++){
    round(dark,3.65+i*.403,8.61,y+1.012,.154,.081)
    round([red,ivory,k.leaf][i%3],3.65+i*.403,8.61,y+1.062,.133,.034)
  }
  for(const {u,d} of booths){
    box(wood,u,d,y+.729,1.723,.921,.083)
    box(dark,u,d,y+.351,.662,.281,.702)
    round(dark,u,d,y+.788,.369,.034)
    round(silver,u,d,y+.873,.323,.142)
    round(leather,u,d,y+.954,.301,.022)
    for(let i=0;i<11;i++){
      const t=i*2.397
      box([k.leaf,red,ivory,gold][i%4],u+.206*Math.cos(t),d+.204*Math.sin(t),y+.979,.057,.085,.044)
    }
    box(ivory,u,d,y+.968,.025,.589,.044)
    box(dark,u+.61,d,y+.981,.354,.081,.286)
    box(mirror,u+.61,d-.044,y+.981,.314,.015,.245)
    for(const s of [-1,1]){
      box(leather,u,d+s*.723,y+.245,1.763,.44,.49)
      box(leather,u,d+s*.931,y+.774,1.767,.065,.601)
      round(ivory,u-.61,d+s*.214,y+.824,.111,.103)
    }
    round(dark,u,d,y+2.745,.026,.819)
    round(red,u,d,y+2.337,.212,.218)
    round(lamp,u,d,y+2.217,.186,.027)
  }
  const salon=floor(1),pub=floor(-1)
  for(const {u,d} of seats){
    const s=u<3?-1:1
    round(silver,u,d,salon+.083,.332,.105)
    round(dark,u,d,salon+.259,.087,.336)
    box(charcoal,u,d,salon+.46,.708,.641,.166)
    box(charcoal,u-s*.33,d,salon+.835,.136,.635,.703)
    box(wood,u+s*.772,d,salon+.477,.393,1.51,.954)
    box(mirror,u+s*.899,d,salon+1.703,.067,1.211,1.467)
    for(const a of [-1,1])box(lamp,u+s*.891,d+a*.64,salon+1.711,.065,.048,1.51)
    round(wood,u,d,pub+.736,.547,.084)
    round(silver,u,d,pub+.351,.069,.702)
    for(const a of [-1,1]){
      round(leather,u,d+a*.712,pub+.464,.218,.102)
      round(dark,u,d+a*.712,pub+.206,.074,.412)
    }
  }
  box(charcoal,3.74,.868,pub+.147,7.41,1.442,.294)
  box(dark,3.74,.182,pub+1.656,7.41,.088,3.017)
  surface(3.74,.24,pub+2.211,3.61,.987,c=>{
    gradient(c,3.62,.99,'#211830','#2d1020')
    lettering(c,'ABBEY ROAD',1.801,.48,.47,3.38,'#f3daae')
  }).rotation.y=Math.PI
  for(const u of [1.05,6.43]){
    box(dark,u,.954,pub+.91,.756,.611,1.232)
    for(const t of [.657,1.215])box(k.slate,u,1.267,pub+t,.453,.043,.449)
    box(red,u,.951,pub+2.716,.228,.322,.227)
  }
  for(const u of [2.61,4.71]){
    round(silver,u,1.22,pub+1.063,.023,1.529)
    round(dark,u,1.22,pub+.314,.239,.044)
    box(silver,u,1.22,pub+1.855,.062,.325,.072)
  }
  box(glass,3.73,10.21,pub+1.32,7.206,.049,2.62)
}

export function addHot(world:Group){
  const k=createRowKit(world,hotRow)
  alleyShell(k,floor,true)
  upper(k)
  lanterns(k)
  abbey(k)
  rooms(k)
  k.g.name=hotShop.name
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
