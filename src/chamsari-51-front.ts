import type {RowKit} from './ku-anam138'
import {base51 as y,ramp51,carts51,floor51} from './chamsari-51-layout'

function fascia(k:RowKit,l:number,r:number,b:number,t:number,color:string,title:string,ink:string,size:number){
  const w=r-l,h=t-b,m=(r+l)/2
  k.box(k.slate,m,-.104,(b+t)/2,w,.247,h)
  k.surface(m,-.236,(b+t)/2,w,h,c=>{
    k.gradient(c,w,h,color,color)
    for(let i=0;i<w;i+=1.49){c.fillStyle='#12111730';c.fillRect(i,0,.012,h)}
    k.lettering(c,title,w/2,h*.519,size,w*.93,ink)
  },1,1,120)
}

function windows(k:RowKit,l:number,r:number,b:number,t:number,n:number,clear=false){
  const m=(l+r)/2,w=r-l,h=t-b
  k.surface(m,.026,(b+t)/2,w,h,c=>{
    k.gradient(c,w,h,'#5b858c','#183137')
    for(let j=0;j<n;j++){
      const x=w*j/n,f=w/n
      c.fillStyle=j%3?'#71879033':'#18243144';c.fillRect(x,0,f,h)
      c.fillStyle='#d7d6c322';c.fillRect(x,h*.42,f,h*.58)
      for(let i=0;i<3;i++){
        c.fillStyle='#11242955';c.fillRect(x+f*(i+.15)/3,h*.486,f*.245,h*.295)
      }
    }
    for(let i=0;i<4;i++){
      c.strokeStyle='#0c111881';c.lineWidth=.017;c.beginPath();c.moveTo(0,h*.51+i*.072)
      c.quadraticCurveTo(w*.63,h*.27+i*.078,w,.14*h+i*.059);c.stroke()
    }
  },clear?.36:.83,1,84)
  for(let j=0;j<=n;j++)k.box(k.dark,l+j*w/n,-.016,(b+t)/2,.043,.117,h)
  for(const a of [b,t])k.box(k.dark,m,-.017,a,w,.119,.065)
}

