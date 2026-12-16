import {upper164,front164,room164,corner26} from './ku-anam164'
import {draw162,drawRoom162} from './ku-anam162'
import {drawSuhwoo,drawPrint160} from './ku-anam160'
import { drawSigns158,drawOffice158,drawFood158,drawSol,drawWe } from './ku-anam158'
import { drawHomewith, drawCu156 } from './ku-anam156'
import { drawCorner24 } from './ku-anam24'
import { drawGorae } from './ku-gorae'
import { draw154Front, drawHall } from './ku-anam154'
import type { stationFinishes } from './ku-station-finishes'
import type {Material} from 'three'
import type {RowKit} from './ku-anam138'
import {blocks,roadPoles,roadUnits} from './ku-anam-station-road-layout'

export function addStationRoad(kit:RowKit,{glass,floor,opaque,upper}:ReturnType<typeof stationFinishes>){
  const {box,round,paint,random,surface,lettering,gradient,dark,slate,grey,ivory,silver,wood,wall,red,gold,lamp}=kit
  const navy=paint('#274478'),white=paint('#e6e5df'),teal=paint('#17504d'),steel=paint('#838a91'),reflection=paint('#446476')
  const colors=[ivory,red,navy,gold,teal,white]
  function fascia(x:number,y:number,w:number,h:number,text:string,bg:string,fg:string,d=-.25){
    box(slate,x,d+.08,y,w,.14,h)
    surface(x,d,y,w,h,c=>{
      c.fillStyle=bg;c.fillRect(0,0,w,h)
      gradient(c,w,h,'#ffffff12','#0000001f')
      lettering(c,text,w*.5,h*.52,Math.min(h*.57,.61),w*.9,fg)
    })
  }
  upper164(kit,opaque,glass)
  for(const {bays,finish,floors,depth,height} of blocks){
    const a=-bays[bays.length-1][1],b=-bays[0][0],x=(a+b)/2,w=b-a,h=height??floors*3.22+.56
    if(finish==='rose'||finish==='brick'||finish==='siding')continue
    if(finish==='anam162'){draw162(kit,opaque);continue}
    if(finish==='blue'||finish==='gallery'){
      if(finish==='blue')drawPrint160(kit,opaque,glass,floor,h)
      else drawSuhwoo(kit,opaque,glass,floor,h)
      continue
    }
    if(finish==='tower'){
      drawOffice158(kit,opaque,glass)
      continue
    }
    const skin=finish==='metal'?steel:finish==='stone'?wall:white
    box(skin,x,.03,(3.22+h)/2,w,.21,h-3.22)
    box(slate,x,depth/2,h,w+.08,depth+.16,.146)
    box(grey,x,-.08,h-.07,w+.14,.28,.14)
    if(finish==='stone'){
      drawHomewith(kit,opaque)
      continue
    }
    if(finish==='metal'){
      drawHall(kit,opaque,a,b,h)
      continue
    }
  }
  for(const unit of roadUnits){
    const {a,b,h,depth,door,open,use,title,bg,fg,obstacles,finish,setback:p}=unit
    if(finish==='blue'||finish==='gallery')continue
    if(finish==='rose'){
      drawCorner24(kit,unit,glass,opaque,floor)
      continue
    }
    const w=b-a,x=(a+b)/2,frame=use==='meal'||finish==='siding'&&use==='shop'?dark:silver
    box(wall,a+.058,p+depth/2,h/2,.116,depth,h)
    if(title!=='대학솔약국')box(wall,b-.058,p+depth/2,h/2,.116,depth,h)
    box(ivory,x,p+depth-.08,h/2,w,.16,h)
    if(finish!=='anam162'||use!=='shop')box(floor,x,p+depth/2,-.27,w,depth,.54)
    box(white,x,p+depth/2,3.32,w,depth,.18)
    box(frame,x,p,2.87,w,.14,.92)
    const end=finish==='siding'||finish==='brick'
    if(end){
      front164(kit,unit,glass)
      if(!open)continue
    }else if(finish==='metal')draw154Front(kit,unit)
    else if(finish==='tower'){
      if(!open)continue
      drawFood158(kit,unit)
    }else if(title==='대학솔약국')drawSol(kit,unit,glass)
    else if(title==='WE VAPE')drawWe(kit,a,b)
    else if(finish!=='stone'&&finish!=='anam162')fascia(x,2.91,w-.07,.89,title,bg,fg)
    if(finish==='stone'&&!open)continue
    if(!open){
      box(slate,x,0,1.23,w,.13,2.46)
      box(glass,x,-.11,1.24,w-.17,.035,2.31)
      for(let j=0;j<3;j++)box(silver,a+.07+j*(w-.14)/2,-.14,1.2,.066,.085,2.41)
      if(use==='closed')for(let k=0;k<33;k++)box(silver,x,-.083,.042+k*.07,w-.21,.031,.067)
      continue
    }
    for(const [l,r] of [[a,door-.64],[door+.64,b]]){
      const mid=(l+r)/2,n=Math.ceil((r-l)/1.37)
      box(end?upper:glass,mid,p+.04,1.2,r-l,.025,2.38)
      for(let k=0;k<=n;k++)box(frame,l+(r-l)*k/n,p,1.2,.064,.094,2.42)
      for(const y of [.09,2.35])box(frame,mid,p,y,r-l,.14,.099)
    }
    box(glass,door+.61,p+.58,1.18,.045,1.14,2.32)
    box(frame,door+.61,p+1.15,1.18,.069,.063,2.37)
    box(silver,door+.53,p+1.02,1.06,.041,.05,.55)
    if(end){room164(kit,unit);continue}
    if(finish==='anam162'){drawRoom162(kit,use,floor);continue}
    if(finish==='tower'||title==='대학솔약국')continue
    if(finish==='stone'){
      drawCu156(kit,opaque,glass)
      continue
    }
    if(finish!=='metal' && (use==='meal'||use==='cafe')){
      const awning=use==='cafe'?gold:slate
      for(let k=0;k<10;k++)box(awning,x,-.27-k*.096,2.49-k*.027,w-.06,.11,.065)
      box(awning,x,-1.15,2.17,w-.06,.08,.165)
    }
    if(title==='고래돈까스'){
      drawGorae(kit,a,b,depth)
      continue
    }
    for(let d=1;d<depth;d+=2)box(lamp,x,d,3.15,w*.58,.16,.041)
    for(const [k,{left,right,near,far}] of obstacles.entries()){
      const u=(left+right)/2,d=(near+far)/2,dx=right-left,dz=far-near
      if(k>1){
        box(wood,u,d,.79,1.28,.78,.074)
        box(dark,u,d,.4,.15,.16,.8)
        for(const side of [-1,1])box(slate,u,d+side*.55,.26,1.31,.25,.52)
      }else if(use==='print'){
        const n=k===0?2:Math.max(1,Math.floor(dx))
        for(let j=0;j<n;j++){
          const xx=k?left+(j+.5)*dx/n:u,dd=k?d:near+.76+j*1.55
          box(white,xx,dd,.56,.89,.79,1.12)
          box(dark,xx,dd,1.09,.85,.8,.14)
          box(silver,xx,dd,1.22,.86,.74,.13)
          for(const y of [.24,.49,.74])box(slate,xx,dd-.403,y,.54,.03,.034)
        }
      }else if(use==='shop' && k===1){
        for(let j=0;j<6;j++){
          box(white,u,d,.24+j*.36,dx,dz,.05)
          for(let p=left+.1;p<right-.1;p+=.2)box(colors[Math.floor(random()*6)],p,near+.1,.4+j*.36,.17,.19,.24)
        }
      }else{
        box(k===1?slate:wood,u,d,.41,dx,dz,.82)
        box(ivory,u,d,.86,dx,dz,.08)
        if(k===1 && (use==='meal'||use==='cafe')){
          fascia(u,2.28,dx-.17,.61,title,bg,fg,near+.1)
          for(let t=left+.3;t<right-.23;t+=.48)round(silver,t,near+.23,1.06,.14,.32)
        }else{
          box(dark,u,near+.52,1.15,.54,.14,.37)
          box(reflection,u,near+.438,1.17,.49,.029,.28)
          box(silver,u,near+.52,.98,.071,.081,.24)
        }
      }
    }
  }
  for(const {u,d,r,h} of roadPoles){
    round(r>.14?grey:slate,u,d,h*.5+.14,r,h)
    if(r>.14)for(let j=0;j<8;j++)round(j%2?gold:dark,u,d,.32+j*.144,r+.017,.14)
  }
  drawSigns158(kit)
  corner26(kit)
  for(const [i,post] of roadPoles.entries()){
    if(i===0)continue
    const prev=roadPoles[i-1],step=(prev.u-post.u)/10
    for(const y of [5.31,5.65,5.82,6.13]){
      const line=(t:number)=>y-.002*t*(10-t)*step*step
      for(let k=0;k<10;k++)box(dark,post.u+step*(k+.5),-4.75+(y-5)*.23,(line(k)+line(k+1))/2,step+.023,.025,.025,Math.atan2(line(k+1)-line(k),step))
    }
  }
}
