import {
  BoxGeometry, BufferGeometry, CanvasTexture, CapsuleGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry,
  Float32BufferAttribute, Group, MathUtils,
  Mesh, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, Shape, SphereGeometry, Sprite, SpriteMaterial,
  SRGBColorSpace, Vector3,
} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import type {Geography} from './geo'
import {naksBungeoppang} from './naks-station-layout'

const axisX=new Vector3(1,0,0)
const axisY=new Vector3(0,1,0)
const cycle=9.8
type StallMaterial=MeshStandardMaterial|MeshLambertMaterial

function cartSign(kind:'front'|'rack'|'hanging') {
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=kind==='hanging' ? 570 : 350
  const ctx=canvas.getContext('2d')!
  const w=canvas.width,h=canvas.height
  const ground=ctx.createLinearGradient(30,0,w,h)
  ground.addColorStop(0,kind==='front' ? '#bd671b' : '#eee655')
  ground.addColorStop(.52,kind==='front' ? '#dc901e' : '#e1ce3b')
  ground.addColorStop(1,kind==='front' ? '#f3b22c' : '#bfa428')
  ctx.fillStyle=ground
  ctx.fillRect(0,0,w,h)
  for(let i=0;i<18;i++){
    ctx.fillStyle=i%2===0?'#fff1b015':'#56301d0d'
    ctx.fillRect(0,i*h/18,w,h/36)
  }
  ctx.lineJoin='round'
  const line=(words:readonly [string,string][],x:number,y:number,size:number,maxWidth:number) => {
    ctx.font=`900 ${size}px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`
    const width=words.reduce((sum,[word])=>sum+ctx.measureText(word).width,0)
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(Math.min(1,maxWidth/width),1)
    ctx.textBaseline='middle'
    ctx.strokeStyle='#fff3ce'
    ctx.lineWidth=size*.110
    let cursor=0
    for(const [word,color] of words){
      ctx.strokeText(word,cursor,0)
      ctx.fillStyle=color
      ctx.fillText(word,cursor,0)
      cursor+=ctx.measureText(word).width
    }
    ctx.restore()
  }
  const fish=(x:number,y:number,scale:number,tilt:number)=>{
    ctx.save()
    ctx.translate(x,y)
    ctx.rotate(tilt)
    ctx.scale(scale,scale)
    ctx.beginPath()
    ctx.moveTo(-69,3)
    ctx.bezierCurveTo(-62,-38,13,-38,42,-14)
    ctx.lineTo(72,-34)
    ctx.quadraticCurveTo(65,0,76,29)
    ctx.lineTo(41,15)
    ctx.bezierCurveTo(6,40,-62,33,-69,3)
    ctx.fillStyle='#eeb657'
    ctx.fill()
    ctx.strokeStyle='#8e551e'
    ctx.lineWidth=4
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(-47,-4,4,0,Math.PI*2)
    ctx.fillStyle='#593616'
    ctx.fill()
    for(const [u,v] of [[-16,-12],[-10,10],[6,0],[22,-12],[26,11]]){
      ctx.beginPath()
      ctx.arc(u,v,7,-Math.PI*.5,Math.PI*.5)
      ctx.stroke()
    }
    ctx.restore()
  }
  if(kind==='front'){
    line([['맛의 명가','#fff1cf']],38,54,53,267)
    line([['토종','#212e40'],['찹','#b13129'],['붕어빵','#113777']],47,153,137,941)
    fish(151,270,.95,-.40)
    fish(278,281,.74,.28)
    line([['3마리 1,000원','#a2372c']],390,283,66,575)
  }else if(kind==='rack'){
    line([['붕어빵은','#633f1c']],285,55,65,450)
    line([['착한','#12356b'],['붕어','#a52d32']],118,169,140,795)
    line([['3마리 1,000원','#593522']],287,276,51,510)
  }else{
    line([['토종','#2b2a22'],['찹','#b33927'],['붕어빵','#172f59']],47,178,162,930)
    fish(189,384,1.44,-.48)
    line([['3마리 1,000원','#b43728']],341,389,94,620)
  }
  const tex=new CanvasTexture(canvas)
  tex.colorSpace=SRGBColorSpace
  tex.anisotropy=4
  return tex
}

