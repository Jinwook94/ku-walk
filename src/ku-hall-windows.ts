import {Color} from 'three'
import type {Wall} from './gwanak-facades'

const granite=new Color('#b7ad9e'),dressed=new Color('#c8bda7'),lit=new Color('#d4cbb7')
const reveal=new Color('#736859'),iron=new Color('#26231f'),glass=new Color('#343b42')
const lowerPane=new Color('#47433e')
const bronze=new Color('#685946'),shade=new Color('#594f44')
type Bay={x:number,count:number,width:number,pitch:number,arch:boolean}
type Storey={base:number,top:number,sill:number,head:number,bays:Bay[]}
type Form='wing'|'gable'|'tower'

// Three front elevations seen from 1YCAeVvcT36enUteFae0uA, hfmbOyis_lpWOgXm9VN5AA
// and raNATPG1QiRyLJ0iSaoD8g. Centres are local to the actual imported walls.
export function hallStoreys(w:number,form:Form):Storey[]{
  const bay=(x:number,count:number,width:number,arch=false,gap=.19):Bay=>
    ({x,count,width,pitch:width+gap,arch})
  if(form==='tower'){
    const edges=[4.68,8.125,11.735,15.345,20.65]
    return [5.24,8.85,12.46,16.07].map((sill,i)=>({
      base:edges[i],top:edges[i+1],sill,head:sill+(i===3?2.72:2.62),
      bays:[-1,1].map(s=>bay(w/2+s*1.43,2,.91,i===1||i===3,.215)),
    }))
  }
  return [[-2.4,3.91,.74,3.31],[3.91,8.08,4.55,7.54],[8.08,12.35,8.71,11.36]].map(([base,top,sill,head],i)=>{
    const arch=i===1
    if(form==='gable'){
      const mid=w/2,unit=Math.min(1.09,w*.089)
      const bays=arch?[bay(mid-w*.265,1,.66),bay(mid,3,unit,true,.24),bay(mid+w*.265,1,.66)]:
        [bay(mid,i===0?5:4,unit,false,.23)]
      return {base,top,sill,head,bays}
    }
    const bays=[1,2,3,2,1].map((count,k)=>bay(w*[.076,.256,.50,.744,.924][k],count,Math.min(w*.054,1.09),arch))
    return {base,top,sill,head,bays}
  })
}

function rosette(wall:Wall,x:number,y:number,r:number,depth:number){
  const arc=(i:number,t:number):[number,number]=>[x+Math.sin(i*Math.PI/8)*t,y+Math.cos(i*Math.PI/8)*t]
  for(let i=0;i<16;i++){
    const a=i%4===0?.53:.81,b=(i+1)%4===0?.53:.81
    wall.face([arc(i,r),arc(i+1,r),arc(i+1,r*b),arc(i,r*a)],depth,lit,20)
    wall.face([arc(i,r*a),arc(i+1,r*b),arc(i+1,r*.17),arc(i,r*.17)],depth+.003,shade)
  }
}

// Two opposing circular segments meet at the crown. The spandrel fills
// only the stone above each arc, leaving a continuous dark recessed head.
function arch(wall:Wall,x:number,half:number,head:number,rise:number,top:number,depth:number){
  const spring=head-rise,offset=(rise*rise-half*half)/(2*half)
  const sweep=Math.acos(offset/(offset+half))
  for(const sign of [-1,1]){
    const point=(t:number,d:number):[number,number]=>{
      const a=sweep*t
      return [x+sign*((half+offset+d*(1-t))*Math.cos(a)-offset),spring+(half+offset+d)*Math.sin(a)]
    }
    for(let i=0;i<8;i++){
      const a=i/8,b=(i+1)/8,p=point(a,0),q=point(b,0)
      wall.face([p,q,[q[0],top],[p[0],top]],0,dressed,20)
      wall.face([p,q,point(b,.095),point(a,.095)],.041,i%3===2?dressed:lit,20)
      wall.face([p,q,point(b,-.055),point(a,-.055)],-.018,reveal)
      wall.face([p,q,point(b,-.074),point(a,-.074)],depth+.045,iron)
    }
  }
}

