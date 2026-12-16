import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { libraryEntryNormal, libraryEntryPoint } from './ku-library-entry-layout'
import { libraryChoCases,libraryChoRoom,libraryChoTable,libraryFourthBookcases,libraryFourthRise,libraryFourthTables,
  librarySecondHeight,librarySecondLabels,libraryThirdBench,libraryThirdBookcases,libraryThirdRise,libraryThirdTables } from './ku-library-second-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const maple = new Color('#aa7c55')
const darkOak = new Color('#563d30')
const walnut = new Color('#795444')
const black = new Color('#292729')
const metal = new Color('#4e5351')
const cream = new Color('#e4ddcb')
const beige = new Color('#c5b9a9')
const paper = new Color('#dcdad0')
const carpet = new Color('#9b8a72')
const rotundaSeat = new Color('#a84735')
const column = new Color('#d6d4c7')
const teal = new Color('#166472')
const insetTeal = new Color('#195866')
const raisedTeal = new Color('#1b6c79')
const bronze = new Color('#b79a61')
const paleGlass = new Color('#9db7b3')
const warm = new Color('#f4daae')
const frames = ['#213852','#324b62','#597686','#7c877a','#87725c','#a4a888','#cabd9f','#ccc9b6',
  '#ddd9cc','#cfc9bb','#8e5658','#5c5961','#397165','#a8b5b5','#335a6f','#987650','#171a1d'].map(hex=>new Color(hex))
const parquet = ['#9d6e4b','#a97a54','#a27450','#ad7a53','#92654a','#a87755'].map(hex=>new Color(hex))
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

