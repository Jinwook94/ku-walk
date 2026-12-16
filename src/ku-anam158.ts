import type { Material } from 'three'
import type { RowKit } from './ku-anam138'
import type { roadUnits } from './ku-anam-station-road-layout'
import { forecourt158, office158, sol158, solSide } from './ku-anam158-layout'

type Unit=typeof roadUnits[number]

export function drawOffice158(kit:RowKit,opaque:Material,glass:Material){
  const {box,surface,lettering,paint,silver,slate,grey,dark}=kit
  const {front:p,left:a,right:b,roof:h}=office158
  const x=(a+b)/2,w=b-a
  const stone=paint('#bcb6b1'),trim=paint('#606263')
  // Paved parking strip and green carpet up to the two service windows.
  box(grey,x,p/2,-.108,w,p,.218)
  box(paint('#385544'),-101.08,p/2,-.024,9.18,p,.067)
  for(let i=1;i<6;i++)box(slate,a+1.34,p*i/6,.004,2.68,.011,.009)
  for(const {u,d} of forecourt158){
    box(silver,u,d,.128,.278,.204,.254)
    box(silver,u,d,.272,.114,.105,.039)
  }
  box(stone,x,p+.033,(3.18+h)/2,w,.164,h-3.18)
  box(slate,x,p+4.5,h,w+.086,9.08,.142)
  const shaft=a+2.115
  box(stone,shaft,p+.925,7.893,2.435,2.174,9.842)
  box(silver,shaft,p+.886,12.841,2.502,2.282,.094)
  for(let i=0;i<12;i++){
    const u=a+.135+i*1.047
    const top=Math.abs(u-shaft)<1.21?12.791:h
    box(grey,u,p-(top>h?.171:.061),(3.19+top)/2,.016,.028,top-3.19)
  }
  for(let y=3.36;y<h;y+=.846)box(grey,x,p-.067,y,w,.034,.018)
  for(let y=3.36;y<12.8;y+=.846)box(grey,shaft,p-.174,y,2.412,.031,.018)
  function bay(u:number,y:number,width:number,height:number,sections:number,offset:number){
    box(trim,u,p-offset,y,width+.119,.113,height+.126)
    box(opaque,u,p-offset-.078,y,width,.056,height)
    for(let i=1;i<sections;i++)box(slate,u-width/2+width*i/sections,p-offset-.115,y,.048,.051,height)
    box(silver,u,p-offset-.099,y-height/2,width+.149,.127,.061)
  }
  bay(shaft,7.766,1.14,8.602,1,.248)
  for(const y of [4.302,5.168,6.086,7.074,8.037,9.063,10.162]){
    box(slate,shaft,p-.371,y,1.164,.055,.052)
    if(y===4.302||y===7.074||y===10.162)box(silver,shaft,p-.381,y-.432,.051,.046,.833)
  }
  for(const y of [4.777,8.123]){
    bay(a+.521,y,.857,1.85,1,.117)
    for(const u of [a+5.352,a+9.744])bay(u,y,3.871,1.76,3,.132)
  }
  box(slate,x+1.46,p-.171,6.339,7.381,.137,.113)
  surface(x+1.46,p-.258,6.375,7.64,.638,c=>{
    c.fillStyle='#22736c';c.fillRect(.052,.182,1.72,.275)
    lettering(c,'(주)디지털손해사정',.91,.327,.146,1.611,'#f0f3e8')
    lettering(c,'보험분쟁 & 보상금산정',4.673,.347,.462,5.595,'#e7e8e3')
  },.996)
  for(const u of [a+5.35,a+9.744]){
    surface(u,p-.275,4.429,2.891,.41,c=>{
      c.fillStyle='#bbc9c7';c.fillRect(0,0,2.891,.41)
      lettering(c,'보험금 · 보험분쟁 · 보상금',1.445,.22,.169,2.684,'#214953')
    },.83)
  }
  box(silver,a+1.295,p-.062,1.572,2.57,.127,3.15)
  box(dark,a+1.517,p-.159,1.33,1.846,.08,2.631)
  box(glass,a+1.517,p-.221,1.33,1.816,.033,2.62)
  for(const y of [.125,2.22,2.617])box(silver,a+1.52,p-.252,y,1.927,.046,.054)
  box(silver,a+1.52,p-.263,1.19,.052,.063,2.09)
  surface(a+.264,p-.163,1.851,.422,.301,c=>{
    c.fillStyle='#253662';c.fillRect(0,0,.422,.301)
    lettering(c,'158-1',.211,.152,.115,.398,'#fff')
  })
}

