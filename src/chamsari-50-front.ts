import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {depth,floor50 as floor,mid,span,wide} from './chamsari-50-layout'

const y=floor(0),startDoor=1.506
function tile(k:RowKit,l:number,r:number,b:number,h:number){
  const w=r-l
  k.surface(l+w/2,-.012,b+h/2,w,h,c=>{
    c.fillStyle='#594c4b';c.fillRect(0,0,w,h)
    for(let i=0;i<w/.116;i++)for(let j=0;j<h/.161;j++){
      const x=.116*i,z=.161*j
      c.fillStyle=['#b98072','#ba887c','#a9786c','#b77d6c','#ca9381'][Math.floor(k.random()*5)]
      c.fillRect(x,z,.106,.15)
      c.fillStyle='#edd6b96b';c.fillRect(x,z,.014,.143)
      c.fillStyle='#55251f61';c.fillRect(x+.094,z,.012,.15)
    }
  },1,1,105)
}
function pane(k:RowKit,u:number,b:number,w:number,h:number,n=2){
  const {box,dark,grey}=k
  box(dark,u,-.052,b+h/2,w+.111,.112,h+.117)
  k.surface(u,-.112,b+h/2,w,h,c=>{
    k.gradient(c,w,h,'#465660','#a39d88')
    for(let i=0;i<n;i++){
      const x=i*w/n
      c.fillStyle=(i+Math.round(u))%2?'#cbb8a060':'#28455347';c.fillRect(x,0,w/n,h)
      for(let j=0;j<12;j++){
        c.fillStyle=j%2?'#1e1d2011':'#ede8dd10'
        c.fillRect(x+j*w/n/12,0,w/n/12,h)
      }
    }
  },1,1,86)
  for(let i=0;i<=n;i++)box(dark,u-w/2+i*w/n,-.131,b+h/2,.043,.067,h)
  box(grey,u,-.103,b-.065,w+.123,.224,.048)
}
function upper(k:RowKit,side:boolean){
  const {box,wall,grey,silver}=k
  const w=side?depth:span
  const brick=k.paint('#aa7466')
  box(brick,w/2,.101,y+7.876,w,.202,9.424)
  tile(k,0,w,floor(1),6.328)
  tile(k,0,w-.88,floor(3),3.06)
  for(let n=1;n<4;n++){
    const b=floor(n)
    if(side){
      for(const u of [1.981,5.663]){
        pane(k,u,b+.836,2.811,1.172,4)
        box(k.dark,u,-.163,b+1.441,2.819,.052,.053)
      }
    }else for(let i=0;i<(n===1?4:3);i++)pane(k,1.068+i*2.299,b+.847,1.267,1.434)
    box(grey,w/2,-.041,b+.223,w,.095,.064)
  }
  box(wall,w/2,-.061,floor(4)-.022,w+.23,.361,.107)
  k.round(silver,w-.091,-.161,y+6.461,.059,6.41)
  for(let j=0;j<6;j++)box(grey,w-.091,-.095,y+3.503+j*1.08,.153,.19,.035)
}

function lettering50(k:RowKit,center:number,base:number){
  k.surface(center,-.391,base+3.061,3.685,1.277,c=>{
    c.font='900 italic .62px Apple SD Gothic Neo, sans-serif'
    c.textBaseline='middle'
    function title(t:string,x:number,z:number,color:string,w:number){
      c.lineWidth=.101;c.strokeStyle='#14141b';c.strokeText(t,x,z,w)
      c.lineWidth=.025;c.strokeStyle='#756b72';c.strokeText(t,x,z,w)
      c.fillStyle=color;c.fillText(t,x,z,w)
    }
    title('꼬꼬',.086,.362,'#ed4149',1.127)
    title('아찌',1.193,.351,'#faeee3',1.054)
    title('숯불치킨',1.147,.901,'#fff6e6',2.181)
    c.fillStyle='#201f29';c.fillRect(2.464,.18,1.131,.261)
    k.lettering(c,'KOREAN CHICKEN',3.023,.269,.098,1.022,'#fff')
    k.lettering(c,'& BEER',2.793,.374,.097,.602,'#fff')
  },.998)
}
function fascia(k:RowKit,w:number,center:number){
  const {box,dark,silver,lamp}=k
  box(dark,w/2,-.102,y+3.058,w,.396,1.297)
  for(let i=1;i<w;i+=1.212)box(k.slate,i,-.312,y+3.058,.015,.029,1.278)
  k.f.box(silver,w/2,y+2.433,.528,.876,.043,w,Math.PI/2,.43)
  box(k.grey,w/2,-.913,y+2.206,w,.062,.067)
  for(let i=.367;i<w;i+=.916){
    box(dark,i,-.616,y+2.205,.08,.088,.114)
    k.round(lamp,i,-.616,y+2.107,.057,.083)
  }
  lettering50(k,center,y)
}

