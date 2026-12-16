import type {ScienceContext} from './ku-sci-types'
import {rearGrove,courtBeds,hedgeRuns,northWalk,mapleLink,eastPots,eastMaples,eastPines,forkPines,endTrees,center,eastBeds,gateBank,gateLights,gatePineStart,outerGinkgo,slopeTrees,trees,westHedge} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'

type Vertex=[number,number,number]
export function garden({geo,tile,pave}:ScienceContext){
  gateVerge({geo,tile,pave})
  eastWalk({geo,tile,pave})
  drawRearGrove({geo,tile})
  // The brick walk passes in front of the west hedge and around the street
  // trees. Follow the trunk line, stopping on the near side of road 90.
  for(let i=35;i<46;i+=3){
    const [x,z]=trees[i]
    const mesh=tile(x,z),k=frame(mesh,x,z,.8631,-.5051)
    const length=Math.min(3,46-i)*Math.hypot(5.4,3.16)-3
    // Meet the variable separation to road 90, which bends at (-814.8,485.4).
    const edge=(u:number)=>{
      const [px,pz]=k.point(u,0)
      const grade=px< -814.8?-10.5/17.4:-24.3/43.7
      return Math.max(.67,(485.4+grade*(px+814.8)-pz-1.67*Math.hypot(grade,1))/(.8631-.5051*grade))
    }
    const a=edge(-3),b=edge(length)
    pave(mesh,[k.point(-3,-4.06),k.point(length,-4.06),k.point(length,b-.21),k.point(-3,a-.21)],.15,pigment('#a4806b'),60)
    pave(mesh,[k.point(-3,a-.21),k.point(length,b-.21),k.point(length,b),k.point(-3,a)],.15,pigment('#c4c0b6'),6)
  }
  for(let i=35;i<46;i++){
    const [x,z]=trees[i],mesh=tile(x,z),k=frame(mesh,x,z,.8631,-.5051)
    const h=geo.meshHeight(x,z)
    const edge=(j:number)=>k.at(Math.cos(j*Math.PI/4)*.46,Math.sin(j*Math.PI/4)*.46,h+.184)
    for(let j=0;j<8;j++)mesh.tri(k.at(0,0,h+.184),edge(j+1),edge(j),pigment(j%2?'#595c57':'#424546'),[0,1,0],6)
  }
  for(const ring of eastBeds){
    const n=ring.length/2,mesh=tile(ring[0],ring[1])
    for(let i=0;i<n/2-1;i++){
      const a=2*i,d=2*(n-1-i)
      for(let j=0;j<4;j++){
        const f=(j+.5)/4,x=ring[a]+(ring[a+2]-ring[a])*f
        const lower=ring[a+1]+(ring[a+3]-ring[a+1])*f
        const upper=ring[d+1]+(ring[d-1]-ring[d+1])*f
        const z=(lower+upper)*.5,t=i*4+j
        const r=Math.min(1.94,(upper-lower)*.54)
        const floor=geo.meshHeight(x,z)
        // Roots sit in the bank, even where the screen grows taller.
        const height=1.36+i*1.17+.46*Math.sin(t*1.8)
        shrub(mesh,[x,floor,z],r,height,t)
      }
    }
    const at=(i:number,upper:boolean):Vertex=>{
      const x=ring[i*2],z=ring[i*2+1]
      return [x,geo.meshHeight(x,z)+(upper?.36+.08*Math.sin(i*1.92):-.48),z]
    }
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      const dx=ring[2*j]-ring[2*i],dz=ring[2*j+1]-ring[2*i+1],l=Math.hypot(dx,dz)
      mesh.quad(at(i,false),at(j,false),at(j,true),at(i,true),pigment('#40512f'),[dz/l,0,-dx/l],81,1)
      if(j<n/2&&j>0)mesh.quad(at(i,true),at(j,true),at(n-1-j,true),at(n-1-i,true),pigment('#4b5734'),[0,1,0],81,1)
    }
  }
  for(const bed of courtBeds){
    const b=tile(...bed[0])
    const level=bed.map(([x,z])=>geo.meshHeight(x,z))
    const at=(i:number,h:number):Vertex=>[bed[i][0],level[i]+h,bed[i][1]]
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      panel(b,'#aaa596',at(i,-.28),at(j,-.28),at(j,.49),at(i,.49))
      panel(b,'#c3beb2',at(i,.49),at(j,.49),at(j,.57),at(i,.57))
    }
    panel(b,'#675545',at(0,.57),at(1,.57),at(2,.57),at(3,.57))
    for(let j=0;j<8;j++){
      const t=(j+.5)/8
      const mid=(i:number)=>(bed[0][i]+bed[3][i])*(1-t)/2+(bed[1][i]+bed[2][i])*t/2
      const y=(level[0]+level[3])*(1-t)/2+(level[1]+level[2])*t/2
      shrub(b,[mid(0),y+.56,mid(1)],.72,.72+.17*Math.sin(j*2),j)
    }
  }
  // E0. Three direction blades above the stone border between the
  // maples. The lettering is too small to transcribe.
  {
    const {x,z,dx,dz,length,width}=mapleLink
    const b=tile(x,z),bed=frame(b,x,z,dx,dz),h=geo.meshHeight(x,z)
    bed.box('#ada69a',0,0,h-.31,length,width,.76)
    bed.box('#736352',0,0,h+.45,length-.12,width-.16,.025)
    for(const u of [-.73,-.32,.14,.63])shrub(b,bed.at(u,-.08,h+.48),.43,.39,u+2)
    bed.box('#b7b4aa',-.42,.34,h+.47,.115,.115,2.59)
    bed.box('#949389',-.42,.34,h+.47,.19,.19,.24)
    bed.box('#d1cfc2',-.42,.34,h+3.06,.138,.138,.045)
    for(const y of [2.24,2.45,2.66]){
      bed.box('#38475d',.18,.34,h+y,1.09,.07,.183)
      bed.box('#aba08a',.18,.34,h+y+.182,1.09,.073,.013)
    }
  }
  for(let j=0;j<eastPots.count;j++){
    const z=eastPots.start+j*eastPots.step,x=center(z)+eastPots.offset
    tuft(tile(x,z),[x,geo.meshHeight(x,z)+.586,z],.204,.16+.04*Math.sin(j),j,j%3?'#40532f':'#516532')
  }
  for(const [start,end] of hedgeRuns){
    for(let u=start+.42;u<end;u+=.68){
      const [x,z]=northWalk(u,-8),y=geo.meshHeight(x,z)
      const b=tile(x,z)
      tuft(b,[x,y+1.03,z],.82,.48+.16*Math.sin(u*4),u,'#617939')
      for(const side of [-1,1]){
        const [a,d]=northWalk(u+.08*side,-8+.49*side)
        const h=geo.meshHeight(a,d)
        tuft(b,[a,h+.76+.07*Math.sin(u),d],.56,.58,u+side,side>0?'#536c2d':'#556333')
        tuft(b,[a,h+.4,d],.47,.32,u*2,'#44592b')
      }
    }
  }
  // A09. Staggered understory follows the return behind the hedge.
  for(let j=0;j<15;j++){
    const x=-856.42+.32*j,z=431.3+j*1.31
    const b=tile(x,z),y=geo.meshHeight(x,z)
    shrub(b,[x,y,z],1.12,1.62+.51*Math.sin(j*1.83),j)
    tuft(b,[x,y+1.23,z],1.21,.78,j,'#496232')
  }
  for(const [i,[x,z]] of westHedge.entries()){
    const h=geo.meshHeight(x,z)
    const k=frame(tile(x,z),x,z,.862,-.507)
    const tint=pigment(i%3===0?'#7f914b':'#677445'),b=tile(x,z)
    const crown=(u:number,v:number)=>k.at(u,v,h+.63+.15*Math.sin((i+u/2.16)*4))
    for(const v of [-.565,.565])b.quad(k.at(-1.08,v,h-.27),k.at(1.08,v,h-.27),
      crown(1.08,v),crown(-1.08,v),tint,[.507*Math.sign(v),0,.862*Math.sign(v)],81,1)
    b.quad(crown(-1.08,-.565),crown(-1.08,.565),crown(1.08,.565),crown(1.08,-.565),tint,[0,1,0],81,1)
    for(const u of [-1.08,1.08])b.quad(k.at(u,-.565,h-.27),k.at(u,.565,h-.27),
      crown(u,.565),crown(u,-.565),tint,[.862*Math.sign(u),0,-.507*Math.sign(u)],81,1)
  }
  for(const [i,[x,z]] of trees.entries()){
    const b=tile(x,z),h=geo.meshHeight(x,z)
    if(i>=outerGinkgo&&i<endTrees){
      const k=frame(b,x,z,.995,-.1)
      for(const [r,hue,lift] of [[.63,'#848079',.221],[.54,'#665448',.238]] as const){
        pave(b,[k.point(-r,-r),k.point(r,-r),k.point(r,r),k.point(-r,r)],lift,pigment(hue),6)
      }
    }
    const treeSeed=i>=forkPines?i-(forkPines-eastMaples):i
    let seed=127+treeSeed*2348
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    const bark=pigment(i%3===0?'#524539':'#62594c')
    // Carry a single lateral axis through the elbow. This leaves each pair
    // of adjacent strips with the same two vertices and the same normal.
    function branch(from:Vertex,to:Vertex,r:number,end:number,fork?:Vertex){
      const x=to[0]-from[0],z=to[2]-from[2],len=Math.hypot(x,z)||1
      const edge=([a,y,b]:Vertex,w:number):Vertex=>[a+w*z/len,y,b-w*x/len]
      const strip=(a:Vertex,c:Vertex,w:number,W:number)=>
        b.quad(edge(a,w),edge(c,W),edge(c,-W),edge(a,-w),bark,[-x/len,0,-z/len],6)
      if(fork){
        strip(from,fork,r,.043)
        strip(fork,to,.043,end)
      }else strip(from,to,r,end)
    }
    const gatePine=i>=gatePineStart&&i<slopeTrees
    const maple=i>=eastMaples&&i<forkPines
    const tallPine=i>=eastPines&&i<eastPines+10||i>=forkPines
    const pine=!maple&&(i>=46&&i<60||tallPine||gatePine||i>=slopeTrees&&i<outerGinkgo||i>=endTrees)
    const pineHeight=i===eastPines?9.25:i>=forkPines?9.71:10.8
    const baseHeight=tallPine?pineHeight:i>=endTrees?7.35:i>=outerGinkgo?7.6:i>=slopeTrees?(i===slopeTrees?9.4:3.68)
      :pine?8:6.4
    const height=maple?3.65+rand()*.7:baseHeight+rand()*3.2,lean=(rand()-.5)*.92
    const tilt=tallPine?1.36*Math.sin(treeSeed*2.5):.35
    const trunk=(t:number):Vertex=>[x+lean*t,h+height*t,z+t*tilt]
    // Both trunk sections meet on the very same ring. Previously the
    // lower square transitioned into a separate, wider triangle.
    const sides=i<20?4:3
    const normals:Vertex[]=Array.from({length:sides},(_,j)=>{
      const t=j*2*Math.PI/sides
      return [Math.cos(t),0,Math.sin(t)]
    })
    const ringAt=([a,y,c]:Vertex,r:number):Vertex[]=>normals.map(([u,,v])=>[a+r*u,y,c+r*v])
    const roots=ringAt([x,h-.18,z],.157),middle=ringAt(trunk(.44),.115),tip=ringAt(trunk(pine?.84:1),.025)
    for(let j=0;j<sides;j++){
      const k=(j+1)%sides,A=normals[j],B=normals[k]
      b.quad(roots[j],middle[j],middle[k],roots[k],bark,[A,A,B,B],6)
      b.quad(middle[j],tip[j],tip[k],middle[k],bark,[A,A,B,B],6)
    }
    if(maple){
      // A07. The low spreading crowns sit behind the rail-side tree.
      const tint=['#878035','#667039','#69482d'][i-eastMaples]
      for(let j=0;j<5;j++){
        const t=i+j*2.4,r=1.15-.16*j
        const end:Vertex=[x+r*Math.cos(t),h+height*(.58+.077*j),z+r*Math.sin(t)]
        branch(trunk(.35),end,.052,.019)
        tuft(b,end,.97,.62,t,tint)
      }
      const bed=frame(b,x,z,.856,-.517)
      bed.box('#aca599',0,0,h-.36,1.58,1.14,.68)
      bed.box('#756250',0,0,h+.32,1.42,.97,.04)
      for(const u of [-.49,.49])shrub(b,bed.at(u,0,h+.36),.52,.54,i)
      continue
    }
    if(tallPine){
      // High bare trunks carry several offset whorls. G4 looks back
      // through the lower limbs towards A06 and the hall's stone corner.
      for(let j=0;j<7;j++){
        const t=j*2.4+treeSeed,dx=Math.cos(t),dz=Math.sin(t)
        const fraction=.555+j*.046
        const from=trunk(fraction),spread=(2.34-j*.18)*(.82+.32*rand())
        const elbow:Vertex=[from[0]+dx*.7,from[1]+.18,from[2]+dz*.7]
        const tip:Vertex=[from[0]+dx*spread,from[1]+.87,from[2]+dz*spread]
        branch(from,tip,.065,.018,elbow)
        tuft(b,tip,1.22+rand()*.47,.55+rand()*.37,t,j<3?'#233b30':'#304833')
      }
      tuft(b,trunk(.92),1.62,.91,i,'#3f5537')
      continue
    }
    for(let j=0;j<(pine?6:7);j++){
      const t=j*2.4+treeSeed,dx=Math.cos(t),dz=Math.sin(t),fraction=.33+j*(pine?.095:.083),spread=(2.35-j*.119)*(.73+rand()*.53)
      const point=trunk(fraction)
      const fork:Vertex=[point[0]+dx*spread*.45,point[1]+1,point[2]+dz*spread*.45]
      const end:Vertex=[point[0]+dx*spread,point[1]+(pine?1.4:2.45),point[2]+dz*spread]
      branch(point,end,.071,.011,pine?undefined:fork)
      if(!pine){
        // September gate sequence G0–G3. Keep existing stems and seeded
        // forks, including the unobstructed gap above the checkpoint.
        if(i<5||i>=10&&i<14||i>=outerGinkgo&&i<endTrees){
          const ginkgo=i>=outerGinkgo||i===10||i===11
          const color=ginkgo?(j<3?'#747834':'#a2a43c'):(j<3?'#465929':'#748436')
          tuft(b,end,ginkgo?1.47:1.29,1.54,t,color)
          if(j===5)tuft(b,trunk(.95),1.33,1.95,t,color)
        }
        if(i>=20&&i<46){
          const west=i>=35
          const light=west?'#54683a':'#435b37'
          tuft(b,end,west?1.89:1.52,west?1.56:1.94,t,j<3?'#324828':light)
        }
        if(i===18){
          // The lower forks overhang the pots and shade the eastern walk.
          if(j<4){
            const low:Vertex=[x+dx*1.76,h+2.49+.32*j,z+dz*1.76]
            branch(trunk(.19),low,.07,.024)
            tuft(b,low,1.47,.91,t,j%2?'#4a602c':'#526c30')
          }
          tuft(b,end,2.04,1.78,t,j<3?'#354628':'#546632')
          if(j<3)tuft(b,fork,1.86,1.46,t,'#354725')
        }
        // Keep a fork on each approach branch. Alternate minor twigs on the
        // distant rows, preserving the seeded shape of the main branches.
        for(const sign of [-1,1]){
          const tip:Vertex=[end[0]+dz*sign*.66,end[1]+rand()*.76,end[2]-dx*sign*.66]
          const nearGate=i>=outerGinkgo||i<3||i>=10&&i<13
          if(nearGate||(i<20||j%2===0)&&sign===(j%2?1:-1))branch(fork,tip,.026,.006)
          if(nearGate){
            const mid:Vertex=[(fork[0]+tip[0])*.5,(fork[1]+tip[1])*.5,(fork[2]+tip[2])*.5]
            branch(mid,[tip[0]+dx*.31,tip[1]+.65,tip[2]+dz*.31],.021,.005)
          }
        }
        continue
      }
      // Three neighbouring branches support a single spreading crown.
      // Share one uneven outer ring instead of intersecting diamond solids.
      if(j!==2&&j!==5)continue
      const [cx,cy,cz]=trunk(fraction-.088)
      const width=i>=slopeTrees?2.55:gatePine?3.96:3.12
      const base=cy+1.42,deep=j===2
      const color=pigment(deep?'#32492e':'#455e32')
      const rim=Array.from({length:8},(_,n)=>{
        const a=t+n*Math.PI/4
        const r=width*(.82+rand()*.36)
        const u=Math.cos(a),v=Math.sin(a)
        const pos:Vertex=[cx+u*r,base+(rand()-.5)*1.46,cz+v*r]
        const normal:Vertex=[.96*u,.28,.96*v]
        return {pos,normal}
      })
      const top:Vertex=[cx+.41*dx,base+1.47,cz+.41*dz]
      const underside:Vertex=[cx-.21*dx,base-1.29,cz-.21*dz]
      for(let n=0;n<rim.length;n++){
        const a=rim[n],d=rim[(n+1)%rim.length]
        b.quad(a.pos,top,d.pos,underside,color,[a.normal,[0,1,0],d.normal,[0,-1,0]],81,1.41)
      }
    }
    if(i<20){
      const k=frame(b,x,z,.1,.995)
      // Continuous hedge. Share the height of adjacent sections and omit
      // buried bases and internal faces between plants.
      let y=h+.39
      for(let j=-1;j<=1;j++){
        const a=j*.94-.47,d=a+.94,Y=h+.35+rand()*.3
        const tint=j%2?'#647044':'#535c38'
        for(const v of [-.205,.445])panel(b,tint,k.at(a,v,h-.19),k.at(d,v,h-.19),k.at(d,v,Y),k.at(a,v,y))
        panel(b,tint,k.at(a,-.205,y),k.at(a,.445,y),k.at(d,.445,Y),k.at(d,-.205,Y))
        if(j){
          const end=j===1?d:a,top=j===1?Y:y
          panel(b,tint,k.at(end,-.205,h-.19),k.at(end,.445,h-.19),k.at(end,.445,top),k.at(end,-.205,top))
        }
        y=Y
      }
    }
  }
}