export function drawFood158(kit:RowKit,{a,b,title,door,obstacles,setback:p,depth}:Unit){
  const {box,round,paint,lettering,gradient,surface,dark,slate,wood,silver,ivory,lamp,f}=kit
  const coffee=title==='MEGA MGC COFFEE'
  const width=b-a,x=(a+b)/2,yellow=paint('#e7b737'),fabric=coffee?paint('#e3cb88'):dark
  box(coffee?silver:slate,x,p-.197,3.035,width,.276,1.249)
  if(coffee){
    box(yellow,x,p-.288,3.656,width,.246,.119)
    surface(x,p-.354,3.051,width,1.016,c=>{
      lettering(c,'MEGA',width*.239,.421,.536,1.407,'#edebdf')
      lettering(c,'COFFEE',width*.761,.421,.496,1.669,'#edebdf')
      c.fillStyle='#ecbd28';c.beginPath();c.moveTo(1.927,.162);c.lineTo(2.744,.225)
      c.lineTo(2.616,.911);c.lineTo(2.072,.897);c.fill()
      c.fillRect(1.893,.098,.864,.076)
      lettering(c,'M',2.341,.424,.482,.641,'#452d14')
      lettering(c,'GC',2.338,.739,.236,.514,'#452d14')
      lettering(c,'BIG  SIZE',1.392,.798,.17,1.116,'#fff')
      lettering(c,'2  SHOT',3.223,.798,.17,1.127,'#fff')
    },.993)
    const span=door-.64-a
    box(yellow,a+span/2,p-.074,.488,span,.134,.966)
    for(let i=0;i<4;i++){
      const u=a+(i+.5)*span/4
      box(kit.gold,u,p-.147,.5,span/4-.083,.036,.752)
      box(yellow,u,p-.171,.5,span/4-.15,.031,.671)
    }
    box(yellow,a+span/2,p-.102,.983,span,.261,.078)
    for(const u of [a+.148,b-.148])box(slate,u,p-.071,1.198,.274,.227,2.39)
  }else{
    surface(b-1.457,p-.368,3.085,2.523,.912,c=>{
      gradient(c,2.523,.912,'#695144','#352a27')
      c.fillStyle='#271916';for(let j=1;j<8;j++)c.fillRect(0,j*.114,2.523,.01)
      lettering(c,'일본카레 전문점',.65,.456,.149,1.083,'#efe1c8')
      lettering(c,'고씨네',1.824,.472,.458,1.141,'#e5d6b8')
    })
    surface(a+.45,p-.351,2.757,.764,.25,c=>lettering(c,'고대점',.382,.129,.129,.67,'#fff'),.99)
    for(const u of [a+.414,b-.414])box(silver,u,p-.395,3.643,.268,.268,.082)
  }
  const length=coffee?1.962:1.258
  f.box(fabric,x,2.392,-p+.258+length*.48,length,.046,width-.125,-Math.PI/2,-.233)
  box(fabric,x,p-.244-length*.968,2.292-length*.116,width-.114,.039,.192)
  for(let d=1;d<depth;d+=2)box(lamp,x,p+d,3.091,width*.646,.183,.046)
  for(const [i,o] of obstacles.entries()){
    const u=(o.left+o.right)/2,z=p+(o.near+o.far)/2,w=o.right-o.left,l=o.far-o.near
    if(!coffee&&i>=2){
      box(wood,u,z,.769,w,.755,.077)
      for(const s of [-1,1]){
        box(dark,u+s*.466,z,.391,.059,.544,.759)
        box(wood,u,z+s*.614,.446,w-.06,.363,.091)
        box(slate,u,z+s*.614,.202,w-.1,.199,.404)
        round(ivory,u+s*.38,z,.828,.149,.042)
      }
    }else{
      box(coffee?yellow:wood,u,z,.453,w,l,.906)
      box(ivory,u,z,.947,w+.012,l+.018,.085)
      if(i===1){
        surface(u,z,2.206,w-.08,.731,c=>{
          gradient(c,w,.731,'#362e2b','#201f20')
          lettering(c,coffee?'COFFEE     LATTE     ADE':'돈까스카레    닭튀김카레    고로케카레',w/2,.369,.21,w-.318,'#ffebcc')
        })
        box(silver,u,z,1.232,1.129,.622,.482)
      }else if(coffee&&i===0){
        box(slate,u,z,1.192,.531,.104,.394)
        for(let j=0;j<5;j++)round(ivory,u-.974+j*.117,z,1.11,.054,.231)
      }else{
        for(let j=o.near+.34;j<o.far-.214;j+=.627)round(coffee?ivory:silver,u,p+j,1.086,.101,.19)
      }
    }
  }
}