export function front50(k:RowKit,side:RowKit,north:RowKit){
  const {box,silver,grey,ivory,dark,glass,lamp,surface,lettering}=k
  const red=k.paint('#af2732'),teal=k.paint('#39716d')
  upper(k,false)
  upper(side,true)
  upper(north,true)
  fascia(k,span,3.831)
  fascia(side,depth,depth-2.019)
  frontage(k,.348,4.49,3.6,y,y+2.479)
  frontage(k,4.917,8.848,0,y,y+2.479)
  frontage(side,depth-3.913,depth-.138,0,y,y+2.436)
  side.box(side.slate,(depth-3.912)/2,.077,y+1.61,depth-3.912,.154,3.22)
  for(const a of [.259,4.692,9.087]){
    box(red,a,.022,y+1.237,.432,.192,2.474)
    for(let j=-2;j<=2;j++)box(red,a+j*.083,-.116,y+1.213,.053,.113,2.426)
  }
  for(let j=0;j<=5;j++)box(dark,4.924+j*.781,-.051,y+1.172,.055,.141,2.344)
  surface(6.874,-.132,y+.542,3.864,.975,c=>{
    for(let i=0;i<5;i++){
      const x=.78*i
      c.fillStyle='#ece8dd';c.fillRect(x+.02,.015,.722,.95)
      lettering(c,'좋은데이',x+.377,.118,.081,.617,'#315243')
      lettering(c,'Sparkling',x+.377,.245,.089,.621,'#469aba',true)
      c.fillStyle=['#d6c460','#a0b87c','#d8c976'][i%3]
      c.fillRect(x+.293,.526,.169,.369);c.fillRect(x+.341,.419,.071,.139)
      c.fillStyle='#ffffe9';c.fillRect(x+.293,.648,.169,.131)
    }
  },.902)
  box(grey,3.6,-.323,y-.221,1.546,.631,.143)
  surface(6.911,-.384,y+2.956,1.413,.648,c=>{
    c.fillStyle='#f4efe4';c.fillRect(.027,.362,1.36,.28)
    lettering(c,'고대점   922-2654',.691,.498,.111,1.219,'#272839')
    for(const x of [.284,.712,1.128]){
      c.fillStyle='#ffe590';c.beginPath();c.ellipse(x,.248,.193,.144,.27,0,7);c.fill()
      c.fillStyle='#1b1614';c.beginPath();c.arc(x-.061,.213,.019,0,7);c.fill()
      c.fillStyle='#e28924';c.fillRect(x-.192,.267,.095,.048)
    }
  },.997)
  box(dark,.144,-.693,y+5.112,.116,1.386,2.868)
  for(const s of [-1,1])surface(.144+s*.069,-.693,y+5.112,1.337,2.843,c=>{
    k.gradient(c,1.34,2.85,'#262530','#10121b')
    for(const [i,t] of ['꼬꼬','아찌','숯불','치킨'].entries())
      lettering(c,t,.671,.412+i*.664,.597,1.142,i===0?'#f23341':'#fff6ef',true)
  }).rotation.y=s*Math.PI/2
  // The narrow passage below the outdoor unit leads to the covered stairs.
  box(ivory,mid,-.138,y+2.534,wide-span,.371,.958)
  box(silver,mid,-.067,y+1.988,wide-span,.219,.139)
  for(const u of [span+.108,wide-.09])box(grey,u,-.088,y+.979,.136,.155,1.958)
  surface(span+.406,-.337,y+2.126,.326,.242,c=>{
    k.gradient(c,.33,.25,'#152640','#213652')
    lettering(c,'고려대로26길',.163,.055,.038,.291,'white')
    lettering(c,'50',.163,.154,.111,.299,'white')
  })
  box(ivory,10.028,.28,y+3.921,1.121,.716,1.81)
  for(const h of [3.53,4.344])surface(10.023,-.092,y+h,.788,.788,c=>{
    for(let i=0;i<12;i++){
      c.beginPath();c.arc(.394,.394,.37-i*.031,0,7)
      c.strokeStyle='#55565b';c.lineWidth=.022;c.stroke()
    }
  },.995)
  box(dark,mid+.74,startDoor,y+1.189,1.162,.067,2.307)
  for(const h of [.51,1.01,1.51,2.01])box(grey,mid+.74,startDoor-.037,y+h,1.091,.016,.019)
  box(silver,mid+.274,startDoor-.073,y+1.062,.046,.076,.389)
  for(const u of [span+.092,wide-.107]){
    for(let i=0;i<11;i++)box(grey,u,.759,y+.201+i*.186,.048,1.476,.011)
    for(let i=0;i<7;i++)box(grey,u,.113+i*.214,y+1.133,.048,.008,2.264)
  }
  for(const d of [.584,1.181])k.round(dark,10.124,d,y+.007,.213,.014)
  for(const n of [1,2,3]){
    box(teal,mid,.054,floor(n)+1.586,wide-span,.108,3.172)
    box(glass,mid,-.015,floor(n)+1.586,wide-span,.029,3.06)
    for(let i=0;i<=4;i++)box(dark,span+i*.775,-.054,floor(n)+1.58,.051,.066,3.164)
    box(lamp,mid,1.13,floor(n)+2.878,.368,.117,.057)
  }
}
