import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {facade} from './ku-27-corners'
import {y25,up25,down25,momFloor,pigFloor,momTables,pigTables,start25,run25,rise25,end25,
  dongBase,dongFloor,dongStart,dongSteps,dongDoor,dongTables,dongRun,dongDepth} from './ku-27-mom-layout'

const paper='#fff7ec',red='#b4271d',gold='#f4cd46',black='#211c1e'
type Face=ReturnType<typeof facade>
function panelText(k:RowKit,f:Face,x:number,z:number,h:number,w:number,t:number,text:string,bg:string,ink:string,size=t*.69){
  f.box(k.slate,x,z+.037,h,w+.026,.066,t+.028)
  f.panel(x,z,h,w,t,c=>{
    k.gradient(c,w,t,bg,bg)
    k.lettering(c,text,w/2,t*.526,size,w*.938,ink)
  },201)
}
function specials(k:RowKit,f:Face,x:number,z:number,h:number,menu:string[]){
  f.box(k.dark,x,z,h,.754,.069,1.573)
  f.panel(x,z-.039,h,.727,1.536,c=>{
    k.gradient(c,.73,1.54,paper,'#ffc998')
    for(let j=0;j<menu.length;j++){
      const v=.263+j*.51
      for(const [r,color] of [[.193,'#efe6da'],[.17,'#63241b'],[.148,'#c7874a']] as const){
        c.fillStyle=color;c.beginPath();c.arc(.226,v,r,0,Math.PI*2);c.fill()
      }
      for(let i=0;i<65;i++){
        const a=i*2.4,d=Math.sqrt(i/65)*.143
        c.fillStyle=['#ab401e','#f1d888','#538045','#783b26','#ffc582'][i%5]
        c.fillRect(.197+d*Math.cos(a),v-.017+d*Math.sin(a),.04,.029)
      }
      k.lettering(c,menu[j],.561,v,.072,.283,black)
    }
  },202)
}
function dining(k:RowKit,floor:number,tables:number[][],pork=false){
  const {box,round,wood,ivory,red,dark,silver,green,lamp,paint}=k
  const walnut=paint(pork?'#6d2a1d':'#794531'),soup=paint('#ac4c22'),rice=paint('#f3edd8')
  for(const [j,[u,d]] of tables.entries()){
    box(walnut,u,d,floor+.731,1.305,.832,.087)
    for(const side of [-1,1]){
      for(const dir of [-1,1]){
        box(wood,u+dir*.563,d+side*.337,floor+.351,.068,.061,.696)
        const x=u+dir*.314,z=d+side*.623
        box(pork?red:wood,x,z,floor+.42,.486,.353,.064)
        box(dark,x,z,floor+.202,.208,.223,.404)
        box(walnut,x,z+side*.169,floor+.627,.478,.049,.441)
      }
      round(silver,u+side*.436,d+.06,floor+.835,.107,.11)
      round(rice,u+side*.436,d+.06,floor+.898,.102,.032)
      box(silver,u+side*.362,d-.196,floor+.793,.023,.309,.018)
    }
    if(pork){
      round(ivory,u,d,floor+.831,.193,.106)
      for(let i=0;i<7;i++)box(i%2?soup:walnut,u-.117+i*.036,d,floor+.897,.042,.187,.048,.095)
      box(green,u+.107,d+.086,floor+.921,.094,.072,.035)
    }else{
      box(k.slate,u,d,floor+.825,.459,.401,.093)
      round(dark,u,d,floor+.951,.204,.163)
      round(soup,u,d,floor+1.037,.181,.009)
      for(let i=0;i<8;i++)box(i%2?ivory:green,u+k.random()*.2-.1,d+k.random()*.19-.095,floor+1.05,.054,.058,.026)
    }
    if(j%2===0)box(lamp,u,d,floor+(pork?2.274:2.676),1.138,.123,.039)
  }
}
function stairs(k:RowKit,base:number,l:number,r:number,n:number,dir:number,start:number,run:number){
  const {box,round,slate,silver,wood,grey}=k
  const width=r-l,m=(l+r)/2
  box(slate,m,start/2,base-.29,width,start,.58)
  for(let i=0;i<n;i++){
    const d=start+(i+.5)*run,y=base+dir*(i+1)*rise25
    box(slate,m,d,y-.117,width+.04,run+.002,.234)
    box(silver,m,d-.5*run+.021,y+.001,width,.039,.005)
    if(i%3===0)for(const x of [l+.069,r-.069])round(grey,x,d,y+.416,.019,.831)
  }
  for(const x of [l+.069,r-.069])
    k.f.box(wood,x,base+.827+dir*(n+1)*rise25/2,-start-run*n/2,n*Math.hypot(run,rise25),.056,.059,Math.PI/2,dir*Math.atan2(rise25,run))
}
function upperAndLower(k:RowKit){
  const {box,paint,wood,ivory,silver,dark,slate,grey}=k
  const wall=paint('#ddd0b4'),tile=paint('#bfa680'),lower=paint('#903b2f')
  const upper=facade(k,momFloor,0,0,0),basement=facade(k,pigFloor,0,0,0)
  // A continuous basement runs beneath the corner restaurant. Leave a slot
  // under the east stair to give descending players full headroom.
  basement.box(tile,.24,3.8,-.109,8.12,7.6,.218)
  for(let j=0;j<15;j++)basement.box(grey,.24,.4+j*.496,0,8.11,.008,.005)
  for(const x of [-3.746,4.223]){
    basement.box(lower,x,3.8,1.249,.15,7.602,2.509)
    if(x>0)upper.box(wall,x,3.8,1.365,.142,7.608,2.738)
  }
  // South window above Cheolnam, viewed from the dining room.
  upper.box(wall,-3.75,3.8,.532,.139,7.6,1.064)
  upper.box(wood,-3.714,3.8,1.067,.203,6.41,.062)
  for(const z of [.295,7.305])upper.box(wall,-3.75,z,1.454,.14,.59,2.895)
  for(const z of [.608,2.204,3.8,5.396,6.992])upper.box(dark,-3.749,z,1.901,.085,.053,1.668)
  for(const f of [upper,basement]){
    f.box(wall,.24,7.527,1.367,8.12,.145,2.754)
    f.box(silver,.24,7.508,.338,8.12,.043,.674)
  }
  basement.box(lower,-1.078,.064,1.208,5.486,.127,2.416)
  basement.box(lower,3.75,.064,1.208,1.123,.127,2.416)
  basement.box(slate,.834,3.798,2.436,1.681,7.594,.138)
  basement.box(slate,3.725,3.798,2.436,1.152,7.594,.138)
  basement.box(ivory,2.422,5.775,2.448,1.501,3.65,.146)
  basement.box(wood,3.721,3.804,.483,.822,7.208,.97)
  basement.box(silver,3.721,3.804,.983,.871,7.215,.053)
  for(let j=0;j<7;j++)box(wood,3.871,1.19+j*.833,pigFloor+1.297,.327,.447,.596)
  panelText(k,basement,-1.48,7.41,1.691,3.771,.565,'招财 猪脚饭',red,paper,.336)
  panelText(k,basement,2.027,7.41,1.702,2.288,.518,'짜오차이족발덮밥',red,gold,.216)
  // A stepped outline in plan keeps the first-floor restaurant ceiling intact.
  upper.box(tile,-1.904,3.8,-.171,3.83,7.6,.342)
  upper.box(tile,2.927,3.8,-.144,2.754,7.6,.288)
  upper.box(tile,.778,6.239,-.144,1.567,2.722,.288)
  upper.box(ivory,.24,3.8,2.781,8.12,7.6,.157)
  upper.box(wall,2.936,.088,1.381,2.749,.178,2.769)
  upper.box(wall,.784,.103,1.372,1.554,.201,2.742)
  upper.box(wall,-1.902,.065,.411,3.827,.127,.827)
  upper.box(wall,-1.902,.065,2.548,3.827,.127,.441)
  upper.glass(-3.59,-.213,.814,2.372,grey,3)
  upper.box(wood,2.857,4.184,.485,2.22,6.218,.961)
  upper.box(silver,2.857,4.184,.987,2.268,6.276,.066)
  for(let j=0;j<12;j++)k.round(ivory,2.04,1.48+j*.461,momFloor+1.091,.137,.142)
  panelText(k,upper,-1.394,7.422,1.939,3.757,.686,'엄마손식당','#fcf3d6',red,.41)
  panelText(k,upper,2.376,7.418,1.942,3.589,.644,'두루치기    제육볶음    부대찌개',paper,black,.2)
  dining(k,momFloor,momTables)
  dining(k,pigFloor,pigTables,true)
  for(const lane of [up25,down25]){
    const {l,r,n,dir}=lane,end=end25(lane)
    stairs(k,y25,l,r,n,dir,start25,run25)
    const bottom=dir>0?y25-.068:pigFloor,top=dir>0?momFloor+2.717:y25+2.61
    for(const x of [l-.061,r+.061])box(dir>0?wall:lower,x,end/2,(bottom+top)/2,.12,end,top-bottom)
    for(let j=1;j<n;j+=4){
      const z=start25+(j+.5)*run25
      box(k.lamp,l+.023,z,y25+(j+1)*rise25*dir+.293,.018,.137,.068)
    }
  }
  box(wall,.79,6.226,y25+1.398,1.593,2.721,2.89)
  box(dark,3.74,3.83,y25+1.472,1.12,7.59,2.966)
  box(wood,2.404,5.783,y25+1.42,1.59,3.64,2.857)
  box(wall,.776,.062,y25+2.808,1.527,.177,.58)
  box(slate,2.46,2.007,y25+2.717,1.583,4.011,.25)
}