export function drawSol(kit:RowKit,{a,b,door,depth,obstacles}:Unit,glass:Material){
  const {box,paint,surface,gradient,lettering,ivory,silver,grey,slate,random,lamp}=kit
  const white=paint('#f0efea'),maroon=paint('#88382b')
  const w=b-a,x=(a+b)/2,z=sol158.sideDoor
  function side(d:number,y:number,width:number,height:number,draw:(c:CanvasRenderingContext2D)=>void,offset=.128){
    const m=surface(b+offset,d,y,width,height,draw)
    m.rotation.y=Math.PI/2
  }
  function name(c:CanvasRenderingContext2D,width:number,h:number){
    gradient(c,width,h,'#762d24','#963e2f')
    c.fillStyle='#ceb87b';c.beginPath();c.arc(width/2,h*.241,h*.119,0,Math.PI*2);c.fill()
    lettering(c,'⚕',width/2,h*.24,h*.169,.241,'#9d2b30')
    Array.from('대학솔약국').forEach((ch,i)=>lettering(c,ch,width*(.2+i*.15),h*.647,Math.min(h*.414,width*.149),width*.14,i===3?'#6cb2a5':'#efe8dc'))
  }
  box(white,x,0,2.658,w,.268,.778)
  box(maroon,x,-.047,3.563,w+.062,.366,1.372)
  surface(x,-.238,3.563,w,1.37,c=>name(c,w,1.37))
  box(white,b-.047,depth/2,2.84,.26,depth,1.273)
  box(maroon,b-.034,2.205,3.563,.362,4.424,1.371)
  side(2.205,3.563,4.419,1.36,c=>name(c,4.419,1.36),.156)
  box(white,b-.034,.37,1.134,.178,.742,2.263)
  box(white,b-.367,-.074,1.134,.742,.206,2.266)
  for(const [near,far] of [[.74,solSide.near],[solSide.far,depth]]){
    const mid=(near+far)/2
    box(glass,b-.064,mid,1.113,.041,far-near,2.218)
    for(const d of [near,far])box(white,b,d,1.118,.187,.17,2.23)
    for(const y of [.129,2.187])box(white,b,mid,y,.155,far-near,.131)
  }
  const span=depth-4.414
  side(4.414+span/2,3.321,span,1.042,c=>{
    c.fillStyle='#ada79e';c.fillRect(0,0,span,1.042)
    for(let j=0;j<13;j++)for(let i=-1;i<span/.227;i++){
      c.fillStyle=random()>.4?'#e3e0da':'#cec9be'
      c.fillRect((i+(j%2)*.5)*.227,.082*j,.217,.076)
    }
  })
  for(const d of [solSide.near-.076,solSide.far+.076])box(maroon,b+.053,d,1.182,.222,.149,2.364)
  side(z,2.397,1.703,.422,c=>name(c,1.703,.422),.178)
  box(glass,b-.542,solSide.far-.024,1.115,1.061,.04,2.23)
  box(silver,b-.983,solSide.far-.083,.993,.034,.036,.48)
  const decal=(c:CanvasRenderingContext2D,width:number)=>{
    c.fillStyle='#ffffff69';c.fillRect(0,0,width,1.92)
    lettering(c,'약',width/2,.654,.674,.756,'#fff')
    lettering(c,'약',width/2,.654,.612,.711,'#bb2636')
    c.fillStyle='#49637b';c.fillRect(0,1.383,width,.537)
    lettering(c,'PHARMACY',width/2,1.644,.151,width*.8,'#f8f7f1')
  }
  for(const [d,width] of [[2.45,3.18],[6.13,3.351],[10.844,2.564]]){
    const m=surface(b+.037,d,1.089,width,1.92,c=>decal(c,width),.88)
    m.rotation.y=Math.PI/2
  }
  const width=door-.64-a-.08
  surface(a+.04+width/2,-.069,1.101,width,1.92,c=>decal(c,width),.888)
  surface(b-.366,-.188,1.119,.717,2.17,c=>{
    gradient(c,.717,2.17,'#faf9f5','#e6e4dc')
    for(const [i,t] of ['일반 의약품','한약','한약제제','✚','비타민','건강식품','영양제'].entries())
      lettering(c,t,.36,.275+i*.249,i===3?.21:.094,.662,'#2f3030')
  })
  const blade=surface(b+.316,-.049,2.591,.813,.664,c=>{
    c.fillStyle='#f5f4f7';c.beginPath();c.ellipse(.4,.332,.397,.318,0,0,2*Math.PI);c.fill()
    lettering(c,'약',.4,.347,.398,.491,'#be3034')
  },.999)
  blade.rotation.y=.73
  surface(a+.016,-.193,2.053,.361,.243,c=>{
    c.fillStyle='#213865';c.fillRect(0,0,.361,.243)
    lettering(c,'158',.181,.128,.129,.324,'#fff')
  })
  for(let d=1;d<depth;d+=1.86)box(lamp,x,d,3.11,w*.74,.24,.063)
  const colors=[ivory,white,paint('#8dbab7'),paint('#8fabc3'),paint('#cb8673')]
  for(const [i,o] of obstacles.entries()){
    const u=(o.left+o.right)/2,d=(o.near+o.far)/2,dx=o.right-o.left,dz=o.far-o.near
    box(white,u,d,.403,dx,dz,.806)
    if(i===1){
      box(silver,u,d,.844,dx,dz,.073)
      box(slate,u,d,1.147,.52,.146,.425)
      continue
    }
    for(let j=0;j<5;j++){
      box(white,u,d,.821+j*.294,dx,dz,.031)
      for(let t=o.near+.13;t<o.far-.084;t+=.154){
        box(colors[Math.floor(random()*5)],u,t,.952+j*.294,.327,.141,.207)
      }
    }
  }
}

