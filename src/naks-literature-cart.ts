import {
  BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, Float32BufferAttribute,
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, SRGBColorSpace,
} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import type {Geography} from './geo'
import {naksLiteratureCart} from './naks-station-layout'
import {castBatches, loadPedestrianModels, type PedestrianLighting} from './pedestrian-models'

const covers = [
  {title:'파수대',sky:'#9b614d',land:'#475e57'},
  {title:'깨어라!',sky:'#358c98',land:'#3c6e59'},
  {title:'성경의 가르침',sky:'#b08b54',land:'#76613f'},
  {title:'행복한 삶',sky:'#6b9380',land:'#345e4a'},
  {title:'성경을 알아보세요',sky:'#5e7599',land:'#495b48'},
  {title:'가족이 행복하려면',sky:'#ab7751',land:'#755043'},
] as const

function printAtlas() {
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=768
  const ctx=canvas.getContext('2d')!
  const centerText=(label:string,x:number,y:number,size:number,color:string,width:number)=>{
    ctx.font='700 '+size+'px system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillStyle=color
    ctx.fillText(label,x,y,width)
  }
  for(const [i,{title,sky,land}] of covers.entries()) {
    const x=i%3*256,y=Math.floor(i/3)*256
    ctx.fillStyle='#ebe3d1'
    ctx.fillRect(x,y,256,256)
    const gradient=ctx.createLinearGradient(x,y+64,x,y+220)
    gradient.addColorStop(0,sky)
    gradient.addColorStop(1,'#efdfb9')
    ctx.fillStyle=gradient
    ctx.fillRect(x+11,y+60,234,179)
    ctx.save()
    ctx.beginPath()
    ctx.rect(x+11,y+60,234,179)
    ctx.clip()
    for(let j=0;j<3;j++) {
      const height=163+j*28
      ctx.beginPath()
      ctx.moveTo(x,y+height)
      ctx.bezierCurveTo(x+49,y+height-70,x+94,y+height+28,x+144,y+height-12)
      ctx.quadraticCurveTo(x+194,y+height-48,x+256,y+height+1)
      ctx.lineTo(x+256,y+246)
      ctx.lineTo(x,y+246)
      ctx.closePath()
      ctx.globalAlpha=.47+j*.21
      ctx.fillStyle=land
      ctx.fill()
    }
    ctx.restore()
    ctx.fillStyle='#9b8f7a'
    ctx.fillRect(x+67,y+245,122,3)
    centerText(title,x+128,y+32,34,'#30332d',226)
  }
  ctx.fillStyle='#233c5c'
  ctx.fillRect(0,512,256,256)
  centerText('여호와의 증인',128,638,39,'#f3f1e5',226)
  ctx.fillStyle='#dfded3'
  ctx.fillRect(256,512,256,256)
  centerText('성경 출판물',384,608,38,'#253e55',222)
  centerText('JW.ORG',384,676,27,'#43678b',188)
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

export function createNaksLiteratureCart(geo:Geography,world:Group,lighting:PedestrianLighting) {
  const {x,z,angle,people}=naksLiteratureCart
  const root=new Group(),cart=new Group()
  root.name='낙성대역 5번 출구 · 출판물 전시대'
  world.add(root)
  root.add(cart)
  cart.position.set(x,geo.meshHeight(x,z)+.10,z)
  cart.rotation.y=angle
  const prints=printAtlas()
  const frameMaterial=new MeshStandardMaterial({vertexColors:true,metalness:.20,roughness:.67})
  const printMaterial=new MeshStandardMaterial({map:prints,roughness:.86})
  const structure:BufferGeometry[]=[], printed:PlaneGeometry[]=[]
  const piece=(geometry:BufferGeometry,color:string,atX:number,y:number,v:number) => {
    const tint=new Color(color)
    const count=geometry.attributes.position.count
    geometry.setAttribute('color',new Float32BufferAttribute(Array.from({length:count},()=>[tint.r,tint.g,tint.b]).flat(),3))
    geometry.translate(atX,y,v)
    structure.push(geometry)
  }
  const box=(w:number,h:number,d:number,atX:number,y:number,v:number,tint='#32373a')=>
    piece(new BoxGeometry(w,h,d),tint,atX,y,v)
  const panel=(w:number,h:number,atX:number,y:number,v:number,tile:number,tilt=0)=>{
    const geometry=new PlaneGeometry(w,h).rotateX(tilt).translate(atX,y,v)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++){
      // Sample inside the print cell to keep the neighbouring covers out of the mip chain.
      uv.setXY(i,(tile%3+.021+uv.getX(i)*.958)/3,(2-Math.floor(tile/3)+.021+uv.getY(i)*.958)/3)
    }
    printed.push(geometry)
  }

  box(.54,1.18,.041,0,.852,-.045,'#22282e')
  box(.535,.44,.108,0,.418,.011,'#292e32')
  box(.601,.045,.318,0,.191,-.014)
  for(const u of [-.285,.285]) {
    box(.029,1.48,.044,u,.845,-.053,'#545b5c')
    box(.044,.034,.294,u,.18,-.021)
    piece(new CylinderGeometry(.089,.089,.041,18).rotateZ(Math.PI*.5),'#252528',u,.09,-.108)
    piece(new CylinderGeometry(.041,.041,.044,16).rotateZ(Math.PI*.5),'#697174',u,.09,-.108)
    box(.028,.121,.043,u,.089,.116)
    box(.057,.017,.068,u,.017,.141,'#26292c')
  }
  box(.542,.027,.041,0,1.613,-.052,'#454d50')
  box(.55,.235,.018,0,1.498,-.014,'#263f5f')
  panel(.532,.218,0,1.498,-.003,6)
  panel(.468,.289,0,.436,.068,7)
  for(const [tier,y] of [.687,.937,1.187].entries()){
    box(.552,.021,.177,0,y,.045)
    box(.553,.038,.020,0,y+.013,.129,'#3d4447')
    for(const [col,u] of [-.122,.122].entries()){
      const body=new BoxGeometry(.189,.214,.017).rotateX(-.12)
      piece(body,'#ece5d2',u,y+.113,.051)
      panel(.184,.207,u,y+.114,.061,tier*2+col,-.12)
    }
  }
  cart.add(new Mesh(mergeGeometries(structure)!,frameMaterial),new Mesh(mergeGeometries(printed)!,printMaterial))
  for(const geometry of [...structure,...printed]) geometry.dispose()

  type Figures =
    | {kind:'idle' | 'loading' | 'failed' | 'disposed'}
    | {kind:'ready'; batches:ReturnType<typeof castBatches>[]}
  let figures:Figures = {kind:'idle'}
  function loadFigures() {
    figures = {kind:'loading'}
    void loadPedestrianModels('display').then(assets=>{
      if(figures.kind !== 'loading') return
      const batches = assets.map(asset=>castBatches(asset,1,lighting))
      figures = {kind:'ready',batches}
      const transform=new Object3D()
      for(const [i,person] of people.entries()){
        transform.position.set(person.x,geo.meshHeight(person.x,person.z)+.102,person.z)
        transform.rotation.y=person.angle
        transform.updateMatrix()
        for(const {mesh,poses} of batches[i].meshes){
          mesh.setMatrixAt(0,transform.matrix)
          mesh.instanceMatrix.needsUpdate=true
          mesh.count=1
          poses.setX(0,0)
          root.add(mesh)
        }
      }
    }).catch(error=>{
      if(figures.kind === 'disposed') return
      if(figures.kind === 'ready') for(const batch of figures.batches) batch.dispose()
      figures = {kind:'failed'}
      console.warn('5번 출구 전시대 인물을 불러오지 못했습니다.',error)
    })
  }

  const contactCanvas=document.createElement('canvas')
  contactCanvas.width=contactCanvas.height=64
  const ctx=contactCanvas.getContext('2d')!
  const gradient=ctx.createRadialGradient(32,32,6,32,32,30)
  gradient.addColorStop(0,'rgba(25,22,19,0.27)')
  gradient.addColorStop(1,'rgba(25,22,19,0)')
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,64,64)
  const contactMap=new CanvasTexture(contactCanvas)
  const contactMaterial=new MeshBasicMaterial({map:contactMap,transparent:true,depthWrite:false})
  for(const [i,point] of [{x,z},...people].entries()){
    const size=i===0?.95:.66
    const shadow=new Mesh(new PlaneGeometry(size,size*.76).rotateX(-Math.PI*.5),contactMaterial)
    shadow.position.set(point.x,geo.meshHeight(point.x,point.z)+.111,point.z)
    root.add(shadow)
  }

  return {
    get phase() { return figures.kind },
    advance(time:number,px:number,pz:number) {
      if(figures.kind === 'disposed') return
      const distance=(px-x)**2+(pz-z)**2
      if(figures.kind === 'idle' && distance<100**2) loadFigures()
      root.visible=distance<90**2
      if(!root.visible || figures.kind !== 'ready') return
      const lod=distance>16**2 ? 1 : 0
      for(const [i,batch] of figures.batches.entries()){
        batch.meshes[1-lod].mesh.visible=false
        const {mesh,poses}=batch.meshes[lod]
        mesh.visible=true
        const frame=Math.floor(((time+i*1.37)%batch.cycle)/batch.cycle*batch.frames)
        if(poses.getX(0)===frame) continue
        poses.setX(0,frame)
        poses.needsUpdate=true
      }
    },
    dispose() {
      if(figures.kind === 'disposed') return
      if(figures.kind === 'ready') for(const batch of figures.batches) batch.dispose()
      figures = {kind:'disposed'}
      frameMaterial.dispose()
      printMaterial.dispose()
      contactMaterial.dispose()
      prints.dispose()
      contactMap.dispose()
      // Cart and contact geometry are owned by the world.
    },
  }
}
