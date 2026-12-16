import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {dollFloor} from './chamsari-doll-layout'

const y=dollFloor(0),cut=Math.SQRT2*3.1
function upper(k:RowKit,left:number,right:number,side:'north'|'east'|'corner'){
  const {box,wall,silver,glass,grey,ivory,dark,surface,gradient,lettering}=k
  const w=right-left,u=(left+right)/2
  for(const n of [1,2]){
    const b=dollFloor(n),low=n===1?1.166:.962,high=n===1?2.75:2.339
    const windows=side==='corner'?[]:side==='north'?n===1?[[6.673,7.995]]:[[3.922,5.32],[6.408,7.795]]:
      n===1?[[.658,2.142],[3.826,5.374],[6.963,8.927]]:[[.491,2.04],[3.473,5.017],[6.919,8.46]]
    const mat=n===1?silver:wall
    box(mat,u,.093,b+low/2,w,.186,low)
    box(mat,u,.093,b+(high+3.456)/2,w,.186,3.456-high)
    let at=left
    for(const [l,r] of [...windows,[right,right]]){
      box(mat,(at+l)/2,.093,b+(low+high)/2,l-at,.186,high-low)
      at=r
    }
    surface(u,-.009,b+1.728,w,3.456,c=>{
      if(n===1){
        for(let i=0;i<w;i+=.076){
          const g=c.createLinearGradient(i,0,i+.076,0)
          g.addColorStop(0,'#959aa6');g.addColorStop(.27,'#dadbda');g.addColorStop(1,'#a9aeb6')
          c.fillStyle=g;c.fillRect(i,0,.077,3.46)
        }
      }else{
        gradient(c,w,3.46,'#c2afa6','#aa9389')
        c.fillStyle='#544947'
        for(let i=0;i<w;i+=.128)c.fillRect(i,0,.008,3.46)
        for(let i=0;i<3.46;i+=.129)c.fillRect(0,i,w,.009)
      }
      for(const [l,r] of windows)c.clearRect(l-left,3.456-high,r-l,high-low)
    },.997,1,142)
    for(const [l,r] of windows){
      const a=(l+r)/2,t=b+(low+high)/2,h=high-low
      for(const x of [l,r])box(silver,x,-.014,t,.077,.186,h)
      for(const v of [low,high])box(n===1?silver:grey,a,-.058,b+v,r-l+.145,.269,.076)
      if(n===1&&side==='east'&&l>3){
        for(const s of [-1,1]){
          const angle=-s*1.132,len=(r-l)/2,x=a+s*len*(1-Math.cos(angle)/2),d=-.5*len*Math.sin(1.132)
          k.f.box(glass,x,t,-d,len,h,.031,angle)
          for(const v of [low,high])k.f.box(ivory,x,b+v,-d,len,.058,.066,angle)
          box(ivory,a+s*len*(1-Math.cos(angle)),d*2,t,.069,.065,h)
        }
      }else{
        box(glass,a,.065,t,r-l,.03,h)
        box(silver,a,.029,t,.054,.081,h)
        if(n===2)box(grey,a,.17,t+.136,r-l-.058,.033,h-.278)
      }
    }
  }
  box(grey,u,-.094,y+6.906,w+.073,.238,.118)
  box(wall,u,-.074,y+10.497,w+.084,.304,.251)
  const a=side==='east'?4.703:side==='corner'?u:7.197
  const t=side==='north'?3.308:6.22
  box(silver,a,-.126,y+t,2.812,.192,.661)
  surface(a,-.233,y+t,2.808,.652,c=>{
    gradient(c,2.82,.66,'#b7b9bb','#eae7e6')
    for(const [i,s] of [...'이룬스시'].entries()){
      const x=.339+i*.588
      lettering(c,s,x,.372,.573,.612,'#f9f5ed',i===3)
      lettering(c,s,x,.341,.528,.557,i<2?'#263254':'#c62d3b',i===3)
    }
    c.fillStyle='#cf372e';c.fillRect(2.478,.091,.258,.473)
    lettering(c,'寿',2.605,.211,.196,.223,'#fff')
    lettering(c,'司',2.605,.434,.196,.223,'#fff')
  })
  if(side==='corner'){
    box(dark,u,-.132,y+8.824,3.34,.233,2.557)
    surface(u,-.256,y+8.824,3.138,2.369,c=>{
      gradient(c,3.14,2.38,'#e3ddd6','#c2bcb6')
      lettering(c,'허브 & 타이',1.574,.436,.227,2.76,'#453d3d')
      lettering(c,'HERB & THAI',1.574,.829,.243,2.673,'#382b31')
      for(let i=0;i<3;i++){
        c.fillStyle=['#5b544f','#857571','#a29c91'][i]
        c.beginPath();c.ellipse(1.324+i*.093,1.942-i*.242,.724-i*.118,.171,.083,0,7);c.fill()
      }
      lettering(c,'3F',2.716,2.111,.222,.389,'#463735')
    })
    surface(u,-.062,y+4.74,1.31,1.305,c=>{
      c.strokeStyle='#a09472';c.lineWidth=.029
      for(let i=0;i<12;i++){
        c.beginPath();c.ellipse(.65,.65,.591,.411,i*Math.PI/12,0,7);c.stroke()
      }
      lettering(c,'寿司',.65,.64,.274,.612,'#bfb599')
    },.79)
  }
}
function prize(k:RowKit,l:number,r:number,door=false){
  const {box,surface,lettering,gradient,dark,silver,red}=k
  const a=(l+r)/2,w=r-l
  if(door)frontage(k,l+.131,r-.131,a,y,y+2.495)
  else{
    box(k.paint('#96bdcf',.207),a,.053,y+1.254,w,.031,2.508)
    box(silver,a,.059,y+.313,w,.087,.626)
    box(silver,a,.052,y+1.526,.046,.076,1.904)
  }
  for(const x of [l+.132,r-.132]){
    box(silver,x,.046,y+1.266,.264,.227,2.532)
    box(k.grey,x+.079,-.077,y+1.269,.03,.022,2.538)
  }
  box(dark,a,-.144,y+2.813,w+.098,.396,.657)
  surface(a,-.351,y+2.813,w+.097,.648,c=>{
    gradient(c,w+.1,.65,'#353033','#19181c')
    const mid=w/2+.049
    lettering(c,'대빵',mid-w*.174,.324,.411,w*.217,'#ffd327')
    lettering(c,'인형뽑기',mid+w*.104,.321,.39,w*.348,'#fff8ef')
    for(const s of [-1,1])for(let i=0;i<3;i++)lettering(c,'★',mid+s*w*(.336+i*.063),.316,.168,w*.061,'#f3f1ea')
    lettering(c,'고대2호점',.34,.571,.061,.55,'#ddd')
  })
  box(silver,a,-.311,y+3.298,w+.123,.604,.325)
  box(red,a,-.624,y+3.281,w+.087,.057,.293)
  box(silver,a,-.654,y+3.438,w+.141,.063,.047)
  for(const s of [-1,1])box(k.lamp,a+s*w*.381,-.494,y+3.124,.258,.126,.039)
}

