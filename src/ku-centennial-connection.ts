import {PaintedTexture} from './ku-artwork'
import {
  BoxGeometry, DynamicDrawUsage, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry,
  SRGBColorSpace, TextureLoader, type Texture,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1, campusInteriorHeight, centennialLoanKiosk, poscoEscalator, poscoLowerHall, poscoStairRail, poscoTread, poscoTreadPitch,
} from './ku-campus-layout'
import muralUrl from './assets/ku-centennial-tiger-mural.webp'

export function addCentennialConnection(group:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.64,metalness=0,emissiveIntensity=.07)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .22;
        reflectedLight.directSpecular *= .35;
        reflectedLight.indirectDiffuse *= .81;
      `)
    }
    assets.push(material)
    return material
  }
  const silver=finish('#b8babe',.36,.51), dark=finish('#26292c',.38,.17)
  const stone=finish('#c3b7a9',.39), paleStone=finish('#d5c8b7',.43)
  const ceiling=finish('#d4cbc0',.68), seam=finish('#806d60',.55), cherry=finish('#8b2a3c',.46)
  const walnut=finish('#825d3c',.48), blackRubber=finish('#22272a',.56,.11)
  const glass=finish('#739b9d',.21,.16)
  glass.transparent=true
  glass.depthWrite=false
  glass.opacity=.20
  const light=new MeshBasicMaterial({color:'#fff1d9',toneMapped:false})
  const cool=new MeshBasicMaterial({color:'#eff9ff',toneMapped:false})
  assets.push(light,cool)
  type Material=MeshStandardMaterial|MeshBasicMaterial
  const box=(mat:Material,u:number,h:number,v:number,w:number,y:number,d:number,roll=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,0,roll)
  function artwork(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function front(map:Texture,u:number,h:number,v:number,w:number,y:number) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.06,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.position.set(u,campusB1+h,-v)
    group.add(mesh)
    assets.push(material,geometry)
  }

  const [l,f,r,b]=poscoLowerHall
  const [uMid,vMid]=[(l+r)/2,(f+b)/2]
  const width=r-l, depth=b-f
  const floorMap=artwork(1536,704,ctx=>{
    const image=ctx.createImageData(1536,704)
    for(let y=0;y<704;y++) for(let x=0;x<1536;x++) {
      const stripe=x%194>176 && y>32 && y<672
      const noise=(Math.imul(x+y*1536,1664525)>>>29)*.39
      const texture=4*Math.sin(x*.043+y*.028)+3*Math.cos(y*.054-x*.015)
      const joint=x%49===0 || y%58===0
      const tone=(stripe?57:joint?109:164)+noise+texture
      image.data.set([tone+12,tone+3,tone-6,255],(y*1536+x)*4)
    }
    ctx.putImageData(image,0,0)
    for(const y of [255,441]) for(let x=76;x<1536;x+=194) {
      const glow=ctx.createRadialGradient(x,y,2,x,y,38)
      glow.addColorStop(0,'#f6ead943')
      glow.addColorStop(1,'#f6ead900')
      ctx.fillStyle=glow
      ctx.fillRect(x-38,y-38,76,76)
    }
  })
  const floorMaterial=finish('#c9bfb4',.25,.11,.016)
  floorMaterial.map=floorMap
  floorMaterial.bumpMap=floorMap
  floorMaterial.bumpScale=.003
  const floorGeometry=new PlaneGeometry(width,depth).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,floorMaterial)
  floor.position.set(uMid,campusB1+.015,-vMid)
  group.add(floor)
  assets.push(floorGeometry)
  for(const v of [f,b]) {
    box(paleStone,uMid,1.603,v,width,3.206,.197)
    box(silver,uMid,.067,v,width,.132,.219)
    for(const h of [.59,1.16,1.72,2.28,2.84]) box(seam,uMid,h,v,width,.007,.204)
    for(let u=l+1.63;u<r;u+=1.63) box(seam,u,1.61,v,.007,3.20,.207)
  }
  box(ceiling,uMid,3.244,vMid,width,.113,depth)
  for(const v of [vMid-1.42,vMid+1.42]) {
    for(let u=l+.87;u<r-.33;u+=1.62) {
      box(silver,u,3.180,v,.70,.044,.65)
      box(light,u,3.147,v,.624,.021,.579)
    }
  }
  for(let u=l+1.60;u<r;u+=1.63) {
    box(seam,u,3.189,vMid,.008,.007,depth)
    box(cool,u,3.160,vMid,.105,.038,.101)
  }
  const muralStart=l+.34, muralEnd=l+9.75
  const muralWidth=muralEnd-muralStart, muralMid=(muralStart+muralEnd)/2
  const mural=new TextureLoader().load(muralUrl)
  mural.colorSpace=SRGBColorSpace
  mural.anisotropy=4
  assets.push(mural)
  box(walnut,muralMid,1.57,b-.127,muralWidth+.14,2.805,.102)
  front(mural,muralMid,1.590,b-.182,muralWidth,2.61)
  const paneCount=8
  const paneWidth=muralWidth/paneCount
  for(let i=0;i<paneCount;i++) {
    const u=muralStart+(i+.5)*paneWidth
    box(glass,u,1.601,b-.221,paneWidth-.015,2.97,.022)
    box(silver,u-paneWidth/2,1.58,b-.232,.013,2.98,.032)
  }
  box(silver,muralEnd,1.58,b-.232,.013,2.98,.032)
  for(const h of [.086,3.073]) box(dark,muralMid,h,b-.236,muralWidth+.05,.073,.061)

  const {start,end,rise,stairs,escalator}=poscoEscalator
  const span=end-start
  const roll=Math.atan2(rise,span)
  const slant=Math.hypot(span,rise)
  for(const side of [-1,1]) {
    const v=escalator.center+side*escalator.railOffset
    box(silver,(start+end)/2,rise/2+.22,v,slant,.39,.142,roll)
    box(glass,(start+end)/2,rise/2+.55,v,slant,.32,.061,roll)
    box(blackRubber,(start+end)/2,rise/2+.771,v,slant,.071,.090,roll)
    for(const [u,h] of [[start-.192,0],[end+.193,rise]]) {
      box(silver,u,h+.205,v,.39,.41,.144)
      box(glass,u,h+.555,v,.39,.32,.061)
      box(blackRubber,u,h+.771,v,.39,.076,.096)
    }
  }
  const steps=21,tread=span/steps
  for(let i=0;i<steps;i++) {
    const u=start+(i+.5)*tread
    const h=campusInteriorHeight(u+tread/2)-campusB1
    box(stone,u,h-.065,stairs.center,tread+.003,.19,stairs.width)
    box(seam,u-tread/2+.014,h+.031,stairs.center,.025,.006,stairs.width-.059)
  }

  // A moving comb of rigid, horizontal treads. Clip the first and last
  // instances to the comb plates instead of wrapping a visible step.
  const treadFinish=finish('#cccccc',.51,.28)
  treadFinish.map=artwork(256,512,ctx=>{
    ctx.fillStyle='#232529'
    ctx.fillRect(0,0,256,512)
    ctx.fillStyle='#565a5e'
    for(let y=0;y<512;y+=6)ctx.fillRect(0,y,256,2)
    ctx.fillStyle='#b8b6a7'
    ctx.fillRect(0,0,9,512)
    ctx.fillRect(0,0,256,5)
    ctx.fillRect(0,507,256,5)
  })
  const treadShape=new BoxGeometry()
  const moving=new InstancedMesh(treadShape,treadFinish,escalator.treads+5)
  moving.instanceMatrix.setUsage(DynamicDrawUsage)
  const matrix=new Matrix4()
  let phase=0
  function advance(dt:number) {
    phase=(phase+dt*escalator.speed)%poscoTreadPitch
    let count=0
    for(let i=-3;i<escalator.treads+2;i++) {
      const {u,width,top}=poscoTread(i,phase)
      if(width<.005) continue
      matrix.makeScale(width-.003,.208,escalator.width).setPosition(u,top-.104,-escalator.center)
      moving.setMatrixAt(count++,matrix)
    }
    moving.count=count
    moving.instanceMatrix.needsUpdate=true
  }
  advance(0)
  moving.computeBoundingSphere()
  moving.boundingSphere!.radius+=poscoTreadPitch
  group.add(moving)
  assets.push(moving,treadShape)
  box(silver,(start+end)/2,rise/2+.86,poscoStairRail,slant,.059,.061,roll)
  for(let u=start;u<=end+.001;u+=span/6) {
    const h=campusInteriorHeight(u)-campusB1
    box(silver,u,h+.419,poscoStairRail,.046,.839,.049)
  }
  for(const u of [start-.285,end+.30]) {
    const h=campusInteriorHeight(u)-campusB1
    box(silver,u,h+.017,escalator.center,.57,.029,escalator.width+.043)
    for(let i=0;i<13;i++) box(dark,u,h+.034,escalator.center+(i-6)*.081,.47,.005,.011)
  }

  const {u,v,w,d}=centennialLoanKiosk
  const cabinetFace=v-d/2
  box(cherry,u,.082,v,w,.164,d)
  box(silver,u,1.102,v,w-.038,1.978,d-.055)
  box(cherry,u-w*.437,1.108,cabinetFace,.138,1.964,.086)
  const bookU=u-.558, bookWidth=1.91, displayU=u+.884
  box(cherry,bookU,1.521,cabinetFace,bookWidth,1.027,.127)
  box(dark,bookU,1.52,cabinetFace-.073,bookWidth-.15,.877,.063)
  const books=['#a68a77','#738b89','#7c605d','#aaa48a','#937f5f','#797388'].map(color=>finish(color))
  for(let row=0;row<3;row++) {
    const h=1.21+row*.293
    box(silver,bookU,h-.127,cabinetFace-.108,bookWidth-.14,.020,.073)
    for(let i=0;i<34;i++) {
      const x=bookU-bookWidth*.444+i*.051
      const bookHeight=.143+((i*19+row*11)%7)*.015
      box(books[(i+row*7)%books.length],x,h-.127+bookHeight/2,cabinetFace-.122,.032,bookHeight,.057)
    }
  }
  box(glass,bookU,1.52,cabinetFace-.166,bookWidth-.157,.889,.018)
  box(silver,displayU,1.39,cabinetFace-.071,1.02,.94,.20)
  box(dark,displayU,1.455,cabinetFace-.177,.601,.372,.035)
  box(dark,displayU+.36,1.15,cabinetFace-.186,.135,.043,.041)
  box(cherry,displayU,1.072,cabinetFace-.177,.534,.081,.038)
  const label=artwork(640,244,ctx=>{
    ctx.fillStyle='#772836'
    ctx.textAlign='center'
    ctx.font='760 79px Georgia,serif'
    ctx.fillText('KOREA',320,94)
    ctx.font='630 37px Georgia,serif'
    ctx.fillText('UNIVERSITY',320,141)
    ctx.fillStyle='#40383a'
    ctx.font='740 40px Apple SD Gothic Neo,sans-serif'
    ctx.fillText('스마트 대출·반납기',320,220,605)
  })
  front(label,displayU,1.934,cabinetFace-.180,.89,.306)
  const screen=artwork(530,320,ctx=>{
    ctx.fillStyle='#d7e5eb'
    ctx.fillRect(0,0,530,320)
    ctx.fillStyle='#40314e'
    ctx.fillRect(0,0,530,55)
    ctx.fillStyle='#f4eff6'
    ctx.font='700 31px system-ui'
    ctx.fillText('KOREA UNIVERSITY LIBRARY',18,40,492)
    for(const [i,name] of ['대출','반납'].entries()) {
      ctx.fillStyle='#92a9b9'
      ctx.fillRect(297,84+i*68,205,52)
      ctx.fillStyle='#27313a'
      ctx.font='700 27px Apple SD Gothic Neo,sans-serif'
      ctx.fillText(name,325,120+i*68)
    }
  })
  front(screen,displayU,1.455,cabinetFace-.196,.537,.318)
  return {advance,dispose(){for(const asset of assets) asset.dispose()}}
}
