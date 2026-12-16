import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {octFloor} from './chamsari-octopus-layout'

const y=octFloor(0)
function elevation(k:RowKit,w:number,side:'south'|'corner'|'east'){
  const {box,wall,dark,glass,silver,surface,gradient,lettering}=k
  const brick=k.paint('#894438'),sky=k.paint('#48636f')
  const front=side==='south',corner=side==='corner'
  k.underFloor(wall,w/2,.071,w,.142,octFloor(-1),y,.083)
  const panes=front?[[.57,2.06,3.94,9.43],[3.13,5.632,3.958,6.094],[3.6,5.612,7.52,9.05],[6.49,7.864,7.52,9.05],[2.91,5.54,10.786,12.47]]:
    corner?[[.338,3.071,3.8,6.198],[.66,2.881,7.651,9.05]]:
    [[.36,2.52,3.911,6.12],[3.15,5.28,3.911,6.12],[.564,2.18,7.513,8.941],[3.68,5.029,7.516,8.94],[1.54,4.18,10.72,12.37]]
  // Split each masonry course around real openings so the room can see the alley.
  const levels=[...new Set([3.28,13.438,...panes.flatMap(p=>p.slice(2))])].sort((a,b)=>a-b)
  for(let i=1;i<levels.length;i++){
    const lo=levels[i-1],hi=levels[i]
    let l=0
    for(const [a,b] of [...panes.filter(p=>p[2]<hi&&p[3]>lo),[w,w]].sort((p,q)=>p[0]-q[0])){
      if(a>l)box(brick,(l+a)/2,.194,y+(lo+hi)/2,a-l,.183,hi-lo)
      l=b
    }
  }
  surface(w/2,.09,y+8.36,w,10.156,c=>{
    c.fillStyle='#beaaa0';c.fillRect(0,0,w,10.16)
    for(let i=0;i<111;i++)for(let j=-1;j<w/.252;j++){
      c.fillStyle=['#9c5040','#773933','#874139','#95493a','#a35641','#86463a'][Math.abs(i*17+j*13+i*j)%6]
      c.fillRect(j*.252+i%2*.126,i*.093,.243,.084)
    }
    for(const [a,b,t,h] of panes)c.clearRect(a,13.438-h,b-a,h-t)
  },.998,1,135)
  for(const [a,b,t,h] of panes){
    const u=(a+b)/2,l=b-a,mid=y+(t+h)/2
    box(t<7?glass:sky,u,.121,mid,l,.033,h-t)
    surface(u,.005,mid,l,h-t,c=>{
      gradient(c,l,h-t,'#a4c7d3','#354355')
      c.fillStyle='#b3a89d88'
      c.beginPath();c.moveTo(0,(h-t)*.68);c.lineTo(l,(h-t)*.13);c.lineTo(l,h-t);c.lineTo(0,h-t);c.fill()
      c.fillStyle='#23344099'
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)c.fillRect(i*l/4,(h-t)*(.65-i*.137+j*.275),l*.209,.222)
    },.47,1,99)
    const n=front&&a===.57?4:Math.ceil(l/.917)
    for(let j=0;j<=n;j++)box(t<7?dark:silver,a+j*l/n,.063,mid,.052,.211,h-t)
    for(const v of [t,h])box(silver,u,.053,y+v,l+.119,.292,.06)
    if(h-t>4)for(let j=1;j<=3;j++)box(silver,u,-.024,y+t+j*1.331,l,.072,.06)
  }
  if(front)surface(6.992,-.019,y+5.047,2.186,2.186,c=>{
    c.translate(1.093,1.093)
    for(let i=0;i<48;i++){
      c.rotate(Math.PI/24);c.fillStyle=i%3?'#a05342':'#753b33';c.fillRect(-.061,.857,.112,.221)
    }
    c.fillStyle='#c76052';c.beginPath();c.arc(0,0,.87,0,7);c.fill()
    lettering(c,'문어',0,-.241,.431,1.258,'#fff')
    lettering(c,'삼합',0,.264,.431,1.258,'#fff')
  },.999)
  const sign=(a:number,b:number,h:number,t:string,color:string,size:number)=>{
    box(brick,(a+b)/2,-.177,y+h,b-a,.414,1.032)
    surface((a+b)/2,-.394,y+h,b-a,1.027,c=>{
      gradient(c,b-a,1.03,color,color==='#c94530'?'#ea7357':'#17171e')
      lettering(c,t,(b-a)/2,.485,size,(b-a)*.818,'#fffaf6')
      lettering(c,'2F',.187,.859,.111,.263,'#ddd')
      lettering(c,'본 점',b-a-.245,.859,.107,.38,'#eee')
    })
    for(const u of [a+.527,(a+b)/2,b-.527]){
      box(dark,u,-.469,y+h+.592,.032,.694,.032)
      box(dark,u,-.796,y+h+.583,.211,.141,.081)
    }
  }
  if(front)sign(2.54,w+.129,6.793,'탱글이 문어','#c94530',.563)
  else if(corner)sign(-.145,w+.145,6.793,'문어 삼합','#34343a',.523)
  else sign(-.14,5.42,6.793,'탱글이 문어','#34343a',.537)
  box(dark,w/2,-.292,y+9.866,w+.468,.932,.139)
  box(k.wood,w/2,-.242,y+9.783,w+.376,.816,.054)
  box(wall,w/2,-.065,y+13.538,w+.141,.353,.202)
  const left=front?5.246:0,right=side==='east'?5.68:w
  if(corner)frontage(k,.093,w-.093,w/2,y,y+2.488)
  else box(glass,(left+right)/2,.09,y+1.227,right-left,.045,2.454)
  for(const u of [left+.154,right-.154])box(dark,u,.076,y+1.236,.308,.29,2.472)
  box(dark,(left+right)/2,-.109,y+2.91,right-left+.107,.464,1.137)
  const l=right-left+.196
  surface((left+right)/2,-.349,y+2.91,l,1.119,c=>{
    gradient(c,l,1.13,'#36caeb','#336bb2')
    for(let i=0;i<46;i++){c.fillStyle='#ffffff0d';c.fillRect(i*l/46,0,.008,1.12)}
    lettering(c,'XD 전담플레이',l*.269,.194,.178,l*.462,'#f4e368')
    for(let i=0;i<5;i++)lettering(c,'전자담배',l*.407-i*.008,.653-i*.015,.52,l*.726,'#142043')
    lettering(c,'전자담배',l*.375,.577,.488,l*.698,'#fefefe')
    c.fillStyle='#d966a9';c.fillRect(l*.768,.158,l*.205,.777)
    lettering(c,'24시',l*.87,.409,.27,l*.194,'#fff')
    lettering(c,'무인매장',l*.87,.741,.152,l*.192,'#fff')
  })
}