function mascot(c:CanvasRenderingContext2D){
  // Small hand-drawn serving pig for the red lightbox.
  const oval=(u:number,v:number,a:number,b:number,tone:string)=>{
    c.fillStyle=tone;c.beginPath();c.ellipse(u,v,a,b,0,0,Math.PI*2);c.fill();c.stroke()
  }
  const pink='#f9a1a1'
  c.strokeStyle='#47171d';c.lineWidth=.019
  oval(.414,.884,.286,.271,paper)
  oval(.181,.395,.142,.145,pink);oval(.647,.352,.129,.147,pink)
  oval(.428,.533,.333,.286,pink)
  oval(.412,.613,.126,.081,'#eb6c70')
  for(const x of [.367,.457])oval(x,.602,.009,.018,black)
  oval(.261,.509,.017,.024,black)
  c.beginPath();c.moveTo(.527,.506);c.lineTo(.589,.464);c.lineTo(.576,.526);c.stroke()
  for(const x of [.189,.233,.612,.657])oval(x,.591,.006,.009,red)
  oval(.432,.839,.061,.068,red);oval(.349,.856,.058,.071,red)
  oval(.764,.709,.156,.079,pink);oval(.929,.524,.237,.106,paper)
  oval(.935,.438,.21,.097,'#962723')
  c.lineWidth=.069;c.strokeStyle='#ffe5d7';c.beginPath();c.moveTo(1.054,.372);c.lineTo(1.134,.259);c.stroke()
}
function eastFront(k:RowKit){
  const {box,surface,round,paint,dark,grey,slate,silver,ivory,lettering,gradient}=k
  const f=facade(k,y25,0,0,0),cream=paint('#e6d9b5'),wine=paint('#80251c')
  const brick=paint('#754735')
  // Brick top room, narrow enclosed stair window and side service duct.
  f.box(brick,1.124,3.81,7.874,2.267,7.61,3.872)
  f.box(brick,3.297,3.8,4.608,2.04,7.6,3.224)
  const masonry=(face:Face,x:number,z:number,y:number,w:number,h:number)=>{
    face.panel(x,z,y,w,h,c=>{
      c.fillStyle='#a38975';c.fillRect(0,0,w,h)
      for(let j=0;j<h/.085;j++)for(let i=0;i<w/.231+1;i++){
        c.fillStyle=['#795344','#754939','#825746','#684739'][(i*13+j*7+i*j)%4]
        c.fillRect((i-(j%2)/2)*.231,j*.085,.221,.075)
      }
    },71)
  }
  masonry(f,2.72,-.012,5.051,3.18,2.312)
  masonry(f,1.692,-.015,7.984,1.12,3.645)
  masonry(facade(k,y25,4.321,0,Math.PI/2),3.803,0,4.623,7.593,3.217)
  f.box(dark,3.331,3.725,7.679,1.894,.13,2.793)
  for(const x of [2.734,3.33,3.926]){
    f.panel(x,3.646,7.682,.533,2.628,c=>gradient(c,.54,2.63,'#254a40','#547361'),54)
    f.box(silver,x,3.604,7.513,.545,.047,.056)
  }
  round(silver,2.414,-.147,y25+6.73,.092,5.65)
  for(const h of [4.21,5.8,7.4,9.31])round(slate,2.414,-.147,y25+h,.106,.063)
  f.box(brick,3.229,5.676,7.416,2.114,3.851,3.27)
  f.box(slate,1.106,3.805,9.914,2.34,7.741,.152)
  f.box(dark,.61,-.054,6.501,1.04,.184,6.698)
  for(let j=0;j<5;j++){
    f.panel(.609,-.154,3.948+j*1.266,.909,1.188,c=>gradient(c,.92,1.19,'#426070','#95abaf'),52)
    f.box(silver,.537,-.186,3.946+j*1.266,.043,.042,1.196)
  }
  for(let i=0;i<5;i++)f.box(grey,2.691+i*.342,3.889,8.203,.051,.051,2.065)
  f.box(k.green,3.36,3.967,8.181,1.616,.12,1.817)
  for(const x of [.054,1.631,3.252])f.box(wine,x,.141,1.31,.168,.339,2.642)
  f.box(cream,3.775,.103,1.45,1.132,.234,2.912)
  f.box(k.wall,3.746,-.047,1.091,.825,.087,2.159)
  panelText(k,f,3.761,-.14,1.708,.541,.205,'주차금지',red,paper,.091)
  f.box(k.silver,3.445,-.152,.909,.047,.117,.123)
  f.box(wine,2.868,-.118,3.228,3.144,.265,1.411)
  f.panel(2.868,-.266,3.228,3.121,1.397,c=>{
    gradient(c,3.121,1.397,'#cb3526','#a91a15')
    c.save();c.translate(.049,.186);c.scale(.88,.88);mascot(c);c.restore()
    lettering(c,'짜오차이족발덮밥',.604,.179,.13,1.081,paper)
    lettering(c,'招财',1.608,.589,.478,1.129,paper)
    lettering(c,'猪脚饭',2.476,.879,.341,1.148,paper)
  },217)
  panelText(k,f,2.423,-.231,2.265,1.506,.369,'짜오차이족발덮밥',red,paper,.145)
  panelText(k,f,1.616,-.263,1.772,.239,.205,'25','#192940',paper)
  f.box(cream,.626,-.212,3.431,1.404,.339,2.106)
  f.panel(.626,-.392,3.431,1.387,2.089,c=>{
    gradient(c,1.388,2.09,'#f7f3ed','#d4d0c9')
    for(const [j,v] of [...'엄마손식당'].entries())lettering(c,v,.624,.23+j*.385,.401,.65,j<3?black:red)
    lettering(c,'2F',1.181,1.896,.201,.325,black)
  },192)
  round(k.lamp,.686,-.186,y25+2.194,.127,.231)
  for(const [x,text] of [[.049,'김치두루치기'],[1.505,'엄마손식당']] as const){
    f.panel(x,-.251,1.051,.247,2.009,c=>{
      gradient(c,.25,2.011,gold,'#e4a620')
      for(const [j,ch] of [...text].entries())lettering(c,ch,.124,.142+j*.246,.177,.215,j%2?red:black)
      lettering(c,'2F',.124,1.791,.132,.215,black)
    })
  }
  // Open glass leaf, illuminated jamb, exterior menu stand and stacked chair.
  const leaf=facade(k,y25,3.065,-.043,-1.27)
  leaf.glass(0,.985,.061,2.076,k.green)
  leaf.box(silver,.812,-.051,1.134,.031,.053,.511)
  for(let i=0;i<17;i++)f.box([k.red,k.green,k.lamp][i%3],1.82,.195,.213+i*.111,.044,.049,.046)
  f.box(grey,1.604,-.538,.612,.229,.69,1.224)
  for(const side of [-1,1])f.box(wine,3.487+side*.264,-1.263,.277,.048,.373,.558)
  specials(k,f,3.523,-1.269,1.006,['족발덮밥','족발국수','돼지고기'])
  f.box(k.wood,4.245,-.321,.459,.419,.436,.073)
  f.box(k.wood,4.245,-.139,.707,.409,.083,.47)
  for(const side of [-1,1])f.box(k.wood,4.247+side*.172,-.302,.218,.056,.35,.439)
  for(const [u,w,h] of [[-2.579,.772,1.42],[-1.647,.742,.655]]){
    f.box(ivory,u,-.266,h*.5,w,.459,h)
    for(let j=0;j<h/.073-1;j++)f.box(slate,u,-.514,.074+j*.073,w-.136,.039,.037)
    f.box(grey,u,-.525,h*.86,w-.156,.021,.064)
  }
  f.box(silver,-3.312,-.224,.317,.385,.425,.624)
  f.box(paint('#3287ac'),-3.311,-.228,.647,.409,.458,.062)
  // Bent stainless exhaust along the right return.
  const duct=paint('#a3acb4')
  round(duct,4.534,-.186,y25+3.239,.146,2.369)
  for(let j=0;j<10;j++)round(slate,4.534,-.186,y25+2.212+j*.226,.149,.023)
  f.box(duct,4.183,-.175,2.206,.862,.253,.252)
  f.box(duct,4.518,1.963,4.418,.271,4.566,.261)
  for(let i=0;i<8;i++)f.box(silver,4.518,.087+i*.527,4.413,.298,.028,.288)
}

