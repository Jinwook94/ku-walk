import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { baskinPorch, daboa } from './naks-shop-layout'

const ivory=new Color('#c9c3b6')
const cream=new Color('#dfdbcf')
const beige=new Color('#b8a78e')
const charcoal=new Color('#303235')
const slate=new Color('#484747')
const brown=new Color('#574139')
const gold=new Color('#d7aa67')
const metal=new Color('#59615f')
const blue=new Color('#476068')
const teal=new Color('#57817c')
const red=new Color('#a92928')
const floorTile=new Color('#727475')
const light=new Color('#f7eacd')
const down=[0,-1,0] as const

function pane(wall:Wall,l:number,r:number,y:number,h:number,tint:Color,sections=2) {
  wall.panel(l-.047,r+.047,y-.038,y+h+.043,charcoal,.074)
  wall.glass(l,r,y,y+h,tint,1,.088,.64)
  for(let i=1;i<sections;i++){
    const x=l+(r-l)*i/sections
    wall.panel(x-.018,x+.018,y,y+h,metal,.105)
  }
}

function optics(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {width:w}=wall,{left,right,doorLeft,doorRight,floor:y,soffit,depth,counter,wallCase}=daboa
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight,c=(l+r)*.5
  const crown=2.94,shoulder=.95,archHalf=(r-l)*.5,trim=.16
  wall.deck(l,r,y,-depth,.02,cream,20)
  wall.deck(l,r,soffit,-depth,0,ivory,6,[...down])
  wall.surface(l,r,y,soffit,cream,-depth,20)
  wall.side(l,y,soffit,-depth,0,1,cream,20)
  wall.side(r,y,soffit,-depth,0,-1,cream,20)
  wall.fixture(l,r,.01,y,-.019,.125,floorTile,20)
  wall.ramp(a,b,.125,.48,y,y-.115,floorTile)
  wall.surface(l,r,crown,soffit,slate,.016,20)
  wall.panel(l,r,soffit-.073,soffit-.045,gold,.054)
  wall.naksSign('naksDaboa',offset,c,3.20,.069)

  const curve=(t:number)=>Math.sqrt(Math.max(0,1-t*t))
  for(let i=0;i<16;i++){
    const t=i/16,u=(i+1)/16
    const low=shoulder+(crown-shoulder)*t,high=shoulder+(crown-shoulder)*u
    const outer=archHalf*curve(t),outerTop=archHalf*curve(u)
    const inner=Math.max(0,outer-trim/Math.max(.52,curve(t))),innerTop=Math.max(0,outerTop-trim/Math.max(.52,curve(u)))
    wall.face([[l,low],[c-outer,low],[c-outerTop,high],[l,high]],.018,slate,20)
    wall.face([[c+outer,low],[r,low],[r,high],[c+outerTop,high]],.018,slate,20)
    wall.face([[c-outer,low],[c-inner,low],[c-innerTop,high],[c-outerTop,high]],.031,gold)
    wall.face([[c+inner,low],[c+outer,low],[c+outerTop,high],[c+innerTop,high]],.031,gold)
  }
  for(const [x,z] of [[l,l+trim],[r-trim,r]])wall.panel(x,z,y,shoulder,gold,.031)
  for(const [x,z] of [[l+trim,a],[b,r-trim]]){
    wall.translucentPane(glazing,x,z,y+.07,2.23,teal,.015)
    wall.panel(x,z,y+.06,y+.09,metal,.045)
  }
  for(const x of [a,b])wall.fixture(x-.016,x+.016,y,2.25,-.035,.062,metal)
  wall.panel(a,b,2.225,2.260,metal,.046)
  const leaf=wall.segment([b-.022,.021],[b-.022,a-b+.049])
  leaf.translucentPane(glazing,.042,leaf.width-.039,y+.04,2.215,teal,.012)
  for(const x of [.028,leaf.width-.029])leaf.fixture(x-.014,x+.014,y,2.23,.005,.036,metal)
  leaf.fixture(leaf.width-.112,leaf.width-.092,y+.82,y+1.13,.027,.083,metal)

  for(const display of [counter,wallCase]){
    const x=w*display.left,z=w*display.right
    wall.fixture(x,z,y,y+.93,-display.far,-display.near,beige,21,.61)
    wall.fixture(x-.021,z+.021,y+.925,y+.984,-display.far-.03,-display.near+.03,ivory)
    for(let d=display.near+.24;d<display.far-.13;d+=.28){
      for(const px of [x+(z-x)*.28,x+(z-x)*.70]){
        wall.fixture(px-.068,px+.068,y+.994,y+1.025,-d-.019,-d+.019,slate)
      }
    }
    wall.translucentPane(glazing,x+.011,z-.011,y+.986,y+1.184,blue,-display.near+.014)
    wall.deck(x,z,y+1.192,-display.far,-display.near,blue,22,[...down])
  }
  const displayWall=wall.segment([l+.022,-6.96],[l+.022,-2.14])
  const displayCenter=displayWall.width*.5
  for(let i=0;i<18;i++){
    const a=i*Math.PI/18,b=(i+1)*Math.PI/18
    const point=(angle:number,width:number,height:number):[number,number]=>
      [displayCenter+width*Math.cos(angle),1.34+height*Math.sin(angle)]
    displayWall.face([point(a,2.18,1.43),point(b,2.18,1.43),
      point(b,2.10,1.35),point(a,2.10,1.35)],.023,ivory)
    displayWall.face([point(a,2.10,1.35),point(b,2.10,1.35),
      point(b,2.073,1.326),point(a,2.073,1.326)],.028,light,42)
  }
  for(const h of [1.45,1.75,2.04,2.32]){
    const half=Math.sqrt(1-((h-1.34)/1.34)**2)*2.09
    displayWall.fixture(displayCenter-half,displayCenter+half,h-.045,h,0,.328,cream)
    displayWall.panel(displayCenter-half,displayCenter+half,h-.024,h-.012,light,.333,42)
    for(let x=displayCenter-half+.16;x<displayCenter+half-.13;x+=.237){
      displayWall.fixture(x-.064,x+.064,h,h+.048,.149,.181,slate)
      for(const u of [x-.034,x+.034]){
        displayWall.disc(u,h+.034,.183,.026,blue)
      }
    }
  }
  wall.fixture(l+.52,r-.37,y,y+.99,-depth+.29,-depth+.94,ivory,21)
  wall.panel(l+.47,r-.32,y+.970,y+1.018,cream,-depth+1)
  const backPanelRight=l+1.63
  wall.fixture(l+.41,backPanelRight,y+.98,2.78,-depth+.04,-depth+.29,ivory)
  for(const h of [1.34,1.72,2.09,2.47]){
    wall.fixture(l+.47,backPanelRight-.06,h-.035,h,-depth+.13,-depth+.45,cream)
    wall.panel(l+.47,backPanelRight-.06,h-.024,h-.013,light,-depth+.46,42)
  }
  wall.ceilingRing(c,-2.56,soffit-.051,1.13,.047,light,42)
  wall.ceilingRing(c,-5.89,soffit-.053,.88,.039,light,42)
  wall.leaves(r-.34,-1.0,y+.23,1.02,.42)
  wall.round(r-.34,-1.0,y+.028,y+.258,.181,.211,beige)
  for(const x of [c-.71,c+.71])for(const d of [1.08,2.03,3.16,4.29,5.42,6.53]){
    wall.round(x,-d,soffit-.038,soffit-.02,.049,.049,light,light,42)
  }
}