function windowBay(wall:Wall,b:Bay,sill:number,head:number,tower:boolean){
  const {x,count,width,pitch}=b,half=width/2
  const start=x-(count-1)*pitch/2,left=start-half,right=2*x-left
  const rise=b.arch?width*.605:0,top=head+(b.arch?.149:0)
  const depth=tower?-.315:-.245
  wall.entrance(left,right,sill,top,-depth,shade,dressed)
  wall.fixture(left-.118,right+.118,sill-.128,sill,-.014,.125,dressed,20)
  wall.fixture(left-.087,right+.087,sill-.144,sill-.114,.016,.097,reveal,20)
  wall.fixture(left-.102,right+.102,top,top+.098,0,.061,dressed,20)
  for(const sign of [-1,1]){
    const u=sign<0?left:right
    wall.fixture(u+sign*.046-.046,u+sign*.046+.046,sill,top,0,.059,dressed,20)
  }
  for(let j=0;j<count;j++){
    const u=start+j*pitch,a=u-half,r=u+half
    if(j){
      wall.fixture(a-(pitch-width),a,sill,top,depth,.067,dressed,20)
      wall.fixture(a-(pitch-width)+.036,a-.036,sill,head-rise,.065,.098,lit,20)
      if(b.arch)rosette(wall,a-(pitch-width)/2,head-.066,.105,.102)
    }
    wall.surface(a,r,sill,head,iron,depth+.009,6)
    wall.surface(a+.042,r-.042,sill+.068,head-.033,glass,depth+.017,22,.12)
    const rail=sill+(head-sill)*.305
    wall.surface(a,r,sill+.048,rail-.024,lowerPane,depth+.024,22,.27)
    for(const y of [rail,sill+(head-sill)*.705])
      wall.fixture(a,r,y-.04,y+.04,depth+.02,depth+.058,iron)
    if(width>.78){
      wall.surface(u-.018,u+.018,sill+.046,rail,iron,depth+.038,6)
      wall.surface(a,r,sill+.145,sill+.167,iron,depth+.038,6)
    }
    for(let k=1;k<4;k++){
      const d=a+width*k/4
      wall.surface(d-.011,d+.011,rail,head,iron,depth+.037,6)
    }
    for(const t of [.445,.568,.82,.927]){
      const y=sill+(head-sill)*t
      wall.surface(a+.04,r-.04,y-.012,y+.012,iron,depth+.038,6)
    }
    if(b.arch)arch(wall,u,half,head,rise,top,depth)
  }
}

// Partition the masonry instead of covering the shell with blue rectangles.
export function drawHallWindows(wall:Wall,form:Form){
  const w=wall.width
  for(const {base,top,sill,head,bays} of hallStoreys(w,form)){
    let cursor=0
    for(const b of bays){
      const half=((b.count-1)*b.pitch+b.width)/2,l=b.x-half,r=b.x+half
      wall.surface(cursor,l,base,top,granite,0,21,8.64)
      wall.surface(l,r,base,sill,granite,0,21,8.64)
      wall.surface(l,r,head+(b.arch?.149:0),top,granite,0,21,8.64)
      windowBay(wall,b,sill,head,form==='tower')
      cursor=r
    }
    wall.surface(cursor,w,base,top,granite,0,21,8.64)
  }
  if(form==='gable'){
    for(const d of [-1,1]){
      const x=w*.5+d*2.32
      wall.fixture(x-.46,x+.46,-.59,-.075,0,.021,shade)
      for(let j=0;j<6;j++)wall.fixture(x-.438,x+.438,-.55+j*.079,-.514+j*.079,.021,.054,reveal)
    }
    for(const side of [-1,1]){
      const e=side>0?w:0,m=w/2
      wall.face([[e,12.31],[m,17.03],[m,17.21],[e,12.49]],.04,dressed,20)
      wall.face([[e,12.47],[m,17.19],[m,17.28],[e,12.56]],.095,lit,20)
    }
  }
  if(form==='tower'){
    for(const x of [w/2-1.43,w/2+1.43]){
      rosette(wall,x,19.27,.264,.16)
      for(const y of [8.22,11.83,15.44]){
        wall.fixture(x-.076,x+.076,y-.36,y+.38,.15,.24,dressed,20)
        for(const d of [-.51,.51]){
          const m=x+d
          wall.face([[m-.153,y+.185],[m+.153,y+.185],[m+.095,y-.047],[m-.095,y-.047]],.183,bronze)
          wall.face([[m-.095,y-.047],[m+.095,y-.047],[m+.012,y-.155],[m-.012,y-.155]],.183,bronze)
          wall.fixture(m-.019,m+.019,y-.106,y+.162,.185,.21,lit,20)
        }
      }
    }
  }
}