export function draw25(k:RowKit){
  upperAndLower(k)
  eastFront(k)
}

export function drawDongne(k:RowKit,unit:Unit){
  const {w,building:[h]}=unit
  const {box,wood,dark,slate,grey,ivory,lettering,gradient}=k
  const f=facade(k,dongBase,0,0,0),b=facade(k,dongFloor,0,0,0)
  const drop=dongBase-dongFloor,d=dongDepth,[l,r]=dongDoor,end=dongStart+dongSteps*dongRun
  const stone=k.paint('#63504a')
  f.box(stone,w/2,d/2,(h+2.795)/2,w,d,h-2.795)
  f.box(slate,w/2,d/2,h,w+.132,d+.199,.11)
  for(const a of [4.901,7.943]){
    f.box(dark,w/2,-.055,a,w-.52,.111,1.704)
    for(let i=0;i<3;i++){
      f.panel(.995+i*1.339,-.121,a,1.26,1.582,c=>gradient(c,1.26,1.582,'#343437','#606164'),51)
      for(let j=0;j<14;j++)f.box(grey,.995+i*1.339,-.162,a-.682+j*.105,1.27,.048,.038)
    }
    f.box(ivory,w/2,-.093,a-.919,w-.34,.241,.092)
  }
  f.box(stone,l/2,.078,1.426,l,.231,2.86)
  f.box(grey,4.5,.064,1.429,.281,.153,2.859)
  f.box(wood,l/2,-.079,1.15,l-.289,.079,2.243)
  for(let j=0;j<26;j++)f.box(stone,.218+j*.091,-.14,1.15,.059,.067,2.16)
  f.box(dark,w/2,-.249,2.789,w,.711,.352)
  f.panel(3.543,-.116,2.289,1.614,.46,c=>{
    gradient(c,1.615,.464,'#ffdf5a','#f5bd23')
    lettering(c,'동네',.405,.228,.314,.715,black)
    lettering(c,'한식전문 B1',1.161,.241,.141,.768,black)
  },218)
  f.box(ivory,2.397,-.521,3.744,1.12,1.008,1.523)
  for(const p of [facade(k,dongBase,2.397,-1.037,0),facade(k,dongBase,2.968,-.522,Math.PI/2)]){
    p.panel(0,0,3.744,1.015,1.526,c=>{
      gradient(c,1.016,1.53,'#fcf8f7','#dfdede')
      lettering(c,'동',.493,.387,.531,.816,'#991e28')
      lettering(c,'네',.493,1.129,.531,.816,'#991e28')
    })
  }
  f.panel(3.826,-.622,4.011,1.264,1.264,c=>{
    c.fillStyle=red;c.beginPath();c.arc(.632,.632,.621,0,2*Math.PI);c.fill()
    for(const [j,t] of ['招财','猪脚饭','족발덮밥'].entries())lettering(c,t,.631,.308+j*.329,j===2?.169:.309,1.038,paper)
  },191,.999)
  b.box(k.tile,w/2,d/2,-.093,w,d,.186)
  b.box(ivory,w/2,d-.075,1.31,w,.146,2.689)
  for(const x of [.062,w-.062])b.box(stone,x,d/2,2.661,.126,d,5.339)
  b.box(wood,l/2,end/2,drop/2,l,end,drop)
  b.box(ivory,l-.067,end/2,drop+.045,.129,end,5.381)
  b.box(ivory,r+.082,end/2,drop+.045,.14,end,5.381)
  b.box(ivory,w/2,(d+end)/2,drop+.021,w,d-end,.086)
  f.box(stone,w/2,end+.076,1.391,w,.152,2.782)
  f.box(dark,w/2,d/2,2.742,w,d,.177)
  stairs(k,dongBase,l,r,dongSteps,-1,dongStart,dongRun)
  for(let j=0;j<4;j++)b.box(k.lamp,l+.012,.735+j*.828,drop+.561-j*.53,.026,.193,.081)
  const poster=facade(k,dongBase,l+.015,1.362,Math.PI/2)
  specials(k,poster,0,0,.441,['김치찌개','제육볶음','된장찌개'])
  b.box(wood,w/2,9.931,.474,w-.31,.773,.948)
  b.box(slate,w/2,9.931,.969,w-.24,.792,.061)
  panelText(k,b,2.342,10.292,1.739,3.958,.604,'동네    한식전문',gold,black,.315)
  dining(k,dongFloor,dongTables,false)
}
