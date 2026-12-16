import {Color,IcosahedronGeometry,InstancedMesh,MeshLambertMaterial,Object3D} from 'three'
import {drawQuanBasement} from './ku-27-quan'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {facade,shell} from './ku-27-corners'
import {shops27,shabuSeats,copierRows,bollards27} from './ku-27-dining-layout'

export function drawDining27(k:RowKit,unit:Unit){
  const {label,w,depth:d,front:{base:y,plan:{doorLeft:l,doorRight:r}},building:[h]}=unit
  if(!(label in shops27))return false
  const shabu=label==='SHABURO 21',print=unit.use==='print',quan=label==='QUAN BUI',katsu=label==='백호카츠',hyo=label==='효이당'
  const {surface,lettering,gradient,random,paint,dark,wood,slate,silver,ivory,grey,green,lamp,gold,round}=k
  const m=w/2,frame=paint('#282122'),oak=paint('#ac7852'),linen=paint('#eadfc8'),teal=paint('#21574f')
  const {box,panel,glass}=facade(k,y,0,0,0)
  const black='#201f23',paper='#f8f0da'
  function board(text:string,x:number,z:number,a:number,b:number,t:number,bg:string,ink:string,size=t*.67){
    box(frame,x,z+.044,a,b+.038,.076,t+.037)
    panel(x,z,a,b,t,c=>{
      c.fillStyle=bg;c.fillRect(0,0,b,t)
      lettering(c,text,b/2,t*.53,size,b*.934,ink)
    },192)
  }
  function texture(x:number,z:number,a:number,b:number,t:number,tone:string,bw:number,bh:number,brick=false,turn=0){
    const face=surface(x,z,y+a,b,t,c=>{
      c.fillStyle=brick?'#937f73':'#746d69';c.fillRect(0,0,b,t)
      for(let j=0;j<t/bh;j++)for(let i=0;i<=b/bw+1;i++){
        const u=(i-(brick&&j%2?.5:0))*bw,v=j*bh
        c.fillStyle=tone;c.fillRect(u,v,bw-.011,bh-.009)
        c.fillStyle='rgba(32,23,23,'+random()*(brick?.41:.085)+')'
        c.fillRect(u,v,bw-.011,bh-.009)
        c.fillStyle='#ffffff29';c.fillRect(u,v,bw-.01,.014)
      }
      for(let i=0;i<b*t*78;i++){
        c.fillStyle=i%2?'#ffffff18':'#20181018'
        c.fillRect(random()*b,random()*t,.021,.014)
      }
    },1,1,brick?74:48)
    face.rotation.y=turn
  }
  function pane(x:number,a:number,b:number,t:number,div=2,z=-.093){
    box(frame,x,z+.053,a,b+.085,.118,t+.084)
    panel(x,z-.011,a,b,t,c=>{
      gradient(c,b,t,'#283844','#445968')
      for(let j=0;j<div;j++){
        c.fillStyle=random()>.47?'#131b2477':'#cfb9a939'
        c.fillRect(b*j/div,0,b/div-.017,t)
        if(random()>.46)for(let i=0;i<14;i++){
          c.fillStyle='rgba(12,15,21,'+random()*.23+')'
          c.fillRect(b*j/div+i*b/(div*14),0,.039,t)
        }
      }
      c.fillStyle='#17192454';c.fillRect(0,0,b,t*.12)
      c.fillStyle='#bbd7e91c';c.fillRect(.05,t*.19,b*.54,t*.6)
    },64)
    for(let j=1;j<div;j++)box(frame,x-b/2+j*b/div,z-.036,a,.054,.057,t)
    box(silver,x,z+.012,a-t/2-.059,b+.147,.237,.059)
  }
  function awning(x:number,b:number,a:number,depth:number,tone:string,alternate='',n=1){
    const alpha=.261,mat=paint(tone),other=alternate?paint(alternate):mat
    for(let i=0;i<n;i++){
      const cloth=i%2?other:mat,u=x-b/2+(i+.5)*b/n
      const mesh=surface(u,-depth*.5,y+a,b/n+.002,depth/Math.cos(alpha),c=>{
        const width=b/n
        c.fillStyle=i%2?alternate:tone;c.fillRect(0,0,width,depth*1.1)
        for(let j=0;j<width*30;j++){
          c.fillStyle='rgba(60,45,35,'+random()*.082+')';c.fillRect(j/30,0,.031,depth*1.1)
        }
      },1,1,65)
      mesh.rotation.x=alpha-Math.PI/2
      box(cloth,u,-depth,a-depth*.134-.092,b/n+.001,.057,.186)
    }
    for(const u of [x-b/2+.036,x+b/2-.036])box(slate,u,-depth/2,a-.192,.038,depth,.042)
    box(silver,x,-depth,a-depth*.134,b+.049,.055,.043)
  }
  if(quan)drawQuanBasement(k,unit)
  else{
    shell(k,unit,0)
    box(k.wall,w-.062,d/2,1.335,.124,d,2.67)
  }
  box(frame,m,d/2,h,w+.052,d+.133,.108)
  // No. 27 has one granite frontage and a common glazed stair spanning the two tenancies.
  if(shabu){
    const span=w+4.14
    texture(span/2,-.018,(h+3.45)/2,span,h-3.45,'#b39289',1.417,.93)
    texture(.004-.02,d/2,(h+3.45)/2,d,h-3.45,'#ae9084',1.44,.93,false,-Math.PI/2)
    box(dark,.809,-.042,(h+3.45)/2,1.553,.132,h-3.45)
    for(let j=0;j<10;j++)pane(.799,4.24+j*1.534,1.353,1.398,1,-.156)
    for(let j=0;j<5;j++){
      const a=5.126+j*3.056
      for(const x of [4.063,7.524,10.927])pane(x,a,1.873,1.39)
      pane(2.476,a,.435,2.646,1)
      box(ivory,2.49,-.24,a-1.013,.429,.446,.364)
      for(let i=0;i<5;i++)box(grey,2.488,-.47,a-1.141+i*.058,.342,.026,.017)
    }
    texture(1.31,-.049,1.713,2.62,3.45,'#4a3d3b',.62,.561)
    box(dark,1.705,-.093,1.306,1.563,.105,2.562)
    for(const x of [1.359,2.052]){
      pane(x,1.314,.624,2.336,1,-.172)
      box(gold,x,-.228,1.061,.61,.057,.052)
    }
    board('27',.341,-.132,2.41,.359,.269,'#19274f',paper)
    for(const x of [2.725,5.292,8.262])box(linen,x,-.092,1.341,.21,.371,2.692)
    box(linen,4.028,-.134,2.96,2.791,.304,1.061)
    panel(4.028,-.296,2.965,.84,.84,c=>{
      c.strokeStyle='#a5855b';c.lineWidth=.034;c.beginPath();c.arc(.42,.42,.384,0,Math.PI*2);c.stroke()
      c.beginPath();c.moveTo(.072,.434);c.lineTo(.42,.209);c.lineTo(.768,.434);c.stroke()
      c.strokeRect(.21,.441,.42,.19)
    },230,.999)
    glass(2.823,l,.083,2.404,gold)
    glass(r,5.189,.083,2.404,gold)
    glass(5.399,8.087,.39,2.542,oak)
    box(k.wall,6.746,-.021,.226,2.78,.174,.452)
    panel(6.745,-.066,1.122,2.661,.566,c=>{
      c.fillStyle='#efe4d284';c.fillRect(0,0,2.661,.566)
      lettering(c,'SHABURO 21',1.33,.263,.125,1.45,'#f9f7ee')
    },136,.57)
    board(label,7.478,-.131,2.786,1.612,.271,'#302729',paper,.184)
    round(grey,2.768,-.478,y+.289,.229,.571)
    foliage(k,2.76,-.48,y+.949,.371,118)
  }
  if(shabu||print)texture(m,-.042,3.07,w,.88,'#534643',1.277,.879)
  if(print){
    texture(w+.017,d/2,(h+3.45)/2,d,h-3.45,'#ae9084',1.42,.95,false,Math.PI/2)
    for(let j=0;j<5;j++)for(const z of [1.827,4.86]){
      box(slate,w+.052,z,4.927+j*3.06,.097,2.146,.67)
      box(dark,w+.112,z,4.927+j*3.06,.05,1.993,.582)
    }
    glass(.15,l,.153,2.58,silver);glass(r,w-.15,.153,2.58,silver)
    for(const x of [.078,w-.078])box(grey,x,0,1.353,.152,.17,2.71)
    panel(m,-.159,3.131,w-.12,.55,c=>{
      gradient(c,w,.55,'#213b5b','#1a365c')
      lettering(c,'프린트카페',.361,.272,.11,.617,paper)
      lettering(c,'PRINT CAFE',1.866,.28,.456,2.37,'#fcfcf7')
      c.fillStyle='#f4f0de';c.fillRect(3.125,0,.445,.55)
      lettering(c,'24',3.347,.194,.231,.421,'#28578a')
      lettering(c,'HOURS',3.347,.398,.087,.405,'#28578a')
      lettering(c,'고려대점',3.79,.275,.082,.359,paper)
    },235)
    awning(m,w-.106,2.733,1.084,'#258ede')
    board('프린트카페',3.459,-1.131,2.491,.863,.18,'#2074ba',paper,.127)
    // Steel end mullion and granite edge of the print shop.
    box(grey,w-.082,.01,1.383,.159,.211,2.775)
    // Open yard and roofed vehicle bay north of the print shop.
    box(slate,8.66,3.54,2.722,9.031,7.04,.193)
    box(green,8.66,.181,2.63,9.031,.241,.363)
    box(grey,8.66,6.894,1.21,9.031,.241,2.851)
    for(let i=0;i<24;i++)box(silver,8.66,6.727,.046+i*.103,8.92,.079,.096)
    for(const z of bollards27){
      round(silver,unit.front.z-z,-2.96,y+.304,.056,.788)
      round(gold,unit.front.z-z,-2.96,y+.561,.059,.094)
      round(k.red,unit.front.z-z,-2.96,y+.641,.06,.046)
    }
    box(dark,13.622,2.984,.702,.739,9.96,1.676)
    box(dark,12.157,-1.926,.702,3.234,.242,1.676)
    for(let j=0;j<3;j++)for(let i=0;i<7;i++)box(slate,10.783+i*.443,-2.071,.184+j*.527,.398,.057,.464)
    board('M I R A C L E',12.169,-2.134,.734,2.76,.371,'#212223',paper,.197)
    round(wood,10.941,-.937,y+1.449,.121,3.01)
    for(const dir of [-1,1])k.box(wood,10.941+dir*.32,-.937,y+2.181,.087,.086,1.412,-dir*.534)
    foliage(k,10.941,-.72,y+3.261,1.73,1540)
    for(const x of [-2.262,3.137]){
      box(k.wall,x,-1.845,.039,.137,1.089,.138)
      box(silver,x,-1.845,.114,.146,1.085,.024)
    }
  }
  if(katsu){
    texture(m,-.015,(h+2.67)/2,w,h-2.67,'#e7ded0',1.397,1.059)
    for(const side of [-1,1]){
      const x=m+side*(m+.015)
      texture(x,d/2,h/2,d,h,'#dfd8cb',1.36,1.03,false,side*Math.PI/2)
      for(let j=0;j<4;j++){
        const a=4.789+3.088*j
        box(frame,x+side*.04,2.81,a,.09,1.18,1.65)
        box(teal,x+side*.097,2.81,a,.04,1.04,1.51)
        box(silver,x+side*.123,2.81,a-.326,.038,1.07,.044)
      }
    }
    const name=surface(w+.058,2.81,y+h-1.59,4.46,1.17,c=>{
      lettering(c,'RUGO',2.23,.58,1.04,4.37,'#262a32')
    },.999,1,90)
    name.rotation.y=Math.PI/2
    for(let j=0;j<5;j++){
      const a=4.819+j*3.019
      for(const x of [1.63,5.394,10.799])pane(x,a,1.85,1.381)
      for(const x of [3.598,7.377,8.683])pane(x,a,.571,.663,1)
    }
    box(linen,2.39,.004,1.311,4.751,.081,2.692)
    for(let i=0;i<29;i++)box(silver,2.335,-.064,.047+i*.086,4.281,.05,.081)
    box(grey,2.335,-.102,1.19,.051,.047,2.42)
    for(const [x,b] of [[4.86,.659],[6.888,.59],[12.366,.66]])box(linen,x,.03,1.33,b,.209,2.66)
    glass(5.182,6.595,.231,2.49,dark);glass(r,12.089,.204,2.49,dark,2)
    board('34',4.833,-.155,2.103,.331,.253,'#142641',paper)
    board(label,10.945,-.209,3.209,1.911,.521,'#e4dcd2','#211c1b',.354)
    awning(8.529,8.018,2.869,1.007,'#e7d5bf')
    board(label,11.877,-1.051,2.647,.854,.176,'#dbc7ac',black,.117)
    for(const [x,z,t] of [[6.888,-.129,.489],[12.252,-.482,.632]]){
      box(frame,x,z,2.013,t,t,t)
      panel(x,z-t/2-.01,2.013,t,t,c=>{
        c.fillStyle='#e8ded5';c.fillRect(0,0,t,t)
        c.strokeStyle='#342826';c.lineWidth=.016
        for(const [u,v,a] of [[.5,.5,.437],[.5,.533,.267],[.312,.317,.075],[.69,.317,.075],[.5,.634,.084]]){
          c.beginPath();c.arc(t*u,t*v,t*a,0,Math.PI*2);c.stroke()
        }
        c.fillStyle='#392f2b'
        for(const u of [.409,.587])c.fillRect(t*u,t*.494,.024,.027)
      },253)
    }
    for(const x of [5.151,5.703,6.255,9.879,10.431,10.983]){
      box(teal,x,-.345,.436,.517,.446,.079)
      box(teal,x,-.132,.665,.484,.069,.404)
      for(const side of [-1,1])box(dark,x+side*.185,-.345,.231,.046,.391,.412)
    }
    const blue=paint('#1999c7')
    for(let j=0;j<3;j++)box(blue,11.948,-.345,.158+j*.324,.723,.486,.116)
    for(const x of [11.633,12.277])box(dark,x,-.356,.498,.04,.043,.818)
  }
  if(hyo){
    const greyWall=paint('#968f88')
    texture(.881,-.031,h/2,1.762,h,'#84817d',1.751,.075)
    box(frame,.771,-.105,1.178,1.542,.197,2.718)
    texture(-.016,d/2,h/2,d,h,'#98938e',1.591,.081,false,-Math.PI/2)
    for(let j=0;j<3;j++){
      const a=4.71+j*3.12
      box(dark,4.741,-.061,a,5.946,.105,2.56)
      pane(6.182,a,2.738,2.172,1,-.162)
      box(slate,4.6,-.118,a,.239,.314,2.497)
      box(greyWall,4.741,-.36,a-.953,5.949,.809,.811)
      box(greyWall,4.741,-.359,a+1.328,5.949,.822,.737)
      box(greyWall,1.807,-.33,a,.239,.798,2.239)
      box(silver,3.286,-.488,a-.118,1.304,.415,.682)
      for(let i=0;i<9;i++)box(grey,3.264,-.704,a-.392+i*.069,1.179,.037,.027)
      round(linen,3.007,-.409,y+a+.881,.125,.067)
    }
    for(const [x,b] of [[2.025,1.05],[4.288,.477],[7.231,.953]])box(frame,x,-.019,1.328,b,.124,2.689)
    // Keep the door opening clear through the black surround.
    box(dark,4.613,-.174,2.594,6.191,.38,.286)
    panel(2.041,-.171,1.258,1.021,2.518,c=>{
      gradient(c,1.021,2.518,'#231f1b','#151519')
      for(const [j,s] of [...label].entries())lettering(c,s,.51,.309+j*.405,.295,.52,'#d0b477')
      lettering(c,'OPEN',.351,1.901,.105,.542,paper)
      lettering(c,'CLOSE',.351,2.133,.103,.558,paper)
    })
    for(const x of [2.566,4.107])box(wood,x,-.101,1.26,.126,.183,2.506)
    glass(4.521,6.753,.356,2.37,wood)
    panel(5.637,-.098,1.377,2.219,2.001,c=>{
      for(const dir of [1,-1]){
        c.save();if(dir<0){c.translate(2.219,0);c.scale(-1,1)}
        for(let j=0;j<14;j++){
          c.fillStyle=j%2?'#41584b':'#516b54'
          c.beginPath();c.moveTo(j*.064,0);c.lineTo(j*.064+.071,0)
          c.quadraticCurveTo(.153+j*.039,.899,.113+j*.009,1.235)
          c.lineTo(.012+j*.01,2.004);c.lineTo(0,2.004);c.fill()
        }
        c.restore()
      }
    },124,.905)
    box(wood,5.89,-.321,.345,2.812,.571,.134)
    for(const x of [4.711,5.839,7.056])box(frame,x,-.296,.149,.121,.44,.318)
    board(label,4.283,-.213,1.837,.317,.312,'#ad864c',black,.081)
    awning(5.897,3.517,2.679,.975,'#272324','#e5e0d9',33)
    for(const x of [4.48,7.26])round(linen,x,-.493,y+2.155,.066,.206)
  }
  if(quan){
    texture(m,-.012,(h+2.68)/2,w,h-2.68,'#753d32',.232,.086,true)
    texture(-.022,d/2,h/2,d,h,'#703a32',.232,.086,true,-Math.PI/2)
    for(let i=0;i<2;i++){
      pane(1.572,4.69+i*3.198,i?2.789:1.794,1.782)
      pane(4.081,4.692+i*3.196,1.754,2.868)
      box(silver,1.558,-.162,6.423+i*3.083,3.17,.313,.25)
    }
    for(const [x,b,a,t] of [[.287,.574,1.303,2.623],[1.516,2.965,.437,.889],[2.809,.693,1.314,2.63],[4.824,.503,1.311,2.638],[1.563,3.122,2.691,1.176]]){
      box(gold,x,.049,a,b,.219,t)
      texture(x,-.072,a,b,t,'#edc459',.261,.086,true)
    }
    glass(.581,2.47,.907,2.094,frame,3)
    box(oak,1.485,-.186,.841,2.297,.394,.084)
    for(let i=0;i<11;i++)box(dark,1.55,-.133-i*.062,2.582-i*.031,3.08,.094,.054)
    for(const x of [.672,1.742,2.465])round(lamp,x,-.456,y+2.188,.035,.084)
    box(teal,4.078,-.296,2.898,2.01,.696,.394)
    for(let j=0;j<18;j++)box(j%2?grey:k.wall,3.139+j*.111,-.531,2.528,.109,.988+random()*.265,.086)
    box(frame,4.916,-.422,2.017,.057,.861,.071)
    panel(4.914,-.879,2.074,.822,.822,c=>{
      for(const [r,col] of [[.404,'#643227'],[.386,'#f6e7c9'],[.331,'#ab5844'],[.322,'#f9ebd1']] as const){
        c.fillStyle=col;c.beginPath();c.arc(.411,.411,r,0,Math.PI*2);c.fill()
      }
      lettering(c,'QUAN BUI',.411,.572,.091,.538,'#92382f')
      c.strokeStyle='#95382c';c.lineWidth=.012
      c.beginPath();c.moveTo(.225,.328);c.lineTo(.587,.328);c.moveTo(.411,.241);c.lineTo(.411,.473);c.stroke()
      for(const x of [.261,.55]){c.beginPath();c.arc(x,.401,.062,0,Math.PI);c.fillStyle='#95382c';c.fill()}
    },226,.999)
  }
  if(quan)return true
  // Leaves folded into the threshold, as wide as the walkable opening.
  for(const dir of [-1,1]){
    const x=dir<0?l+.038:r-.038,reach=(r-l)/2,trim=hyo?wood:shabu?gold:dark
    if(print)continue
    box(k.glass,x,reach/2,1.225,.031,reach,2.384)
    for(const a of [.074,2.406])box(trim,x,reach/2,a,.059,reach,.067)
    for(const z of [.039,reach-.024])box(trim,x,z,1.224,.069,.069,2.363)
    if(hyo){
      box(wood,x,reach/2,.453,.099,reach,.891)
      box(wood,x,reach/2,2.128,.099,reach,.566)
    }
    box(trim,x-dir*.065,reach-.126,1.107,.051,.051,.45)
  }
  if(print)for(const x of [l-.439,r+.443]){
    box(k.glass,x,-.063,1.247,.879,.049,2.416)
    box(silver,x,-.097,.094,.88,.047,.095)
    box(silver,x,-.097,2.43,.88,.047,.078)
  }
  function ad(x:number,z:number,b:number,title:string,color:string){
    box(frame,x,z,.088,b+.1,.351,.135)
    box(frame,x,z,.86,b,.075,1.51)
    panel(x,z-.044,.869,b-.033,1.439,c=>{
      gradient(c,b,1.44,color,'#211b1c')
      lettering(c,title,b/2,.132,.092,b*.896,paper)
      for(let i=0;i<3;i++){
        const u=b*.46,a=.404+i*.395
        c.fillStyle='#e1d8bc';c.beginPath();c.ellipse(u,a,b*.356,.147,0,0,Math.PI*2);c.fill()
        for(let j=0;j<36;j++){
          c.fillStyle=['#8d4620','#bd6529','#e69b4a','#64874f'][j%4]
          c.fillRect(u+random()*b*.42-b*.218,a+random()*.15-.093,.049,.03)
        }
      }
    },202)
  }
  if(katsu)ad(5.55,-1.45,.723,'백호카츠','#40252a')
  if(print){
    ad(-.032,-.534,.589,'SHABURO 21','#583722')
    box(frame,3.775,-2.721,.872,.726,.091,1.396)
    panel(3.775,-2.774,.872,.685,1.353,c=>{
      gradient(c,.685,1.353,'#1fa2dc','#1168b6')
      c.fillStyle='#f8f8f4';c.fillRect(0,0,.685,.486)
      lettering(c,'PRINT CAFE',.342,.069,.079,.581,'#2088af')
      // A paper feed and output tray above the six services.
      c.fillStyle='#328497';c.fillRect(.157,.231,.362,.173)
      c.fillStyle='#c9ebf0';c.fillRect(.215,.151,.238,.123)
      c.fillStyle='#17506a';c.fillRect(.194,.321,.289,.066)
      c.fillStyle='#fff';c.fillRect(.214,.349,.245,.103)
      for(const [j,row] of ['복 사  |  출 력','스 캔  |  팩 스','제 본  |  코 팅'].entries())
        lettering(c,row,.342,.64+j*.246,.091,.583,'#fff')
    },213)
    box(slate,3.775,-2.721,.281,.067,.071,.536)
    box(dark,3.775,-2.721,.092,.716,.343,.151)
  }
  if(shabu)ad(1.568,-2.95,.681,label,'#8c725f')
  // Lighting, utensils and counters respect the clear strip between fixtures.
  const aisle=(l+r)/2
  for(const x of [aisle-.426,aisle+.426])box(lamp,x,3.976,2.599,.077,6.728,.044)
  const end=katsu?10.31:print?6.447:shabu?6.992:6.887,start=katsu?4.647:shabu?2.667:hyo?1.498:.15
  box(wood,(start+w)/2,end,.471,w-start-.149,.747,.932)
  box(linen,(start+w)/2,end,.961,w-start-.119,.826,.056)
  board(print?'PRINT  ·  SCAN  ·  COPY':label,(start+w)/2,d-.175,1.816,w-start-.461,.658,print?'#266fb9':'#342921',paper,.244)
  if(print){
    const screen=paint('#7aa9c1')
    for(const z of copierRows){
      box(linen,.573,z,.568,.739,1.417,1.121)
      box(slate,.572,z,1.048,.758,1.312,.175)
      box(silver,.577,z,1.224,.705,1.281,.193)
      for(const a of [.283,.547,.837])box(grey,.952,z,a,.025,1.288,.036)
      box(dark,.973,z-.312,1.179,.098,.457,.276)
      box(screen,1.03,z-.312,1.179,.025,.371,.208)
      box(linen,3.56,z,.782,.84,1.584,.075)
      box(slate,3.907,z,.372,.049,1.555,.737)
      box(dark,3.681,z,1.017,.151,.171,.364)
      box(dark,3.645,z,1.321,.096,.87,.543)
      const monitor=surface(3.589,z,y+1.32,.795,.469,c=>{
        gradient(c,.795,.469,'#216fb3','#1d3964')
        lettering(c,'PRINT CAFE',.392,.182,.098,.696,paper)
        lettering(c,'인쇄   복사   스캔',.392,.318,.058,.598,paper)
      })
      monitor.rotation.y=-Math.PI/2
      box(slate,3.331,z,.839,.206,.642,.031)
    }
    for(let i=0;i<3;i++)box(ivory,1.127+i*.903,end,1.082,.683,.485,.181)
  }else if(shabu){
    for(const side of [-1,1]){
      const u=5.991
      const bar=side>0?u:2.863
      box(wood,bar,3.887,.474,side>0?.982:.392,5.219,.944)
      box(oak,bar,3.887,.964,side>0?1.058:.425,5.229,.083)
      if(side<0)continue
      for(const z of shabuSeats){
        box(dark,u,z,1.021,.472,.476,.028)
        round(silver,u,z,y+1.116,.184,.157)
        round(wood,u,z,y+1.198,.162,.012)
        for(const dir of [-1,1])box(slate,u+dir*.226,z,1.135,.126,.076,.043)
        round(ivory,u-.349,z+.172,y+1.039,.081,.068)
        box(dark,u-.705,z,.286,.082,.082,.549)
        box(oak,u-.705,z,.528,.431,.469,.071)
        box(wood,u-.901,z,.736,.048,.444,.432)
        round(frame,u,z,y+2.35,.012,.514)
        round(lamp,u,z,y+2.097,.124,.129)
      }
    }
    box(wood,7.665,3.876,.457,.996,5.211,.915)
    for(const z of shabuSeats)for(let i=0;i<3;i++)round(linen,7.526,z,y+.94+i*.047,.145,.045)
    box(wood,2.573,3.77,1.283,.166,7.419,2.606)
  }else{
    const centers=katsu?[5.767,10.43]:[5.72]
    for(const x of centers)for(const z of katsu?[2.126,3.816,5.506,7.196,8.886]:[2.18,3.927,5.64]){
      const four=katsu&&x>8&&z>3
      box(oak,x,z,.749,four?1.588:1.048,.791,.08)
      box(frame,x,z,.37,.267,.31,.741)
      for(const side of [-1,1])for(const offset of four?[-.382,.382]:[0]){
        const a=z+side*.597,u=x+offset
        box(wood,u,a,.436,.591,.451,.081)
        box(frame,u,a,.22,.331,.27,.434)
        box(wood,u,a+side*.178,.691,.591,.06,.48)
        round(ivory,u,z+side*.175,y+.816,.136,.035)
        round(green,u+.244,z+side*.181,y+.866,.059,.153)
      }
      if(katsu){
        const u=x+(four?.578:.356)
        box(dark,u,z,.926,.265,.072,.251)
        panel(u,z-.041,.927,.233,.197,c=>{
          c.fillStyle='#fcf6ee';c.fillRect(0,0,.233,.197)
          lettering(c,'백호카츠',.116,.047,.042,.211,'#502b1e')
          for(let j=0;j<3;j++){
            c.fillStyle=j%2?'#ba7049':'#8c462b'
            c.fillRect(.016+j*.071,.095,.058,.076)
          }
        },280)
      }
      round(frame,x,z,y+2.328,.011,.593)
      round(lamp,x,z,y+2.032,.133,.138)
    }
    if(katsu||hyo){
      const edge=katsu?4.516:1.395
      box(frame,edge,d/2,1.297,.182,d-.096,2.639)
      box(wood,edge+.358,3.864,.426,.564,4.761,.858)
    }
  }
  return true
}

// A single draw call for the foliage at each scale, from planter to driveway tree.
function foliage(k:RowKit,x:number,z:number,y:number,size:number,count:number){
  const shape=new IcosahedronGeometry(1,0),mat=new MeshLambertMaterial()
  const mesh=new InstancedMesh(shape,mat,count),o=new Object3D(),rand=k.random
  const color=new Color()
  for(let j=0;j<count;j++){
    const a=j*2.39996,v=rand()*2-1,r=size*Math.sqrt(1-v*v)*(.33+.67*Math.sqrt(rand()))
    o.position.set(x+r*Math.cos(a),y+size*v*.809,-z+r*Math.sin(a))
    o.rotation.set(rand(),-a,v,'YXZ')
    const q=size*(count>200?.104:.283)*(.647+rand()*.664)
    o.scale.set(q,.298*q,.632*q)
    o.updateMatrix();mesh.setMatrixAt(j,o.matrix)
    mesh.setColorAt(j,color.setHSL(.202+.095*rand(),.316+rand()*.39,.175+.06*v+.121*rand()).multiplyScalar(.57))
  }
  k.g.add(mesh);k.resources.push(mesh,shape,mat)
}