function shops(k:RowKit,north:RowKit){
  const {box,paint,silver,ivory,dark,surface,gradient,lettering,red}=k
  const slat=paint('#8c644a'),purple=paint('#5f3887')
  for(const [kit,l,r] of [[k,0,6.72],[north,-6.18,0]] as const){
    kit.box(dark,(l+r)/2,-.126,y+3.245,r-l,.37,1.21)
    for(let u=l+.052;u<r;u+=.097)kit.box(slat,u,-.352,y+3.238,.069,.117,1.174)
    windows(kit,l,r,floor51(1),floor51(2),4,true)
  }
  windows(north,-6.18,0,y,y+2.64,4,true)
  surface(3.36,-.428,y+3.251,5.16,.94,c=>lettering(c,'STARBUCKS',2.58,.456,.593,4.91,'#fff'),.999)
  surface(5.663,-.094,y+6.322,.951,.951,c=>{
    c.fillStyle='#005a43';c.beginPath();c.arc(.475,.475,.468,0,7);c.fill()
    c.strokeStyle='#fff';c.lineWidth=.029
    for(let i=0;i<4;i++){
      c.beginPath();c.arc(.475,.46,.175+.076*i,.43,2.71);c.stroke()
    }
    lettering(c,'♛',.475,.337,.376,.51,'#fff')
  },.999)
  box(ivory,9.38,-.132,y+3.191,5.32,.336,1.33)
  surface(9.38,-.32,y+3.191,5.3,1.304,c=>{
    gradient(c,5.3,1.31,'#cbc1bb','#eee8df')
    c.fillStyle='#c11e28';c.fillRect(.324,.193,.937,.922)
    for(let i=0;i<5;i++){
      c.beginPath();c.arc(.532+.26*(i%3),.381+.236*Math.floor(i/3),.079,0,7)
      c.strokeStyle='white';c.lineWidth=.032;c.stroke()
    }
    lettering(c,'daiso',.793,.901,.22,.764,'white')
    lettering(c,'다이소',2.483,.66,.729,2.048,'#c32c31')
    lettering(c,'안암점  02-925-6016',4.333,.808,.137,1.518,'#3a3938')
  })
  box(red,9.38,-.514,y+2.594,5.32,1.061,.074)
  box(red,9.38,-1.018,y+2.513,5.32,.063,.147)
  box(purple,13.87,-.13,y+3.23,3.66,.361,1.24)
  for(let j=0;j<51;j++)box(purple,12.071+j*.072,-.339,y+3.23,.036,.08,1.23)
  surface(13.87,-.391,y+3.23,3.64,1.22,c=>{
    lettering(c,'OFF BEAUTY',1.819,.55,.454,2.99,'#fff')
    lettering(c,'오프뷰티',.421,1.034,.105,.71,'#fff')
    lettering(c,'뷰티아울렛',3.182,1.034,.105,.734,'#fff')
  },.999)
  box(purple,13.87,-.377,y+2.546,3.66,.756,.107)
  for(const [u,d,w,t] of carts51){
    if(u<12){
      box(silver,u,d,y+.114,w,t,.089)
      for(const s of [-1,1]){
        box(silver,u+s*w*.452,d,y+.811,.037,.037,1.451)
        k.round(dark,u+s*w*.452,d,y+.046,.067,.092)
      }
      box(silver,u,d,y+1.519,w,.038,.038)
      for(let j=0;j<9;j++)box(j%3?ivory:silver,u+w*((j+.5)/9-.5),d,y+.991,w*.085,.477,.871)
      for(let j=0;j<3;j++)box(j%2?ivory:k.wall,u+(j-1)*w*.319,d-t*.336,y+.421,w*.309,t*.254,.538)
    }else{
      box(dark,u,d,y+.078,w,t,.084)
      box(silver,u,d,y+.944,w,.067,1.878)
      surface(u,d-.042,y+.944,w,1.859,c=>{
        gradient(c,w,1.86,u<16?'#755288':'#ecce3d',u<16?'#3d294f':'#f2b128')
        const words=u<16?['UP TO','90','%']:['오즈','보드','게임','B1']
        words.forEach((v,j)=>lettering(c,v,w/2,.36+j*.38,.23,w*.92,u<16?'#fff':'#42373e'))
      })
    }
  }
  // Glazing decals, canopy edge and the sale cards stand clear of the open leaves.
  for(const [a,w] of [[1.04,1.56],[4.975,2.82],[7.68,1.406],[11.08,1.47],[12.59,.93],[15.1,.72]]){
    surface(a,-.023,y+1.277,w,2.421,c=>{
      gradient(c,w,2.421,'#24302c99','#79828c33')
      c.fillStyle='#f5eee465';c.fillRect(0,1.331,w,.039)
      for(let i=0;i<4;i++){
        c.fillStyle=i%2?'#ded6ca45':'#28262934'
        c.fillRect(i*w/4,.86,w*.21,.39)
      }
      if(a<7){
        c.fillStyle='#243329';c.fillRect(w*.154,.497,w*.612,.768)
        lettering(c,'STARBUCKS',w*.46,.627,.079,w*.559,'#f5ecda')
        for(let i=0;i<3;i++){
          c.fillStyle=['#edce92','#55392a','#b59c73'][i];c.fillRect(w*(.24+i*.163),.842,w*.129,.28)
        }
      }
    },.89)
  }
  box(silver,2.67,-.124,y+2.373,1.981,.298,.286)
  surface(2.67,-.283,y+2.378,1.918,.255,c=>lettering(c,'고대점',.591,.129,.104,1.008,'#fff'),.999)
  box(silver,9.34,-.069,y+2.296,2.161,.126,.177)
  for(const a of [7.61,11.074]){
    surface(a,-1.594,y+.796,.901,.364,c=>{
      gradient(c,.91,.37,'#f6f4e4','#faf7ef')
      lettering(c,'daiso',.224,.097,.083,.385,'#b62730')
      lettering(c,'₩  1,000',.462,.241,.127,.739,'#211e24')
    })
  }
  const gold='#fecc64'
  fascia(k,15.7,18.65,y+2.58,y+3.85,'#252534','',gold,.4)
  surface(17.175,-.249,y+3.214,2.948,1.267,c=>{
    gradient(c,2.95,1.27,'#483f4d','#2a292f')
    for(let i=0;i<19;i++)for(const b of [.068,1.192]){
      c.fillStyle=gold;c.beginPath();c.arc(.081+i*.153,b,.03,0,7);c.fill()
    }
    lettering(c,'Dr. Voice',1.071,.619,.476,1.847,'#f5eefa',true)
    lettering(c,'코인',2.435,.431,.344,.793,gold)
    lettering(c,'노래연습장 B1',2.435,.854,.151,.879,'white')
  })
  fascia(k,16.19,17.83,y+2.19,y+2.57,'#b0372e','여기 끝판시설 미쳤어요!','#ffdc95',.139)
  surface(18.167,-.116,y+1.261,.693,2.488,c=>{
    gradient(c,.694,2.49,'#af2c26','#8a2320')
    for(const [i,text] of ['Dr.V','노래','연습장','10인 룸','+ COIN','B1 ↘'].entries())lettering(c,text,.346,.261+.38*i,.21,.648,gold)
  })
  fascia(k,15.7,18.65,y+3.91,y+5.09,'#132d32','오즈 보드게임   B1','#f8f3dd',.323)
}