function vinylMap() {
  const canvas=document.createElement('canvas')
  canvas.width=512
  canvas.height=512
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='rgba(231,224,212,.048)'
  ctx.fillRect(0,0,512,512)
  for(let i=0;i<19;i++){
    const x=9+i*27.3, kink=Math.sin(i*12.31)*16, w=3+(i%5)*2
    const shine=ctx.createLinearGradient(x-w,0,x+w,0)
    shine.addColorStop(0,'#f7eee000')
    shine.addColorStop(.39,i%3===0?'#f7eee068':'#f7eee032')
    shine.addColorStop(.63,'#52453933')
    shine.addColorStop(1,'#52453900')
    ctx.fillStyle=shine
    ctx.beginPath()
    ctx.moveTo(x-w,0)
    ctx.bezierCurveTo(x+kink-w,160,x-kink-w,340,x+w*.20,512)
    ctx.lineTo(x+w,512)
    ctx.bezierCurveTo(x-kink+w,340,x+kink+w,160,x+w,0)
    ctx.closePath()
    ctx.fill()
  }
  ctx.fillStyle='#e9ddd04a'
  ctx.fillRect(0,0,4,512)
  ctx.fillRect(508,0,4,512)
  const tex=new CanvasTexture(canvas)
  tex.colorSpace=SRGBColorSpace
  return tex
}

function steamMap() {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=64
  const ctx=canvas.getContext('2d')!
  for(const [x,y,r,opacity] of [[33,33,26,.28],[22,39,14,.21],[35,21,14,.19],[46,35,12,.14]]) {
    const fade=ctx.createRadialGradient(x,y,1,x,y,r)
    fade.addColorStop(0,'rgba(255,255,255,'+opacity+')')
    fade.addColorStop(1,'rgba(255,255,255,0)')
    ctx.fillStyle=fade
    ctx.fillRect(0,0,64,64)
  }
  return new CanvasTexture(canvas)
}

function fishShape() {
  const fish=new Shape()
  fish.moveTo(-.066,0)
  fish.bezierCurveTo(-.069,.035,-.015,.047,.032,.014)
  fish.quadraticCurveTo(.049,.022,.067,.035)
  fish.quadraticCurveTo(.061,0,.070,-.031)
  fish.quadraticCurveTo(.044,-.021,.031,-.011)
  fish.bezierCurveTo(-.012,-.043,-.062,-.034,-.066,0)
  return fish
}