export function solbatWestFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall,front=normal[2]>.72 && w>15
  if(!front){
    wall.surface(0,w,0,h,ivory,0,23,2.0)
    if(w>4)for(const y of [4.08,7.31,10.63]){
      for(let x=.90;x<w-1.0;x+=2.08)pane(wall,x,Math.min(x+1.21,w-.30),y,1.44,blue)
    }
    return
  }
  wall.surface(0,w,3.53,h,ivory,0,23,2.0)
  wall.surface(0,w,6.34,9.86,slate,.021,20)
  wall.fixture(0,w,h-.13,h,-.025,.15,ivory,20)
  for(const [row,y] of [4.19,7.32,10.57].entries()){
    for(const u of [.09,.223,.356,.489,.622,.755,.889]){
      const x=w*u,half=row===2?.51:.83
      pane(wall,x-half,x+half,y,row===2?1.28:1.61,row===2?blue:teal)
    }
  }
  wall.naksSign('naksEuphoria',offset,w*.50,5.90,.139)
  wall.naksSign('naksSBodywork',offset,w*.60,9.40,.138)
  wall.surface(0,w*daboa.left,0,3.57,charcoal,0,20)
  wall.surface(w*daboa.right,w,0,3.57,charcoal,0,20)
  wall.surface(w*daboa.left,w*daboa.right,daboa.soffit,3.63,charcoal,0,20)
  if(glazing)optics(wall,offset,glazing)
  else wall.surface(w*daboa.left,w*daboa.right,0,daboa.soffit,slate,0,20)
  wall.shopfront(w*.039,w*.278,.16,2.77,w*.221,1.02,charcoal,blue,.116)
  wall.naksSign('naksPureGym',offset,w*.145,3.12,.138)
  wall.shopfront(w*.65,w*.957,.21,2.67,w*.699,1.08,charcoal,teal,.093)
  wall.shopAwning(w*.626,w*.979,2.91,2.51,.72,red,red)
  for(let x=w*.633;x<w*.971;x+=.264)
    wall.round(x,.684,2.473,2.563,.081,.05,red)
  wall.naksSign('naksSundaeGojip',offset,w*.805,3.25,.131)
}

