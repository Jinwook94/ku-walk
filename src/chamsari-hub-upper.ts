import type {RowKit} from './ku-anam138'
import {width as w,depth as l,core,base as y,upper} from './chamsari-hub-layout'

function brick(k:RowKit,a:number,b:number,bottom:number,top:number,tile=false){
  const span=b-a,h=top-bottom
  k.surface((a+b)/2,-.012,(top+bottom)/2,span,h,c=>{
    c.fillStyle=tile?'#716567':'#766560';c.fillRect(0,0,span,h)
    const tones=tile?['#988689','#99888a','#a18a89','#a39392']:['#867575','#9a8481','#8a7775','#917d7a','#796b6b']
    const step=tile?.139:.085
    for(let j=0;j<h/step;j++)for(let i=tile?0:-.117*(j%2);i<span;i+=tile?step:.234){
      c.fillStyle=tones[Math.floor(k.random()*tones.length)]
      c.fillRect(i,j*step,tile?step-.007:.226,step-.008)
      c.fillStyle='#39222938';c.fillRect(i,j*step+step-.017,tile?step-.007:.226,.009)
    }
    for(let i=0;i<span*22;i++){
      c.fillStyle='#190e1110';c.fillRect(k.random()*span,k.random()*h,.014+k.random()*.039,k.random()*1.256)
    }
  },1,1,113)
}
function panes(k:RowKit,a:number,b:number,z:number,h:number,n:number){
  const {box,dark,slate,surface}=k,u=(a+b)/2,span=b-a
  box(slate,u,-.043,z+h/2,span+.118,.077,h+.098)
  surface(u,-.091,z+h/2,span,h,c=>{
    k.gradient(c,span,h,'#203043','#7d878a')
    for(let i=0;i<n;i++){
      c.fillStyle=i%2===0?'#b1c3da21':'#18223049'
      c.fillRect(i*span/n,0,span/n,h)
      for(let j=0;j<9;j++){
        c.fillStyle='#e5cfc417';c.fillRect((i+j/9)*span/n,h*.37,.036,h*.63)
      }

    }
  })
  for(let j=0;j<=n;j++)box(dark,a+j*span/n,-.105,z+h/2,.043,.06,h)
  for(const b of [z,z+h])box(dark,u,-.095,b,span+.108,.086,.051)
}
function beerSign(k:RowKit,a:number,b:number){
  const {box,ivory,surface,lettering:t}=k,span=b-a,u=(a+b)/2,h=1.237
  box(ivory,u,-.197,upper+2.73,span,.373,h)
  surface(u,-.393,upper+2.73,span,h,c=>{
    k.gradient(c,span,h,'#fffafa','#c9baba')
    c.fillStyle='#d38b46';c.fillRect(0,1.155,span,.082)
    c.fillStyle='#982534';c.beginPath();c.arc(.722,.495,.399,0,7);c.fill()
    t(c,'맥주창고',.722,.497,.143,.671,'#ffdfdb')
    t(c,'T.6225.0629',.724,.989,.124,1.195,'#1d1923')
    for(const [j,s] of [...'맥주창고'].entries())t(c,s,span*(.385+j*.092),.587,.501,span*.078,'#901829')
    t(c,'2F',span-.564,.854,.269,.591,'#882230')
  })
  for(let i=.769;i<span;i+=1.715){
    box(k.dark,a+i,-.526,upper+3.468,.029,.924,.026)
    box(k.slate,a+i,-.936,upper+3.428,.241,.153,.066)
  }
}
export function hubUpper(k:RowKit,e:RowKit,rear:RowKit){
  const {box,glass,dark,slate,silver}=k
  brick(k,.311,core-.167,y+6.718,y+13.394,true)
  brick(k,core-.167,w,y+3.504,y+13.394)
  brick(e,0,l-.311,y+5.546,y+13.394)
  brick(e,0,l-.311,y+3.443,upper+.389)
  for(const [a,b] of [[0,1.782],[5.091,8.692],[12.001,l-.311]])brick(e,a,b,upper+.389,upper+1.907)
  brick(rear,0,w,y+6.732,y+13.394)
  box(glass,core/2,.068,upper+1.137,core,.027,2.307)
  for(let i=0;i<11;i++)box(dark,.284+i*.663,.061,upper+1.105,.061,.138,2.281)
  box(slate,core/2,.076,upper+2.689,core,.151,.944)
  box(slate,(core+w)/2,.076,upper+1.595,w-core,.151,3.19)
  for(const [a,b] of [[0,1.782],[5.091,8.692],[12.001,l]])e.box(e.wall,(a+b)/2,.073,upper+1.596,b-a,.146,3.192)
  for(const [a,b] of [[0,.39],[1.907,3.192]])e.box(e.wall,l/2,.073,upper+(a+b)/2,l,.146,b-a)
  for(const a of [1.782,8.692]){
    e.box(e.glass,a+1.654,.057,upper+1.148,3.309,.037,1.517)
    for(let i=0;i<5;i++)e.box(e.dark,a+i*.827,.044,upper+1.148,.054,.129,1.517)
    for(let i=0;i<4;i++)e.surface(a+.414+i*.827,-.041,upper+1.134,.314,.314,c=>{
      c.fillStyle='#a52d41';c.beginPath();c.arc(.157,.157,.15,0,7);c.fill()
      e.lettering(c,'맥주창고'[i],.157,.157,.124,.214,'#fff7e6')
    },.998)
    panes(e,a,a+3.309,y+7.629,1.612,4)
    panes(e,a,a+3.309,y+11.124,1.369,4)
  }
  panes(e,6.614,7.201,y+8.086,.603,1)
  panes(k,.294,6.676,y+7.164,2.148,6)
  panes(k,.467,6.564,y+11.419,1.142,7)
  for(const h of [7.726,10.719])for(const a of [.912,4.276,7.392])panes(rear,a,a+2.319,y+h,1.422,3)
  panes(k,8.682,10.131,y+3.867,9.157,1)
  for(let i=0;i<8;i++)box(slate,9.416,-.139,y+4.079+i*1.255,1.518,.07,.041)
  for(const h of [upper,y+7.164,y+11.419]){
    const a=h===upper?2.201:h===y+7.164?2.148:1.142
    for(let j=0;j<8;j++){
      const angle=(j+.5)*Math.PI/16
      k.f.box(j===0||j===7?dark:glass,.323-.427*Math.sin(angle),h+a/2,-.32+.427*Math.cos(angle),.093,a,.04,-angle)
    }
  }
  for(const h of [upper-.123,y+9.683,y+13.327])box(silver,core/2,-.076,h,core+.062,.253,.076)
  beerSign(k,-.376,core-.246);beerSign(e,3.862,l+.381)
  box(k.ivory,7.896,-.674,y+6.508,.161,1.429,3.466)
  for(const s of [-1,1])k.surface(7.896+s*.088,-.674,y+6.508,1.428,3.453,c=>{
    k.gradient(c,1.428,3.453,'#fffafa','#d6c9ca')
    for(const [i,v] of ['맥','주','창','고','2F'].entries())k.lettering(c,v,.71,.41+i*.658,.54,.741,'#9d2938')
  }).rotation.y=s*Math.PI/2
}