function stairEntry(k:RowKit){
  const {box,ivory,dark,surface,gradient,lettering}=k
  for(const u of [6.027,8.531])box(ivory,u,.058,y+1.316,.297,.347,2.632)
  box(ivory,7.251,.016,y+2.969,2.82,.349,.973)
  surface(7.251,-.174,y+2.706,2.794,.355,c=>{
    gradient(c,2.8,.36,'#ece5da','#c5b8ad')
    lettering(c,'허브 & 타이',.771,.166,.234,1.44,'#701234')
    lettering(c,'HERB&THAI',2.074,.179,.207,1.25,'#493132')
  })
  for(const [u,d] of [[6.09,-.179],[8.43,-.16]]){
    surface(u,d,y+1.165,.449,2.231,c=>{
      gradient(c,.45,2.24,u<7?'#f38a4b':'#fff',u<7?'#c3451c':'#c7c0aa')
      for(const [i,s] of [...(u<7?'대빵인형뽑기':'허브앤타이')].entries())
        lettering(c,s,.223,.227+i*(u<7?.306:.372),.258,.363,u<7?'#fff':'#6a1334')
    })
  }
  box(dark,5.923,-.581,y+.734,.414,.101,1.594)
  surface(5.923,-.642,y+.734,.411,1.588,c=>{
    gradient(c,.42,1.59,'#e44639','#8e1a27')
    for(const [i,t] of ['프린팅마스타','복 사','12원','스 캔','흑 백'].entries())
      lettering(c,t,.206,.146+i*.279,.164,.386,i%2?'#fff':'#ffde63')
  })
  box(dark,7.249,.018,y+1.171,.068,.128,2.342)
}
function sideShop(k:RowKit){
  const {box,dark,surface,gradient,lettering}=k
  const green=k.paint('#11775e')
  frontage(k,.293,3.451,1.831,y,y+2.42)
  for(const u of [.246,3.422])box(green,u,-.123,y+1.211,.479,.427,2.422)
  box(green,1.843,-.159,y+2.842,3.682,.492,1.24)
  surface(1.843,-.416,y+2.842,3.68,1.227,c=>{
    gradient(c,3.69,1.23,'#23b997','#137d67')
    c.fillStyle='#0b3933';c.fillRect(.149,.268,3.37,.702)
    lettering(c,'24시 무인',.592,.633,.142,.815,'#fff')
    lettering(c,'전담역',1.977,.612,.442,1.718,'#fff')
    lettering(c,'고려대점',3.121,.631,.133,.628,'#fff')
  })
  for(const i of [0,1,2]){
    box(dark,.246,-.358,y+1.824-i*.568,.363,.047,.399)
    surface(.246,-.393,y+1.824-i*.568,.356,.389,c=>lettering(c,'전담역'[i],.178,.194,.296,.309,'#fff'),.998)
  }
}