export function solbatCornerFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall,front=normal[2]>.72 && w>9.8
  const alley=normal[0]>.70 && w>6
  wall.surface(0,w,front?3.68:0,h,cream,0,23,1.8)
  wall.fixture(0,w,h-.156,h,-.025,.15,ivory,20)
  if(!front){
    if(w>4)for(const y of [4.17,7.42,10.64]){
      for(let x=.42;x<w-1.08;x+=2.31)pane(wall,x,Math.min(x+1.80,w-.20),y,1.57,blue)
    }
    if(alley){
      wall.surface(.02,w,.07,3.76,beige,.041,21,.82)
      wall.shopfront(.41,w*.71,.34,2.61,w*.57,1.11,brown,blue,.09)
      wall.naksSign('naksJeonDental',offset,w*.48,9.19,.138)
    }
    return
  }
  const {left,right,doorLeft,doorRight,floor:y,landing}=baskinPorch
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  wall.surface(0,l,0,3.75,beige,.043,21,.88)
  wall.surface(r,w,0,3.75,beige,.043,21,.88)
  wall.surface(l,r,2.75,3.75,beige,.044,21,.88)
  for(let x=.051;x<w-.031;x+=.073){
    const y0=x<l||x>r?.045:2.78
    wall.surface(x,x+.015,y0,3.68,brown,.054,6)
  }
  wall.surface(l,r,0,2.75,charcoal,-.30,20)
  wall.shopfront(l+.034,r-.026,y,2.71,(a+b)*.5,b-a,brown,blue,.007)
  wall.shopAwning(l-.021,r+.023,2.85,2.70,.63,beige,brown)
  wall.naksSign('naksBaskinRobbins',offset,w*.49,3.24,.08)
  for(let i=0;i<landing.steps;i++){
    const near=landing.depth+i*landing.tread,far=near+landing.tread,top=y-i*landing.riser
    wall.fixture(a-.17,b+.17,0,top,near,far,i%2===0?floorTile:ivory,20)
  }
  wall.fixture(l-.18,r+.20,0,y,-.035,landing.depth,floorTile,20)
  for(const [x,z] of [[l-.17,a-.18],[b+.18,r+.22]]){
    wall.fixture(x,z,0,y,.179,1.44,brown,21,.63)
    for(const [i,u] of [.19,.54,.84].entries()){
      const pos=x+(z-x)*u,at=.52+(i%2)*.51
      wall.round(pos,at,y+.015,y+.26,.146,.102,i===1?slate:ivory)
      wall.leaves(pos,at,y+.222,.28,.185)
    }
  }
  pane(wall,.50,w-.68,3.92,1.65,teal,6)
  wall.naksSign('naksOsgym',offset,w*.25,4.19,.113)
  for(const y of [7.24,10.69]){
    for(const u of [.17,.47,.74]){
      const x=w*u
      pane(wall,x-.78,x+.79,y,1.42,blue,y>10?2:3)
    }
  }
  wall.naksSign('naksJeonDental',offset,w*.42,9.49,.143)
}
