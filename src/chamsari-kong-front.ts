import type {RowKit} from './ku-anam138'
import {split,y,width} from './chamsari-kong-layout'
import {frontage} from './chamsari-glazing'

function fascia(k:RowKit){
  const {box,wood,dark,lettering}=k
  box(wood,3.25,-.147,y+3.176,6.57,.305,1.569)
  box(k.green,3.26,-.176,y+3.944,6.676,.416,.131)
  k.surface(3.25,-.306,y+3.176,6.555,1.568,c=>{
    k.gradient(c,6.56,1.57,'#785440','#4d3a32')
    for(let i=0;i<1600;i++){
      c.fillStyle=i%2?'#351a1115':'#d7ad8a13'
      c.fillRect(k.random()*6.55,k.random()*1.56,.087,.029)
    }
    c.fillStyle='#392e26';c.fillRect(0,.807,6.555,.016)
    function oval(x:number,z:number,a:number,b:number,t:number,color:string){
      c.fillStyle=color;c.beginPath();c.ellipse(x,z,a,b,t,0,Math.PI*2);c.fill()
      c.strokeStyle='#38272a';c.lineWidth=.015;c.stroke()
    }
    oval(.783,.842,.226,.641,-.062,'#ece9e7')
    oval(.746,.393,.415,.231,-.54,'#fcf7eb')
    oval(.707,.93,.414,.106,-.018,'#e0a4bd')
    for(const x of [.693,.833])oval(x,.738,.027,.062,0,'#342e2f')
    c.strokeStyle='#60ae66';c.lineWidth=.073;c.beginPath();c.moveTo(.84,1.414)
    c.bezierCurveTo(1.612,.92,2.943,1.842,3.221,.89);c.stroke()
    oval(3.21,.88,.183,.084,-.85,'#7fc380')
    for(const [i,t] of ['고','품','콩'].entries()){
      const x=1.718+i*.52
      lettering(c,t,x+.034,.828,i===1?.605:1.028,i===1?.441:.695,'#291f1c')
      lettering(c,t,x,.779,i===1?.605:1.028,i===1?.441:.695,i===1?'#dfdbd7':'#df4d54',true)
    }
    lettering(c,'®',3.117,.318,.169,.164,'#fffefa')
    for(const [i,t] of ['생삼겹','생목살','통껍살','소갈비살','차돌박이'].entries()){
      lettering(c,'콩 ·',3.704,.309+i*.233,.193,.322,'#b8e4bf')
      lettering(c,t,4.299,.309+i*.233,.198,.753,'#f7eddf')
    }
    c.fillStyle='#c44348';c.fillRect(5.047,.204,1.039,.745)
    for(const [i,t] of ['유박사','콩나물','SINCE 2000'].entries())lettering(c,t,5.572,.355+i*.222,i===2?.123:.186,.91,'#ffdeca')
    lettering(c,'예 약 문 의',5.56,1.125,.123,.93,'#fff4dc')
    lettering(c,'02-2605-7217',5.56,1.303,.124,1.022,'#fff4dc')
  })
  box(dark,6.312,-.065,y+1.184,.382,.169,2.368)
  k.surface(6.312,-.158,y+1.222,.365,1.908,c=>{
    c.fillStyle='#332924';c.fillRect(0,0,.37,1.91)
    for(const [i,t] of ['고','품','콩'].entries())lettering(c,t,.18,.478+i*.342,.304,.34,i===1?'#f7df77':'#df5353')
  })
}

