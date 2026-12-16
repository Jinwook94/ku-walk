import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { whiteCubeParking, whiteCubeParkingPoint } from './namhyeon-white-cube-layout'

const limestone=new Color('#c9c0ae')
const slab=new Color('#b6b0a2')
const coal=new Color('#252a2b')
const aluminum=new Color('#aab0b1')
const parkingGray=new Color('#8b8d84')
const parkingShade=new Color('#55544d')
const greyStone=new Color('#8b8881')
const smokyGlass=new Color('#365258')
const blueGlass=new Color('#396983')
const red=new Color('#872e3a')
const white=new Color('#c9cbc3')
const slabPaver=new Color('#9c9b90')
const tactile=new Color('#b79b4e')

export function whiteCubeFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const isFront=normal[2]<-.86&&w>18
  const {bays,soffit,depth,pierDepth}=whiteCubeParking
  wall.surface(0,w,soffit,h,limestone,0,23,2.7)
  if(isFront){
    wall.entrance(bays[0][0]*w,bays[2][1]*w,.17,soffit,depth,parkingShade,parkingGray)
    const piers=[[0,bays[0][0]],[bays[0][1],bays[1][0]],[bays[1][1],bays[2][0]],[bays[2][1],1]]
    for(const [a,b] of piers)wall.fixture(a*w,b*w,.06,soffit,-pierDepth,.004,limestone,23,2.7)
    wall.naksSign('whiteCubeFront',offset,w*.258,3.77,.073)
  } else {
    wall.surface(0,w,0,soffit,limestone,0,23,2.7)
  }
  if(w<2.3)return
  const rows=isFront?
    [[.025,.175],[.209,.368],[.395,.445],[.454,.497],[.509,.551],[.562,.606],[.628,.775],[.808,.97]]:
    w>12?[[.034,.172],[.207,.339],[.375,.49],[.533,.665],[.701,.815],[.851,.97]]:
      [[.14,.43],[.56,.86]]
  const stride=(h-4.24)/8
  for(let level=0;level<8;level++){
    const y=4.51+level*stride,top=y+stride*.638
    for(const [a,b] of rows){
      const l=a*w,r=b*w
      wall.fixture(l-.061,r+.061,y-.055,top+.07,.001,.036,slab,20)
      wall.panel(l,r,y,top,coal,.053)
      const louver=isFront&&(a===.454||a===.509)
      if(louver){
        for(let at=y+.1;at<top-.03;at+=.091)wall.panel(l+.034,r-.032,at,at+.031,greyStone,.079)
        continue
      }
      wall.glass(l+.047,r-.05,y+.047,top-.051,smokyGlass,1,.068,.6)
      if(r-l>1.44){
        const split=l+(r-l)*.32
        wall.panel(split-.034,split+.032,y+.023,top-.029,coal,.091)
        wall.panel(l+.031,split,top-.42,top-.385,coal,.093)
      }
    }
  }
  if(isFront){
    wall.fixture(.08,w-.09,h-.57,h-.45,0,.12,slab,20)
    for(const x of [.09,.34,.64,.91])wall.fixture(x*w-.027,x*w+.027,h-.03,h+.56,.02,.071,aluminum)
    wall.fixture(.08,w-.10,h+.50,h+.56,.02,.066,aluminum)
  }
}

export function globizFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,greyStone,0,23,3)
  if(normal[2]>-.85||w<8){
    for(let y=4.3;y<h-1;y+=3.2)wall.glass(w*.17,w*.82,y,y+1.13,smokyGlass)
    return
  }
  wall.panel(w*.33,w*.962,3.39,h-.55,coal,.04)
  wall.glass(w*.347,w*.951,3.46,h-.60,blueGlass,10,.062,.89)
  wall.glass(w*.235,w*.28,4.38,h-1.51,blueGlass,7,.072,.82)
  wall.naksSign('globizCompany',offset,w*.22,h-1.01,.103)
  wall.shopfront(w*.028,w*.368,.26,2.64,w*.188,1.13,coal,smokyGlass,.059)
  wall.shopfront(w*.385,w*.972,.27,2.72,w*.622,1.45,coal,smokyGlass,.065)
  wall.naksSign('globizSenji',offset,w*.678,3.04,.126)
}

export function jeonginFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,greyStone,0,21,2.8)
  if(normal[2]>-.84||w<6){
    for(let y=4.7;y<h-.7;y+=3.38)wall.glass(w*.21,w*.81,y,y+.96,smokyGlass)
    return
  }
  wall.fixture(w*.058,w*.285,3.11,h-.046,.011,.27,slab,21,2.2)
  wall.fixture(w*.85,w*.971,.23,h-.78,.02,.34,coal,21)
  for(let row=0;row<4;row++){
    const low=4.2+row*3.31
    for(let col=0;col<8;col++){
      const left=w*(.165+col*.081)
      wall.panel(left-.035,left+w*.043+.035,low-.062,low+1.66,coal,.285)
      wall.glass(left,left+w*.043,low,low+1.59,smokyGlass,1,.302,.59)
    }
  }
  for(const [a,b] of [[.095,.474],[.491,.84]])wall.shopfront(w*a,w*b,.25,2.74,w*(a+b)*.5,1.23,coal,smokyGlass,.071)
  wall.fixture(w*.09,w*.849,2.80,3.30,.009,.21,blueGlass,20)
  wall.naksSign('jeonginChurch',offset,w*.63,3.05,.232)
}

export function studioGFacade(wall:Wall) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,0,h,white,0,21,2.6)
  if(normal[2]>-.84||w<8){
    for(let y=4.5;y<h-1;y+=3.05)wall.glass(w*.21,w*.82,y,y+1.14,smokyGlass,2,.05)
    return
  }
  wall.panel(w*.063,w*.721,3.8,h-1.38,coal,.042)
  wall.glass(w*.078,w*.704,3.88,h-1.50,blueGlass,10,.068,.65)
  wall.fixture(w*.027,w*.058,.31,h,.01,.298,red,20)
  wall.fixture(w*.949,w*.983,.33,h,.01,.293,red,20)
  wall.fixture(w*.027,w*.983,h-.36,h,.014,.297,red,20)
  wall.fixture(w*.710,w*.736,2.92,h-.77,.012,.19,red,20)
  for(let i=0;i<4;i++){
    const y=3.6+i*3.11
    wall.glass(w*.774,w*.898,y,y+1.32,smokyGlass,2,.061,.57)
  }
  wall.shopfront(w*.088,w*.908,.29,2.81,w*.70,1.64,coal,smokyGlass,.066)
}

export function whiteCubeForecourt(pave:(outline:[number,number][],height:number,color:Color,kind:number)=>void){
  const slab=(left:number,right:number,front:number,back:number,lift:number,tint:Color,kind:number)=>{
    pave([whiteCubeParkingPoint(left,front),whiteCubeParkingPoint(right,front),
      whiteCubeParkingPoint(right,back),whiteCubeParkingPoint(left,back)],lift,tint,kind)
  }
  slab(-.08,1.10,-8.3,-.035,.17,slabPaver,36)
  slab(.25,1.10,-10.5,-8.29,.16,slabPaver,36)
  slab(.294,1.08,-8.40,-8.16,.185,tactile,9)
  slab(-.04,.985,-5.6,-.032,.192,parkingGray,36)
  slab(whiteCubeParking.bays[0][0],whiteCubeParking.bays[2][1],-.033,whiteCubeParking.depth,.192,parkingGray,36)
}