function entrances(k:RowKit){
  const {box,dark,ivory,red,surface,lettering,gradient}=k
  const teal=k.paint('#267d90'),pink=k.paint('#c73493')
  box(ivory,2.62,.064,y+2.933,5.24,.143,1.086)
  box(pink,1.166,-.206,y+2.825,2.346,.567,.777)
  surface(1.166,-.497,y+2.825,2.34,.773,c=>{
    gradient(c,2.35,.78,'#ffcdee','#ed7ace')
    lettering(c,'24시 무인 아이스크림',1.161,.136,.126,2.11,'#fff')
    lettering(c,'아이스크림 천국',1.166,.487,.293,2.198,'#282130')
  })
  for(let j=0;j<14;j++){
    const m=j%2?red:ivory,u=.081+j*.164
    k.f.box(m,u,y+2.322,.573,1.048,.048,.168,Math.PI/2,.282)
    box(m,u,-1.071,y+2.064,.164,.044,.243)
  }
  box(teal,2.361,-.148,y+1.251,.28,.482,2.502)
  box(red,5.135,-.148,y+1.251,.305,.482,2.502)
  for(const [u,w,t] of [[2.357,.534,'파티룸 스터디 세미나 강의실 회의실 워크샵 컨퍼런스 공간대여 생일파티'],[5.138,.524,'메인메뉴 문어삼합 문어숙회 문어무침 문어탕 연포탕 문어라면']] as const)
    surface(u,-.411,y+1.242,w,2.482,c=>{
      gradient(c,w,2.49,u<3?'#458695':'#973227',u<3?'#1d687c':'#74271b')
      for(const [i,s] of t.split(' ').entries())lettering(c,s,w/2,.337+i*.194,.107,w*.91,'#fff')
    })
  surface(6.04,-.076,y+2.189,.46,.381,c=>{
    gradient(c,.47,.39,'#314867','#171c2c')
    lettering(c,'고려대로26길',.23,.088,.059,.4,'#fff')
    lettering(c,'42-2',.23,.242,.151,.414,'#fff')
  })
  box(dark,6.04,.036,y+1.229,.491,.173,2.458)
  box(dark,3.76,-.139,y+2.364,2.68,.31,.217)
  surface(3.758,1.119,y+1.28,.586,1.918,c=>{
    c.scale(.7,1)
    gradient(c,.84,1.92,'#316377','#185973')
    lettering(c,'↘ B1',.42,.526,.212,.732,'#fff')
    lettering(c,'고지트',.42,1.327,.142,.763,'#ffe778')
  })
  for(const top of [false,true]){
    const h=top?4.031:2.993,height=top?1.226:.862
    box(top?teal:red,3.75,-.751,y+h,3.196,1.646,height)
    surface(3.75,-1.581,y+h,3.19,height,c=>{
      if(top){
        gradient(c,3.2,height,'#5dbed4','#257697')
        lettering(c,'Go:zit',1.599,.433,.452,1.882,'#ffe38d')
        lettering(c,'Lounge',1.599,.811,.278,1.748,'#fff')
        lettering(c,'고지트 라운지',2.679,1.096,.113,.928,'#fff')
      }else{
        gradient(c,3.2,height,'#e46239','#c03723')
        lettering(c,'탱글이 문어',1.595,.419,.418,2.584,'#fff')
      }
    })
    surface(5.355,-.751,y+h,1.639,height,c=>{
      gradient(c,1.64,height,top?'#4999ae':'#c7412a',top?'#23718e':'#902619')
      lettering(c,top?'고지트':'문어',.818,height*.333,.235,1.266,'#fff')
      lettering(c,top?'라운지':'삼합',.818,height*.691,.235,1.266,'#fff')
    }).rotation.y=Math.PI/2
  }
}

