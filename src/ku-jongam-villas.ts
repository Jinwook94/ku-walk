import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { jongamVillas, type JongamVilla, villaEndFence, villaGateHalf, villaPoint } from './ku-jongam-villas-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const brick=new Color('#a06555')
const brickShadow=new Color('#875447')
const fenceBrick=new Color('#805041')
const blueBase=new Color('#5c707a')
const mortar=new Color('#a59a8d')
const plaster=new Color('#b5ada1')
const warmPlaster=new Color('#c0b5a8')
const eaves=new Color('#aaa29a')
const stained=new Color('#82776e')
const trim=new Color('#59544d')
const black=new Color('#3d403c')
const curtain=['#77796f','#959487','#9b9c97','#829497','#afa79a'].map(tint=>new Color(tint))
const tiles=['#664b43','#735349','#6a4c44','#826052','#6d544a'].map(tint=>new Color(tint))
const concrete=new Color('#a59d90')
const clay=new Color('#a7856b')
const cream=new Color('#c7c0af')
const stairStone=new Color('#8b8174')
const steel=new Color('#8b8c84')
const grass=new Color('#797e52')
const asphalt=new Color('#88847a')
const earth=new Color('#938273')
const gravel=['#a29b89','#8d8a7c','#b2a493','#756f60'].map(tint=>new Color(tint))

type Ground=[number,number]

function lintel(wall:Wall,l:number,r:number,floor:number) {
  wall.fixture(l,r,floor-.143,floor+.064,-.055,.206,eaves,21)
  wall.fixture(l,r,floor-.151,floor-.124,.197,.235,stained,21)
}

function window(wall:Wall,left:number,right:number,low:number,high:number,variant:number) {
  wall.fixture(left-.037,right+.036,low-.047,high+.054,-.057,.025,trim)
  const width=right-left
  const split=variant%3===0?.43:variant%3===1?.55:.62
  wall.surface(left,left+width*split,low,high,curtain[variant%curtain.length],.033,22,.31)
  wall.surface(left+width*split,right,low,high,curtain[(variant+2)%curtain.length],.033,22,.27)
  for(const u of [left,left+width*split,right]) wall.fixture(u-.019,u+.018,low,high,.029,.057,trim)
  wall.surface(left,right,low+.095,low+.101,steel,.046,6)
  wall.fixture(left-.035,right+.037,low-.035,low+.004,.034,.138,stained,21)
}

type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void