export function drawHallAttic(wall:Wall){
  const w=wall.width,m=w/2
  wall.surface(m-1.2,m+1.2,12.35,12.92,granite,0,21,8.64)
  windowBay(wall,{x:m,count:3,pitch:.87,width:.66,arch:false},12.92,14.62,false)
}

// Side walls, from the gable towards the rear. The western wall is traversed
// in reverse. A lantern and a small stair mark the inset pointed doorway.
export function drawHallSide(wall:Wall,sign:number,door:number,floor:number,steps:number){
  const w=wall.width
  const fromFront=(f:number)=>sign>0?w*f:w*(1-f)
  const slots=[fromFront(.083),fromFront(.264),fromFront(.495),door,fromFront(.918)]
  const grille=new Color('#5f625b'),lamp=new Color('#ece1ba')
  const firstTop=Math.max(5.02,floor+2.67)
  for(let i=0;i<3;i++){
    const bottom=[-2.4,firstTop,8.75][i],top=[firstTop,8.75,12.35][i]
    let cursor=0
    for(const k of sign>0?[0,1,2,3,4]:[4,3,2,1,0]){
      const x=slots[k],portal=k===3&&!i
      const width=portal?1.69:k===3?.64:k===2?1.13:.92
      const pitch=width+.23,half=width/2+(k===2?pitch:0)
      const low=portal?floor:i===0?Math.min(2.79,1.25+(k===2?.62:k===4?1.61:0)):
        (i===1?5.77:9.32)+(k===3?.78:0)
      const high=portal?floor+2.57:i===0?firstTop-.22:i===1?8.24:11.65
      wall.surface(cursor,x-half,bottom,top,granite,0,21,8.64)
      wall.surface(x-half,x+half,bottom,low,granite,0,21,8.64)
      wall.surface(x-half,x+half,high,top,granite,0,21,8.64)
      cursor=x+half
      if(!portal){
        windowBay(wall,{x,count:k===2?3:1,width,pitch,arch:false},low,high,false)
        if(!i){
          for(const center of k===2?[x-pitch,x,x+pitch]:[x]){
            for(let j=1;j<7;j++){
              const a=center-width*.5+width*j/7
              wall.fixture(a-.01,a+.01,low+.02,high-.035,-.108,-.082,grille)
            }
            for(const t of [.18,.54,.81]){
              const y=low+(high-low)*t
              wall.surface(center-width/2,center+width/2,y,y+.022,grille,-.078,6)
            }
          }
        }
        continue
      }
      wall.entrance(x-half,x+half,low,high,.69,reveal,dressed)
      wall.surface(x-half,x+half,low,high,iron,-.68,6)
      for(const s of [-1,1]){
        const u=x+s*.397
        wall.fixture(u-.375,u+.375,low+.08,low+1.76,-.68,-.65,shade)
        wall.surface(u-.324,u+.324,low+.34,low+1.72,glass,-.64,22,.13)
        wall.fixture(x+s*.114-.022,x+s*.114+.022,low+.74,low+1.12,-.638,-.566,bronze)
        const p=x+s*(half+.078)
        wall.fixture(p-.078,p+.078,low,high-1.15,0,.09,dressed,20)
        wall.fixture(p-.092,p+.092,high-1.22,high-1.13,.02,.128,lit,20)
      }
      arch(wall,x,half,high-.14,1.01,high,-.675)
      for(let j=0;j<steps;j++)
        wall.fixture(x-1.09,x+1.09,low-.135*j-.49,low-.135*j,j*.32,(j+1)*.32,dressed,20)
      wall.fixture(x-.035,x+.035,high+.18,high+.43,0,.265,iron)
      wall.fixture(x-.089,x+.089,high+.31,high+.53,.17,.337,lamp)
      for(const y of [high+.28,high+.53])wall.fixture(x-.122,x+.122,y,y+.04,.15,.36,iron)
      for(const d of [-.09,.09])wall.fixture(x+d-.012,x+d+.012,high+.31,high+.53,.317,.344,iron)
    }
    wall.surface(cursor,w,bottom,top,granite,0,21,8.64)
  }
  for(const x of [.54,w-.54]){
    wall.fixture(x-.069,x+.069,.28,12.18,.02,.175,shade)
    for(const y of [2.7,6.4,9.8])wall.fixture(x-.096,x+.096,y,y+.047,0,.198,iron)
  }
}