export function drawWe(kit:RowKit,a:number,b:number){
  const {box,slate,surface,gradient,lettering}=kit
  const w=b-a,x=(a+b)/2
  box(slate,x,-.174,3.167,w,.303,1.446)
  surface(x,-.336,3.167,w,1.442,c=>{
    gradient(c,w,1.442,'#b1a999','#c4bfb6')
    lettering(c,'WE VAPE',w*.367,.591,.356,w*.634,'#ededde')
    c.fillStyle='#ddbb44';c.fillRect(w-.942,.24,.812,.624)
    lettering(c,'전자담배',w-.527,1.14,.171,.897,'#27221f')
    lettering(c,'안암고대점',.641,1.162,.128,1.148,'#363636')
  })
  box(slate,x,-.461,2.453,w,.84,.078)
  box(slate,x,-.872,2.37,w,.04,.166)
}

export function drawSigns158({surface,lettering,box,silver}:RowKit){
  box(silver,-89.07,-4.61,4.72,1.92,.069,.068)
  surface(-88.58,-4.83,4.38,1.86,.621,c=>{
    c.fillStyle='#173f84'
    c.strokeStyle='#f3f3ef'
    c.lineWidth=.018
    c.beginPath()
    c.moveTo(.154,.018)
    for(const [u,v] of [[1.704,.018],[1.84,.31],[1.704,.6],[.154,.6],[.02,.31]])c.lineTo(u,v)
    c.closePath();c.fill();c.stroke()
    lettering(c,'안암로24길',.93,.208,.212,1.271,'white')
    lettering(c,'Anam-ro 24-gil',.93,.454,.128,1.321,'white')
  },.999)
  surface(-101.76,-4.734,2.788,1.046,1.349,c=>{
    c.fillStyle='#fbf9ee'
    c.strokeStyle='#af3331'
    c.lineJoin='round';c.lineWidth=.072
    c.beginPath();c.moveTo(.523,.048);c.lineTo(.062,.782);c.lineTo(.984,.782);c.closePath()
    c.fill();c.stroke()
    c.fillRect(.181,.872,.684,.438);c.strokeRect(.181,.872,.684,.438)
    lettering(c,'40',.523,1.098,.323,.484,'#211d1d')
    c.fillStyle=c.strokeStyle='#231d1b'
    c.beginPath();c.arc(.477,.373,.054,0,Math.PI*2);c.fill()
    c.lineWidth=.052
    c.beginPath();c.moveTo(.286,.699);c.lineTo(.408,.476);c.lineTo(.559,.635);c.lineTo(.548,.705)
    c.moveTo(.411,.469);c.lineTo(.747,.694);c.stroke()
    c.fillRect(.654,.638,.166,.064)
  },.999)
}
