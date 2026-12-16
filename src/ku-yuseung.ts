import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { hansauCooler, hansauCounter, hansauFloor, hansauRoom, hansauTables,
  yuseungCurve, yuseungDepth, yuseungHeight, yuseungNormal, yuseungOutline, yuseungPoint, yuseungWidth,
} from './ku-yuseung-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const granite=new Color('#9e8b84')
const seam=new Color('#897e78')
const trim=new Color('#a3998e')
const aggregate=['#aca093','#90857a','#989081','#a7a095'].map(color=>new Color(color))
const metal=new Color('#666961')
const frame=new Color('#48413a')
const glass=new Color('#5c7a86')
const blind=new Color('#8c9c9b')
const cream=new Color('#d7c9b7')
const lime=new Color('#aab252')
const limeSeam=new Color('#727c39')
const awning=new Color('#325875')
const timber=new Color('#8b552b')
const timberTop=new Color('#c19261')
const timberDark=new Color('#5f422e')
const plank=new Color('#a48e76')
const tile=new Color('#b6a895')
const grout=new Color('#8e897e')
const leaves=new Color('#5d7043')
const path=new Color('#959185')
const pavers=new Color('#a39f95')
const mat=new Color('#514b43')

function cladding(wall:Wall,l:number,r:number,low:number,high:number,joints=true) {
  wall.surface(l,r,low,high,granite,0,21)
  if(joints) for(let u=l+.99;u<r;u+=.99) wall.surface(u-.005,u+.006,low,high,seam,.008,6)
  for(let y=.54;y<high;y+=.60) wall.surface(l,r,Math.max(low,y-.005),y+.006,seam,.009,6)
}

function lattice(wall:Wall,l:number,r:number,lo:number,hi:number,out:number) {
  const width=r-l,height=hi-lo
  for(const slope of [-1,1]) for(let offset=-height;offset<=width+height;offset+=.116) {
    const near=Math.max(0,slope===1?-offset:offset-width)
    const far=Math.min(height,slope===1?width-offset:offset)
    if(far-near<.016) continue
    const a=l+offset+near*slope,b=l+offset+far*slope
    wall.face([[a,lo+near],[a+.012,lo+near],[b+.012,lo+far],[b,lo+far]],out,timberDark)
  }
}

function window(wall:Wall,l:number,r:number,y:number,h:number,closed=false) {
  wall.fixture(l-.057,r+.057,y-.058,y+h+.057,.005,.065,frame)
  wall.surface(l,r,y,y+h,closed?blind:glass,.074,22,closed?.41:.63)
  const rail=y+.235
  wall.fixture(l,r,rail-.02,rail+.022,.067,.096,metal)
  for(let u=l+(r-l)/4;u<r-.051;u+=(r-l)/4) {
    wall.fixture(u-.019,u+.019,y,rail,.069,.091,frame)
  }
  if(r-l>2) wall.fixture(l+(r-l)*.55-.027,l+(r-l)*.55+.027,rail,y+h,.069,.102,frame)
  wall.fixture(l-.07,r+.07,y-.070,y-.029,.052,.133,trim,21)
  if(closed) for(let line=y+.31;line<y+h;line+=.084) wall.surface(l+.021,r-.021,line,line+.008,metal,.079,6)
}

