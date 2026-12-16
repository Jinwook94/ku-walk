import {rack} from './ku-sci-cloth'
import {scienceIndex} from './ku-sci-signs'
import {Color} from 'three'
import type {ScienceContext} from './ku-sci-types'
import {boothStart,segment,perimeter,rearRise,rear,annexEdges,banners} from './ku-sci-f-layout'
import {frame,white,stone,joint,silver,red,metal,cream,yellow,lettering} from './ku-sci-f-shapes'

const panel=new Color('#e6e8eb'),line=new Color('#bdc2c9'),green=new Color('#31845d')
const glazing=new Color('#697675'),seat=new Color('#a89076'),shadow=new Color('#5e594f')
const darkRed=new Color('#852132'),wood=new Color('#967654')

export function drawWorksBoundary({geo,tile,pave}:ScienceContext){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  for(const [i,a] of perimeter.entries()){
    const side=segment(perimeter[(i+1)%perimeter.length],a)
    const n=Math.ceil(side.length/2.35),w=side.length/n
    const gate=i===2?Math.floor(n*.215):0
    for(let j=0;j<n;j++){
      const u=j*w,p=side.at(u,0),q=side.at(u+w,0)
      const y=ground(...p),h=ground(...q)-y
      const f=frame(tile(...p),side.at,y)
      const isDoor=i===2&&j>=gate-3&&j<=gate+1
      const H=isDoor?5.2:i===0?4.9:i===1?6.2:i===2?10.1:9.8
      const quad=(l:number,r:number,b:number,t:number,d:number,c:Color)=>{
        f.front.face([[u+l,b+h*l/w],[u+r,b+h*r/w],[u+r,t+h*r/w],[u+l,t+h*l/w]],d,c)
      }
      quad(0,w,-.35,.01,0,line)
      quad(0,w,0,H,.012,line)
      quad(.018,w-.018,1.15,H-.03,.025,isDoor?stone:panel)
      quad(0,w,0,1.15,.04,isDoor?joint:line)
      quad(0,w,H*.5,H*.5+.04,.045,silver)
      f.box(u,u+.08,.04,.18,-.22,H+.77,metal)
      f.box(u,u+w,.045,.18,H+.68,H+.75,silver)
      if(isDoor){
        quad(0,w,H-.69,H,.05,green)
        for(let k=0;k<6;k++)quad(k*w/6,k*w/6+.027,1.17,H-.75,.06,line)
        if(j===gate-2){
          f.box(boothStart,boothStart+2.04,-1.2,-.12,-.13,2.75,stone)
          f.box(u+.38,u+2.29,-1.24,-1.2,1.17,2.44,metal)
          f.box(u+.21,u+2.47,-1.39,-.04,2.73,2.93,green)
        }
        if(j===gate-3)lettering(f,'3',u+.42,-.09,H-.62,.47,white)
      }
      if(i===3&&j>=6&&j<n-5){
        quad(0,w,1.18,4.65,.056,darkRed)
        if(j===20){
          const ink=new Color('#eee9df')
          lettering(f,'WE ARE',u+.55,-.094,3.48,.91,ink)
          lettering(f,'THE NEXT',u+.26,-.094,2.38,.79,ink)
          lettering(f,'KOREA UNIVERSITY',u+.39,-.094,1.79,.38,ink)
        }
        if((j<20||j>22)&&j%6!==0){
          quad(.02,w-.02,1.41,4.4,.066,new Color('#b5b7b4'))
          quad(.02,w-.02,1.41,2.02,.073,stone)
          // Printed project illustration remains entirely on the outside of the hoarding.
          quad(.03,w-.03,2.36,3.9,.078,glazing)
          for(let k=0;k<3;k++)quad(k*w/3,k*w/3+.08,2.02,4.4,.083,white)
          for(let k=0;k<4;k++)quad(.03,w-.03,3.86+k*.15,3.9+k*.15,.091,shadow)
          quad(.24,w-.25,1.94,2.2,.091,shadow)
          quad(.14,w-.18,2.18,2.46,.097,seat)
          if(j%2)quad(.14,.41,2.43,3.13,.099,green)
        }
      }
      if(i===3&&j===0){
        for(const a of [.08,.92]){
          quad(a,a+.82,.92,2.1,.105,white)
          quad(a,a+.82,1.95,2.1,.112,red)
          quad(a+.04,a+.78,1.41,1.9,.114,yellow)
          for(let k=0;k<4;k++)quad(a+.04,a+.78,1+k*.09,1.03+k*.09,.113,metal)
        }
      }
      if(j%12===3&&!(i===3&&j>=6&&j<n-5)){
        quad(.4,1.32,1.21,2.38,.09,white)
        quad(.4,1.32,2.19,2.38,.105,red)
        quad(.68,1.06,1.55,1.93,.11,yellow)
      }
    }
  }
  for(const [i,edge] of annexEdges.entries()){
    const count=Math.ceil(edge.length/2.5),w=edge.length/count
    for(let k=0;k<count;k++){
      const u=k*w,p=edge.at(u,0),h=ground(...p)
      const {box}=frame(tile(...p),edge.at,h)
      const entry=i===3&&k>=3&&k<7
      const top=entry?4.6:3.25
      box(u,u+w,-.055,.055,-.36,top,entry?stone:panel)
      box(u,u+.038,-.083,.083,-.26,top+.03,silver)
      if(entry){
        box(u,u+w,-.082,.085,3.84,top,green)
        box(u,u+w,-.085,.095,-.08,1.13,joint)
        for(let j=0;j<7;j++)box(u+j*w/7,u+j*w/7+.018,-.081,.09,1.14,3.82,silver)
      }else if(k%5===1){
        box(u+.31,u+1.52,.06,.077,1.25,2.2,white)
        box(u+.31,u+1.52,.08,.09,1.92,2.15,red)
      }
    }
  }
  for(const [i,edge] of banners.entries()){
    const p=edge.at(0,0),f=frame(tile(...p),edge.at,ground(...p))
    const start=f.vertex(0,0,0),end=f.vertex(edge.length,0,0)
    if(i===0)rack(f.batch,start,end,['notice','ideas','prize','eastContact'])
    else rack(f.batch,end,start,['civil','tech','startup','summit'],true)
  }
  // F08. The first character lies furthest from the student union entry.
  const lane=segment([-701.87,786.56],[-728,802])
  for(const [i,char] of [...'주차금지'].entries()){
    const u=7.1-i*1.21
    const at=(s:number,d:number):[number,number,number]=>{
      const [x,z]=lane.at(s,d)
      return [x,ground(x,z)+.205,z]
    }
    const batch=tile(...lane.at(u,0))
    batch.quad(at(u-.58,.47),at(u-.58,-.47),at(u+.58,-.47),at(u+.58,.47),
      white,[0,1,0],37,batch.scienceSignBase+scienceIndex(char,'#fafafa'),1,1)
  }
  // Footpath inside the December detour. The common road index owns the
  // route on the map. Rails and deck use the same distances as the floor.
  for(let i=2;i<rear.length-1;i++){
    const s=segment(rear[i],rear[i+1])
    const b=tile(...rear[i]),f=frame(b,s.at,0)
    const deck=(t:number,d:number,h=0)=>{
      const p=s.at(t,d)
      return f.vertex(t,d,ground(...p)+.15+h+(i===rear.length-2?rearRise(t):0))
    }
    if(i!==rear.length-2){
      pave(b,[s.at(0,-.95),s.at(s.length,-.95),s.at(s.length,.95),s.at(0,.95)],.19,cream,49)
      continue
    }
    for(let a=0;a<28;){
      const z=a<25.72?Math.min(a+1,25.72):Math.min(a+.38,28)
      const lift=rearRise((a+z)/2)
      for(const d of [-1,1]){
        const u=ground(...s.at(a,d)),v=ground(...s.at(z,d))
        b.quad(f.vertex(a,d,u-.02),f.vertex(z,d,v-.02),deck(z,d),deck(a,d),wood,f.front.normal,6)
      }
      const y=ground(...s.at(a,0))+.15+lift
      if(a>=25.72){
        f.box(a,z,-1,1,y-.25,y,wood)
        // Contrast strip on the leading riser, below the walking surface.
        f.face(z,-1,z,1).surface(0,2,y-.055,y,yellow,.008,6)
      }else{
        const count=Math.ceil((z-a)/.26)
        for(let j=0;j<count;j++){
          const start=a+(z-a)*j/count,end=a+(z-a)*(j+1)/count
          b.quad(deck(start,-1),deck(end,-1),deck(end,1),deck(start,1),j%2?wood:seat,[0,1,0],21)
        }
      }
      a=z
    }
    for(const d of [-1,1])for(let j=0;j<=28;j++){
      f.bar(deck(j,d),deck(j,d,1.06),.042,metal)
      if(j)for(const h of [.52,1.06])f.bar(deck(j-1,d,h),deck(j,d,h),.029,silver)
    }
  }
}