// P1–P5, from both sides of the fork west of the downhill carriageway.
function gateVerge({geo,tile,pave}:ScienceContext){
  const b=tile(-725,423)
  // Light paving on the upper walk. Taper to the mapped 1.7 m path at
  // either end. Keep the CJ turn on the same terrain triangles.
  const edges=[[-727.2,403.7,.85],[-727.36,407.8,1.43],[-727.6,413.9,1.43],
    [-728.32,429.8,1.43],[-728.5,433.8,.85]]
  for(let i=1;i<edges.length;i++){
    const [x,z,r]=edges[i-1],[X,Z,R]=edges[i]
    pave(b,[[x-r,z],[X-R,Z],[X+R,Z],[x+r,z]],.19,pigment('#b5b0a7'),8)
    for(const side of [-1,1]){
      const a=x+side*r,d=X+side*R
      pave(b,[[a,z],[d,Z],[d-side*.096,Z],[a-side*.096,z]],.207,pigment('#8d8984'),6)
    }
  }
  const at=(z:number,v:number,h:number):Vertex=>{
    const x=center(z)-8.38+v
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const slope=(i:number,side:number)=>at(gateBank[i],side*.66,side<0?.46:.22)
  for(let i=1;i<gateBank.length;i++){
    const a=gateBank[i-1],d=gateBank[i]
    panel(b,'#917e5e',slope(i-1,-1),slope(i,-1),slope(i,1),slope(i-1,1),81)
    for(const side of [-1,1]){
      panel(b,'#856f56',slope(i-1,side),slope(i,side),at(d,side*.66,-.13),at(a,side*.66,-.13),81)
    }
    for(const t of [.25,.75]){
      const z=a+(d-a)*t
      // Overlap the edges of neighbouring shrubs and share the rim
      // normals to avoid a row of detached pointed pyramids in P5.
      const top=at(z,-.02,.91+.11*Math.sin(3*z))
      const tint=pigment(i%2?'#60723e':'#566739')
      const rim=Array.from({length:6},(_,j)=>{
        const angle=j*Math.PI/3,u=Math.sin(angle),v=Math.cos(angle)
        return {p:at(z+v*(d-a)*.35,u*.75,.57+.09*Math.sin(j+z)),n:[.8*u,.6,.8*v] as Vertex}
      })
      for(let j=0;j<6;j+=2){
        const m=rim[j],n=rim[j+1],o=rim[(j+2)%6]
        b.quad(top,m.p,n.p,o.p,tint,[[0,1,0],m.n,n.n,o.n],81,1)
      }
    }
  }
  for(const i of [0,gateBank.length-1]){
    const z=gateBank[i]
    panel(b,'#907955',at(z,-.66,-.13),at(z,.66,-.13),slope(i,1),slope(i,-1),81)
  }
  // The small angled guide is visible from the lower road. The page content
  // cannot be read in the panoramas, so leave it unlabelled.
  const z=430.2,x=center(z)-7.92,y=geo.meshHeight(x,z)
  const guide=frame(b,x,z,.1,.995)
  guide.box('#797974',0,0,y,.69,.29,.72)
  panel(b,'#ddd4be',guide.at(-.37,-.265,y+.65),guide.at(.37,-.265,y+.65),
    guide.at(.37,.2,y+.98),guide.at(-.37,.2,y+.98))
  panel(b,'#7f3e48',guide.at(-.37,-.264,y+.665),guide.at(.37,-.264,y+.665),
    guide.at(.37,-.077,y+.797),guide.at(-.37,-.077,y+.797))
  for(const [a,d] of gateLights){
    const h=geo.meshHeight(a,d),k=frame(b,a,d,.1,.995),ink='#485854'
    k.box(ink,0,0,h-.1,.1,.1,4.39)
    k.box(ink,0,0,h+3.92,.97,.055,.069)
    for(const u of [-.42,.42]){
      k.box('#bec3b9',u,0,h+3.98,.22,.22,.38)
      k.box(ink,u,0,h+4.36,.315,.315,.067)
      k.box(ink,u,0,h+4.427,.134,.134,.092)
      for(const v of [-.106,.106])k.face(ink,u+v,-.115,h+3.975,.027,.392)
    }
  }
}

// A06 east through the rail opening. The planted banks frame the branch
// until it turns back into surveyed footway 485 behind the pines.
export function eastWalk({tile,pave}:ScienceContext){
  const b=tile(-705,444)
  const stations=[
    [center(442)+4.36,442,center(446)+4.36,446],
    [-705.9,441.34,-705.3,445.36],
    [-698.4,440.58,-698.4,443.34],
    [-693.3,439.32,-693.3,442.12],
    [-688.3,438.02,-688.3,440.77],
    [-681.3,438.36,-681.3,439.95],
  ]
  for(let i=1;i<stations.length;i++){
    const [x,z,X,Z]=stations[i-1],[a,d,A,D]=stations[i]
    pave(b,[[x,z],[a,d],[A,D],[X,Z]],.194,pigment('#7a7976'),4)
    for(const side of [0,1]){
      if(side===1&&i===2)continue // open into the south fork
      const [l,m,r,t]=side?[X,Z,A,D]:[x,z,a,d]
      const border=side?-.104:.104
      pave(b,[[l,m],[r,t],[r,t+border],[l,m+border]],.209,pigment('#b6afa5'),6)
    }
  }
  // Turn south at the rail opening to join the walk around the hall.
  const south=stations[1],next=stations[2]
  const join=south[3]+(-703-south[2])*(next[3]-south[3])/(next[2]-south[2])
  pave(b,[[center(446)+7.58,446],[south[2],south[3]],[-703,join],
    [-703,448.57],[-705,449.4]],.181,pigment('#a2998d'),8)
}

// Each clump has its own uneven rim and a darker underside. The cutout
// material is anchored in world space so it also works from below.
function tuft(b:ReturnType<ScienceContext['tile']>,[x,y,z]:Vertex,r:number,h:number,t:number,hex:string){
  const color=pigment(hex)
  const top:Vertex=[x+.34*r*Math.sin(t),y+h,z+.32*r*Math.cos(t)]
  const base:Vertex=[x,y-h*.78,z]
  const rim=Array.from({length:6},(_,i)=>{
    const a=t+i*Math.PI/3,u=Math.cos(a),v=Math.sin(a)
    const w=r*(.95+.23*Math.sin(i*4.7+t))
    return {p:[x+w*u,y+.24*h*Math.cos(t+i*3.1),z+w*v] as Vertex,n:[u,.13,v] as Vertex}
  })
  for(let i=0;i<6;i++){
    const a=rim[i],d=rim[(i+1)%6]
    b.quad(a.p,top,d.p,base,color,[a.n,[0,1,0],d.n,[0,-1,0]],81,1.41)
  }
}

// Stagger the top and bottom edges of each thicket. There is no flat
// crown across the walking route, including the view back to the boom.
export function shrub(b:ReturnType<ScienceContext['tile']>,[x,y,z]:Vertex,r:number,h:number,t:number){
  const tint=pigment(t%3===0?'#36482d':'#2c4029')
  const tip:Vertex=[x+.33*r*Math.cos(t),y+h,z+.27*r*Math.sin(t)]
  const ring=Array.from({length:8},(_,i)=>{
    const a=t+i*Math.PI/4,u=Math.cos(a),v=Math.sin(a)
    const w=r*(.91+.13*Math.sin(t+4.2*i))
    const root:Vertex=[x+u*w*.87,y-.22,z+v*w*.78]
    const shoulder:Vertex=[x+u*w,y+h*(.65+.19*Math.sin(2.7*i+t)),z+v*w*.93]
    return {root,shoulder,n:[u,.26,v] as Vertex}
  })
  for(let i=0;i<8;i++){
    const a=ring[i],d=ring[(i+1)%8]
    b.quad(a.root,a.shoulder,d.shoulder,d.root,tint,[a.n,a.n,d.n,d.n],81,1.41)
    b.tri(a.shoulder,tip,d.shoulder,tint,[0,1,0],81,1.41)
  }
}

// The high crowns overlap above the walk. Keep the low growth at the
// trunks, away from 478, 485 and the continuation behind the east hall.
function drawRearGrove({geo,tile}:Pick<ScienceContext,'geo'|'tile'>){
  for(const [i,[x,z,h,w]] of rearGrove.entries()){
    const batch=tile(x,z),base=geo.meshHeight(x,z),bark=pigment('#544638')
    const point=(t:number,r:number,a:number):Vertex=>[x+r*Math.cos(a),base+h*t,z+r*Math.sin(a)]
    const limb=(p:Vertex,q:Vertex,r:number,s:number)=>{
      const corner=([a,y,c]:Vertex,d:number,j:number):Vertex=>[a+d*Math.cos(j*Math.PI/2),y,c+d*Math.sin(j*Math.PI/2)]
      for(let j=0;j<4;j++){
        const a=(j+.5)*Math.PI/2
        batch.quad(corner(p,r,j),corner(q,s,j),corner(q,s,j+1),corner(p,r,j+1),bark,[Math.cos(a),0,Math.sin(a)],6)
      }
    }
    const fork=point(.34,.17,i)
    limb([x,base-.34,z],fork,h*.017,h*.012)
    for(let j=0;j<5;j++){
      const a=i*1.8+j*2.4,r=w*(.52-.036*j)
      const knee=point(.45+.051*j,r*.59,a+.27),tip=point(.57+.071*j,r,a)
      limb(fork,knee,h*.008,.056)
      limb(knee,tip,.056,.022)
      tuft(batch,tip,w*.49,h*.167,a,j<2?'#34482b':'#425835')
    }
    tuft(batch,point(.88,.14,i),w*.65,h*.15,i,i%2?'#4d6238':'#536735')
    for(let j=0;j<2+i%3;j++){
      const [u,,v]=point(0,.48+.15*Math.sin(i+j),i+j*2.1)
      shrub(batch,[u,geo.meshHeight(u,v),v],.68+.19*Math.cos(j+i),.37+.17*((i+j)%4),i+j)
    }
  }
}