export function drawYuseung(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number) {
  const floor=hansauFloor((x,z)=>geo.meshHeight(x,z))
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=yuseungPoint(u,d)
    return [x,floor+y,z]
  }
  const h=yuseungHeight,w=yuseungWidth,m=hansauRoom
  const front=new Wall(batch,at(0,0,0),at(w,0,0),yuseungNormal,h)
  const exterior=(u:number,d:number,v:number,f:number)=>{
    const a=at(u,d,0),b=at(v,f,0)
    const span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    front.fixture(l,r,y,top,-f,-n,tint,kind)
  const deck=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind=6,under=false)=>
    front.deck(l,r,y,-f,-n,tint,kind,under?[0,-1,0]:undefined)
  const sign=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number,vertical=false)=>
    wall.signFace(anamSign(key,count),width,height,u,y,out,vertical)
  const tangent=yuseungCurve[0][0]

  cladding(front,.49,tangent,2.67,h)
  for(let storey=0;storey<4;storey++) {
    const y=4.07+storey*3.10
    window(front,1.16,5.95,y,1.17,storey===0 || storey===2)
    window(front,7.37,12.90,y,1.17,storey===2)
    window(front,14.35,15.86,y-.026,1.27,storey===3)
  }
  front.fixture(.49,tangent,h-.105,h+.019,.006,.056,trim,21)
  cladding(front,.49,m.left,-.48,2.70)
  cladding(front,m.right,9.87,-.48,2.76)
  cladding(front,12.92,tangent,-.48,2.72)
  window(front,14.34,15.88,.12,1.744,true)

  for(let i=1;i<yuseungOutline.length;i++) {
    const [u,n]=yuseungOutline[i],[v,f]=yuseungOutline[(i+1)%yuseungOutline.length]
    if(u===0 && v===0) continue
    const wall=exterior(u,n,v,f)
    cladding(wall,0,wall.width,-.48,h,i>=yuseungCurve.length)
    wall.fixture(0,wall.width,h-.105,h+.019,.005,.052,trim,21)
    if(i>=yuseungCurve.length && wall.width>2.5) {
      for(let level=0;level<5;level++) {
        const y=level===0?.42:4.07+(level-1)*3.10
        for(let s=wall.width>7?1.01:.47;s<wall.width-1.65;s+=wall.width>7?4.3:2.8) {
          window(wall,s,Math.min(wall.width-.23,s+(wall.width>7?2.02:1.17)),y,1.12,(i+level)%4===0)
        }
      }
    }
  }

  for(let i=0;i<yuseungOutline.length;i++) {
    const a=yuseungOutline[i],b=yuseungOutline[(i+1)%yuseungOutline.length]
    batch.tri(at(...b,h),at(...a,h),at(8.4,7.61,h),trim,[0,1,0],20)
  }
  box(5.28,9.47,2.76,5.34,h,h+.65,granite,21)
  box(5.19,9.57,2.67,5.42,h+.61,h+.72,trim,21)
  const pipe=(u:number,d:number,y:number,v:number,f:number,top:number,r=.026)=>
    tube(batch,at(u,d,y),at(v,f,top),r,metal,r,7)
  for(const u of [3.47,5.19,6.91,8.63]) {
    pipe(u,3.25,h,u,3.25,h+1.36,.043)
    pipe(u,3.25,h+.58,u,4.19,h+.02)
    pipe(u,3.25,h+1.00,u,2.82,h+1.25)
    box(u-.10,u+.10,2.67,2.81,h+1.06,h+1.61,trim,21)
  }
  pipe(3.31,3.25,h+1.06,9.03,3.25,h+1.06,.036)
  pipe(3.31,3.25,h+.42,9.03,3.25,h+.42,.036)
  for(const u of [7.23,13.83]){
    pipe(u,-.098,2.79,u+.08,-.114,h-.13,.022)
    pipe(u+.08,-.114,h-.13,u+.02,.31,h+.06,.022)
  }

  const eastCorner=exterior(0,.54,.49,0)
  eastCorner.fixture(0,eastCorner.width,2.57,3.76,.026,.178,lime)
  const eastSide=exterior(0,yuseungDepth,0,.54)
  cladding(eastSide,0,eastSide.width,2.71,h)
  eastSide.fixture(0,eastSide.width,h-.105,h+.019,.005,.052,trim,21)
  cladding(eastSide,0,.66,-.47,2.72)
  const paneLeft=yuseungDepth-m.depth
  cladding(eastSide,.66,paneLeft,-.47,2.72)
  for(let level=0;level<4;level++) {
    const y=4.07+level*3.10
    for(const [l,r] of [[1.06,4.16],[5.19,8.25],[9.24,13.78]]) {
      window(eastSide,l,r,y,1.11,level===1 || (level===0 && l>5))
    }
  }
  eastSide.fixture(.23,eastSide.width,2.52,3.76,.033,.153,lime)
  for(let u=.51;u<eastSide.width-.50;u+=1.48) {
    eastSide.face([[u,2.57],[u+.014,2.57],[u+.21,3.75],[u+.193,3.75]],.158,limeSeam)
  }
  eastSide.ramp(.39,eastSide.width,.15,.52,2.67,2.52,awning)
  sign(eastSide,'hansauName',7.65,.62,8.14,3.22,.178)
  sign(eastSide,'hansauMenu',2.01,.30,10.81,2.84,.179)
  eastSide.translucentPane(glazing,paneLeft,14.38,.073,2.43,glass,.031,.25)
  eastSide.fixture(paneLeft,14.38,.011,.097,-.046,.071,timber)
  eastSide.fixture(paneLeft,14.38,2.405,2.561,-.042,.073,timber)
  for(const u of [paneLeft,4.61,6.22,8.27,9.77,12.08,14.38]) {
    eastSide.fixture(u-.046,u+.047,0,2.55,-.045,.079,timber)
  }
  for(const u of [6.24,6.91,7.58]) {
    eastSide.fixture(u,u+.59,.038,.211,.050,.086,timber)
    eastSide.fixture(u,u+.59,2.109,2.386,.050,.086,timber)
    eastSide.fixture(u,u+.032,.21,2.125,.049,.088,timber)
    eastSide.fixture(u+.559,u+.59,.21,2.125,.049,.088,timber)
    lattice(eastSide,u+.041,u+.546,.22,2.11,.087)
  }
  for(const u of [6.08,8.32]) {
    eastSide.fixture(u-.105,u+.105,.093,2.17,.049,.093,cream)
    sign(eastSide,'hansauEntry',1.72,.20,u,1.13,.101,true)
  }
  eastSide.fixture(paneLeft,14.38,-.28,.005,-.08,.34,plank,21)
  front.fixture(.49,m.right,2.52,3.78,.017,.157,lime)
  for(let u=.53,i=0;u<m.right-.13;u+=1.08,i++) {
    const lean=i%2===0?.35:-.27
    const end=Math.min(m.right-.019,Math.max(.55,u+lean))
    front.face([[u,2.56],[u+.013,2.56],[end+.015,3.75],[end,3.75]],.162,limeSeam)
  }
  front.ramp(.24,m.right+.07,.15,.89,2.72,2.457,awning)
  front.fixture(.23,m.right+.07,2.38,2.459,.872,.927,awning)
  sign(front,'hansauName',7.65,.62,4.53,3.17,.179)
  sign(front,'hansauMenu',2.01,.30,7.36,2.91,.181)

  for(const [a,b] of [[m.left,m.doorLeft],[m.doorRight,m.right]]) {
    front.translucentPane(glazing,a,b,.102,2.40,glass,.021,.23)
    front.fixture(a,b,.010,.111,-.052,.052,timber)
  }
  for(const u of [m.left,2.75,4.62,m.doorLeft,m.doorRight,8.83,m.right]) {
    front.fixture(u-.026,u+.029,0,2.51,-.048,.065,timber)
  }
  lattice(front,1.07,2.62,.11,2.34,.064)
  lattice(front,3.02,4.60,.11,2.34,.064)
  lattice(front,6.98,7.44,.11,2.34,.064)
  for(const u of [7.51,8.16]) {
    front.fixture(u,u+.623,.017,2.24,.034,.075,timber)
    front.fixture(u+.088,u+.538,.268,1.336,.076,.090,timberDark)
    front.surface(u+.105,u+.520,.287,1.322,trim,.092,21)
    lattice(front,u+.105,u+.508,.287,1.324,.098)
    front.disc(u+.308,1.788,.092,.157,timberDark)
  }
  front.fixture(m.left,m.right,2.40,2.54,-.081,.083,cream)
  for(const u of [m.doorLeft-.217,m.doorRight+.225]){
    front.fixture(u-.117,u+.119,.15,2.13,.04,.103,cream)
    sign(front,'hansauEntry',1.72,.22,u,1.14,.111,true)
  }
  box(m.left,m.right,-.43,0,-.31,0,plank,21)
  for(let step=0;step<3;step++) {
    const street=-.43-(step+1)*.28
    box(m.doorLeft-.35,m.doorRight+.35,street,street+.282,-.42,-.108*(step+1),plank,21)
  }

  front.fixture(9.03,13.24,2.50,3.35,-.17,.457,trim,21)
  for(let u=9.15,i=0;u<13.04;u+=.79,i++) {
    front.fixture(u,u+.64,2.64,3.21,.454,.477,aggregate[i%aggregate.length],21)
    for(let j=0;j<5;j++) {
      const p=u+.064+(j*29%31)*.015
      front.surface(p,p+.048,2.72+(j*13%17)*.022,2.79+(j*13%17)*.022,seam,.482,21)
    }
  }
  for(const u of [9.58,12.62]) {
    front.fixture(u-.42,u+.43,3.35,4.03,.086,.49,cream)
    front.disc(u,3.70,.50,.251,metal)
    for(let j=-4;j<=4;j++) {
      const y=j*.038,size=Math.sqrt(.193*.193-y*y)
      front.surface(u-size,u+size,3.70+y,3.707+y,trim,.507,6)
    }
  }
  box(9.86,12.93,0,1.17,-.20,.012,pavers,21)
  box(9.86,12.93,1.16,1.33,-.09,2.61,mat)
  box(9.86,10.04,0,1.17,0,2.61,trim,21)
  box(12.75,12.93,0,1.17,0,2.61,trim,21)
  front.shopfront(10.04,12.75,0,2.50,11.40,1.80,metal,mat,-1.12)
  sign(front,'yuseungAddress',.21,.16,13.14,1.86,.031)

  box(m.left,m.right,0,m.depth,-.077,-.007,grout)
  for(let u=m.left;u<m.right;u+=.57) for(let d=0;d<m.depth;d+=.57) {
    deck(u,Math.min(u+.563,m.right),d,Math.min(d+.563,m.depth),.003,tile,21)
  }
  deck(m.left,m.right,0,m.depth,m.soffit,cream,21,true)
  box(0,m.left,0,m.depth,-.066,-.006,grout)
  deck(0,m.left,0,m.depth,.003,tile,21)
  deck(0,m.left,0,m.depth,m.soffit,cream,21,true)
  {
    const u=m.right-.07
    box(u,u+.077,0,m.depth,.006,m.soffit,cream)
    box(u,u+.087,0,m.depth,0,.061,timberDark)
    for(const d of [.93,3.58,6.64,9.73]) {
      box(u-.017,u+.121,d,d+.14,0,m.soffit,timber)
      for(const y of [1.01,2.36]) box(u-.019,u+.115,d,d+1.20,y,y+.096,timber)
    }
  }
  box(m.left,m.right,m.depth-.072,m.depth,.006,m.soffit,cream)
  const rear=front.segment([m.right,-m.depth+.085],[m.left,-m.depth+.085])
  rear.fixture(.21,rear.width-.21,.037,1.04,.009,.052,timber)
  lattice(rear,.33,rear.width-.34,.12,.94,.061)
  for(const u of [2.03,4.72,6.14]) {
    rear.fixture(u-.37,u+.37,1.39,1.97,.013,.081,timberDark)
    rear.surface(u-.302,u+.304,1.44,1.925,cream,.086,21)
    rear.surface(u-.195,u+.154,1.54,1.666,leaves,.093,21)
  }
  for(const d of [.93,3.58,6.64,9.73]) {
    box(m.left,m.right,d,d+.122,m.soffit-.168,m.soffit,timber)
    for(const u of [1.94,4.76,7.59]) {
      for(const side of [-1,1]) {
        tube(batch,at(u+side*.53,d+.041,m.soffit-.30),at(u+side*.12,d+.64,m.soffit-.078),.031,timber,.027,5)
      }
      box(u-.24,u+.24,d+.65,d+.795,m.soffit-.071,m.soffit-.041,cream,9)
    }
  }

  const chair=(u:number,d:number,flip:boolean)=>{
    box(u-.195,u+.195,d-.182,d+.182,.413,.467,timberTop)
    for(const x of [u-.165,u+.134]) for(const z of [d-.163,d+.130]) {
      box(x,x+.032,z,z+.034,.022,.415,timberDark)
    }
    const back=d+(flip?.153:-.182)
    for(const x of [u-.191,u+.158]) box(x,x+.037,back,back+.036,.443,.885,timber)
    for(const y of [.66,.82]) box(u-.191,u+.195,back,back+.042,y,y+.058,timberTop)
  }
  for(const [i,{left:l,right:r,near:n,far:f}] of hansauTables.entries()) {
    box(l,r,n,f,.722,.779,i%3===0?timber:timberTop)
    for(const u of [l+.103,r-.164]) for(const d of [n+.076,f-.160]) box(u,u+.066,d,d+.077,.022,.727,timberDark)
    for(const u of [l+.33,r-.33]) {
      chair(u,n-.238,false)
      chair(u,f+.238,true)
    }
    box(r-.43,r-.16,n+.08,n+.23,.78,.879,frame)
    for(const u of [r-.55,r-.67]) front.round(u,-n-.14,.781,.865,.038,.035,cream)
  }

  const side=front.segment([m.left+.085,-2.11],[m.left+.085,-9.96])
  side.fixture(.03,side.width-.03,.09,.91,.01,.19,timberDark)
  const screen=side.segment([2.03,.17],[3.42,.17])
  screen.fixture(0,screen.width,1.02,1.85,.011,.079,timberDark)
  for(let i=0;i<11;i++) {
    const u=.061+i*.118
    screen.face([[u,1.09],[u+.037,1.09],[Math.min(1.37,u+.241),1.79],[Math.min(1.37,u+.204),1.79]],.092,timber)
  }
  for(let i=0;i<22;i++) {
    const u=1.1+(i*19%41)*.031,d=3.58+(i*11%17)*.073
    front.round(u,-d,m.soffit-.42-(i%4)*.057,m.soffit-.27-(i%4)*.057,.091,.043,leaves)
  }

  const cooler=hansauCooler,counter=hansauCounter
  box(cooler.left,cooler.right,cooler.near,cooler.far,.023,2.025,frame)
  const cold=front.segment([cooler.right,-cooler.far],[cooler.right,-cooler.near])
  cold.surface(.079,cold.width-.089,.27,1.876,awning,.018,22,.42)
  for(let y=.421;y<1.86;y+=.292) cold.fixture(.079,cold.width-.089,y,y+.027,.025,.052,metal)
  box(counter.left,counter.right,counter.near,counter.far,.023,.94,timberDark)
  box(counter.left-.037,counter.right+.032,counter.near-.037,counter.far,.924,1.00,timberTop)
  for(const u of [1.02,8.72]) {
    front.round(u,-.81,.006,.355,.218,.189,timberDark)
    front.round(u,-.81,.34,.68,.287,.252,leaves)
  }
}

export function drawYuseungPaving(pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const slab=(l:number,r:number,n:number,f:number,h:number,tint:Color,kind:number)=>
    pave([yuseungPoint(l,n),yuseungPoint(r,n),yuseungPoint(r,f),yuseungPoint(l,f)],h,tint,kind)
  slab(-.58,21.58,-1.31,.035,.088,pavers,25)
  slab(-.58,21.58,-1.46,-1.31,.112,trim,21)
  slab(-3.29,-.08,-1.31,yuseungDepth+.72,.098,pavers,25)
  slab(-3.48,-3.29,-1.31,yuseungDepth+.72,.125,trim,21)
  for(let d=.58;d<yuseungDepth;d+=.62) slab(-3.23,-.12,d,d+.014,.104,path,6)
  slab(18.79,22.39,.035,8.71,.090,pavers,25)
  slab(21.98,22.37,.60,8.53,.135,path,21)
}
