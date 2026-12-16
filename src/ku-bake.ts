import {PaintedTexture} from './ku-artwork'
import {
  CanvasTexture, CylinderGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry,
  RepeatWrapping, SphereGeometry, SRGBColorSpace, type Group,
} from 'three'
import {
  bakeColdCase, bakeColumns, bakeDesks, bakeDisplay, bakeDivider, bakeDoor, bakePier, bakeRegister,
  bakePlacement, bakeShop, bakeSideDoor, bakeTables, campusB1, campusCeiling, plazaModelPoint,
} from './ku-campus-layout'
import type { MetroFixtures } from './metro-fixtures'

export function addCampusBake(campus:Group, fixtures:MetroFixtures) {
  const resources: {dispose():void}[]=[]
  const {left,right,front,back}=bakeShop
  const width=right-left
  const middle=(left+right)/2
  const interior=(front+back)/2
  const standard=(color:string,roughness=.59,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness})
    resources.push(material)
    return material
  }
  const frame=standard('#172323',.37,.26), yellow=standard('#d7a71c',.39)
  const roomMaterial=(color:string,roughness=.6)=>{
    const material=standard(color,roughness)
    // The sunken court sees daylight, while the solid plaza slab shades the room.
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.28;
        reflectedLight.directSpecular *= 0.36;
      `)
    }
    return material
  }
  const walls=roomMaterial('#d6cfbb',.71), soffit=roomMaterial('#63584c',.78)
  const oak=roomMaterial('#91603e'), padded=roomMaterial('#615a4f')
  const top=roomMaterial('#ddd1bf',.39), tray=roomMaterial('#28201a')
  const glass=standard('#416661',.18,.08)
  glass.transparent=true
  glass.opacity=.38
  glass.depthWrite=false
  const stone=standard('#aaa296',.73)
  const mortar=standard('#8e867a',.82)
  const lighting=new MeshBasicMaterial({color:'#fff6e0'})
  resources.push(lighting)
  const box=(material:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number)=>{
    fixtures.box(material,u,campusB1+y,-v,w,h,d)
  }
  function graphic(u:number,v:number,y:number,w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(768,Math.round(768*h/w),(ctx,sheet)=>{
      ctx.scale(sheet.width/w,sheet.height/h)
      paint(ctx)
    })
    map.colorSpace=SRGBColorSpace
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.28,toneMapped:false})
    const geometry=new PlaneGeometry(w,h)
    const mesh=new Mesh(geometry,material)
    mesh.position.set(u,campusB1+y,-v)
    campus.add(mesh)
    resources.push(map,material,geometry)
  }

  // Trim and weathered granite on the exposed courtyard wall.
  const grain=document.createElement('canvas')
  grain.width=256
  grain.height=96
  const paint=grain.getContext('2d')!
  const pixels=paint.createImageData(256,96)
  for(let y=0;y<96;y++) for(let x=0;x<256;x++){
    const i=(y*256+x)*4
    const grain=(Math.imul((x+124)^(y*197),374761393)>>>23)%51-25
    const p=184+grain+9*Math.sin(x*.082+y*.39)+16*Math.sin(x*.044+y*.076)
    pixels.data[i]=p+4
    pixels.data[i+1]=p+1
    pixels.data[i+2]=p-5
    pixels.data[i+3]=255
  }
  paint.putImageData(pixels,0,0)
  const stoneTexture=new CanvasTexture(grain)
  stoneTexture.colorSpace=SRGBColorSpace
  stoneTexture.wrapS=stoneTexture.wrapT=RepeatWrapping
  stoneTexture.anisotropy=4
  stone.map=stoneTexture
  stone.bumpMap=stoneTexture
  stone.bumpScale=.042
  resources.push(stoneTexture)

  const retaining=(length:number,levels:number,course:(i:number,y:number,size:number)=>void)=>{
    for(let row=0;row<levels;row++) {
      const start=row%2===0?0:-.39
      for(let at=start;at<length;at+=.78) {
        const a=Math.max(0,at), b=Math.min(length,at+.78)
        course((a+b)/2,row*.244,b-a-.012)
      }
    }
  }
  box(mortar,middle,front-.12,3.42,width,.32,.59)
  retaining(width,4,(offset,y,w)=>box(stone,left+offset,front-.17,3.49+y,w,.231,.62))
  for(const y of [4.52,4.83]) box(stone,middle,front-.19,y,width,.10,.42)
  for(const u of [left+.19,bakePier.u,right-.17]) {
    for(let y=.12;y<3.39;y+=.244) box(stone,u,bakePier.v,y,.73,.234,.72)
  }
  const doorEdges=[bakeDoor.center-bakeDoor.halfWidth,bakeDoor.center+bakeDoor.halfWidth]
  const bays=[left,...doorEdges,bakePier.u-.33,bakePier.u+.33,-44.87,-43.11,-41.45,right]
  for(const [index,u] of bays.entries()){
    box(frame,u,front,1.64,.081,3.28,.115)
    if(index===0) continue
    const prev=bays[index-1], span=u-prev
    const center=(u+prev)/2
    if (u!==doorEdges[1]) {
      box(glass,center,front,1.6,span-.06,3.18,.03)
      for (const y of [.065,.58,1.19,1.84,2.47]) box(frame,center,front,y,span,.067,.084)
    } else {
      box(glass,center,front,2.935,span-.08,.61,.029)
      box(frame,center,front,2.62,span,.062,.084)
    }
  }
  box(frame,middle,front,3.24,width,.10,.16)
  for(const u of doorEdges) box(yellow,u,front,1.16,.081,2.32,.094)
  box(yellow,bakeDoor.center,front,2.34,bakeDoor.halfWidth*2,.105,.104)
  const leaf=doorEdges[0]+.05
  box(glass,leaf,front+ .57,1.15,.035,2.24,1.14)
  for(const y of [.049,2.25]) box(yellow,leaf,front+.57,y,.082,.084,1.14)
  box(yellow,leaf,front+1.12,1.15,.081,2.29,.068)
  box(frame,leaf+.087,front+.97,1.11,.11,.39,.039)
  box(frame,-43.05,front-.065,2.63,4.09,.454,.038)
  graphic(-43.05,front-.091,2.63,4.05,.54,ctx=>{
    ctx.font='900 .43px sans-serif'
    ctx.textBaseline='middle'
    ctx.fillStyle='#ffdd30'
    ctx.fillText('THE BAKE',.035,.284,2.97)
    ctx.fillStyle='#f3eae5'
    ctx.font='700 .174px sans-serif'
    ctx.fillText('BREAD&',3.04,.19)
    ctx.fillText('COFFEE',3.04,.39)
  })
  const posters=[
    ['#d1b489','CROOKIE','#794437'],['#eadbc8','Salty Butter','#ad6434'],
    ['#b17669','샌드위치','#d6ad64'],['#ecba6b','바닐라 라떼','#7d522f'],
    ['#7bb9dc','CREAM SODA','#84bd91'],['#df947b','FRUIT ADE','#ca7053'],
  ]
  posters.forEach(([background,title,shape],i)=>graphic(-45.15+i*.72,front-.081,1.17,.63,.86,ctx=>{
    ctx.fillStyle=background
    ctx.fillRect(0,0,.63,.86)
    ctx.font='800 .094px sans-serif'
    ctx.textAlign='center'
    ctx.fillStyle='#33241e'
    ctx.fillText(title,.316,.157,.55)
    ctx.fillStyle=shape
    ctx.beginPath()
    ctx.ellipse(.316,.492,.205,.24,-.2,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#f2dfb2'
    ctx.fillRect(.09,.775,.45,.023)
  }))

  box(walls,left,interior,1.66,.145,3.36,back-front)
  const [,sideEntry]=plazaModelPoint(...bakeSideDoor,bakePlacement)
  for(const [a,b] of [[front,sideEntry-.54],[sideEntry+.54,back]]) {
    box(walls,right,(a+b)/2,1.66,.145,3.36,b-a)
  }
  box(walls,right,sideEntry,2.96,.145,.76,1.08)
  box(walls,middle,back,1.66,width,3.36,.145)
  const woodFloor=roomMaterial('#73472b',.52)
  box(woodFloor,-48.04,(64.1+back)/2,.023,5.73,.039,back-64.1)
  const floorTiles=['#aca59b','#b2aa9e','#bdb3a5','#b7b1a8'].map(color=>roomMaterial(color,.41))
  for(let u=left+.29,i=0;u<right;u+=.59,i++){
    for(let v=front+.31,j=0;v<back;v+=.64,j++){
      if(u<-45.2 && v>64.1) continue
      box(floorTiles[(i*11+j*7)%floorTiles.length],u,v,.018,Math.min(.584,(right-u)*2),.026,Math.min(.634,(back-v)*2))
    }
  }
  box(oak,middle,back-.09,.46,width-.16,.92,.048)
  box(soffit,middle,back-.11,2.69,width-.19,.89,.068)
  box(lighting,middle,back-.17,2.24,width-.51,.025,.026)
  for(let u=left+.17,index=0;u<-45.2;u+=.34,index++) {
    for(let v=64.32+(index%2)*.28;v<back;v+=.60) {
      box(woodFloor,u,v,.052,.332,.019,Math.min(.588,(back-v)*2))
    }
  }
  box(soffit,-41.49,interior,campusCeiling-.10,2.37,.19,back-front)
  box(soffit,-48.07,65.91,campusCeiling-.12,5.58,.20,3.03)
  for(const u of [-42.81,-49.69]) box(lighting,u,interior,3.15,.047,.032,back-front-.35)
  for(const v of [front+.23,63.92]) box(lighting,-46.25,v,3.15,6.9,.032,.048)
  for(let v=58.5;v<back;v+=1.03) box(lighting,-41.13,v,3.143,.15,.024,.125)
  for(const {u,v,w,d} of bakeColumns) {
    box(walls,u,v,1.65,w,3.3,d)
    box(oak,u,v,.37,w+.013,.74,d+.013)
  }
  box(walls,bakeDivider.u,bakeDivider.v,.62,bakeDivider.w,1.24,bakeDivider.d)
  box(top,bakeDivider.u,bakeDivider.v,1.244,.19,.037,bakeDivider.d)
  box(padded,bakeDivider.u-.28,bakeDivider.v,.43,.47,.13,bakeDivider.d)

  const pastry=new SphereGeometry(1,10,7)
  const pendant=new CylinderGeometry(.09,.29,.15,14)
  resources.push(pastry,pendant)
  const baked=['#b87735','#b46b2e','#dfaa59','#9b562c','#d28b40'].map(color=>roomMaterial(color,.61))
  const breads=baked.map(()=>[] as [u:number,v:number,y:number,variant:number][])
  function bun(u:number,v:number,y:number,variant:number) {
    breads[variant%baked.length].push([u,v,y,variant])
  }
  const {u:displayU,v:displayV,w:displayW,d:displayD}=bakeDisplay
  box(oak,displayU,displayV,.42,displayW,.84,displayD)
  for(let v=displayV-displayD/2+.035;v<displayV+displayD/2;v+=.067)
    box(woodFloor,displayU-displayW/2-.008,v,.42,.018,.81,.025)
  for (const [shelf,y] of [.86,1.13,1.407].entries()) {
    const w=displayW-.20*shelf
    box(lighting,displayU,displayV,y,w,.037,displayD)
    for(let i=0;i<8;i++) {
      const v=displayV-displayD/2+.27+i*.515
      box(tray,displayU,v,y+.03,w-.14,.035,.46)
      box(top,displayU-w/2+.019,v,y+.015,.034,.091,.18)
      for(let row=0;row<3;row++) for(let col=0;col<3;col++)
        bun(displayU+(col-1)*.24,v+(row-1)*.129,y+.085,i+row+col+shelf)
    }
  }
  const breadTransform=new Object3D()
  for(const [i,batch] of breads.entries()) {
    const mesh=new InstancedMesh(pastry,baked[i],batch.length)
    batch.forEach(([u,v,y,variant],index)=>{
      breadTransform.scale.set(.084+variant%3*.014,.046,.101)
      breadTransform.rotation.y=variant*.73
      breadTransform.position.set(u,campusB1+y,-v)
      breadTransform.updateMatrix()
      mesh.setMatrixAt(index,breadTransform.matrix)
    })
    mesh.computeBoundingSphere()
    campus.add(mesh)
    resources.push(mesh)
  }
  for (const item of [bakeColdCase,bakeRegister]) {
    box(oak,item.u,item.v,.47,item.w,.94,item.d)
    box(top,item.u,item.v,.952,item.w+.025,.055,item.d+.02)
  }
  box(glass,bakeColdCase.u-.61,bakeColdCase.v,1.23,.025,.52,1.12)
  box(glass,bakeColdCase.u,bakeColdCase.v,1.5,1.22,.026,1.14)
  box(padded,bakeRegister.u,bakeRegister.v,1.18,.38,.42,.81)
  for(let i=0;i<3;i++) {
    box(frame,-40.43,62.11+i*.96,2.54,.15,.47,.87)
    box(i%2===0?glass:lighting,-40.513,62.11+i*.96,2.54,.025,.407,.82)
  }

  function chair(u:number,v:number,reversed=false) {
    box(oak,u,v,.445,.445,.058,.42)
    box(padded,u,v,.481,.402,.033,.378)
    box(oak,u,v+(reversed ? -.201 : .201),.667,.427,.352,.044)
    for(const dx of [-.169,.169]) for(const dv of [-.162,.162])
      box(woodFloor,u+dx,v+dv,.21,.035,.42,.035)
  }
  for(const {u,v,w,d} of bakeTables) {
    box(oak,u,v,.741,w,.055,d)
    box(frame,u,v,.37,.053,.73,.053)
    box(frame,u,v,.038,.35,.039,.27)
    chair(u,v+d/2+.27)
    chair(u,v-d/2-.27,true)
    if(w>1) {
      const lamp=new Mesh(pendant,lighting)
      lamp.position.set(u,campusB1+2.43,-v)
      campus.add(lamp)
      box(frame,u,v,2.815,.015,.66,.015)
    }
  }
  for(const {u,v,w,d} of bakeDesks) {
    box(oak,u,v,.732,w,.053,d)
    box(frame,u,v-.46,1.10,w,.73,.045)
    box(glass,u,v-.482,1.43,w-.06,.26,.021)
    for(const side of [-1,1]) box(frame,u+side*w/2,v,.61,.035,1.22,d)
    chair(u,v+.29)
  }
  return resources
}