function street(k:RowKit,e:RowKit){
  const {box,dark,round,surface,lettering,gradient}=k
  for(const u of [5.43,8.11]){
    const orange=k.paint('#ef5d28')
    round(orange,u,-1.32,y+.174,.139,.774)
    round(orange,u,-1.32,y-.157,.186,.116)
    surface(u,-1.472,y+.428,.357,.357,c=>{
      c.fillStyle='#e84e29';c.beginPath();c.arc(.178,.178,.176,0,7);c.fill()
      lettering(c,'주차금지',.178,.179,.068,.337,'#fff')
    },.999)
  }
  for(const [kit,l,r,d] of [[k,5.01,8.47,-1.06],[e,.023,4.32,-.8]] as const){
    for(let i=0;i<=4;i++)kit.box(dark,l+i*(r-l)/4,d,y+.294,.046,.048,.741)
    for(const t of [.22,.661])kit.box(dark,(l+r)/2,d,y+t,r-l,.053,.053)
  }
  round(k.silver,11.61,3.7,y+1.428,.064,3.38)
  surface(11.61,3.614,y+2.439,.713,.713,c=>{
    c.fillStyle='#d92e1b';c.beginPath();c.arc(.357,.357,.352,0,7);c.fill()
    c.fillStyle='#fff';c.fillRect(.033,.273,.65,.168)
    lettering(c,'진입금지',.357,.357,.139,.615,'#313437')
  },.999)
  surface(11.61,3.612,y+1.861,.812,.278,c=>{
    gradient(c,.82,.28,'#fff','#eee')
    lettering(c,'일방통행',.406,.136,.163,.757,'#19181c')
  })
  e.box(dark,6.982,.07,y+1.752,2.772,.147,3.504)
  for(let j=0;j<32;j++)e.box([e.silver,e.grey,e.ivory,e.wall][j%4],6.997,-.05,y+.048+j*.085,2.537,.081,.081)
  for(const u of [6.32,7.67]){
    e.box(e.ivory,u,-.287,y+3.516,1.256,.622,1.303)
    for(let i=0;i<19;i++)e.box(e.slate,u,-.612,y+2.991+i*.057,.974,.022,.017)
  }
  round(k.grey,11.64,7.63,y+3.964,.091,8.34)
  for(const h of [1.27,3.19,6.96,7.61])round(dark,11.64,7.63,y+h,.107,.081)
  box(k.silver,11.64,7.442,y+3.881,.301,.249,.457)
  box(k.red,11.206,8.019,y+5.489,.933,.16,2.682)
  surface(11.206,7.931,y+5.489,.927,2.674,c=>{
    gradient(c,.93,2.68,'#de4929','#932921')
    for(const [i,t] of [...'탱글이문어'].entries())lettering(c,t,.46,.253+.419*i,.372,.752,'#fff')
    lettering(c,'2F',.46,2.397,.312,.663,'#fff')
  })
}

export function octFront(main:RowKit,corner:RowKit,east:RowKit){
  elevation(main,8.42,'south')
  elevation(corner,2.42*Math.SQRT2,'corner')
  elevation(east,8.35,'east')
  corner.surface(.529,-.041,y+1.17,.686,1.196,c=>{
    for(let i=0;i<8;i++){
      const a=.197+i%2*.278,t=.19+Math.floor(i/2)*.255
      c.save();c.translate(a,t);c.rotate(i%2?.26:-.28)
      c.fillStyle=['#f98061','#8fcde3','#d8b2e8','#a6ceab'][i%4]
      c.fillRect(-.109,-.103,.218,.206)
      c.fillStyle='#423443'
      for(let j=0;j<4;j++)c.fillRect(-.077,-.062+.032*j,.153,.013)
      c.restore()
    }
  },.997)
  entrances(main)
  street(main,east)
}