export function drawLibraryStacks(batch:GeometryBatch,ground:number,sign:number) {
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,d)
    return [x,ground+h,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(1,0,0),[...libraryEntryNormal],librarySecondHeight)
  const box=(a:number,b:number,n:number,f:number,lo:number,hi:number,color:Color,kind=6)=>
    wall.fixture(a,b,lo,hi,f,n,color,kind)
  const slab=(a:number,b:number,n:number,f:number,y:number,color:Color,kind=6,normal:Normal=up)=>
    wall.deck(a,b,y,f,n,color,kind,normal)

  for (const [index,banks] of [libraryThirdBookcases,libraryFourthBookcases].entries()){
    const y=index===0 ? libraryThirdRise : libraryFourthRise
    for (const [row,bank] of banks.entries()) {
      const mid=(bank.near+bank.far)*.5
      const sections=Math.round((bank.right-bank.left)/1.12)
      const pitch=(bank.right-bank.left)/sections
      const panel=wall.segment([bank.right+.039,bank.far],[bank.right+.039,bank.near],y)
      const label=librarySecondLabels[8+index]
      panel.signFace(sign+8+index,label.width,label.height,panel.width*.5,1.68,.007)
      box(bank.left,bank.right,mid+.018,mid-.018,y+.12,y+2.12,metal)
      for (let j=0;j<=sections;j++) {
        const u=bank.left+j*pitch
        box(u-.039,u+.039,bank.near,bank.far,y,y+2.25,maple)
        if(j===sections) break
        box(u,u+pitch,bank.near-.019,bank.far+.019,y+2.195,y+2.252,maple)
        for(let level=0;level<6;level++) {
          const h=y+.10+level*.345
          box(u+.026,u+pitch-.026,bank.near,bank.far,h,h+.036,metal)
          for(const side of [-1,1]){
            const edge=side===1 ? bank.near : bank.far
            const count=12+(j+level+row)%5
            const spacing=(pitch-.145)/count
            for(let i=0;i<count;i++){
              const slot=(row*5+j*11+level*7+i*13+(side>0 ? 8 : 0)+index*5)
              if(slot%19===0) continue
              const a=u+.065+i*spacing,b=a+spacing*.79
              const out=edge-side*(.022+(slot%5)*.012)
              const inner=out-side*(.103+(slot%4)*.027)
              const top=h+.220+(slot%9)*.010
              const color=frames[slot%frames.length]
              // In a closed book row only the spine and top edges face the aisle.
              wall.surface(a,b,h+.036,top,color,out,6)
              slab(a,b,Math.max(out,inner),Math.min(out,inner),top,color)
              wall.surface(a+.002,b-.002,h+.068,h+.115,paper,out+side*.002,6)
              if (slot%3===0) wall.surface(a+.004,b-.004,top-.090,top-.074,cream,out+side*.002,6)
            }
          }
        }
      }
    }
    for (const [u,d] of (index===0 ? libraryThirdTables : libraryFourthTables)) {
      box(u-1.06,u+1.06,d+.42,d-.42,y+.728,y+.78,walnut)
      for(const a of [-.97,.97]) for(const b of [-.32,.32]) box(u+a-.022,u+a+.022,d+b+.025,d+b-.025,y,y+.732,black)
      for(const a of [-.53,.53]){
        box(u+a-.212,u+a+.212,d-.43,d-.807,y+.418,y+.476,black)
        box(u+a-.215,u+a+.215,d-.744,d-.807,y+.461,y+.858,black)
        for(const du of [-.155,.155]) box(u+a+du-.018,u+a+du+.018,d-.46,d-.76,y,y+.423,metal)
      }
    }
  }
  const bench=libraryThirdBench,y=libraryThirdRise
  box(bench.u-.39,bench.u+.39,bench.d+.39,bench.d-.39,y,y+librarySecondHeight,column)
  tube(batch,at(bench.u,bench.d,y+.04),at(bench.u,bench.d,y+.47),bench.radius,rotundaSeat,bench.radius,28)
  tube(batch,at(bench.u,bench.d,y+.47),at(bench.u,bench.d,y+.86),.66,rotundaSeat,.61,24)

  const room=libraryChoRoom,h=libraryFourthRise,top=h+librarySecondHeight
  slab(room.left,room.right,room.near,room.far,h+.009,carpet)
  const tile=.54
  for(let i=0;room.left+i*tile<room.right;i++) for(let j=0;room.near-j*tile>room.far;j++){
    const a=room.left+i*tile,b=Math.min(room.right,a+tile),n=room.near-j*tile,f=Math.max(room.far,n-tile)
    for(let plank=0;plank<3;plank++) {
      const tint=parquet[(i*7+j*11+plank*3)%parquet.length]
      if((i+j)%2===0) slab(a+.001,b-.001,n-(n-f)*plank/3-.002,n-(n-f)*(plank+1)/3+.002,h+.012,tint)
      else slab(a+(b-a)*plank/3+.002,a+(b-a)*(plank+1)/3-.002,n-.001,f+.001,h+.012,tint)
    }
  }
  box(room.left,room.right,room.near+.017,room.near-.081,h,top,teal)
  box(room.left,room.right,room.far+.095,room.far-.089,h,top,teal)
  box(room.right-.102,room.right,room.near,room.far,h,top,teal)
  for(const [n,f] of [[room.near,room.doorNear],[room.doorFar,room.far]])
    box(room.left-.085,room.left+.085,n,f,h,top,darkOak)
  box(room.left-.097,room.left+.10,room.doorNear,room.doorFar,h+2.27,top,darkOak)
  for(const edge of [room.doorNear,room.doorFar])
    box(room.left-.10,room.left+.10,edge+.05,edge-.05,h,h+2.27,darkOak)
  const heading=wall.segment([room.left-.092,room.doorNear],[room.left-.092,room.doorFar],h)
  const title=librarySecondLabels[7]
  heading.fixture(.21,heading.width-.21,2.47,2.91,-.019,.019,cream)
  heading.signFace(sign+7,title.width,title.height,heading.width*.5,2.70,.026)

  for (const d of [room.far+.11,room.near-.091]) {
    for(const y of [.14,.66,.72,2.53,2.60]) box(room.left+.043,room.right-.11,d+.014,d-.014,h+y,h+y+.025,raisedTeal)
    for(let u=room.left+.54;u+.92<room.right;u+=1.34) {
      for (const a of [u,u+.97]) box(a,a+.025,d+.015,d-.015,h+.74,h+2.52,raisedTeal)
    }
    for (const u of [18.38,21.32]) {
      box(u-.305,u+.305,d+.021,d-.021,h+1.58,h+2.18,darkOak)
      box(u-.248,u+.248,d+.027,d-.027,h+1.637,h+2.123,insetTeal)
    }
  }
  for(const item of libraryChoCases) {
    box(item.left,item.right,item.near,item.far,h,h+.61,darkOak)
    box(item.left,item.right,item.near,item.far,h+.61,h+.918,paleGlass,13)
    box(item.left,item.right,item.near,item.far,h+.904,h+.95,bronze)
    for(let u=item.left+.13;u+ .22<item.right;u+=.59)
      box(u,u+.23,item.near-.075,item.far+.09,h+.625,h+.662,parquet[Math.round(u)%parquet.length])
  }

  const table=libraryChoTable
  box(table.left,table.right,table.near,table.far,h+.731,h+.793,darkOak)
  for(const u of [table.left+.202,table.right-.24]) for (let d=table.near-.15;d>table.far+.10;d-=.155)
    box(u-.025,u+.025,d+.021,d-.021,h,h+.734,black)
  for(const d of [table.near+.28,table.far-.27]) for(let u=table.left+.43;u<table.right-.2;u+=.79) {
    box(u-.227,u+.227,d+.207,d-.213,h+.413,h+.475,walnut)
    for (const du of [-.163,.163]) for(const dd of [-.158,.158]) {
      tube(batch,at(u+du*1.26,d+dd*1.29,h),at(u+du,d+dd,h+.431),.018,maple,.022,7)
    }
    const rear=d+(d>table.near ? .201 : -.201)
    box(u-.217,u+.217,rear+.019,rear-.019,h+.461,h+.885,darkOak)
  }
  slab(table.left-.82,table.right+.80,table.near+1.08,table.far-.86,top-.03,column,6,down)
  for (const u of [table.left-.5,table.left+1.34,table.right+.46]) for (const d of [table.near+1.27,table.far-1.23]) {
    const glow=top-.047
    const edge=(angle:number)=>at(u+.106*Math.cos(angle),d+.106*Math.sin(angle),glow)
    for(let i=0;i<12;i++) batch.tri(at(u,d,glow),edge(i*Math.PI/6),edge((i+1)*Math.PI/6),warm,down,57)
  }
}
