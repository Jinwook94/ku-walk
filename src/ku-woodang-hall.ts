import { anamSign } from './anam-signs'
import { drawClippedCrown } from './ku-library-walk'
import { mediaLobbyLocal, woodangLobbyCut, woodangLobbyFront } from './ku-media-lobby-layout'
import { Color } from 'three'
import { boardDepth, boardFoot, boardHalfWidth, woodangBoards, woodangGardenPoint, woodangPlanting, woodangSeats, woodangSeatDepth } from './ku-woodang-garden-layout'
import { kuForecourtAggregate, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import { woodangPortal } from './ku-woodang-portal'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const stone = new Color('#a19b92')
const dressed = new Color('#b1aca2')
const sill = new Color('#a39e94')
const shadow = new Color('#77776e')
const sash = new Color('#747779')
const skyGlass = new Color('#5b7788')
const up: Normal = [0,1,0]
const ashlar = 5

const towerEast = [-358.2,311.6] as const
const towerWest = [-368.9,302.4] as const
const towerNormal: Normal = [.652,0,-.758]
const towerRise = 2.35
const towerDepth = 5.0

function glazing(wall: Wall, center: number, width: number, low: number, high: number, panels=2) {
  const l=center-width*.5,r=center+width*.5
  wall.surface(l-.11,r+.11,low-.09,high+.10,shadow,.038,20)
  wall.glass(l,r,low,high,skyGlass,1,.062,1.66)
  for (let i=0;i<=panels;i++) {
    const u=l+width*i/panels
    wall.surface(u-.025,u+.025,low,high,sash,.088,6)
  }
  wall.surface(l,r,low+(high-low)*.29-.027,low+(high-low)*.29+.025,sash,.087,6)
  wall.panel(l-.16,r+.16,low-.13,low-.04,dressed,.18,20)
  wall.panel(l-.11,r+.11,high+.015,high+.087,dressed,.095,20)
}

function lancet(
  wall: Wall,center: number,width: number,bottom: number,spring: number,rise: number,
) {
  const radius=width*.5
  const left=center-radius,right=center+radius
  const crown=(u:number)=>{
    const d=Math.abs((u-center)/radius)+.56
    return spring+rise*Math.sqrt(Math.max(0,1.56**2-d*d))/Math.sqrt(1.56**2-.56**2)
  }
  wall.glass(left,right,bottom,spring,skyGlass,1,.061,1.65)
  for (const [offset,band,paint] of [[.07,.083,shadow],[.15,.123,dressed],[.235,.064,sill]] as const) {
    for (const u of [left-offset,right+offset]) wall.panel(u-band/2,u+band/2,bottom,spring,paint,.13+offset*.16,20)
    for(let i=0;i<16;i++){
      const a=left+width*i/16,b=left+width*(i+1)/16
      const x0=a+(a-center)*offset/radius,x1=b+(b-center)*offset/radius
      const y0=crown(a)+(crown(a)-spring)*offset/radius
      const y1=crown(b)+(crown(b)-spring)*offset/radius
      wall.face([[x0,y0],[x1,y1],[x1,y1+band],[x0,y0+band]],.132+offset*.16,paint,20)
    }
  }
  for(let i=0;i<16;i++) {
    const a=left+width*i/16,b=left+width*(i+1)/16
    wall.face([[a,spring],[b,spring],[b,crown(b)],[a,crown(a)]],.061,skyGlass,22,1.65)
  }
  wall.surface(center-.025,center+.025,bottom,spring+rise-.14,sash,.092,6)
  wall.surface(left,right,spring-.25,spring-.207,sash,.094,6)
  tracery(wall,center,spring+rise*.57,Math.min(.22,rise*.23))
  wall.panel(left-.21,right+.21,bottom-.12,bottom-.032,dressed,.20,20)
}

// One outer arch surrounds two lights. The inner stone forks out from
// the central mullion, leaving a round carved boss above the two points.
function forkedHead(wall:Wall,c:number,width:number,bottom:number,spring:number,rise:number,paired=false){
  const radius=width/2,post=paired?.094:.057
  const outer=(t:number)=>spring+rise*Math.sqrt(Math.max(0,1.56**2-(Math.abs(t)+.56)**2)/2.12)
  const point=outer(.52)-.055
  const head=(t:number)=>{
    const d=t<.52 ? 1-t/.52 : (t-.52)/.48
    return spring+(point-spring)*Math.sqrt(Math.max(0,1.56**2-(d+.56)**2)/2.12)
  }
  for(const side of [-1,1]){
    const x=(t:number)=>c+side*(post+(radius-post)*t)
    const l=Math.min(x(0),x(1)),r=Math.max(x(0),x(1))
    wall.surface(l,r,bottom,spring,skyGlass,.066,22,1.65)
    const jamb=x(1)+side*.058
    wall.panel(jamb-.058,jamb+.058,bottom,spring,dressed,.162,20)
    for(let i=0;i<10;i++){
      const t=(j:number)=>j<=5?j*.104:.52+(j-5)*.096
      const a=t(i),b=t(i+1)
      const rim=(v:number,d:number):[number,number]=>[x(v)+side*v*d,outer(v)+(outer(v)-spring)*d/rise]
      wall.face([[x(a),spring],[x(b),spring],[x(b),head(b)],[x(a),head(a)]],.066,skyGlass,22,1.65)
      wall.face([[x(a),head(a)],[x(b),head(b)],rim(b,0),rim(a,0)],.146,dressed,20)
      wall.face([rim(a,0),rim(b,0),rim(b,.058),rim(a,.058)],.179,sill,20)
      wall.face([rim(a,.058),rim(b,.058),rim(b,.134),rim(a,.134)],.19,dressed,20)
    }
    if(paired) {
      const u=x(.52)
      wall.surface(u-.024,u+.024,bottom,point,sash,.102,6)
      for(let y=bottom+.79;y<spring+.32;y+=.393)wall.surface(l+.025,r-.025,y,y+.043,sash,.104,6)
    }else wall.surface(l,r,spring-.148,spring-.077,sash,.105,6)
  }
  wall.panel(c-post,c+post,bottom,spring+rise,dressed,.148,20)
  wall.panel(c-radius-.15,c+radius+.15,bottom-.119,bottom-.027,sill,.202,20)
  const cy=spring+rise*.658,rr=rise*.174
  const polar=(i:number,r:number):[number,number]=>[c+Math.cos(i*Math.PI/8)*rr*r,cy+Math.sin(i*Math.PI/8)*rr*r]
  for(let i=0;i<16;i++){
    for(const [a,b,depth,paint] of [[1,.77,.188,shadow],[.79,.55,.202,dressed],[.56,0,.209,sill]] as const){
      wall.face([polar(i,a),polar(i+1,a),polar(i+1,b),polar(i,b)],depth,paint,20)
    }
  }
}

function cornice(wall: Wall, height: number, crenels: boolean, pitch=2.10) {
  for (const [low,high,depth] of [[-.39,-.28,.12],[-.28,-.14,.20],[-.14,.06,.27]] as const) {
    wall.panel(0,wall.width,height+low,height+high,dressed,depth,20)
  }
  if (crenels) {
    const segments=Math.max(1,Math.round(wall.width/pitch))
    const step=wall.width/segments
    for(let i=0;i<segments;i++) {
      const center=step*(i+.5)
      wall.fixture(center-step*.27,center+step*.27,height+.05,height+.45,-.14,.21,stone,23,ashlar)
    }
  }
}

function tracery(wall:Wall,c:number,y:number,size:number) {
  for(const [scale,color,depth] of [[1,shadow,.18],[.81,dressed,.19],[.46,sill,.20]] as const) {
    const r=size*scale
    wall.face([[c-r,y],[c,y+r],[c+r,y],[c,y-r]],depth,color,20)
  }
}

// Recessed lower opening lights are much darker than the fixed upper panes.
function openingLights(wall:Wall,c:number,width:number,y:number,panes:number,seed:number){
  const step=width/panes
  const rubber=new Color('#333b40'),interior=new Color('#192326')
  for(let i=0;i<panes;i++){
    const l=c-width/2+i*step+.056,r=l+step-.112
    const open=(seed+i*3)%5<2
    wall.surface(l,r,y+.038,y+.409,open?rubber:sash,.108,6)
    wall.surface(l+.041,r-.041,y+.077,y+.373,open ? interior : skyGlass,.113,22,open ? .15 : 1.15)
    if(open)wall.panel(l-.014,r+.014,y+.385,y+.41,sill,.172,20)
  }
}

function panelledBay(wall:Wall,x:number,y:number,width:number){
  wall.panel(x-width/2,x+width/2,y,y+1.12,shadow,.094,20)
  for(const side of [-1,1]){
    const c=x+side*width*.25
    wall.panel(c-width*.25+.013,c+width*.25-.013,y+.014,y+1.104,stone,.11,20)
    wall.fixture(c-.052,c+.052,y+.18,y+.99,.112,.172,dressed,20)
    wall.panel(c-.087,c+.087,y+.152,y+.219,sill,.19,20)
  }
}

// The centre bay spans two polygon edges, with the split through the door.
function towerFront(wall:Wall) {
  const c=wall.width/2
  for(const side of [-1,1]) {
    const pier=c+side*6.15
    wall.fixture(pier-.83,pier+.83,6.73,19.92,0,.42,stone,21,9.38)
    wall.fixture(pier-.59,pier+.59,19.92,20.64,0,.35,stone,21,9.38)
    for(const y of [7.24,12.22,19.83]) wall.panel(pier-.89,pier+.89,y,y+.17,dressed,.54,20)
    const outer=c+side*3.67,inner=c+side*1.18
    for(const u of [outer,inner]) {
      for(const [row,y] of [7.08,9.57,12.06].entries()){
        glazing(wall,u,1.87,y,y+1.55)
        openingLights(wall,u,1.87,y,2,row+Math.round(u*3))
        wall.surface(u-.94,u+.94,y+1.12,y+1.166,sash,.109,6)
      }
      for(const y of [8.99,11.49,13.94])tracery(wall,u,y,.279)
    }
    lancet(wall,outer,1.65,14.42,15.60,1.28)
    openingLights(wall,outer,1.65,14.42,2,Math.round(outer))
    for(const y of [14.91,15.72,16.12]){
      const half=y>16?.65:.77
      wall.surface(outer-half,outer+half,y,y+.044,sash,.103,6)
    }
    openingLights(wall,inner,2.06,14.42,2,Math.round(inner))
    const divider=c+side*2.42
    wall.fixture(divider-.16,divider+.16,6.77,17.87,0,.28,dressed,20)
    for(const x of [c+side*4.23,c+side*1.57]) slit(wall,x)
  }
  slit(wall,c)
  wall.panel(c-2.61,c+2.61,18,18.17,dressed,.26,20)
  wall.panel(c-5.38,c+5.38,20.68,20.91,dressed,.34,20)
  wall.panel(c-.116,c+.116,6.78,14.04,dressed,.21,20)
  forkedHead(wall,c,4.33,14.42,16.24,1.51,true)
}

function slit(wall:Wall,x:number) {
  wall.surface(x-.33,x+.33,18.38,20.32,shadow,.104,20)
  wall.surface(x-.208,x+.208,18.53,20.21,skyGlass,.118,22,1.65)
  for(const side of [-1,1]) {
    const u=x+side*.328
    wall.panel(u-.09,u+.09,18.36,20.43,dressed,.237,20)
  }
  wall.panel(x-.46,x+.46,20.33,20.46,dressed,.25,20)
}

function wing(wall:Wall,batch:GeometryBatch,from:Vertex,to:Vertex) {
  const distance=([x,,z]:Vertex)=>Math.hypot(x+363.55,z-306.98)
  const outerAtStart=distance(from)>distance(to)
  const at=(u:number,d:number):Vertex=>[
    from[0]+(to[0]-from[0])*u/wall.width+d*wall.normal[0],from[1],
    from[2]+(to[2]-from[2])*u/wall.width+d*wall.normal[2],
  ]
  const w=wall.width,h=wall.height
  const edge=outerAtStart?0:w-8
  const start=outerAtStart?8:0
  const bays=8, stride=(w-8)/bays
  for(let i=0;i<bays;i++) {
    const x=start+stride*(i+.5)
    for(const [level,y] of [1.25,4.32,7.39,10.46].entries()){
      glazing(wall,x,2.04,y,y+1.68)
      openingLights(wall,x,2.04,y,2,i+level)
      wall.surface(x-1.02,x+1.02,y+1.21,y+1.255,sash,.101,6)
    }
    wall.surface(x-1.18,x+1.18,13.18,15.85,dressed,.034,20)
    for(const y of [13.96,14.72,15.39])wall.surface(x-1.18,x+1.18,y,y+.014,sill,.041,20)
    forkedHead(wall,x,1.98,13.31,14.43,1.06)
    openingLights(wall,x,1.98,13.31,2,i)
    glazing(wall,x,2.53,16.66,18.74)
    openingLights(wall,x,2.53,16.66,2,i+3)
    wall.surface(x-1.26,x+1.26,18.06,18.13,sash,.1,6)
    // Rectangular ceiling lights visible through alternating top-floor windows.
    for(const side of [-1,1]){
      if((i+side+3)%4===0)continue
      const u=x+side*.654,y=17.31+.042*(i%3)
      wall.face([[u-.245,y],[u+.21,y],[u+.29,y+.163],[u-.134,y+.163]],.083,new Color('#bfbdac'),20)
    }
    for(const side of [-1,1]) {
      const p=x+side*stride/2
      if(i>0 && side===-1) continue
      wall.fixture(p-.275,p+.275,.56,16.23,0,.32,stone,21,9.38)
      for(const sign of [-1,1]){
        const edge=p+sign*.269
        wall.surface(edge-.038,edge+.038,.56,15.78,dressed,.342,20)
      }
      wall.fixture(p-.134,p+.134,16.18,19.37,.01,.156,stone,21,9.38)
      wall.panel(p-.37,p+.37,15.715,15.81,sill,.415,20)
      wall.panel(p-.32,p+.32,15.81,16.19,dressed,.38,20)
      wall.face([[p-.32,16.19],[p+.32,16.19],[p+.035,16.49],[p-.035,16.49]],.38,dressed,20)
    }
  }
  wall.panel(start,start+w-8,15.84,15.99,sill,.235,20)
  wall.panel(start,start+w-8,16.04,16.13,dressed,.27,20)
  // Projecting end pavilion, four individual lancets over paired windows.
  wall.fixture(edge,edge+8,0,h+.92,0,.74,stone,21,9.38)
  const pavilion=new Wall(batch,at(edge,.74),at(edge+8,.74),wall.normal,h+.92)
  for(const x of [2.13,5.87]) {
    for(const y of [1.31,4.44,7.57,10.7,13.83]) {
      for(const side of [-1,1]){
        glazing(pavilion,x+side*.73,1.29,y,y+1.70,2)
        openingLights(pavilion,x+side*.73,1.29,y,2,Math.round(y)+side)
        pavilion.surface(x+side*.73-.645,x+side*.73+.645,y+1.08,y+1.124,sash,.11,6)
      }
      if(y<13)panelledBay(pavilion,x,y+1.82,2.84)
    }
    forkedHead(pavilion,x,2.84,17.07,18.02,1.32,true)
    for(const side of [-1,1]) {
      openingLights(pavilion,x+side*.755,1.29,17.07,2,1)
      const c=x+side*.755
      pavilion.panel(c-.65,c+.65,15.78,16.83,dressed,.123,20)
      tracery(pavilion,c,16.34,.37)
    }
  }
  for(const x of [.22,4,7.78]) pavilion.fixture(x-.2,x+.2,.5,h+.36,0,.24,dressed,20)
  for(const y of [6.79,13.36,16.82]) pavilion.panel(0,8,y,y+.11,dressed,.31,20)
  cornice(pavilion,h+.92,true,1.27)
  cornice(new Wall(batch,at(start,0),at(start+w-8,0),wall.normal,h),h,true,stride)
}

// The short west return is viewed from the Cinema Trap service court.
// The landing meets a solid central bay between two pairs of window bays.
function cinemaReturn(wall:Wall){
  const {width,height}=wall
  const panel=new Color('#b6b2a8')
  const bayCenters=[2.18,5.83,width-5.83,width-2.18]
  wall.fixture(0,width,-.30,2.81,0,.077,stone,21,9.38)
  for(let i=0;i<5;i++){
    const y=.72+i*.425
    wall.surface(0,width,y,y+.014,shadow,.08,6)
    for(let x=i%2?.55:1.11;x<width;x+=1.11)wall.surface(x,x+.012,y-.423,y,shadow,.082,6)
  }
  wall.fixture(0,width,2.72,2.89,0,.14,sill,20)
  for(const center of bayCenters){
    for(const [index,y] of [3.07,6.14,9.32,12.46,15.47].entries()){
      if(index===4){
        for(const dx of [-.692,.692]){
          lancet(wall,center+dx,1.15,y,y+.91,.91)
          for(const v of [.36,.81])wall.surface(center+dx-.57,center+dx+.57,y+v,y+v+.045,sash,.107,6)
          tracery(wall,center+dx,y-.55,.30)
        }
        continue
      }
      for(const dx of [-.687,.687]){
        const c=center+dx
        glazing(wall,c,1.14,y,y+1.69,2)
        wall.surface(c-.57,c+.57,y+1.14,y+1.185,sash,.103,6)
        for(const side of [-1,1])wall.panel(c+side*.588-.046,c+side*.588+.046,y-.054,y+1.745,dressed,.143,20)
      }
      if(index===3)continue
      wall.panel(center-1.32,center+1.32,y+1.81,y+2.95,panel,.121,20)
      for(const dx of [-.665,.665]){
        wall.fixture(center+dx-.061,center+dx+.061,y+2.02,y+2.78,.122,.19,dressed,20)
        if(index===0)tracery(wall,center+dx,y+2.42,.235)
      }
    }
  }
  for(const x of [.24,4,7.64,width-7.64,width-4,width-.24]){
    wall.fixture(x-.216,x+.216,2.87,height-.34,0,.166,stone,21,9.38)
    for(const y of [5.01,8.11,11.25,14.4,17.64])wall.panel(x-.237,x+.237,y,y+.107,dressed,.21,20)
  }
  for(const dx of [-.57,.57]){
    const c=width/2+dx
    for(const y of [6.13,9.3,12.45,15.53])glazing(wall,c,.77,y,y+1.71,1)
  }
  wall.panel(0,width,17.86,18.02,dressed,.24,20)
  cornice(wall,height,true)
}

export function woodangFacade(
  batch: GeometryBatch, start: Vertex, end: Vertex, normal: Normal, top: number, plazaFace: boolean,
) {
  const wall = new Wall(batch,start,end,normal,top-start[1])
  const {width,height}=wall
  const midX=(start[0]+end[0])*.5,midZ=(start[2]+end[2])*.5
  const tower=plazaFace && Math.hypot(midX+363.55,midZ-307)<8.6 && width<12
  const [frontU,startD]=mediaLobbyLocal(start[0],start[2])
  const [backU,endD]=mediaLobbyLocal(end[0],end[2])
  const {u:frontWall,doorLeft,doorRight}=woodangLobbyFront
  const frontCut=plazaFace && Math.max(Math.abs(frontU-frontWall),Math.abs(backU-frontWall))<.40 &&
    Math.max(startD,endD)>doorLeft && Math.min(startD,endD)<doorRight
  const clamp=(u:number)=>Math.max(0,Math.min(width,u))
  const a=clamp(width*(doorLeft-startD)/(endD-startD))
  const b=clamp(width*(doorRight-startD)/(endD-startD))
  const cut=woodangLobbyCut(start,end) ?? (frontCut ? [Math.min(a,b),Math.max(a,b)] as const : undefined)
  if(cut) {
    const [left,right]=cut
    wall.surface(0,left,0,height,stone,0,21,9.38)
    wall.surface(right,width,0,height,stone,0,21,9.38)
    wall.surface(left,right,(frontCut?32.26:34.04)-start[1],height,stone,0,21,9.38)
    wall.panel(0,left,.10,.58,sill,.12,20)
    wall.panel(right,width,.10,.58,sill,.12,20)
  } else {
    wall.surface(0,width,0,height,stone,0,21,9.38)
    wall.panel(0,width,.10,.58,sill,.12,20)
  }
  if (width<3 || frontCut) return
  // The projecting central tower has solid short returns flanking the portal.
  if(width<5.8 && Math.abs(midX+363.55)<8.2 && Math.abs(midZ-306.98)<7.5){
    for(const y of [6.6,12.18,height-.32])wall.panel(0,width,y,y+.14,sill,.16,20)
    return
  }
  if(Math.hypot(midX+404.4,midZ-290)<.12 && !cut)return cinemaReturn(wall)
  if(plazaFace && width>30) return wing(wall,batch,start,end)
  const bays=Math.max(1,Math.round(width/(plazaFace ? 3.83 : 3.5)))
  const stride=width/bays
  const levels=[.075,.225,.38,.536,.691,.845]
  for (let i=0;i<bays;i++) {
    const center=stride*(i+.5)
    const pier=i*stride
    if (plazaFace && i>0) {
      wall.fixture(pier-.126,pier+.126,.52,height-.58,0,.25,stone,23,ashlar)
      wall.panel(pier-.205,pier+.205,.51,.64,dressed,.30,20)
      wall.panel(pier-.202,pier+.202,height-3.42,height-3.25,dressed,.27,20)
    }
    for (const [level,fraction] of levels.entries()) {
      const low=height*fraction
      const opening=Math.min(stride*(level===5 ? .78 : .67),level===5 ? 2.65 : 2.16)
      if (tower && level===0 || cut && start[1]+low<34.04 && center+opening*.5>cut[0] && center-opening*.5<cut[1]) continue
      if (plazaFace && (level===4 || (tower && level===3))) {
        lancet(wall,center,opening,low,low+.78,tower ? 1.20 : .61)
      } else {
        glazing(wall,center,opening,low,low+(level===5 ? 1.73 : 1.42),level===5 ? 3 : 2)
      }
      if (tower && level>0 && level<5) {
        const y=low-.48
        wall.face([[center-.31,y],[center,y+.25],[center+.31,y],[center,y-.24]],.12,dressed,20)
      }
    }
  }
  if (plazaFace) {
    wall.panel(0,width,height*.659-.07,height*.659+.095,dressed,.18,20)
    wall.panel(0,width,height*.814-.07,height*.814+.015,dressed,.23,20)
  }
  cornice(wall,height,plazaFace && !tower)
}

export function woodangEntranceMesh(batch: GeometryBatch, base: number, roof: number, signOffset: number) {
  woodangPortal(batch,base,signOffset)
  towerFront(new Wall(batch,[towerEast[0],base,towerEast[1]],[towerWest[0],base,towerWest[1]],towerNormal,roof-base+towerRise))
  const footprint=[towerEast,towerWest,
    [towerWest[0]-towerNormal[0]*towerDepth,towerWest[1]-towerNormal[2]*towerDepth],
    [towerEast[0]-towerNormal[0]*towerDepth,towerEast[1]-towerNormal[2]*towerDepth]] as const
  const r=roof+towerRise
  const parapet=footprint.map(([x,z]):Vertex=>[x,r,z])
  batch.quad(parapet[0],parapet[1],parapet[2],parapet[3],sill,up,20)
  for(const [i,[x,z]] of footprint.entries()) {
    const [ex,ez]=footprint[(i+1)%footprint.length]
    const width=Math.hypot(ex-x,ez-z)
    const normal:Normal=[(z-ez)/width,0,(ex-x)/width]
    const wall=new Wall(batch,[x,roof-.025,z],[ex,roof-.025,ez],normal,towerRise)
    wall.surface(0,width,0,towerRise,stone,0,21,9.38)
    cornice(wall,towerRise,i!==2,1.24)
  }
}

export function woodangApproach(
  paint: (outline: [number,number][],lift: number,pigment: Color,kind: number)=>void,
) {
  const pavement=new Color('#a7a59c')
  // The service lane follows the mapped road at depth 11. The plaza edge
  // diverges slightly from the hall, so end the apron on its two corners.
  const strip=(left:number,right:number,a:number,b:number,lift:number,tint:Color,kind:number)=>
    paint([woodangGardenPoint(left,a),woodangGardenPoint(left,b),
      woodangGardenPoint(right,b),woodangGardenPoint(right,a)],lift,tint,kind)
  const chalk=new Color('#cdc9b9')
  strip(-36,42,7.95,14.12,.212,new Color('#888581'),kuRoadAsphalt)
  // Faded parking bays and the access aisle stop short of the arches.
  for(const [a,b] of [[-30,-7.6],[8.24,31.8]]){
    strip(a,b,8.13,8.21,.221,chalk,kuRoadPaint)
    for(let u=a;u<b;u+=5.16)strip(u,u+.081,8.18,10.2,.221,chalk,kuRoadPaint)
  }
  const marking=(x:number,z:number,w:number,h:number)=>strip(x-w/2,x+w/2,z-h/2,z+h/2,.226,chalk,kuRoadPaint)
  const arc=(angle:number,r:number)=>woodangGardenPoint(-19.68+r*Math.cos(angle),9.24+r*Math.sin(angle))
  for(let i=0;i<25;i++){
    const a=.49+i*.185,b=a+.19
    paint([arc(a,.47),arc(a,.548),arc(b,.548),arc(b,.47)],.226,chalk,kuRoadPaint)
  }
  marking(-19.78,9.7,.096,.805)
  marking(-19.78,10.26,.198,.198)
  marking(-19.43,9.37,.72,.096)
  marking(-19.546,9.74,.456,.081)
  for(let i=0;i<8;i++)marking(-19.10+i*.033,9.37-i*.063,.092,.096)
  marking(-18.82,8.93,.24,.093)
  paint([woodangGardenPoint(-32.94,14.12),[-324.8,312.4],[-378.5,265.1],
    woodangGardenPoint(38.65,14.12)],.207,new Color('#9c9890'),kuForecourtAggregate)
  strip(-32.94,38.65,6.19,7.95,.209,pavement,kuForecourtAggregate)
  strip(-6.52,7.05,1.5,6.19,.209,pavement,kuForecourtAggregate)
  for(const u of [-28.82,-17.44,-6.58,7.08,18.8,28.94]){
    strip(u-.36,u+.36,13.64,14.06,.224,shadow,6)
    strip(u-.33,u+.33,13.67,14.03,.227,sash,6)
    for(let k=-7;k<=7;k++)strip(u+k*.043-.006,u+k*.043+.006,13.67,14.03,.23,sill,6)
    strip(u-.33,u+.33,13.844,13.856,.232,sill,6)
  }
}

function noticeBoards(batch:GeometryBatch,ground:(x:number,z:number)=>number,signOffset:number) {
  const frame=new Color('#393337'),paper=new Color('#c5bddb'),back=new Color('#504448')
  const boards=['woodangNoticesA','woodangNoticesB','woodangNoticesC'] as const
  const white=new Color('#ffffff')
  for(const [index,u] of woodangBoards.entries()) {
    const base=ground(...woodangGardenPoint(u,boardDepth))+.10
    for(const side of [-1,1]) {
      const at=(x:number,y:number,lift=0):Vertex=>{
        const v=boardDepth+side*(boardFoot*(1-y/1.34)+lift)
        const [px,pz]=woodangGardenPoint(u+x,v)
        return [px,base+y,pz]
      }
      const normal:Normal=[towerNormal[0]*side*.946,.325,towerNormal[2]*side*.946]
      const sheet=(l:number,r:number,b:number,t:number,d:number,tint:Color)=>
        batch.quad(at(l,b,d),at(r,b,d),at(r,t,d),at(l,t,d),tint,normal,6)
      for(const x of [-boardHalfWidth,boardHalfWidth]) {
        tube(batch,at(x,-.09),at(x,1.34),.026,frame,.026,6)
      }
      const w=boardHalfWidth
      sheet(-w,w,.41,1.34,0,frame)
      sheet(-w+.05,w-.05,.465,1.29,.009,side===1?paper:back)
      if(side<0) continue
      tube(batch,at(-w,1.34),at(w,1.34),.036,frame,.036,8)
      const ink=anamSign(boards[index],signOffset)
      batch.quad(at(-w+.05,.46,.019),at(w-.05,.46,.019),at(w-.05,1.29,.019),at(-w+.05,1.29,.019),
        white,normal,15,ink,1,1)
      for(const post of [-w,w]){
        tube(batch,at(post,.38,.004),at(post,.38,-boardFoot*1.43),.012,frame,.012,5)
        tube(batch,at(post,.003,.03),at(post,.003,-.052),.034,frame,.035,6)
      }
    }
  }
}

export function woodangGarden(batch: GeometryBatch,ground: (x:number,z:number)=>number,signOffset:number) {
  noticeBoards(batch,ground,signOffset)
  const soil=new Color('#4e5133')
  for(const u of woodangSeats){
    const [x,z]=woodangGardenPoint(u,woodangSeatDepth)
    const [bx,bz]=woodangGardenPoint(u+1,woodangSeatDepth)
    const base=ground(x,z)+.206
    const bench=new Wall(batch,[x,base,z],[bx,base,bz],towerNormal,.5)
    for(const side of [-1,1]){
      const c=side*.805
      bench.fixture(c-.121,c+.121,-.15,.47,-.251,.251,sill,21,9.38)
      bench.fixture(c-.124,c+.124,.47,.505,-.253,.253,dressed,20)
    }
    for(let i=0;i<5;i++)bench.fixture(-.702,.702,.364,.445,-.235+i*.097,-.147+i*.097,shadow)
  }
  const foot=(u: number,v: number,lift: number): Vertex=>{
    const [x,z]=woodangGardenPoint(u,v)
    return [x,ground(x,z)+lift,z]
  }
  for (const {left,right,near,far} of woodangPlanting) {
    for(let i=0;i<(right-left-.3)/.75;i++){
      const u=left+.42+i*.75
      const dy=.083*Math.sin(u*4.28)
      drawClippedCrown(batch,foot(u,near+.51,.86+dy),.617,.52+dy,i+7,true)
      if(!woodangSeats.some(c=>Math.abs(c-u)<.93))
        drawClippedCrown(batch,foot(u,far-.46,.594+dy),.51,.362+dy,i+2,true)
    }
    // Low stone retaining wall behind the street trees.
    const count=Math.ceil((right-left)/1.02)
    for(let i=0;i<count;i++){
      const u=left+(right-left)*i/count,v=left+(right-left)*(i+1)/count
      const start=foot(u,near+.19,.01),end=foot(v,near+.19,.01)
      const w=new Wall(batch,start,end,towerNormal,.95)
      w.fixture(.003,w.width-.003,-.09,.83,-.25,.05,stone,21,9.38)
      w.fixture(.001,w.width-.001,.83,.93,-.27,.08,dressed,20)
    }
    const stations=Math.ceil((right-left)/1.1)
    for(let i=0;i<stations;i++){
      const a=left+(right-left)*i/stations,b=left+(right-left)*(i+1)/stations
      batch.quad(foot(a,near,.32),foot(a,far,.32),foot(b,far,.32),foot(b,near,.32),soil,up,0)
      for (const [v,inward] of [[near,1],[far,-1]] as const) {
        const normal: Normal=[towerNormal[0]*-inward,0,towerNormal[2]*-inward]
        batch.quad(foot(a,v,0),foot(b,v,0),foot(b,v,.36),foot(a,v,.36),stone,normal,23,ashlar,b-a,.36)
        batch.quad(foot(a,v,.36),foot(a,v+inward*.16,.36),foot(b,v+inward*.16,.36),
          foot(b,v,.36),dressed,up,20)
      }
    }
    for (const [u,side] of [[left,-1],[right,1]] as const) {
      const normal: Normal=[towerNormal[2]*side,0,-towerNormal[0]*side]
      batch.quad(foot(u,near,0),foot(u,far,0),foot(u,far,.36),foot(u,near,.36),stone,normal,23,ashlar,far-near,.36)
      batch.quad(foot(u,near,.36),foot(u,far,.36),foot(u-side*.16,far,.36),
        foot(u-side*.16,near,.36),dressed,up,20)
    }
  }
}
