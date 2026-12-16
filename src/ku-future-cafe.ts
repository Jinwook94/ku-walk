import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace, TorusGeometry,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, futureCafeEntrance, futureCafeFittings, futureCafeRoom } from './ku-campus-layout'

export function addFutureCafe(group:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.65,metalness=0,emissiveIntensity=.06)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .18;
        reflectedLight.directSpecular *= .32;
        reflectedLight.indirectDiffuse *= .70;
      `)
    }
    assets.push(material)
    return material
  }
  const dark=finish('#252729',.49), silver=finish('#acaba6',.37,.39)
  const frame=finish('#ccc5b6',.48,.22), wall=finish('#d8d1c2'), tabletop=finish('#f7ecd8',.43)
  const brick=finish('#ded6c5'), red=finish('#96251f',.63), oak=finish('#b7905e',.55)
  const stool=finish('#aaa298'), leather=finish('#827e77',.70), plant=finish('#52663c')
  const clear=finish('#9fb5b8',.18,.19)
  clear.depthWrite=false
  clear.transparent=true
  clear.opacity=.17
  const frosted=finish('#8a9892',.41,.13)
  frosted.depthWrite=false
  frosted.transparent=true
  frosted.opacity=.48
  const cool=new MeshBasicMaterial({color:'#d3edff',toneMapped:false})
  const warm=new MeshBasicMaterial({color:'#ffedc5',toneMapped:false})
  assets.push(cool,warm)
  type Material=MeshStandardMaterial|MeshBasicMaterial
  const box=(mat:Material,u:number,h:number,v:number,w:number,y:number,d:number,yaw=0,roll=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,yaw,roll)
  function artwork(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function decal(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw=0) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.08,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.rotation.y=yaw
    mesh.position.set(u,campusB1+h,-v)
    group.add(mesh)
    assets.push(material,geometry)
  }
  const writing=(text:string,ink:string,background?:string)=>artwork(512,150,ctx=>{
    if(background) {
      ctx.fillStyle=background
      ctx.fillRect(0,0,512,150)
    }
    ctx.fillStyle=ink
    ctx.textAlign='center'
    ctx.font='730 94px Avenir Next, system-ui, sans-serif'
    ctx.fillText(text,256,107,485)
  })

  const [west,south,east,north]=futureCafeRoom
  const [uMid,vMid]=[(west+east)/2,(south+north)/2]
  const {opening:[low,high],leaf}=futureCafeEntrance
  const terrazzo=artwork(256,256,ctx=>{
    let seed=1847
    const chips=['#89847c','#a39b8d','#685f54','#a7a298','#5b5756','#4e4a46']
    ctx.fillStyle='#383435'
    ctx.fillRect(0,0,256,256)
    for(let i=0;i<2700;i++) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const [x,y]=[seed>>>24,(seed>>>10)&255]
      const width=.55+((seed>>>18)&15)*.13
      ctx.fillStyle=chips[i%chips.length]
      ctx.beginPath()
      ctx.ellipse(x,y,width,width*.63,seed%7,0,2*Math.PI)
      ctx.fill()
    }
  })
  terrazzo.wrapS=terrazzo.wrapT=RepeatWrapping
  terrazzo.repeat.set((east-west)/1.07,(north-south)/1.07)
  const floorFinish=finish('#b7aa99',.56,0,.012)
  floorFinish.map=terrazzo
  floorFinish.bumpMap=terrazzo
  floorFinish.bumpScale=.006
  const floorGeometry=new PlaneGeometry(east-west,north-south).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,floorFinish)
  floor.position.set(uMid,campusB1+.013,-vMid)
  group.add(floor)
  assets.push(floorGeometry)

  box(wall,west,1.59,vMid,.188,3.18,north-south)
  box(wall,uMid,1.59,south,east-west,3.18,.188)
  box(red,uMid,1.59,north,east-west,3.18,.188)
  box(wall,uMid,3.231,vMid,east-west,.122,north-south)
  const redName=writing('1847','#fff0db')
  decal(redName,uMid,2.14,north-.098,1.54,.48)
  const glassName=writing('1847','#9c271b','#f4e9d2')
  box(wall,east,2.862,vMid,.169,.63,north-south)
  decal(glassName,east+.091,2.854,(low+high)/2,1.82,.48,Math.PI/2)
  const glassSections=[[south,low,clear],[high,north,frosted]] as const
  for(const [start,end,pane] of glassSections) {
    const count=Math.ceil((end-start)/1.39), width=(end-start)/count
    for(let i=0;i<count;i++) {
      const v=start+(i+.5)*width
      box(pane,east,1.262,v,.028,2.52,width-.037)
      box(frame,east,1.264,start+i*width,.071,2.53,.049)
      if(pane===frosted) {
        for(let n=-width/2+.039;n<width/2-.021;n+=.062) box(clear,east+.012,1.181,v+n,.033,2.22,.019)
      }
    }
    for(const h of [.047,2.493]) box(frame,east,h,(start+end)/2,.091,.062,end-start)
  }
  for(const v of [low,high,north]) box(frame,east,1.269,v,.093,2.55,.071)
  for(const v of [low,high]) {
    const u=east-leaf/2
    box(clear,u,1.24,v,leaf,2.42,.024)
    for(const h of [.048,2.454]) box(frame,u,h,v,leaf,.051,.061)
    box(frame,east-leaf+.022,1.251,v,.050,2.477,.056)
    for(const offset of [-.04,.04]) box(silver,east-leaf+.15,1.136,v+offset,.031,.57,.027)
  }

  const cloth=artwork(64,64,ctx=>{
    ctx.fillStyle='#d7cdbd'
    ctx.fillRect(0,0,64,64)
    ctx.fillStyle='#3e3c3d'
    for(let y=0;y<64;y+=16) for(let x=0;x<64;x+=16) {
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+8,y)
      ctx.lineTo(x+8,y+4)
      ctx.lineTo(x+16,y+10)
      ctx.lineTo(x+16,y+15)
      ctx.lineTo(x+8,y+9)
      ctx.lineTo(x+5,y+13)
      ctx.lineTo(x,y+14)
      ctx.closePath()
      ctx.fill()
    }
  })
  const fabric=finish('#aba5a0',.82)
  fabric.map=cloth
  const rounds=new Map<Material,[number,number,number,number,number][]>()
  function round(material:Material,u:number,h:number,v:number,d:number,y:number) {
    const items=rounds.get(material)
    if(items) items.push([u,h,v,d,y])
    else rounds.set(material,[[u,h,v,d,y]])
  }
  const soffit=[uMid-1.25,uMid+1.25]
  function ceilingTray(material:Material,h:number,width:number,length:number,radius:number) {
    const x=width/2, y=length/2
    const outline=new Shape()
    outline.moveTo(-x+radius,-y)
    outline.lineTo(x-radius,-y)
    outline.quadraticCurveTo(x,-y,x,-y+radius)
    outline.lineTo(x,y-radius)
    outline.quadraticCurveTo(x,y,x-radius,y)
    outline.lineTo(-x+radius,y)
    outline.quadraticCurveTo(-x,y,-x,y-radius)
    outline.lineTo(-x,-y+radius)
    outline.quadraticCurveTo(-x,-y,-x+radius,-y)
    const geometry=new ShapeGeometry(outline,13).rotateX(Math.PI/2)
    const tray=new Mesh(geometry,material)
    tray.position.set(uMid,campusB1+h,-vMid)
    group.add(tray)
    assets.push(geometry)
  }
  ceilingTray(frame,3.158,6.86,12.74,.84)
  ceilingTray(warm,3.131,6.69,12.57,.80)
  ceilingTray(wall,3.087,6.47,12.35,.74)
  for(const u of soffit) box(frame,u,3.079,vMid,.024,.012,12.29)
  for(let v=vMid-5.1;v<vMid+6;v+=1.31) {
    box(frame,uMid,3.077,v,6.45,.015,.026)
    for(const u of [uMid-2.34,uMid,uMid+2.34]) round(warm,u,3.079,v+.48,.102,.016)
  }
  for(const u of [west+1.15,west+3.59,east-1.22,east-3.67]) {
    for(let v=south+.83;v<north-.4;v+=1.51) round(warm,u,3.146,v,.105,.014)
  }

  const menuNames=[
    ['ESPRESSO','아메리카노','카페 라떼','카푸치노','바닐라 라떼','시그니처 크림 라떼'],
    ['BURST OF FRESH','딸기 라떼','레몬 에이드','말차 라떼','아이스 초코','밀크티'],
    ['1847 BAGEL','플레인 베이글','크림치즈','베이글 샌드위치','샐러드','디저트'],
  ] as const
  const menus=menuNames.map(([section,...items])=>artwork(496,286,ctx=>{
    ctx.fillStyle='#9bc6e7'
    ctx.fillRect(0,0,496,286)
    ctx.fillStyle='#264453'
    ctx.font='750 31px Avenir Next,sans-serif'
    ctx.fillText(section,18,45)
    ctx.fillRect(18,55,458,2)
    ctx.font='620 26px Apple SD Gothic Neo,sans-serif'
    for(const [i,item] of items.entries()) {
      ctx.fillText(item,20,96+38*i)
      ctx.fillText(String(3.3+i*.4).slice(0,3),433,96+38*i)
    }
  }))
  function tileFace(u:number,v:number,w:number,h:number) {
    for(let y=.14;y<h;y+=.141) box(frame,u,y,v,w,.007,.008)
    for(let x=u-w/2+.141;x<u+w/2;x+=.141) box(frame,x,h/2,v,.006,h,.009)
  }
  function chair(u:number,v:number,direction:number,seat:Material) {
    round(seat,u,.468,v,.43,.084)
    box(seat,u,.704,v+direction*.18,.403,.145,.078)
    for(const x of [-.147,.147]) for(const z of [-.157,.157]) {
      box(dark,u+x,.22,v+z,.019,.45,.022,0,x*.55)
      if(direction*z>0) box(dark,u+x,.576,v+z,.022,.24,.024)
    }
  }
  const gold=finish('#ac7040'), toasted=finish('#955731'), cake=finish('#d3b7a0'), jar=finish('#b86c67')
  const products=[gold,toasted,cake,jar]
  const tray=finish('#7e807e',.42,.24)
  const bagels:[number,number,number][]=[]
  const order=writing('O R D E R','#2e3033')
  const pickup=writing('R E T U R N','#303237')
  const emergency=writing('↗','#e8f8f0','#26886e')
  decal(emergency,east-.109,2.51,(low+high)/2,.27,.13,-Math.PI/2)
  for(const {kind,u,v,w,d} of futureCafeFittings) {
    if(kind==='table') {
      box(tabletop,u,.751,v,w,.054,d)
      box(oak,u,.72,v,w,.018,d)
      box(dark,u,.357,v,.056,.714,.056)
      box(dark,u,.027,v,.48,.044,.44)
      for(const side of [-1,1]) chair(u,v+side*(d/2+.20),side,fabric)
    } else if(kind==='bar') {
      const divider=.49
      box(tabletop,u,.741,v,w,.075,d)
      box(tabletop,u,.577,v,w,.116,divider)
      box(tabletop,u,.979,v,w,.51,divider)
      for(const off of [-w*.46,w*.46]) box(tabletop,u+off,.348,v,.14,.69,d)
      for(let x=u-w*.38;x<u+w*.42;x+=1.05) {
        chair(x,v-d/2-.16,-1,stool)
        chair(x,v+d/2+.16,1,stool)
        for(const i of [-1,0,1]) box(plant,x+i*.075,1.323,v,.061,.22,.045,0,i*.59)
      }
    } else if(kind==='bench') {
      box(oak,u,.29,v,w,.54,d)
      box(leather,u,.495,v,w,.123,d-.06)
      box(leather,u,.788,v+.31,w,.48,.20)
      for(let x=u-w/2+.55;x<u+w/2-.20;x+=.58) box(stool,x,.80,v+.204,.015,.405,.013)
    } else if(kind==='counter') {
      box(brick,u,.563,v,w,.993,d)
      box(tabletop,u,1.078,v,w+.034,.066,d+.049)
      tileFace(u,v+d/2+.003,w,.99)
      box(silver,u,.058,v,w,.116,d-.11)
      box(warm,u,.096,v+d/2-.062,w-.12,.014,.018)
      decal(order,u+w*.33,.888,v+d/2+.013,.79,.237,Math.PI)
      decal(pickup,u-w*.30,.888,v+d/2+.013,.81,.237,Math.PI)
      box(silver,u-1.22,1.295,v-.05,.79,.371,.52)
      box(dark,u-1.22,1.235,v+.22,.76,.205,.036)
      for(const offset of [-.24,0,.24]) round(tabletop,u-1.22+offset,1.543,v-.04,.090,.124)
      box(dark,u+1.48,1.342,v,.32,.39,.17)
      for(let i=0;i<6;i++) {
        const x=u-.44+i*.251
        box(dark,x,1.203,v+d*.42,.214,.206,.024)
        box(products[i%products.length],x,1.203,v+d*.45,.184,.175,.020)
      }
    } else if(kind==='prep') {
      box(brick,u,.46,v,w,.92,d)
      box(silver,u,.929,v,w+.03,.045,d)
      box(brick,u,1.99,south+.085,w,2.22,.104)
      tileFace(u,south+.142,w,2.91)
      for(const [i,menu] of menus.entries()) {
        const x=u+(i-1)*1.53
        box(dark,x,2.59,south+.203,1.505,.697,.087)
        decal(menu,x,2.59,south+.248,1.465,.657,Math.PI)
      }
    } else if(kind==='display') {
      box(silver,u,.377,v,w,.753,d)
      for(let h=.223;h<.493;h+=.051) box(dark,u,h,v+d/2+.002,w*.86,.013,.014)
      for(const h of [.766,1.104,1.428,1.75]) {
        box(tray,u,h,v,w,.035,d)
        box(cool,u,h-.029,v+d*.38,w-.17,.019,.018)
        for(let i=0;i<12;i++) {
          const x=u+(i-5.5)*w*.073
          if(h<1.2) bagels.push([x,h+.061,v+.05])
          else box(products[i%products.length],x,h+.092,v+.02,.18,.14,.115)
        }
      }
      box(clear,u,1.272,v+d/2,.99*w,.99,.024)
      box(clear,u,1.776,v,w,.023,d)
      for(const side of [-1,1]) {
        box(clear,u+w*.5*side,1.263,v,.023,1.02,d)
        box(silver,u+w*.5*side,1.276,v+d*.5,.027,1.016,.035)
      }
    } else if(kind==='register') {
      box(dark,u,.55,v,w,1.1,d)
      box(cool,u,1.137,v+.06,.43,.020,.29)
    } else if(kind==='return') {
      box(dark,u,.582,v,w,1.16,d)
      box(brick,u,1.16,v,w,.142,d)
    } else if(kind==='pier') {
      box(brick,u,1.585,v,w,3.17,d)
    }
  }

  const cylinder=new CylinderGeometry(.5,.5,1,18)
  const pastry=new TorusGeometry(.056,.025,7,15).rotateX(-Math.PI/2)
  const pastries=new InstancedMesh(pastry,gold,bagels.length)
  const matrix=new Matrix4()
  assets.push(cylinder,pastry,pastries)
  for(const [i,[u,h,v]] of bagels.entries()) pastries.setMatrixAt(i,matrix.makeTranslation(u,campusB1+h,-v))
  group.add(pastries)
  for(const [material,items] of rounds) {
    const mesh=new InstancedMesh(cylinder,material,items.length)
    for(const [i,[u,h,v,d,y]] of items.entries()) mesh.setMatrixAt(i,matrix.makeScale(d,y,d).setPosition(u,campusB1+h,-v))
    group.add(mesh)
    assets.push(mesh)
  }
  return {dispose(){for(const asset of assets) asset.dispose()}}
}