export function createNaksBungeoppang(geo:Geography,world:Group) {
  const {x,z,angle,halfWidth,halfDepth,posts,vendor}=naksBungeoppang
  const root=new Group()
  root.name='낙성대역 5번 출구 · 토종찹붕어빵'
  root.position.set(x,geo.meshHeight(x,z)+.096,z)
  root.rotation.y=angle
  world.add(root)
  const materials=new Set<StallMaterial>()
  const material=(color:string,roughness=.79,metalness=0) => {
    const m=new MeshStandardMaterial({color,roughness,metalness})
    materials.add(m)
    return m
  }
  const steel=material('#8e9691',.26,.66), dull=material('#616965',.44,.48)
  const iron=material('#343331',.52,.41), cavity=material('#212121',.72,.19)
  const orange=material('#994a21',.68,.14), black=material('#302923')
  const rubber=material('#202025'), kettleMetal=material('#a39571',.40,.48)
  const cloth=material('#8b4d4a'), paper=material('#e6e0cd')
  const labels=(['front','rack','hanging'] as const).map(cartSign)
  const signs=labels.map(map=>{
    const face=material('#fff',.8)
    face.map=map
    face.emissive.set('#6b4614')
    face.emissiveIntensity=.075
    return face
  })
  const plume=steamMap()
  const plasticMap=vinylMap()
  const vinyl=material('#f7ece0',.33)
  vinyl.map=plasticMap
  vinyl.side=DoubleSide
  vinyl.transparent=true
  vinyl.depthWrite=false

  const batches=new Map<Group,Map<StallMaterial,BufferGeometry[]>>()
  function part(group:Group,paint:StallMaterial,geometry:BufferGeometry,x:number,y:number,z:number,turn=0) {
    geometry.rotateY(turn)
    geometry.translate(x,y,z)
    if(geometry.index) {
      const original=geometry
      geometry=original.toNonIndexed()
      original.dispose()
    }
    let byMaterial=batches.get(group)
    if(!byMaterial) batches.set(group,byMaterial=new Map())
    let pieces=byMaterial.get(paint)
    if(!pieces) byMaterial.set(paint,pieces=[])
    pieces.push(geometry)
  }
  const box=(group:Group,paint:MeshStandardMaterial,w:number,h:number,d:number,x:number,y:number,z:number,turn=0)=>
    part(group,paint,new BoxGeometry(w,h,d),x,y,z,turn)
  const ellipsoid=(group:Group,paint:MeshStandardMaterial,w:number,h:number,d:number,x:number,y:number,z:number,turn=0)=>
    part(group,paint,new SphereGeometry(1,18,12).scale(w,h,d),x,y,z,turn)
  const cylinder=(group:Group,paint:MeshStandardMaterial,top:number,bottom:number,h:number,x:number,y:number,z:number)=>
    part(group,paint,new CylinderGeometry(top,bottom,h,20),x,y,z)
  const joint=(parent:Group,x:number,y:number,z:number)=>{
    const group=new Group()
    group.position.set(x,y,z)
    parent.add(group)
    return group
  }
  function beam(paint:MeshStandardMaterial,radius:number,from:Vector3,to:Vector3) {
    const axis=to.clone().sub(from)
    const shaft=new CylinderGeometry(radius,radius,axis.length(),8)
    shaft.applyQuaternion(new Quaternion().setFromUnitVectors(axisY,axis.normalize()))
    const center=from.clone().lerp(to,.5)
    part(root,paint,shaft,center.x,center.y,center.z)
  }
  function surface(paint:StallMaterial,points:Vector3[]) {
    const face=new BufferGeometry()
    face.setAttribute('position',new Float32BufferAttribute(points.flatMap(point=>point.toArray()),3))
    face.computeVertexNormals()
    part(root,paint,face,0,0,0)
  }
  const v=(x:number,y:number,z:number)=>new Vector3(x,y,z)

  const body=material('#d89b23',.73)
  const tarpBlue=material('#17476b',.89)
  box(root,body,halfWidth*2-.06,.685,halfDepth*2-.04,0,.527,0)
  box(root,dull,1.95,.048,.81,0,.893,0)
  box(root,steel,1.958,.022,.812,0,.928,0)
  box(root,dull,1.942,.045,.803,0,.203,0)
  part(root,signs[0],new PlaneGeometry(1.876,.594),0,.531,.397)
  for(const side of [-1,1]){
    const sideX=side*.965
    for(let i=0;i<5;i++){
      const z=-.315+i*.1575,fold=.008*Math.sin(i*1.9)
      const stripe=new PlaneGeometry(.16,.63,1,2).rotateY(side*Math.PI*.5)
      const points=stripe.attributes.position
      for(let j=0;j<points.count;j++) points.setX(j,fold+side*.012*(points.getY(j)-.15)**2)
      stripe.computeVertexNormals()
      part(root,i%2===0?tarpBlue:body,stripe,sideX,.525,z)
    }
  }
  const rackY=1.164
  box(root,black,.827,.025,.513,-.486,rackY-.013,.112)
  box(root,body,.878,.21,.023,-.49,1.059,.389)
  part(root,signs[1],new PlaneGeometry(.841,.201),-.49,1.061,.402)
  for(const x of [-.84,.84]) {
    for(const z of [-.312,.312]) {
      box(root,steel,.055,.133,.055,x,.126,z)
      part(root,rubber,new CylinderGeometry(.071,.071,.041,16).rotateZ(Math.PI*.5),x,.057,z)
    }
  }
  for(const x of [-.934,.934]){
    box(root,dull,.023,.688,.027,x,.536,.405)
    box(root,steel,.032,.031,.044,x,.872,.407)
  }

  const frame=material('#b3a697',.6,.22), frameDark=material('#716359',.78,.10)
  const roof=['#58131d','#641925','#50111b'].map(color=>{
    const fabric=new MeshLambertMaterial({color,side:DoubleSide})
    materials.add(fabric)
    return fabric
  })
  const binding=material('#5c1621',.91), underside=material('#723229',.94)
  for(const mat of [body,tarpBlue]) mat.side=DoubleSide
  const edge=[
    [-1.61,-.95],[-.93,-1.49],[.93,-1.49],[1.61,-.95],
    [1.61,.74],[.96,1.30],[-.96,1.30],[-1.61,.74],
  ]
  const rim=edge.map(([u,z],i)=>v(u,2.035+(i%3)*.023,z-.225))
  const crown=v(.035,2.626,-.397)
  for(const [i,a] of rim.entries()){
    const b=rim[(i+1)%rim.length]
    const m=a.clone().lerp(b,.5)
    m.y-=.031
    const clothMid=crown.clone().lerp(m,.56).add(v(0,.054,0))
    const nearA=crown.clone().lerp(a,.56),nearB=crown.clone().lerp(b,.56)
    surface(roof[i%roof.length],[crown,nearB,clothMid,crown,clothMid,nearA,
      nearA,clothMid,a,clothMid,m,a,clothMid,nearB,b,clothMid,b,m])
    const lowerA=a.clone().add(v(0,-.054,0)),lowerB=b.clone().add(v(0,-.054,0))
    const lowerMid=m.clone().add(v(0,-.065,0))
    surface(roof[i%roof.length],[a,m,lowerA,m,lowerMid,lowerA,m,b,lowerMid,b,lowerB,lowerMid])
    beam(binding,.008,a,m)
    beam(binding,.008,m,b)
    beam(binding,.008,crown,a)
    beam(frame,.010,crown.clone().add(v(0,-.045,0)),a.clone().add(v(0,-.04,0)))
  }
  const cap=rim.map(point=>crown.clone().lerp(point,.30).add(v(0,.105,0)))
  const capPeak=v(.039,2.745,-.395)
  for(const [i,point] of cap.entries()){
    const next=cap[(i+1)%cap.length]
    surface(roof[(i+1)%roof.length],[capPeak,next,point])
    beam(frame,.006,point,point.clone().add(v(0,-.103,0)))
  }
  for(const [u,z] of posts){
    cylinder(root,frame,.019,.020,2.15,u,1.09,z)
    cylinder(root,frameDark,.031,.033,.061,u,.036,z)
    box(root,dull,.053,.082,.055,u,1.858,z)
    beam(frame,.013,v(u,2.14,z),v(u*.79,2.28,z*.93-.097))
  }
  for(const z of [posts[0][1],posts[2][1]]){
    beam(frame,.019,v(-.934,2.12,z),v(.934,2.12,z))
    beam(frameDark,.011,v(-.934,1.985,z),v(.934,1.985,z))
  }
  for(const u of [-.934,.934]) beam(frame,.018,v(u,2.12,-1.08),v(u,2.12,.365))
  beam(frame,.016,v(0,2.12,-.42),crown)
  const lamp=material('#e7d7ab',.62)
  lamp.emissive.set('#ffce80')
  lamp.emissiveIntensity=.7
  box(root,underside,.61,.029,.089,-.50,2.092,-.123)
  box(root,lamp,.55,.012,.037,-.50,2.073,-.123)

  function curtain(u1:number,z1:number,u2:number,z2:number,bottom:number,top:number){
    const geometry=new PlaneGeometry(1,1,12,6)
    const points=geometry.attributes.position
    for(let i=0;i<points.count;i++){
      const a=points.getX(i)+.5,b=points.getY(i)+.5
      const fold=(Math.sin(a*63)*.013+Math.sin(a*27.5+b*4)*.014)*(1-b*.65)
      points.setXYZ(i,MathUtils.lerp(u1,u2,a)+(z2-z1)*fold,
        MathUtils.lerp(bottom,top,b)+(Math.sin(a*24.9)*.018+Math.sin(a*6.3)*.017)*(1-b)**2,
        MathUtils.lerp(z1,z2,a)-(u2-u1)*fold)
    }
    geometry.computeVertexNormals()
    // Draw each transparent sheet separately so it sorts around the people and cart.
    root.add(new Mesh(geometry,vinyl))
  }
  for(const side of [-1,1]){
    curtain(side*.97,-1.087,side*.98,.395,.31,2.106)
    curtain(side*.98,.391,side*.70,.437,.48,2.106)
  }
  curtain(-.96,-1.083,-.27,-1.083,.42,2.114)
  curtain(.34,-1.083,.95,-1.083,.42,2.114)
  curtain(-.70,.434,.70,.434,1.867,2.098)
  const acrylic=material('#d5e1dc',.21)
  acrylic.transparent=true
  acrylic.opacity=.115
  acrylic.depthWrite=false
  acrylic.side=DoubleSide
  part(root,acrylic,new PlaneGeometry(.862,.21),-.486,1.275,.382)
  part(root,acrylic,new PlaneGeometry(.862,.434).rotateX(-1.503),-.486,1.353,.165)
  for(const x of [-.917,-.055]) {
    box(root,steel,.012,.277,.015,x,1.22,.376)
    beam(steel,.009,v(x,1.358,.383),v(x,1.329,-.048))
  }
  box(root,steel,.872,.016,.018,-.486,1.37,.382)
  box(root,steel,.875,.016,.018,-.486,1.173,.382)
  box(root,steel,.868,.014,.017,-.486,1.333,-.05)
  box(root,body,.58,.322,.013,-.29,1.84,.463)
  part(root,signs[2],new PlaneGeometry(.568,.309),-.29,1.84,.471)
  for(const x of [-.544,-.036]) beam(paper,.004,v(x,2.12,.367),v(x,1.999,.464))

  const pail=material('#87aa8b'), basin=material('#bba04a')
  cylinder(root,pail,.117,.094,.285,.742,.248,-.77)
  cylinder(root,paper,.120,.121,.016,.742,.394,-.77)
  cylinder(root,basin,.098,.064,.057,.771,.960,-.145)
  cylinder(root,paper,.077,.073,.144,.747,.983,-.454)
  for(const x of [-.39,-.31,-.23]) box(root,paper,.08,.141,.11,x,1.03,-.53,.04)
  for(let i=0;i<15;i++) box(root,steel,.786,.010,.011,-.486,rackY+.009,-.119+i*.032)
  for(const x of [-.892,-.079]) box(root,steel,.019,.031,.488,x,rackY+.013,.112)
  box(root,steel,.213,.045,.245,.891,.883,-.013)
  for(let i=0;i<4;i++) box(root,paper,.182,.008,.213,.891,.915+i*.007,-.009,i*.04-.04)
  box(root,dull,.17,.028,.24,-.978,.88,-.232)
  box(root,cloth,.141,.036,.184,-.980,.906,-.228,-.36)
  for(let i=0;i<5;i++) ellipsoid(root,cloth,.011,.013,.071,-1.032+i*.026,.926,-.224,i*.18)
  box(root,orange,.138,.03,.031,-.929,.991,-.126,-.20)

  const kettle=joint(root,.769,.939,-.263)
  ellipsoid(kettle,kettleMetal,.096,.075,.078,0,.083,0)
  cylinder(kettle,steel,.045,.047,.015,0,.149,0)
  ellipsoid(kettle,black,.016,.018,.016,0,.164,0)
  part(kettle,kettleMetal,new CylinderGeometry(.018,.027,.114,12).rotateZ(-.86),.107,.104,0)
  placeHandle(kettle,.069,.175,.04)

  function placeHandle(group:Group,r:number,y:number,z:number) {
    const grip=new Shape()
    grip.absarc(0,0,r,0,Math.PI,false)
    grip.absarc(0,0,r-.009,Math.PI,0,true)
    part(group,black,new ExtrudeGeometry(grip,{depth:.01,bevelEnabled:false,curveSegments:12}),0,y-.036,z)
  }
  const contour=fishShape()
  const fishBase=new ExtrudeGeometry(contour,{depth:.012,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.006,bevelThickness:.006,curveSegments:8})
  const shades=['#c58131','#dea447','#c89036','#e9ad55'].map(color=>material(color))
  const crust=material('#b07738')
  function pastry(group:Group,paint:MeshStandardMaterial,x:number,y:number,z:number,turn:number,scale=1) {
    part(group,paint,fishBase.clone().scale(scale,1,scale).rotateX(-Math.PI/2),x,y,z,turn)
    const stamp=(u:number,v:number,w:number,d:number)=>{
      part(group,crust,new SphereGeometry(1,7,3).scale(w*scale,.0026,d*scale),
        x+(Math.cos(turn)*u+Math.sin(turn)*v)*scale,y+.0155,z+(-Math.sin(turn)*u+Math.cos(turn)*v)*scale,turn)
    }
    stamp(-.040,-.009,.005,.006)
    for(const [u,v] of [[-.015,-.011],[-.011,.007],[.004,-.016],[.001,.004],[.016,-.004],[.050,-.009],[.053,.009]])
      stamp(u,v,.004,.007)
  }
  for(let i=0;i<14;i++) {
    const stacked=i>=12
    const column=i%4+(stacked ? 1 : 0),row=stacked ? 1 : Math.floor(i/4)
    pastry(root,shades[(i*3+row)%4],-.762+column*.167,rackY+(stacked ? .044 : .02),-.041+row*.132,
      (i%4-1.5)*.26+(stacked ? .72 : 0),.95+(i%3)*.059)
  }

  const hinge=joint(root,.342,.966,-.267)
  box(root,iron,.68,.041,.45,.342,.943,-.044)
  box(hinge,iron,.208,.041,.416,0,.035,.205)
  box(hinge,steel,.196,.01,.402,0,.056,.207)
  box(hinge,orange,.125,.036,.039,0,.072,-.111)
  for(const u of [-.051,.051]) box(hinge,iron,.024,.020,.176,u,.067,-.042)
  for(const u of [.126,.558]){
    box(root,iron,.204,.041,.416,u,1.001,-.062)
    box(root,dull,.194,.01,.402,u,1.022,-.060)
    box(root,iron,.054,.025,.102,u,1.014,-.302)
    box(root,orange,.087,.029,.046,u,1.012,-.360)
  }
  for(let i=0;i<3;i++) for(let j=0;j<2;j++){
    const x=(i-1)*.216, z=.107+j*.183
    part(root,cavity,fishBase.clone().scale(.98,.95,.33).rotateX(-Math.PI/2),.342+x,.959,z-.267,Math.PI*.5)
    if(i===1) part(hinge,cavity,fishBase.clone().scale(.98,.95,.29).rotateX(Math.PI/2),0,.014,z,Math.PI*.5)
  }
  const onIron=joint(root,.326,.979,-.065)
  pastry(onIron,shades[1],0,0,0,Math.PI*.45)

  const age=joint(root,vendor[0],0,vendor[1])
  const coat=material('#222832',.95), padding=material('#2d333d'), seam=material('#21232b')
  const apron=material('#232629'), trousers=material('#363137')
  const skin=material('#b58770'), warmSkin=material('#bc947b'), lids=material('#695147')
  const hair=material('#57504a'), shadowHair=material('#383635')
  const grey=material('#887d70'), gloves=material('#d2c6aa')
  for(const side of [-1,1]) {
    ellipsoid(age,trousers,.093,.386,.094,side*.088,.45,0)
    ellipsoid(age,rubber,.095,.06,.173,side*.095,.069,.040)
  }
  const torso=joint(age,0,.77,0)
  ellipsoid(torso,coat,.214,.327,.139,0,.242,.011)
  ellipsoid(torso,padding,.208,.155,.133,0,.423,.024)
  for(let row=0;row<5;row++) {
    const width=.199-Math.abs(row-2)*.010
    ellipsoid(torso,seam,width,.006,.125,0,.055+row*.077,.021)
  }
  part(torso,apron,new BoxGeometry(.305,.386,.033).rotateX(-.07),0,.155,.119)
  box(torso,seam,.311,.037,.045,0,.312,.135)
  cylinder(torso,skin,.053,.063,.113,0,.532,.059)
  const head=joint(torso,0,.665,.072)
  ellipsoid(head,skin,.080,.107,.082,0,0,.009)
  ellipsoid(head,warmSkin,.070,.052,.071,0,-.044,.027)
  for(const side of [-1,1]){
    ellipsoid(head,skin,.016,.025,.021,side*.077,-.004,.004)
    ellipsoid(head,warmSkin,.026,.023,.023,side*.042,-.021,.076)
    ellipsoid(head,lids,.015,.0045,.006,side*.031,.008,.089)
    ellipsoid(head,grey,.017,.0053,.006,side*.030,.020,.087)
  }
  ellipsoid(head,warmSkin,.017,.022,.027,0,-.011,.094)
  ellipsoid(head,lids,.023,.004,.011,0,-.045,.077)
  ellipsoid(head,shadowHair,.084,.075,.074,0,.044,-.014)
  for(let i=0;i<15;i++){
    const turn=i*Math.PI*2/15,back=Math.sin(turn)<-.05
    ellipsoid(head,i%5===0?grey:i%3===0?shadowHair:hair,.022,.024,.022,
      Math.cos(turn)*.066,back?.039:.073,Math.sin(turn)*.062-.009,turn)
  }
  for(let i=0;i<11;i++){
    const t=i*2.4,r=.017*Math.sqrt(i)
    ellipsoid(head,i%4===0?grey:hair,.028,.019,.032,Math.cos(t)*r,
      .120-r*.24,Math.sin(t)*r-.012,t)
  }

  function sleeve() {
    const upper=joint(root,0,0,0), forearm=joint(root,0,0,0), wrist=joint(root,0,0,0)
    part(upper,coat,new CapsuleGeometry(.064,.139,6,12),0,0,0)
    part(forearm,coat,new CapsuleGeometry(.052,.156,5,12),0,0,0)
    cylinder(forearm,seam,.049,.048,.041,0,-.098,0)
    ellipsoid(wrist,gloves,.040,.029,.057,0,0,0)
    ellipsoid(wrist,gloves,.016,.021,.029,.028,-.001,.023)
    return {upper,forearm,wrist}
  }
  const left=sleeve(),right=sleeve()
  const tongs=joint(right.wrist,0,.008,.049)
  for(const side of [-1,1]){
    box(tongs,steel,.014,.013,.17,side*.012,0,.063,side*.096)
    ellipsoid(tongs,dull,.010,.008,.028,side*.021,0,.144)
  }
  const served=joint(tongs,0,-.012,.143)
  pastry(served,shades[0],0,0,0,Math.PI*.34)
  fishBase.dispose()

  const contact=material('#191716')
  contact.map=plume
  contact.transparent=true
  contact.depthWrite=false
  contact.opacity=.72
  const c=Math.cos(angle),s=Math.sin(angle)
  const canopyShade=contact.clone()
  canopyShade.opacity=.34
  materials.add(canopyShade)
  for(const [paint,width,depth,offset,lift] of [
    [canopyShade,3.66,3.14,-.23,.103],[contact,2.53,1.55,-.15,.104],
  ] as const){
    const shade=new PlaneGeometry(width,depth,6,4).rotateX(-Math.PI*.5).translate(0,0,offset)
    const corners=shade.attributes.position
    for(let i=0;i<corners.count;i++) {
      const u=corners.getX(i),v=corners.getZ(i)
      corners.setY(i,geo.meshHeight(x+c*u+s*v,z-s*u+c*v)+lift-root.position.y)
    }
    part(root,paint,shade,0,0,0)
  }
  for(const [group,byMaterial] of batches) {
    for(const [material,pieces] of byMaterial) {
      const geometry=mergeGeometries(pieces)!
      for(const piece of pieces) piece.dispose()
      group.add(new Mesh(geometry,material))
    }
  }
  const vapour=Array.from({length:6},()=>{
    const material=new SpriteMaterial({map:plume,color:'#e9dfcc',opacity:0,depthWrite:false,fog:true})
    const sprite=new Sprite(material)
    root.add(sprite)
    return sprite
  })

  const elbow=new Vector3(), delta=new Vector3(), bend=new Vector3(), shaft=new Vector3()
  const rotation=new Quaternion()
  function arm(limb:ReturnType<typeof sleeve>,shoulder:Vector3,target:Vector3,side:number) {
    delta.copy(target).sub(shoulder)
    const distance=Math.min(delta.length(),.467)
    delta.normalize()
    target.copy(shoulder).addScaledVector(delta,distance)
    bend.set(side*.65,-1,-.16).addScaledVector(delta,-bend.dot(delta)).normalize()
    elbow.copy(shoulder).lerp(target,.5).addScaledVector(bend,Math.sqrt(.235**2-(distance*.5)**2))
    for(const [mesh,a,b] of [[limb.upper,elbow,shoulder],[limb.forearm,target,elbow]] as const) {
      mesh.position.copy(a).lerp(b,.5)
      mesh.quaternion.setFromUnitVectors(axisY,shaft.copy(b).sub(a).normalize())
    }
    limb.wrist.position.copy(target)
  }
  const shoulderLeft=new Vector3(), shoulderRight=new Vector3(), grip=new Vector3(), pinch=new Vector3()
  const ease=(a:number,b:number,t:number)=>MathUtils.smoothstep(t,a,b)
  let detail: 'hidden' | 'static' | 'animated' = 'hidden'
  let fish: 'grill' | 'tongs' | 'rack' = 'grill'
  function advance(time:number,px:number,pz:number) {
    const distanceSq=(px-x)**2+(pz-z)**2
    detail = distanceSq>=118**2 ? 'hidden' : distanceSq>42**2 ? 'static' : 'animated'
    root.visible=detail !== 'hidden'
    if(detail !== 'animated') return
    const t=time%cycle
    fish = t<3.87 || t>7.4 ? 'grill' : t<5.34 ? 'tongs' : 'rack'
    const open=ease(1.05,2.10,t)*(1-ease(6.23,7.20,t))
    const take=ease(2.2,3.4,t)*(1-ease(4.1,5.1,t))
    const set=ease(4.04,5.19,t)*(1-ease(5.40,6.39,t))
    hinge.rotation.x=-open*.99
    onIron.visible=fish === 'grill'
    served.visible=fish === 'tongs'
    torso.rotation.z=.30*set
    head.rotation.x=.18+Math.sin(time*.82)*.022+.11*take
    head.rotation.y=.14*(set-take)
    const sway=.134*set
    shoulderLeft.set(.209-sway,1.218-.05*set,-.626)
    shoulderRight.set(.551-sway,1.218+.05*set,-.626)
    rotation.setFromAxisAngle(axisX,hinge.rotation.x)
    grip.set(0,.083,-.111).applyQuaternion(rotation).add(hinge.position)
    const reach=ease(.42,1.14,t)*(1-ease(7.24,8.05,t))
    grip.lerp(shaft.set(.231,1.00,-.435),1-reach)
    arm(left,shoulderLeft,grip,-1)
    pinch.set(.558-.174*take-.493*set,1.022-.037*take+.193*set,-.433+.126*take+.090*set)
    arm(right,shoulderRight,pinch,1)
    right.wrist.quaternion.setFromAxisAngle(axisY,-.13-take*.12-set*1.33)
    tongs.rotation.x=.18+.15*take-.16*set
    for(const [i,p] of vapour.entries()) {
      const life=(time*.78+i*.174)%1
      p.position.set(.26+Math.sin(i*2.7+time*.8)*.093-life*.14,1.028+life*.69,-.083+(i%3-1)*.11)
      p.scale.setScalar(.095+life*.34)
      p.material.opacity=Math.sin(life*Math.PI)*(.12+open*.33)
    }
  }
  advance(0,x,z)

  return {advance,snapshot:()=>({detail,fish}),dispose() {
    for(const label of labels) label.dispose()
    plasticMap.dispose()
    plume.dispose()
    for(const material of materials) material.dispose()
    for(const sprite of vapour) sprite.material.dispose()
    // The world owns the baked meshes and releases their geometry on region changes.
  }}
}
