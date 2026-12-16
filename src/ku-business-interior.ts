import {PaintedTexture} from './ku-artwork'
import {partitionFloorBoxes} from './ku-floor-boxes'
import {
  CanvasTexture, Color, CylinderGeometry, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry,
  PointLight, Group, Scene, SRGBColorSpace,
} from 'three'
import { campusWorld, campusYaw } from './ku-campus-layout'
import {
  businessBridgeDoor, businessCabRoom, businessConnector, businessExit, businessLift, businessLowerRooms, businessStair,
  businessStairHeight, businessUpperRooms, businessY, businessFifthRooms, fifthStair, hyundaiLink, type RouteRect,
} from './ku-business-route'
import { drawBusinessHall } from './ku-business-main-interior'
import { hallLandings, hallStairs } from './ku-business-route'
import { MetroFixtures } from './metro-fixtures'

export function createCampusBusinessInterior(world: Group, lowerFixtures: MetroFixtures) {
  const interior = new Scene()
  const elevator = new Scene()
  const upper = campusGroup()
  const cab = campusGroup()
  interior.add(upper)
  elevator.add(cab)
  for (const scene of [interior,elevator]) {
    scene.background = new Color('#242321')
    scene.add(new HemisphereLight('#fff1dc','#a08e7d',2.05))
  }
  const exterior = campusGroup()
  world.add(exterior)
  const interiorFixtures = new MetroFixtures(partitionFloorBoxes)
  const cabFixtures = new MetroFixtures(partitionFloorBoxes)
  const exteriorFixtures = new MetroFixtures(partitionFloorBoxes)
  const resources: {dispose():void}[] = [interiorFixtures,cabFixtures,exteriorFixtures]
  const standard = (color:string,roughness=.63,metalness=0) => {
    const m=new MeshStandardMaterial({color,roughness,metalness})
    resources.push(m)
    return m
  }
  const stone=standard('#b7a995',.41), marble=standard('#bfb7a9',.34), walnut=standard('#714430',.51)
  const panel=standard('#855d49',.53), plaster=standard('#d7d1c7'), ceiling=standard('#c2b9aa')
  const rail=standard('#67686a',.37,.37), steel=standard('#878788',.35,.52)
  const grout=standard('#a39682',.75)
  const polishedTiles=['#c0aa92','#c6b39b','#c3b4a3','#bfad98','#c7b8a3'].map(color=>standard(color,.28))
  const cabinPanels=standard('#9b9794',.44,.16), cabinTrim=standard('#655e58',.32,.44)
  const bronze=standard('#7b6659',.53,.2), asphalt=standard('#a49f91'), dark=standard('#413c35')
  const glass=new MeshStandardMaterial({color:'#a5b2ae',opacity:.26,transparent:true,depthWrite:false})
  const strip=new MeshBasicMaterial({color:'#fff6df'})
  const exitGreen=new MeshBasicMaterial({color:'#3d895e'})
  resources.push(glass,strip,exitGreen)
  const box = (f:MetroFixtures,m:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number) =>
    f.box(m,u,y,-v,w,h,d)
  const insideBox=(m:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number) =>
    box(interiorFixtures,m,u,v,y,w,h,d)

  function sign(g:Group,label:string,u:number,v:number,y:number,w:number,h:number,rotation=0) {
    const texture=new PaintedTexture(768,144,ctx=>{
      ctx.fillStyle='#652b32'
      ctx.fillRect(0,0,768,144)
      ctx.fillStyle='#f5eee0'
      ctx.fillRect(0,0,768,7)
      ctx.fillRect(0,137,768,7)
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.font='700 72px sans-serif'
      ctx.fillText(label,384,74,714)
    })
    texture.colorSpace=SRGBColorSpace
    const material=new MeshBasicMaterial({map:texture,toneMapped:false})
    const geometry=new PlaneGeometry(w,h)
    const mesh=new Mesh(geometry,material)
    mesh.position.set(u,y,-v)
    mesh.rotation.y=rotation
    g.add(mesh)
    resources.push(texture,material)
    if(g!==exterior) resources.push(geometry)
  }

  function floorDisplay(parent:Group,y:number) {
    const screen=document.createElement('canvas')
    screen.width=384
    screen.height=112
    const ctx=screen.getContext('2d')!
    const map=new CanvasTexture(screen)
    map.colorSpace=SRGBColorSpace
    const material=new MeshBasicMaterial({map,toneMapped:false})
    const shape=new PlaneGeometry(.595,.174)
    const display=new Mesh(shape,material)
    display.position.set(businessLift.right-.155,y+2.08,-(businessLift.front+businessLift.back)/2)
    display.rotation.y=-Math.PI/2
    parent.add(display)
    resources.push(shape,material,map)
    let last=''
    return (floor:number,direction=0)=>{
      const label=(direction>0?'▲  ':direction<0?'▼  ':'')+floor+'F'
      if(last===label) return
      last=label
      ctx.fillStyle='#171615'
      ctx.fillRect(0,0,384,112)
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.font='bold 88px monospace'
      ctx.fillStyle='#ffb974'
      ctx.fillText(label,192,58)
      map.needsUpdate=true
    }
  }
  function makeCab(f:MetroFixtures,y:number,shut:boolean) {
    const {left,right,front,back}=businessLift
    const u=(left+right)/2,v=(front+back)/2
    for (const edge of [front,back]) box(f,steel,u,edge,y+1.24,right-left,2.48,.082)
    box(f,steel,right,v,y+1.24,.09,2.48,back-front)
    box(f,cabinTrim,right-.055,v,y+1.38,.032,2.12,back-front-.24)
    for (let i=0;i<4;i++) {
      const width=(back-front-.30)/4
      box(f,cabinPanels,right-.079,front+.15+(i+.5)*width,y+1.38,.025,2.07,width-.019)
    }
    box(f,bronze,right-.118,v,y+.897,.075,.045,back-front-.63)
    box(f,dark,right-.115,v,y+2.08,.067,.206,.64)

    box(f,marble,u,v,y-.051,right-left,.1,back-front)
    box(f,ceiling,u,v,y+2.49,right-left,.102,back-front)
    box(f,strip,u,v,y+2.425,2.65,.035,.65)
    box(f,bronze,u,front+.089,y+.896,3.16,.042,.075)
    box(f,dark,left+.074,front+.215,y+1.229,.13,.44,.17)
    box(f,strip,left+.143,front+.215,y+1.31,.014,.072,.09)
    for (const side of [front,back]) box(f,bronze,left,side,y+1.20,.165,2.43,.135)
    box(f,bronze,left,v,y+2.36,.167,.17,back-front)
    if(shut) {
      box(f,steel,left,v,y+1.14,.081,2.28,back-front-.14)
      box(f,dark,left+.047,v,y+1.14,.01,2.27,.018)
    }
  }
  makeCab(lowerFixtures,businessY.transfer,false)
  makeCab(interiorFixtures,businessY.upper,false)
  makeCab(cabFixtures,0,true)
  floorDisplay(exterior,businessY.transfer)(1)
  floorDisplay(upper,businessY.upper)(5)
  const travellingDisplay=floorDisplay(cab,0)
  sign(exterior,'엘리베이터 · 5층',184.45,68.94,businessY.transfer+2.66,2.31,.31,-Math.PI/2)
  sign(upper,'엘리베이터 · 1층',184.45,68.94,businessY.upper+2.68,2.31,.31,-Math.PI/2)
  sign(cab,'LG-POSCO경영관',184.61,68.94,2.42,1.82,.24,Math.PI/2)

  // Tile the actual union of each floor's corridor rectangles.
  function buildRooms(rooms:readonly RouteRect[],y:number,omissions:readonly RouteRect[]) {
    const sorted=(list:number[])=>[...new Set(list)].sort((a,b)=>a-b)
    const xEdges=sorted([...rooms,...omissions].flatMap(([left,,right])=>[left,right]))
    const zEdges=sorted([...rooms,...omissions].flatMap(([,front,,back])=>[front,back]))
    const inside=(u:number,v:number,areas:readonly RouteRect[])=>areas.some(([l,f,r,b])=>u>l&&u<r&&v>f&&v<b)
    for (let i=1;i<xEdges.length;i++) for(let j=1;j<zEdges.length;j++) {
      const l=xEdges[i-1],r=xEdges[i],f=zEdges[j-1],b=zEdges[j]
      const u=(l+r)/2,v=(f+b)/2,w=r-l,d=b-f
      if(!inside(u,v,rooms))continue
      insideBox(marble,u,v,y-.08,w,.15,d)
      insideBox(ceiling,u,v,y+2.9,w,.11,d)
      for(const [x,sign] of [[l,-1],[r,1]]) {
        if(inside(x+.015*sign,v,rooms)||inside(x+.015*sign,v,omissions)) continue
        insideBox(plaster,x,v,y+1.42,.12,2.84,d+.02)
        insideBox(walnut,x,v,y+.43,.153,.86,d+.02)
        insideBox(panel,x,v,y+.881,.171,.061,d+.02)
      }
      for(const [z,sign] of [[f,-1],[b,1]]) {
        if(inside(u,z+.015*sign,rooms)||inside(u,z+.015*sign,omissions)) continue
        insideBox(plaster,u,z,y+1.42,w+.02,2.84,.12)
        insideBox(walnut,u,z,y+.43,w+.02,.86,.153)
        insideBox(panel,u,z,y+.881,w+.02,.061,.171)
      }
    }
    for(let u=182.6;u<253;u+=3.33) for(let v=64.62;v<141;v+=3.2){
      if(!inside(u,v,rooms))continue
      insideBox(strip,u,v,y+2.833,.43,.018,.37)
    }
  }
  const stairMouth: RouteRect = [businessStair.left,businessStair.start-.03,businessStair.right,businessStair.end+.03]
  const outboundMouth: RouteRect = [businessExit.left,businessExit.start,businessExit.right,businessBridgeDoor.front]
  const fifthMouth:RouteRect=[fifthStair.left,fifthStair.start-.03,fifthStair.right,fifthStair.end+.03]
  const linkMouth:RouteRect=[262.6,96,263,99]
  buildRooms([...businessUpperRooms,hyundaiLink],businessY.upper,[businessCabRoom,stairMouth,fifthMouth,linkMouth,[189.35,66.91,191.7,67.1]])
  const hallMouth:RouteRect=[hallStairs.left,hallStairs.front-.03,hallStairs.right,hallStairs.front+.03]
  buildRooms(hallLandings[1],businessY.startup,[hallMouth])
  buildRooms([...businessLowerRooms,hyundaiLink,...hallLandings[2]],businessY.lower,[stairMouth,outboundMouth,linkMouth,hallMouth])
  drawBusinessHall(interiorFixtures,insideBox,standard,(...a)=>sign(upper,...a),glass,strip,resources)
  buildRooms([...businessFifthRooms,hyundaiLink],businessY.fifth,[fifthMouth,linkMouth])
  const {left,right,start,end}=businessStair
  const center=(left+right)/2
  for(const flight of [businessStair,fifthStair]){
    const up=flight===fifthStair
    const {left,right,start,end}=flight
    const center=(left+right)/2
    const steps=up?22:20
    const run=(end-start)/steps
    const rise=(up?businessY.fifth:businessY.lower)-businessY.upper
    for(const u of [left+.14,right-.14]){
      const midY=businessY.upper+rise/2+.91
      interiorFixtures.box(rail,u,midY,-(start+end)/2,Math.hypot(end-start,rise),.055,.055,Math.PI/2,Math.atan2(rise,end-start))
      for(let k=0;k<5;k++){
        const t=(k+.5)/5
        insideBox(rail,u,start+t*(end-start),businessY.upper+t*rise+.88,.16,.047,.05)
      }
    }
    for(let i=0;i<steps;i++) {
      const v=start+run*(i+.5)
      const y=up ? businessY.upper+(businessY.fifth-businessY.upper)*(i+.5)/steps : businessStairHeight(v)
      insideBox(stone,center,v,y-.162,right-left,.32,run+.005)
      insideBox(walnut,center,v-run*.47,y+.003,right-left,.012,.036)
      for(const u of [left,right]) {
        insideBox(plaster,u,v,y+1.43,.16,3.0,run+.015)
      }
      insideBox(ceiling,center,v,y+2.91,right-left,.12,run+.02)
      if(i%6===0)insideBox(strip,center,v,y+2.835,.64,.023,.36)
    }
  }
  sign(upper,'6층 · 안영일홀 · 쿠쿠홀',190.525,66.78,businessY.upper+2.48,2.23,.34)
  const connector=businessConnector
  const connectorU=(connector.left+connector.right)/2
  const connectorV=(connector.front+connector.back)/2
  sign(upper,'경영본관4층연결',connectorU,connector.front+.31,businessY.upper+2.49,1.86,.29)
  sign(upper,'LG-POSCO경영관 5층',connectorU,connector.back+2.1,businessY.upper+2.47,2.89,.37,Math.PI)
  for(const [i,y] of [businessY.lower,businessY.upper,businessY.fifth].entries()){
    sign(upper,'현대자동차경영관 '+(i+2)+'층',254.8,97.5,y+2.47,2.46,.35,-Math.PI/2)
    sign(upper,'경영본관 '+(i+3)+'층',262.69,97.5,y+2.47,2.46,.35,Math.PI/2)
    for(const u of [254,257,260])insideBox(strip,u,97.5,y+2.83,.28,.02,1.05)
    for(const v of [96.12,98.88]){
      insideBox(steel,262.56,v,y+1.31,.12,2.62,.08)
      insideBox(steel,254.8,v,y+2.65,.04,.4,.04)
    }
    insideBox(steel,262.56,97.5,y+2.69,.13,.33,2.86)
    for(let col=0;col<10;col++)for(let row=0;row<4;row++){
      insideBox(polishedTiles[(col+row*3)%5],254.97+.72*col,96.45+.7*row,y+.002,.714,.012,.694)
    }
  }
  sign(upper,'5층  ·  현대자동차경영관 4층',243.75,start-.65,businessY.upper+2.44,2.92,.35)
  sign(upper,'4층  ·  LG-POSCO경영관',243.75,end+.73,businessY.fifth+2.44,2.78,.35,Math.PI)
  sign(upper,'중앙도서관  ·  구름다리  →',251.47,97.5,businessY.lower+1.87,2.51,.38,Math.PI/2)
  sign(upper,'4층 계단  →',246.12,97.5,businessY.fifth+1.87,2.26,.38,Math.PI/2)
  sign(upper,'현대자동차경영관 2층  →',248.5,113.6,businessY.lower+2.46,3,.35,Math.PI)
  sign(upper,'3층  ·  중앙도서관',center,start-.65,businessY.upper+2.44,2.58,.34)
  sign(upper,'4층  ·  LG-POSCO경영관',center,end+.73,businessY.lower+2.44,2.78,.35,Math.PI)
  const connectorWidth=connector.right-connector.left
  for(const u of [connectorU-.62,connectorU+.62])
    insideBox(steel,u,connector.front+.31,businessY.upper+2.72,.012,.33,.015)
  const connectorDepth=connector.back-connector.front
  insideBox(grout,connectorU,connectorV,businessY.upper+.002,connectorWidth,.012,connectorDepth)
  const columns=8, rows=10
  const tileWidth=connectorWidth/columns, tileDepth=connectorDepth/rows
  for (let row=0;row<rows;row++) for (let col=0;col<columns;col++) {
    const u=connector.left+(col+.5)*tileWidth
    const v=connector.front+(row+.5)*tileDepth
    insideBox(polishedTiles[(col*7+row*13+row*col)%polishedTiles.length],
      u,v,businessY.upper+.009,tileWidth-.008,.009,tileDepth-.008)
  }
  const downlightGeometry=new CylinderGeometry(.10,.10,.025,20)
  resources.push(downlightGeometry)
  for(let v=connector.front+.55;v<connector.back;v+=1.03) {
    for(const [u,direction] of [[241.65,1],[246.65,-1]]) {
      insideBox(panel,u+direction*.118,v,businessY.upper+.40,.026,.63,.83)
      insideBox(walnut,u+direction*.078,v,businessY.upper+2.45,.063,.19,1.04)
    }
    for(const u of [connectorU-1.16,connectorU+1.16]) {
      const downlight=new Mesh(downlightGeometry,strip)
      downlight.position.set(u,businessY.upper+2.823,-v)
      upper.add(downlight)
    }
  }
  for (const u of [connector.left+.54,connector.right-.54]) {
    box(interiorFixtures,steel,u,connector.back-.26,businessY.upper+1.31,.066,2.62,.08)
    interiorFixtures.box(glass,u,businessY.upper+1.29,-(connector.back-.64),.069,2.51,.74,.14)
  }
  insideBox(steel,connectorU,connector.back-.26,businessY.upper+2.59,connectorWidth-1.05,.062,.079)
  insideBox(exitGreen,connectorU,connector.back-.28,businessY.upper+2.69,.29,.10,.071)
  // Exterior bridge volumes share the same coordinates as the interior passages.
  const w=connector.right-connector.left,len=connector.back-connector.front+.56
  for(const u of [connector.left,connector.right])box(exteriorFixtures,stone,u,connectorV,businessY.upper+1.32,.24,3.06,len)
  for(const y of [businessY.upper-.18,businessY.upper+2.97])
    box(exteriorFixtures,stone,connectorU,connectorV,y,w+.23,.34,len)
  const exit=businessExit
  const deckU=(exit.left+exit.right)/2,deckV=(exit.start+exit.end)/2,depth=exit.end-exit.start
  const deck=(m:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number)=>
    box(exteriorFixtures,m,u,v,businessY.lower+y,w,h,d)
  const edgeCap=standard('#545453',.52,.19),parapet=standard('#898881',.78)
  const tile=standard('#ada093',.53),edging=standard('#8a6b62')
  const span=exit.right-exit.left
  deck(asphalt,deckU,deckV,-.19,span+.23,.34,depth)
  for(const side of [exit.left,exit.right]) {
    deck(parapet,side,deckV,.51,.165,1.07,depth)
    deck(edgeCap,side,deckV,1.055,.221,.065,depth+.022)
    deck(edgeCap,side,deckV,.074,.177,.14,depth)
  }
  const rowsOnDeck=38,runOnDeck=depth/rowsOnDeck
  for(let i=0;i<rowsOnDeck;i++) {
    const v=exit.start+(i+.5)*runOnDeck
    for(let j=-2;j<=2;j++)
      deck(Math.abs(j)===2?edging:tile,deckU+j*.50,v,-.012,.493,.024,runOnDeck-.008)
  }
  // The 3F corridor is rendered in a separate scene. Continue its entrance
  // through the masonry opening so the view from the road has real depth.
  const {front,head,half}=businessBridgeDoor
  const recess=front-exit.start
  deck(ceiling,deckU,front-recess/2,head+.11,span+.22,.22,recess+.25)
  for(const side of [-1,1]) {
    const u=deckU+side*span/2
    deck(plaster,u,front-recess/2,1.28,.145,head,recess)
    deck(walnut,u-side*.08,front-recess/2,.43,.05,.86,recess)
    for(const offset of [half,span/2-.055]) deck(steel,deckU+side*offset,front,head/2,.06,head,.09)
    deck(glass,deckU+side*(span/2+half)/2,front,head/2,span/2-half-.04,head-.07,.035)
  }
  deck(steel,deckU,front,head,span,.09,.10)
  deck(exitGreen,deckU,front+.04,head+.10,.48,.14,.09)
  deck(strip,deckU,front-.65,head-.03,.53,.04,.32)

  for(const [u,v,y,power] of [[247.2,112.2,businessY.ground+2.66,7],[239.5,99,businessY.startup+2.4,14],[244.2,76.5,businessY.upper+2.57,16],[248.3,134.5,businessY.lower+2.49,12]]) {
    const lamp=new PointLight('#fff0d8',power,9)
    lamp.position.set(u,y,-v)
    upper.add(lamp)
  }
  interiorFixtures.attach(upper)
  cabFixtures.attach(cab)
  exteriorFixtures.attach(exterior)
  return {
    interior,elevator,
    setCabAltitude(y:number) {
      const progress=(y-businessY.transfer)/(businessY.upper-businessY.transfer)
      const direction=progress>0 && progress<1 ? Math.sign(y-cab.position.y) : 0
      travellingDisplay(Math.round(1+progress*4),direction)
      cab.position.y=y
    },
    dispose() {for(const resource of resources)resource.dispose()},
  }
}

function campusGroup() {
  const group = new Group()
  const [x,z] = campusWorld(0,0)
  group.position.set(x,0,z)
  group.rotation.y=campusYaw
  return group
}
