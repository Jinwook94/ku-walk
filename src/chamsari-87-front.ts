import type {RowKit} from './ku-anam138'
import {base as y,depth,floor87 as floor,lobby,width} from './chamsari-87-layout'

function cladding(k:RowKit,w:number,front=false){
  const bottom=floor(1),top=floor(6)+.649,h=top-bottom
  k.box(k.wall,w/2,.127,bottom+h/2,w,.25,h)
  k.surface(w/2,-.007,bottom+h/2,w,h,c=>{
    c.fillStyle='#856e69';c.fillRect(0,0,w,h)
    const dw=w/Math.ceil(w/1.43),dh=3.015/4
    for(let i=0;i<w/dw;i++)for(let j=0;j<h/dh;j++){
      c.fillStyle=['#c08e80','#bd8d80','#bb8a7d','#bd8d81'][Math.floor(k.random()*4)]
      c.fillRect(i*dw,j*dh,dw-.011,dh-.009)
    }
    for(let i=0;i<w*h*745;i++){
      c.fillStyle=i%2?'#29201f43':'#fff5da52'
      c.fillRect(k.random()*w,k.random()*h,.022,.018)
    }
  },1,1,front?99:72)
  k.box(k.slate,w/2,.058,top+.017,w+.068,.312,.044)
}
function sash(k:RowKit,x:number,w:number,b:number,h:number,n:number,blind:number){
  const {box,slate,dark,grey}=k
  box(dark,x,-.064,b+h/2,w+.111,.119,h+.099)
  k.surface(x,-.131,b+h/2,w,h,c=>{
    k.gradient(c,w,h,'#426787','#90b9d2')
    c.fillStyle='#28384f45';c.fillRect(0,h*.714,w,h)
    c.fillStyle='#a3daef42';c.beginPath();c.moveTo(0,.05);c.lineTo(w,h*.711)
    c.lineTo(w,h*.888);c.lineTo(0,.254);c.fill()
    for(let i=0;i<n;i++){
      if(i===blind){
        c.fillStyle='#47484e';c.fillRect(i*w/n,0,w/n,h)
        c.fillStyle='#b4aea549'
        for(let v=.03;v<h;v+=.038)c.fillRect(i*w/n,v,w/n,.014)
      }else if(i%3===1){
        for(let u=0;u<w/n;u+=.082){
          c.fillStyle='rgba(222,231,233,'+(k.random()*.25)+')'
          c.fillRect(i*w/n+u,0,.056,h)
        }
      }
    }
  },1,1,85)
  for(let i=1;i<n;i++)box(dark,x-w/2+w*i/n,-.144,b+h/2,.068,.042,h)
  for(const dy of [-.061,h+.067]){
    box(slate,x,-.095,b+dy,w+.226,.328,.077)
    box(grey,x,-.263,b+dy+.024,w+.233,.043,.039)
  }
}
function corner(k:RowKit,x:number,w:number){
  const h=floor(6)-floor(1)+.223
  k.box(k.dark,x,-.088,floor(1)+h/2,w,.14,h)
  k.surface(x,-.162,floor(1)+h/2,w,h,c=>{
    k.gradient(c,w,h,'#4790bd','#2c414e')
    for(let i=0;i<6;i++){
      const u=i*w/6
      c.fillStyle=i%2?'#5689ac45':'#d3eaee29'
      c.fillRect(u,0,w/6,h)
      c.fillStyle='#e5f2ed38';c.fillRect(u,7.14+.175*i,w/6,2.172)
      for(let j=0;j<4;j++){
        c.fillStyle='#15253955';c.fillRect(u+.023,8.114+j*1.871+i*.105,w/6-.079,1.133)
      }
    }
  },1,1,90)
  for(const u of [x-w/2,x,x+w/2])k.box(k.slate,u,-.181,floor(1)+h/2,.038,.052,h)
  for(let n=1;n<=5;n++){
    k.box(k.slate,x,-.178,floor(n)+1.366,w,.055,.046)
    k.box(k.silver,x,-.201,floor(n)+1.813,w+.128,.447,.106)
  }
}
function crown(k:RowKit){
  const top=floor(6)+.65
  const pink=k.paint('#c59284')
  const at=(t:number)=>[6.047+11.233*Math.sin(t),top+4.405*(1-Math.cos(t))]
  for(let i=0;i<48;i++){
    const [a,b]=at(i*Math.PI/96),[c,d]=at((i+1)*Math.PI/96)
    k.box(pink,(a+c)/2,.132,(top+d)/2-.025,c-a+.002,.235,d-top+.05)
    k.box(k.slate,(a+c)/2,.121,(b+d)/2+.023,Math.hypot(a-c,b-d)+.012,.323,.081,Math.atan2(d-b,c-a))
  }
  k.box(pink,width-1.474,2.08,top+2.182,2.948,3.673,4.421)
  k.box(k.slate,width-1.474,2.08,top+4.426,3.014,3.739,.089)
  for(let i=0;i<4;i++)k.box(k.slate,width-.31,-.062,top+2.234+i*.204,.655,.314,.072)
}
export function upper87(k:RowKit,l:RowKit,r:RowKit,back:RowKit){
  cladding(k,width,true);cladding(l,depth);cladding(r,depth);cladding(back,width)
  crown(k)
  for(let n=1;n<=5;n++){
    const b=floor(n)+.901
    for(let j=0;j<4;j++){
      const x=1.716+j*3.604
      if(n===5&&(j===1||j===2)){
        if(j===1)sash(k,x+1.802,6.132,b,1.272,4,2)
      }else sash(k,x,2.414,b,1.332,2,((n+j)%3)-1)
      sash(back,x,1.971,b,1.338,2,(n+j)%2)
    }
    for(const x of [2.575,6.602])sash(l,x,1.485,b,1.423,2,0)
    const t=floor(n)
    r.box(r.dark,5.254,-.066,t+1.503,1.209,.161,3.017)
    r.surface(5.254,-.151,t+1.243,1.026,2.221,c=>r.gradient(c,1.03,2.23,'#1b394d','#729ab5'),1,1,75)
    if(n===1||n===3||n===4)r.f.box(r.slate,5.254,t+2.721,.354,.544,.066,1.136,Math.PI/2,.518)
  }
  corner(k,(width+lobby)/2,width-lobby)
  corner(r,1.131,2.262)
  r.box(r.tile,1.996,-.048,floor(6)+2.877,1.13,.118,1.088)
  k.box(k.grey,width/2,depth/2,floor(6)+.576,width,depth,.137)
}