export function drawJongamVilla(batch:GeometryBatch,geo:Geography,villa:JongamVilla,count:number) {
  const b=villa===jongamVillas[1],w=villa.width,d=villa.depth,h=villa.height
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=villaPoint(villa,u,d)
    return [x,villa.floor+y,z]
  }
  const terrain=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=villaPoint(villa,u,d)
    return [x,geo.meshHeight(x,z)+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),[-.2786,0,-.9604],h)
  const edges=[0,...villa.doors.slice(1).map((u,i)=>(u+villa.doors[i])*.5),w]
  const label=(edge:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,depth:number)=>
    edge.signFace(anamSign(key,count),width,height,u,y,depth)

  wall.surface(0,w,-1.72,.028,blueBase,.01,21)
  wall.surface(0,w,.018,2.46,plaster,0,21)
  wall.surface(0,w,2.46,5.42,b?warmPlaster:stained,0,21)
  lintel(wall,0,w,2.56)
  lintel(wall,0,w,5.434)
  for(let k=0;k<edges.length-1;k++) {
    const l=edges[k],r=edges[k+1],door=villa.doors[k],side=k%2===0?-1:1
    const dl=door-.45,dr=door+.45
    wall.fixture(l,l+.11,.012,5.39,-.072,.039,plaster,21)
    const opening=wall.raisedBy(.012)
    opening.fixture(dl-.047,dr+.045,.01,2.235,-.124,.063,trim)
    opening.fixture(dl+.011,dr-.014,.037,2.138,.058,.083,b || k%3===1?black:cream,21)
    if(!b && k%3===1) opening.surface(dl+.12,dr-.122,.81,2.01,curtain[(k+1)%5],.092,22,.39)
    opening.fixture(door+side*.243-.022,door+side*.243+.019,.89,1.08,.076,.132,steel)
    for(const [a,q] of [[l+.18,dl-.16],[dr+.13,r-.15]]) {
      if(q-a<.44) continue
      window(wall,a,q,.37,2.225,k+(a<door?1:2))
      wall.surface(a,q,.13,.39,stained,.021,21)
      wall.fixture(a+.055,q-.056,1.10,1.137,.034,.071,trim)
    }
    if(b) {
      const y=3.53,mid=(l+r)*.5
      const left=mid-(r-l)*.313,right=mid+(r-l)*.313
      wall.fixture(left-.081,right+.083,y-.084,5.016,-.065,.017,brickShadow,21)
      window(wall,left,right,y,4.93,k+1)
      wall.fixture(mid-.038,mid+.038,y-.022,4.949,.036,.112,trim)
      wall.ramp(l+.068,r-.05,-.018,.82,2.85,2.60,tiles[(k+1)%5])
      for(let u=l+.08;u<r-.091;u+=.205)
        tube(batch,at(u,0,2.865),at(u,-.81,2.608),.036,tiles[(Math.floor(u*7)+k)%5],.032,5)
    } else {
      window(wall,l+.126,r-.106,3.48,5.287,k+1)
      wall.fixture(l+.115,r-.112,2.81,3.49,-.086,.048,stained,21)
      wall.fixture(l+.11,r-.115,3.51,3.552,.038,.092,trim)
      wall.fixture(l+.04,l+.099,2.643,5.366,.032,.086,cream)
      for(let u=l+.20;u<r-.19;u+=.29) {
        const lower=3.047+(k%2)*.039
        tube(batch,at(u,-.078,2.88),at(u+.105,-.078,lower),.009,steel,.009,4)
        tube(batch,at(u+.105,-.078,lower),at(u,-.078,3.348),.009,steel,.009,4)
        tube(batch,at(u,-.078,3.348),at(u-.102,-.078,lower),.009,steel,.009,4)
        tube(batch,at(u-.102,-.078,lower),at(u,-.078,2.88),.009,steel,.009,4)
      }
    }
    const cond=r-.63
    const levels=b?[3.16]:[3.09,3.13]
    for(let i=0;i<levels.length;i++) {
      const u=cond-i*.78,y=levels[i]
      wall.fixture(u-.295,u+.296,y-.218,y+.149,.073,.339,cream)
      wall.disc(u-.073,y-.035,.346,.126,stained)
      for(let j=-2;j<=2;j++) wall.surface(u-.174,u+.033,y-.043+j*.037,y-.033+j*.037,steel,.353,6)
      for(const side of [-1,1]) wall.fixture(u+side*.241-.012,u+side*.241+.012,y-.26,y-.215,.066,.383,black)
    }
    if(k===2 && !b) label(wall,'jongamVilla17',.322,.242,dr+.22,1.64,.071)
    if(k===2 && b) label(wall,'jongamVilla25',.322,.242,dr+.21,1.63,.071)
  }

  const west=wall.segment([0,-d],[0,0])
  const east=wall.segment([w,0],[w,-d])
  const rear=wall.segment([w,-d],[0,-d])
  for(const [side,tint] of [[west,brickShadow],[east,brick]] as const) {
    side.surface(0,side.width,-1.54,5.39,tint,0,23)
    side.surface(0,side.width,-1.51,-.20,blueBase,.014,21)
    side.fixture(side.width*.47,side.width*.47+.24,-.38,h-.10,-.05,.064,plaster,21)
    for(let i=0;i<5;i++) {
      const u=side.width*.39+i*.27
      side.fixture(u,u+.17,.19+i%2*.30,.42+i%2*.30,.043,.151,steel)
      side.surface(u+.034,u+.141,.21+i%2*.30,.31+i%2*.30,trim,.158,6)
    }
    for(const y of [.41,1.36,1.44,1.55,2.27]) {
      const from=side===west ? at(-.026,-.12,y) : at(w+.026,d+.05,y)
      const mid=side===west ? at(-.024,d*.53,y-.19) : at(w+.027,d*.42,y-.13)
      const to=side===west ? at(-.026,d+.05,y+.05) : at(w+.026,-.12,y+.04)
      tube(batch,from,mid,.013,black,.013,5)
      tube(batch,mid,to,.014,black,.014,5)
    }
  }
  label(east,b?'jongamVillaB':'jongamVillaA',Math.min(5.86,d*.66),1.24,d*.54,4.16,.081)
  rear.surface(0,w,-1.45,2.57,brickShadow,0,23)
  rear.surface(0,w,2.57,5.43,b?plaster:brickShadow,0,23)
  for(let i=0;i<edges.length-1;i++) {
    const l=edges[i],r=edges[i+1]
    for(const y of [.62,3.36]) {
      window(rear,l+.41,r-.51,y,y+1.48,i+3)
      rear.fixture(l+.34,r-.43,y-.187,y-.09,-.04,.145,cream,21)
    }
  }

  const ridge=d*.477
  batch.tri(at(0,0,5.40),at(0,ridge,h),at(0,d,5.40),brickShadow,west.normal,23,0,[[0,0],[ridge,h-5.4],[d,0]])
  batch.tri(at(w,d,5.40),at(w,ridge,h),at(w,0,5.40),brick,east.normal,23,0,[[d,0],[ridge,h-5.4],[0,0]])
  wall.ramp(-.19,w+.18,-ridge,.23,h,5.45,tiles[0])
  wall.ramp(-.19,w+.18,-ridge,-d-.23,h,5.45,tiles[2])
  for(let i=0,u=-.13;u<w+.13;u+=.246,i++) {
    tube(batch,at(u,-.24,5.48),at(u,ridge,h+.015),.041,tiles[i%tiles.length],.039,5)
    tube(batch,at(u,ridge,h+.013),at(u,d+.23,5.48),.039,tiles[(i+2)%tiles.length],.040,5)
  }
  tube(batch,at(-.2,ridge,h+.046),at(w+.19,ridge,h+.044),.085,tiles[1],.079,9)
  for(let i=0;i<4;i++) {
    const u=w*(.154+i*.229),near=d*.58
    wall.fixture(u-.254,u+.274,h-.51,h+.32,-near-.83,-near,plaster,21)
    wall.fixture(u-.305,u+.314,h+.296,h+.438,-near-.882,-near+.063,black)
    if(i===1 || i===3) {
      tube(batch,at(u,near+.34,h+.414),at(u+.023,near+.338,h+1.78),.020,steel,.016,6)
      for(const y of [h+.95,h+1.22,h+1.46])
        tube(batch,at(u-.26,near+.41,y),at(u+.27,near+.239,y),.012,steel,.011,5)
    }
  }

  const intervals=villa.doors.map((door,i)=>[i?villa.doors[i-1]+villaGateHalf:0,door-villaGateHalf])
  intervals.push([villa.doors[villa.doors.length-1]+villaGateHalf,w])
  for(const [l,r] of intervals) {
    const front=-villa.fence
    const y=(geo.meshHeight(...villaPoint(villa,(l+r)*.5,front))-villa.floor)
    wall.fixture(l,r,y-.135,y+.34,-front-.112,-front+.112,b?stairStone:blueBase,21)
    wall.fixture(l,r,y+.333,y+.975,-front-.103,-front+.103,fenceBrick,23)
    wall.fixture(l,r,y+.968,y+1.027,-front-.111,-front+.112,stained,21)
    for(let u=l+.058;u<r-.064;u+=.151) {
      wall.fixture(u,u+.114,y+1.022,y+1.46,-front-.044,-front+.051,cream,21)
      wall.face([[u, y+1.45],[u+.114,y+1.45],[u+.086,y+1.49],[u+.027,y+1.49]],-front+.054,cream,6)
    }
    for(const u of [l,r]) wall.fixture(u-.11,u+.11,y-.08,y+1.48,-front-.149,-front+.155,trim,21)
  }
  for(const door of villa.doors) {
    const court=villa.floor-.44
    const from=geo.meshHeight(...villaPoint(villa,door,-villa.fence-.36))+.08
    for(let i=0;i<5;i++) {
      const near=-villa.fence-.36+i*.235,top=from+(court-from)*i/4-villa.floor
      wall.fixture(door-villaGateHalf,door+villaGateHalf,top-.24,top,-near-.24,-near,stairStone,21)
    }
    wall.fixture(door-.58,door+.58,-.44,-.22,.267,.561,stairStone,21)
    wall.fixture(door-.55,door+.55,-.23,-.004,-.016,.279,concrete,21)
    wall.fixture(door-.37,door+.37,-.010,.009,.065,.23,clay)
  }
  wall.deck(0,w,-.442,0,villa.fence-.68,concrete,25)
  for(let i=0;i<edges.length-1;i++) {
    const u=edges[i]+.23
    if(i%3===1) {
      wall.round(u,1.09,-.44,-.205,.123,.169,clay,clay,21)
      wall.leaves(u,1.09,-.205,.36,.20)
    }
  }

  if(!b) {
    west.fixture(west.width-.02,west.width+villa.fence-.07,-.87,.68,-.145,.04,fenceBrick,23)
    const chain=villaEndFence[1],u=(chain.left+chain.right)*.5
    const start=chain.near,end=chain.far
    for(let v=start;v<end;v+=1.6) {
      const next=Math.min(v+1.6,end),a=terrain(u,v,0),b=terrain(u,next,0)
      const border=new Wall(batch,a,b,[.9604,0,-.2786],.28)
      border.fixture(0,border.width,-.055,.231,-.095,.096,fenceBrick,23)
      border.fixture(0,border.width,.216,.25,-.116,.116,concrete,21)
    }
    for(let v=start;v<end;v+=1.72) tube(batch,terrain(u,v,.24),terrain(u,v,1.18),.035,black,.033,6)
    for(const y of [.29,1.13]) tube(batch,terrain(u,start,y),terrain(u,end,y+.02),.032,black,.032,6)
    for(let d=start+.09;d<end-.34;d+=.244) {
      tube(batch,terrain(u,d,.32),terrain(u,d+.33,1.10),.006,steel,.006,4)
      tube(batch,terrain(u,d+.33,.32),terrain(u,d,1.10),.006,steel,.006,4)
    }
    for(let i=0;i<23;i++) {
      const u=w+.41+(i%4)*.17,d0=-1.72+i*.49,h=geo.meshHeight(...villaPoint(villa,u,d0))-villa.floor
      wall.fixture(u-.13,u+.16,h+.10,h+.16+(i%3)*.047,-d0-.15,-d0+.13,gravel[i%4],21)
    }
  } else {
    east.fixture(-villa.fence,0,-.70,.511,-.06,.134,fenceBrick,23)
    east.fixture(-villa.fence,0,.494,.561,-.076,.165,plaster,21)
  }
}

export function drawJongamVillaPaving(villa:JongamVilla,pave:Pave) {
  const ground=(a:number,b:number,n:number,f:number,lift:number,tint:Color,kind:number)=>
    pave([villaPoint(villa,a,n),villaPoint(villa,b,n),villaPoint(villa,b,f),villaPoint(villa,a,f)],lift,tint,kind)
  ground(-.12,villa.width+.16,-villa.fence-.96,-villa.fence-.08,.145,concrete,kuSidewalkPavers)
  ground(-.12,villa.width+.16,-villa.fence-1.09,-villa.fence-.96,.182,stained,21)
  ground(-.10,villa.width+.14,-villa.fence+1.01,-.015,.084,asphalt,21)
  if(villa===jongamVillas[0]) {
    ground(villa.width+.05,villa.width+.83,-3.34,12.04,.126,earth,25)
    ground(villa.width+.82,villa.width+1.42,-3.41,11.98,.159,gravel[0],21)
    ground(villa.width+1.45,villa.width+1.79,-3.35,11.92,.156,grass,21)
  }
}