function poles(k:RowKit){
  const {box,round,silver,dark,grey,red,surface,gradient,lettering}=k
  round(grey,2.832,-.705,y+4.127,.151,8.87)
  round(dark,2.218,-.566,y+2.622,.103,5.742)
  round(k.paint('#154dab'),-.296,5.737,y+.33,.122,.969)
  for(const t of [1.066,2.31,3.52,4.17,5.78,6.53,8.31])round(dark,2.832,-.705,y+t,.166,.092)
  for(const t of [.241,.48,.736])round(k.gold,2.218,-.566,y+t,.111,.098)
  box(dark,2.06,-.615,y+3.176,.344,.332,.617)
  box(silver,2.791,-.932,y+4.81,.26,.238,.495)
  round(k.ivory,2.218,-.566,y+5.586,.217,.323)
  round(dark,2.218,-.566,y+5.593,.231,.039)
  surface(2.06,-.791,y+3.191,.312,.372,c=>{
    gradient(c,.32,.38,'#f7b639','#d48639')
    lettering(c,'CCTV',.156,.191,.089,.27,'#222')
  })
  box(dark,2.802,-.321,y+1.996,.399,.074,.297)
  surface(2.802,-.366,y+1.996,.392,.287,c=>{
    gradient(c,.4,.29,'#39526d','#172943')
    lettering(c,'42-1',.196,.152,.128,.375,'#fff')
  })
  box(red,2.21,-.69,y+1.137,.162,.062,.313)
}


export function dollFront(k:RowKit,corner:RowKit,east:RowKit){
  upper(k,3.1,8.66,'north')
  upper(corner,0,cut,'corner')
  upper(east,0,9.45,'east')
  prize(k,3.1,5.835)
  prize(corner,0,cut,true)
  prize(east,3.69,9.45)
  stairEntry(k)
  sideShop(east)
  poles(k)
}
