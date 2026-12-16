import type {ScienceContext} from './ku-sci-types'
import {entries,world,normal} from './ku-sci-e-layout'
import {black,box,color,lid,sides,steel,stone,trim,vertex,wall,type Wall} from './ku-sci-e-geometry'
import {lettering} from './ku-sci-e-letters'

// Distances from the Engineering end. Two masonry bays continue down
// the full height. The other nine have a glass face below the upper pair.
const bays=Array.from({length:12},(_,i)=>75*i/11)
const floors=[24.9,28.87,32,34.79,38.39,41.91,45.61,49.35,53.18]
const frame='#a6adb1',glass='#254774'

export function creativeFront(ctx:ScienceContext,s:Wall){
  const end=bays[2]
  s.face(0,s.w,23.9,53.62,stone)
  // The narrow bars between the two main rails pass behind the horizontal caps.
  s.face(end,s.w,24.9,floors[6],glass,.065,22,2.9)
  for(let i=2;i<11;i++){
    const a=bays[i],w=bays[i+1]-a
    for(const d of [.25,.5,.75]){
      const x=a+d*w,r=d===.5 ? .095 : .027
      s.face(x-r,x+r,24.9,floors[6],frame,.11)
    }
    if(i>2){
      s.face(a-.1,a+.1,24.9,floors[6],steel,.13)
      for(const x of [a-.29,a+.29])s.panel(x-.045,x+.045,24.9,floors[6],frame,.56,.09)
    }
    s.panel(a-.18,a+.18,24.86,28.88,stone,.46,.15)
  }
  for(let j=1;j<=6;j++){
    const y=floors[j],step=y-floors[j-1]
    for(const fraction of j===1?[.26]:[.4,.61]){
      const bar=y-step*fraction
      s.face(end,s.w,bar-.026,bar+.026,frame,.16)
    }
    s.panel(end,s.w,y-.07,y+.07,trim,.38,.08)
    s.face(end,s.w,y-.18,y-.13,steel,.34)
  }
  // Horizontal shades on the end windows, stone spandrels and roof comb.
  for(let j=0;j<8;j++){
    const a=floors[j]+(j===0?.34:.84),b=floors[j+1]-.72
    const limit=j<6?2:11
    const right=bays[limit]
    s.face(.34,right-.34,a,b,'#243954',.04,22,2)
    s.face(.34,right-.34,a+.52,a+.575,frame,.105)
    s.panel(.34,right-.34,b,b+.08,trim,.68,.05)
    // A continuous stone spandrel hides the window rails between rows.
    if(j!==0&&j!==6)s.face(0,right,floors[j]-.72,a,stone,.14)
  }
  for(const [limit,lo,hi] of [[2,25.24,44.89],[11,46.45,52.46]]){
    for(let i=0;i<limit;i++){
      const l=bays[i],r=bays[i+1],m=(l+r)/2
      s.face(i===0?l:l-.31,l+.31,lo,hi,stone,.21)
      if(i===limit-1)s.face(r-.31,r,lo,hi,stone,.21)
      s.face(m-.088,m+.088,lo,hi,stone,.23)
      for(const x of [(l+m)/2,(m+r)/2])s.face(x-.025,x+.025,lo,hi,frame,.082)
    }
  }
  for(const x of bays)s.panel(x-.115,x+.115,49.51,54.92,stone,.84)
  for(let j=0;j<5;j++){
    const u=12.11+.145*j
    lid(ctx,[u,u+.092,-117,-42],54.47,frame)
    lid(ctx,[u,u+.092,-117,-42],54.43,steel,true)
  }
  entry(ctx)
}

function entry(ctx:ScienceContext){
  const [a,b,g,h]=entries[1]
  const sill=25.32,head=27.47,ceiling=28.67
  const [front,left,,right]=sides(ctx,entries[1])
  for(const side of [left,right])side.grid(0,side.w,24.98,ceiling,2,2,0,'#314457',trim,.055)
  const inner=wall(ctx,[a+.35,g],[a+.35,h])
  inner.grid(0,inner.w,sill,ceiling,8,1,0,'#192733',steel,.06)
  for(const x of [1.75,4.5,7.25])inner.face(x-.42,x+.42,27.93,28.02,'#fff0ca',.08,34,.92)
  lid(ctx,[a+.4,b,g,h],sill,trim)
  front.face(0,9,24.95,ceiling,'#263947',0,13)
  front.face(0,9,head+.04,ceiling,'#24364b',.029,22,2)
  front.face(0,9,head-.026,head+.04,trim,.085)
  for(const x of [0,1.04,2.14,3.24,4.5,5.68,6.52,7.36,9]){
    front.face(x-.029,x+.029,24.98,ceiling,trim,.055)
  }
  for(const [l,r] of [[1.04,3.24],[5.68,7.36]]){
    for(const x of [l,(l+r)/2,r])front.panel(x-.042,x+.042,sill,head,frame,.116,.06)
    front.panel(l,r,head-.062,head+.065,trim,.125,.06)
    for(const x of [(l+r)/2-.12,(l+r)/2+.12])front.face(x-.023,x+.023,26.08,26.76,steel,.154)
  }
  front.face(4.9,5.34,26.49,26.93,'#537692',.09)
  front.face(3.56,3.98,26.51,26.78,'#517697',.09)
  front.face(4.02,5.05,25.91,26.42,frame,.16)
  front.face(4.07,5,25.96,26.37,'#dfd8c2',.17)
  lettering(front,'창의관',27.91,.13,.24,'#c5bfb1')
  // The front lip rises above a flat, recessed soffit.
  const u=15.83,v=g-1.95,z=h+2.58,y=28.74
  const heel=u-.68,rise=.32
  box(ctx,[a,heel,v,z],ceiling,y,steel,true)
  const rim=wall(ctx,[u,v],[u,z])
  rim.face(0,z-v,ceiling+rise,y+rise,frame)
  const batch=ctx.tile(...world(u,(v+z)/2))
  const length=Math.hypot(rise,u-heel)
  for(const [base,dir] of [[ceiling,1],[y,-1]]){
    const [l,r]=dir===1?[v,z]:[z,v]
    const n=normal(dir*rise/length,0)
    n[1]=-dir*(u-heel)/length
    batch.quad(vertex(heel,l,base),vertex(u,l,base+rise),
      vertex(u,r,base+rise),vertex(heel,r,base),color('#888b8f'),n,6)
  }
  for(const t of [v,z]){
    const [l,r]=t===v?[ceiling,y]:[y,ceiling]
    batch.quad(vertex(heel,t,l),vertex(heel,t,r),vertex(u,t,r+rise),
      vertex(u,t,l+rise),color(steel),normal(0,t===v?-1:1),6)
  }
  for(let j=1;j<9;j++){
    const t=v+(z-v)*j/9
    lid(ctx,[a,heel,t,t+.032],ceiling-.018,trim,true)
    rim.face(t,t+.032,ceiling+rise,y+rise,steel,.012)
  }
  for(const x of [13.94,14.92])for(const t of [g+1.37,g+4.56,g+7.75]){
    lid(ctx,[x-.135,x+.135,t-.135,t+.135],ceiling-.026,'#fff4db',true,true)
  }
}