function banners(k:RowKit,north:RowKit){
  const white='#f7f3ef',navy='#222334',yellow='#ffd15d'
  const b=floor51(2),c=floor51(3),d=floor51(4),e=floor51(5),f=floor51(6)
  windows(k,6.72,12.04,floor51(1),b,4)
  windows(k,12.04,18.65,floor51(1),b,4,true)
  windows(north,-6.18,0,b,f,4)
  k.box(k.slate,-4.48,3.09,y+1.204,.21,6.18,3.96)
  k.box(k.slate,-4.276,3.09,y+3.04,.619,6.18,.151)
  fascia(k,-4.59,-.177,y+2.926,y+3.695,'#353439','GYMBOXX  짐박스피트니스','#efb1ac',.369)
  const parking=k.surface(-2.07,2.473,y+(2.473-6.18)*ramp51+.013,2.551,4.646,ctx=>{
    k.gradient(ctx,2.55,4.646,'#395887','#445f81')
    ctx.strokeStyle='#f5f5ed';ctx.lineWidth=.068;ctx.strokeRect(.055,.055,2.44,4.536)
    ctx.strokeStyle='#e1e3da';ctx.fillStyle=ctx.strokeStyle
    ctx.lineWidth=.042
    for(let j=0;j<13;j++){
      ctx.beginPath();ctx.moveTo(.07,.379+j*.317);ctx.lineTo(.48,.074+j*.317);ctx.stroke()
    }
    ctx.fillRect(.465,.05,.046,4.51)
    ctx.lineWidth=.097;ctx.lineCap='round'
    ctx.beginPath();ctx.arc(1.268,2.552,.487,.32,4.39);ctx.stroke()
    ctx.beginPath();ctx.arc(1.178,1.695,.131,0,7);ctx.fill()
    ctx.beginPath();ctx.moveTo(1.197,1.901);ctx.lineTo(1.303,2.416);ctx.lineTo(1.827,2.416)
    ctx.lineTo(2.043,2.875);ctx.lineTo(2.179,2.822);ctx.stroke()
    ctx.fillRect(1.216,2.094,.496,.092)
  })
  parking.rotation.x=-Math.PI/2+Math.atan(ramp51)
  const guide=k.surface(-3.927,3.03,y+(3.03-6.18)*ramp51+.016,.453,5.89,ctx=>{
    k.gradient(ctx,.453,5.9,'#dfae38','#e9b638')
    for(let i=0;i<4;i++){ctx.fillStyle='#987634';ctx.fillRect(.048+i*.11,0,.022,5.91)}
  },1,1,96)
  guide.rotation.x=parking.rotation.x
  const coneBase=y+(.72-6.18)*ramp51
  k.box(k.dark,-1.23,.72,coneBase+.047,.431,.423,.082)
  const orange=k.paint('#e95423')
  for(let j=0;j<18;j++)k.round(j===11||j===12?k.ivory:orange,-1.23,.72,coneBase+.094+.036*j,.177-j*.008,.038)
  for(let i=0;i<3;i++){
    const board=k.surface(-4.35,1.19+i*1.67,y+1.133,1.288,2.529,ctx=>{
      k.gradient(ctx,1.29,2.53,'#212028','#372c24')
      k.lettering(ctx,['GYMBOXX','BEOLTOON','PC CAFE'][i],.644,.286,.213,1.098,'white')
      for(let j=0;j<6;j++){
        ctx.fillStyle=j%2?'#ad5f40':'#ddb980'
        ctx.fillRect(.218,.69+j*.216,.67+.33*k.random(),.093)
      }
    })
    board.rotation.y=Math.PI/2
  }

  fascia(north,-6.18,0,b+1.12,b+1.82,'#922f37','LEVEL UP     PC CAFÉ     3F',white,.307)
  windows(k,0,18.65,b,c,12)
  fascia(k,0,6.72,b+.741,c-.438,'#ac2838','PC',white,2.97)
  fascia(k,6.72,12.04,b,b+.749,'#dfd4c8','Anytime  Anywhere    daiso','#91373a',.306)
  fascia(k,6.72,12.04,b+.75,c-.438,'#ebe7e7','',navy,.4)
  k.surface(9.38,-.258,b+2.052,5.293,2.178,ctx=>{
    k.lettering(ctx,'Level up',2.66,.92,1.104,4.177,navy,true)
    k.lettering(ctx,'3F',.573,1.724,.607,1.014,'#ac2838')
    k.lettering(ctx,'I N F I N I T Y',2.61,1.67,.246,2.516,'#ac2838')
  },.999)
  fascia(k,12.04,18.65,b,b+.664,'#eacc43','오즈 보드게임카페   OTT 시네마  ↓B1','#883442',.416)
  fascia(k,12.04,18.65,b+.666,c-.438,'#e6e4e6','세상에 없던 3세대 PC방',navy,.626)
  fascia(k,0,6.72,c-.434,c+.35,'#252330','PC CAFE  3F',white,.561)
  fascia(k,12.04,18.65,c-.434,c+.35,'#252330','GAME   COACH',white,.491)
  windows(k,0,18.65,c+.35,d,12)
  fascia(k,0,6.72,c+1.49,d-.72,yellow,'SWEETEST TIME','#975468',.766)
  fascia(k,0,6.72,c+.38,c+1.49,'#28304a','BEOLTOON    4F',white,.664)
  fascia(k,6.72,12.04,c+.38,d-.72,yellow,'만화카페',navy,1.012)
  fascia(k,12.04,18.65,c+.38,d-.72,'#f2d279','','#fcfbef',1.38)
  k.surface(15.345,-.259,c+1.71,6.49,2.19,ctx=>{
    ctx.strokeStyle='#52547b';ctx.lineWidth=.103;ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='900 1.43px sans-serif';ctx.strokeText('벌툰',3.69,1.12,3.48)
    k.lettering(ctx,'벌툰',3.69,1.12,1.43,3.48,'#f7f4e6')
    ctx.fillStyle='#7e81ad';ctx.fillRect(.626,.756,1.22,.856)
    for(let j=0;j<2;j++){
      ctx.beginPath();ctx.arc(1.09+j*.315,.595,.244,0,7);ctx.fillStyle='#eee4f7';ctx.fill()
    }
    k.lettering(ctx,'B',1.239,1.209,.659,.802,'#f3d875')
  },.999)
  fascia(k,0,6.72,d-.72,d-.08,'#262328','만화카페    ⬡ ⬡ ⬡    4F',white,.327)
  fascia(k,12.04,18.65,d-.72,d-.08,'#262328','벌 툰     ⬡ ⬡ ⬡    4F',white,.343)
  for(const [a,z] of [[d,e],[e,f]])windows(k,0,18.65,a,z,12)
  fascia(k,0,18.65,f-1.43,f+.38,'#bc3443','GYMBOXX',white,1.263)
  for(const [i,t] of ['노래','OFF BEAUTY','다이소','PC','벌툰'].entries()){
    const h=[2.94,2.32,3.13,4.51,3.51][i],a=[.55,3.49,5.81,8.94,13.45][i]
    k.box(k.dark,18.581,-.857,y+a+h/2,.165,1.728,h)
    for(const sign of [-1,1])k.surface(18.581+sign*.097,-.857,y+a+h/2,1.684,h,ctx=>{
      k.gradient(ctx,1.685,h,['#ffcd3d','#563376','#fff','#ae3536','#f4c453'][i],['#efb735','#462565','#ebe8e6','#a42b31','#e8b840'][i])
      ctx.translate(.842,h/2);ctx.rotate(Math.PI/2)
      k.lettering(ctx,t,0,0,i===1?.38:1.071,h*.912,i%2?white:'#a12c32')
    }).rotation.y=sign*Math.PI/2
  }
}

export function drawFront51(k:RowKit,entry:RowKit,north:RowKit){
  shops(k,north)
  banners(k,north)
  fascia(entry,-4.59,0,y+2.68,y+3.97,'#a63034','짐박스피트니스 안암점  GRAND OPENING','#fff',.269)
  for(let i=1;i<6;i++)windows(entry,-4.56,0,floor51(i),floor51(i+1),3,true)
  fascia(entry,-3.93,-.91,floor51(4)+.162,floor51(4)+2.49,'#dd7eb3','위치  짐박스','#fff',.449)
}