function plants(k:RowKit){
  const {box,round,leaf,green,random}=k
  const lime=k.paint('#7e993d')
  box(k.grey,8.041,-.412,y+2.731,3.167,.889,.563)
  for(let i=0;i<4;i++)box(k.wall,6.874+i*.785,-.868,y+2.739,.755,.041,.49)
  for(let i=0;i<11;i++){
    const x=6.672+i*.277
    for(let j=0;j<9;j++){
      const a=random()-.5
      box(j===8&&i>5?k.red:j%3?leaf:green,x+.269*a,-.415-random()*.484,y+3.093+random()*.331,.111,.126,.168,a*2.7)
    }
  }
  for(const [x,d,h] of [[5.694,-2.33,.941],[6.14,-2.324,1.557],[6.517,-2.254,1.986]]){
    round(x<6?k.slate:k.ivory,x,d,y+.12,.186,.55)
    round(k.wood,x,d,y+h*.51,.036,h)
    for(let j=0;j<47;j++){
      const t=random()*6.284,r=random()*.39
      box([lime,leaf,green][j%3],x+r*Math.cos(t),d+r*Math.sin(t),y+h-.291+random()*.622,.159,.149,.088,random()*2-.86)
    }
  }
}
export function street(k:RowKit){
  const {box,round,wood,dark,grey,silver,ivory}=k
  fascia(k);plants(k)
  frontage(k,split,width,0,y-.147,y+2.541)
  for(const x of [6.726,9.309])box(grey,x,.04,y+1.143,.447,.41,2.609)
  for(const x of [7.921,8.124])box(dark,x,-.055,y+.957,.041,.057,.636)
  box(k.green,7.987,-1.372,y-.12,1.519,.979,.035)
  k.surface(9.289,-.182,y+1.967,.464,.319,c=>{
    k.gradient(c,.47,.33,'#3057ac','#184180')
    k.lettering(c,'안암로',.23,.063,.062,.404,'white')
    k.lettering(c,'87-5',.23,.19,.162,.412,'white')
  })
  const canopy=k.paint('#97a0b3',.68)
  k.f.box(canopy,split/2,y+2.314,1.09,2.309,.04,6.731,Math.PI/2,.113)
  for(let i=0;i<=8;i++)k.f.box(silver,i*.817,y+2.331,1.09,2.348,.036,.038,Math.PI/2,.113)
  box(silver,split/2,-2.222,y+2.184,6.737,.043,.056)
  for(const x of [.164,4.414,6.338])round(silver,x,-1.826,y+1.103,.027,2.232)
  const plank=k.paint('#49352f')
  for(let i=0;i<14;i++)box(plank,split/2,-.072-i*.145,y-.091,split,.141,.182)
  box(plank,split/2,-2.173,y-.245,split,.31,.196)
  box(k.tile,3.416,-1.362,y+.009,1.569,1.299,.016)
  for(const [x,d,w] of [[1.934,-2.861,1.242],[7.991,-2.902,1.154]]){
    box(wood,x,d,y-.092,w,.342,.395)
    box(dark,x,d,y+.109,w-.084,.296,.024)
    for(let j=0;j<3;j++)box(k.slate,x,d-.18,y+.074-j*.122,w,.018,.012)
  }
  box(k.slate,3.426,-.687,y+.016,1.385,.967,.017)
  box(ivory,2.312,-.238,y+1.369,.496,.056,.785,-.084)
  for(let j=0;j<9;j++)box(grey,2.312,-.274,y+1.059+j*.079,.381,.013,.011)
  box(k.red,9.291,-.171,y+2.263,.331,.039,.219)
  round(k.gold,9.276,-.192,y+2.464,.051,.157)
  const navy=k.paint('#183c86')
  for(let i=0;i<6;i++){
    const x=1.831,d=-1.491
    box([k.dark,k.gold,navy,ivory,ivory,k.red][i],x,d,y+.134+i*.253,.562,.513,.249)
    box(i>2?silver:dark,x,d-.262,y+.169+i*.253,.211,.018,.062)
  }
  for(let j=0;j<4;j++){
    box(grey,.723,-.876,y+.394+j*.428,1.17,1.478,.043)
    box(j%2?ivory:k.red,.683,-.865,y+.573+j*.428,.959,1.198,.295)
  }
  for(const x of [.142,1.295])box(silver,x,-1.586,y+.957,.041,.043,1.908)
  round(wood,.39,-2.395,y+.262,.307,.853)
  round(grey,.39,-2.395,y+.692,.344,.056)
  for(const x of [4.64,5.235]){
    box(dark,x,-.298,y+.742,.532,.131,1.341)
    box(grey,x,-.374,y+.619,.446,.043,.613)
  }
  box(wood,6.095,-1.37,y+.218,.691,1.167,.158)
  for(const d of [-.947,-1.805])box(dark,6.095,d,y+.098,.647,.055,.196)
  for(const x of [2.236,5.756])for(let j=0;j<5;j++)box(x>3?dark:ivory,x,-.891,y+.267+j*.084,.369,.365,.111)
  for(const x of [4.623,5.226]){
    box(k.tile,x,-.462,y+.628,.379,.124,.512)
    box(silver,x,-.534,y+.714,.038,.028,.126)
  }
  for(const x of [4.592,5.229])round(dark,x,-.644,y+.264,.19,.489)
  box(silver,6.084,-1.383,y+.366,.567,.747,.141)
  round(silver,6.085,-1.394,y+.536,.242,.278)
  round(k.tile,6.085,-1.394,y+.682,.061,.029)
  round(grey,.216,-2.906,y+2.526,.089,5.782)
  box(silver,.216,-3.496,y+5.292,.092,1.239,.094)
  box(k.slate,.216,-4.158,y+5.292,.356,.73,.126)
  box(k.lamp,.216,-4.158,y+5.225,.316,.675,.012)
}
