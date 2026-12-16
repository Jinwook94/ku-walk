import {
  CanvasTexture, CylinderGeometry, InstancedMesh, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D,
  PlaneGeometry, RepeatWrapping, SphereGeometry, SRGBColorSpace, type Group,
} from 'three'
import {
  campusB1, campusCeiling, juiceCourtPiers, juiceFittings, juiceOutsideDoor,
  juicePillar, juicePlacement, juiceShop, juiceSideDoor, juiceTables, plazaModelPoint,
} from './ku-campus-layout'
import type { MetroFixtures } from './metro-fixtures'

export function addCampusJuice(group:Group,fixtures:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const {left,right,front,back}=juiceShop
  const width=right-left, depth=back-front, center=(left+right)/2, mid=(front+back)/2
  const material=(color:string,r=.64,m=0,indoors=false)=>{
    const surface=new MeshStandardMaterial({color,roughness:r,metalness:m})
    if(indoors) surface.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.23;
        reflectedLight.directSpecular *= 0.36;
      `)
    }
    assets.push(surface)
    return surface
  }
  const frame=material('#192421',.42,.19), aluminum=material('#878c88',.34,.46)
  const wood=material('#815637',.44,0,true), pale=material('#baa895',.77,0,true)
  const chairLeather=material('#332c25',.64,0,true), white=material('#dedbcc',.58,0,true)
  const counter=material('#a9a69b',.36,0,true), screen=material('#234647',.25,0,true)
  const glass=material('#54847a',.18,.11)
  glass.opacity=.27
  glass.transparent=true
  glass.depthWrite=false
  const light=new MeshBasicMaterial({color:'#ffdea5'})
  const ice=new MeshBasicMaterial({color:'#cae9f7'})
  assets.push(light,ice)
  const box=(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number,angle=0)=>
    fixtures.box(mat,u,campusB1+y,-v,w,h,d,angle)

  function graphic(u:number,v:number,y:number,w:number,h:number,rotate:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const canvas=document.createElement('canvas')
    canvas.width=640
    canvas.height=Math.round(canvas.width*h/w)
    const ctx=canvas.getContext('2d')!
    ctx.scale(canvas.width/w,canvas.height/h)
    paint(ctx)
    const tex=new CanvasTexture(canvas)
    tex.colorSpace=SRGBColorSpace
    const mat=new MeshBasicMaterial({map:tex,transparent:true,alphaTest:.18,toneMapped:false})
    const geo=new PlaneGeometry(w,h)
    const mesh=new Mesh(geo,mat)
    mesh.position.set(u,campusB1+y,-v)
    mesh.rotation.y=rotate
    group.add(mesh)
    assets.push(tex,mat,geo)
  }

  // The slate frames sit below a deep slatted soffit and rough-faced granite.
  const slab=material('#a9a495')
  const gritCanvas=document.createElement('canvas')
  gritCanvas.width=128
  gritCanvas.height=64
  const grit=gritCanvas.getContext('2d')!
  const patch=grit.createImageData(128,64)
  for(let y=0;y<64;y++) for(let x=0;x<128;x++){
    const offset=(y*128+x)*4
    const grain=(Math.imul((x+17)^(y*191),1103515245)>>>23)%42
    const ridge=14*Math.cos((x/13+y/5)+1.8*Math.cos(y/8)+Math.sin(x/11))
    patch.data[offset]=162+grain+ridge
    patch.data[offset+1]=158+grain+ridge
    patch.data[offset+2]=149+grain+ridge
    patch.data[offset+3]=255
  }
  grit.putImageData(patch,0,0)
  const gritMap=new CanvasTexture(gritCanvas)
  gritMap.colorSpace=SRGBColorSpace
  gritMap.wrapS=gritMap.wrapT=RepeatWrapping
  slab.map=gritMap
  slab.bumpMap=gritMap
  slab.bumpScale=.039
  assets.push(gritMap)
  const grout=material('#8f8a79')
  function courses(span:number,count:number,place:(s:number,y:number,w:number)=>void) {
    for(let row=0;row<count;row++) for(let a=-.34*(row%2);a<span;a+=.68) {
      const lo=Math.max(0,a),hi=Math.min(a+.68,span)
      if(hi-lo>.025) place((lo+hi)/2,.243*row+.115,hi-lo-.012)
    }
  }
  courses(width,5,(u,y,w)=>box(slab,left+u,front-1.25,y+3.33,w,.23,.35))
  box(grout,center,front-.66,3.31,width,.23,1.32)
  for(let u=left+.075;u<right;u+=.15) box(pale,u,front-.66,3.173,.137,.05,1.31)
  for(const {u,v,w,d} of juiceCourtPiers) {
    for(let y=.13;y<3.27;y+=.24) box(slab,u,v,y,w,.227,d)
  }
  function storefront(v:number,door:{u:number,half:number},interior:boolean) {
    const trim=interior?aluminum:frame
    const sides=[left,door.u-door.half,door.u+door.half,right]
    for(let i=1;i<sides.length;i++) {
      const a=sides[i-1],b=sides[i]
      const bays=i===2?1:Math.max(1,Math.round((b-a)/1.62))
      for(let col=0;col<bays;col++) {
        const span=(b-a)/bays
        const u=a+span*(col+.5)
        box(trim,u-span/2,v,1.65,.075,3.30,.096)
        if(i!==2) {
          box(glass,u,v,1.64,span-.055,3.24,.03)
          for(const y of [.18,.78,1.43,2.05,2.59]) box(trim,u,v,y,span,.061,.074)
        } else {
          box(glass,u,v,2.84,span-.051,.83,.027)
          box(aluminum,u,v,2.41,span,.079,.099)
        }
      }
    }
    for(const u of [door.u-door.half,door.u+door.half,right])
      box(aluminum,u,v,1.16,.085,2.39,.11)
    box(aluminum,center,v,3.28,width,.097,.13)
    if(!interior) for(const side of [-1,1]) {
      const u=door.u+side*(door.half-.055)
      box(glass,u,v+.48,1.17,.03,2.26,.96)
      box(aluminum,u,v+.96,1.17,.063,2.31,.058)
      for(const y of [.035,2.31]) box(aluminum,u,v+.48,y,.068,.063,.966)
      box(wood,u,v+.48,1.06,.068,.154,.97)
    }
  }
  storefront(front,juiceOutsideDoor,false)
  const [,sideEntry]=plazaModelPoint(...juiceSideDoor,juicePlacement)

  function wordmark(w:number,h:number,interior:boolean,ctx:CanvasRenderingContext2D) {
    ctx.fillStyle='#172b31'
    if(interior) ctx.fillRect(0,.092,w,.36)
    ctx.fillStyle='#81cfd5'
    ctx.beginPath()
    ctx.arc(h*.58,h*.51,h*.41,0,Math.PI*2)
    ctx.fill()
    for(const [x,y,color] of [[.32,.25,'#426d3c'],[.49,.35,'#66a441'],[.59,.48,'#ff9b48']] as const) {
      ctx.fillStyle=color
      ctx.beginPath()
      ctx.ellipse(h*x,h*y,h*.23,h*.16,-.8,0,Math.PI*2)
      ctx.fill()
    }
    ctx.font=`750 ${h*.635}px system-ui, sans-serif`
    ctx.textBaseline='middle'
    ctx.fillStyle=interior?'#b8ecff':'#f5f7f5'
    ctx.fillText('싱싱주스',h*1.02,h*.52,w-h*1.10)
  }
  graphic(juiceOutsideDoor.u-.15,front-.081,2.63,3.68,.54,0,ctx=>wordmark(3.68,.54,false,ctx))
  graphic(left-.087,sideEntry-1.77,2.58,3.57,.54,-Math.PI/2,ctx=>wordmark(3.57,.54,true,ctx))
  box(aluminum,left,sideEntry,2.40,.105,.083,1.08)
  for(const [a,b] of [[front,sideEntry-.53],[sideEntry+.53,back]]) {
    const span=b-a
    box(glass,left,(a+b)/2,1.53,.033,3.04,span-.03)
    for(const y of [.07,.83,1.56,2.25,3.03]) box(aluminum,left,(a+b)/2,y,.085,.056,span)
    for(let v=a;v<=b;v+=Math.max(.30,span/Math.ceil(span/1.5)))
      box(aluminum,left,v,1.53,.08,3.07,.06)
  }
  box(pale,left,sideEntry,2.93,.143,.90,1.08)
  box(pale,center,back,1.67,width,3.34,.145)
  box(pale,right,mid,1.67,.14,3.34,depth)
  const woodPlanks=['#775238','#84583c','#896046','#795139','#90694c'].map(c=>material(c,.52,0,true))
  box(wood,center,mid,.027,width-.055,.041,depth-.03)
  for(let u=left+.10,i=0;u<right-.03;u+=.195,i++) for(let v=front+.15+(i%3)*.14,j=0;v<back;v+=1.45,j++)
    box(woodPlanks[(i*13+j*7)%woodPlanks.length],u,v,.057,.190,.019,Math.min(1.43,(v-front)*2,(back-v)*2))
  const ceilingGrain=document.createElement('canvas')
  ceilingGrain.width=256
  ceilingGrain.height=256
  const ceilingPaint=ceilingGrain.getContext('2d')!
  const ceilingPixels=ceilingPaint.createImageData(256,256)
  for(let y=0;y<256;y++) for(let x=0;x<256;x++) {
    const i=(y*256+x)*4
    const seam=y%16<1?34:0
    const grain=(Math.imul((x+91)^(y*149),1258379)>>>21)%14
    const shade=196+grain-seam+6*Math.sin(x*.15+y*.1)+3*Math.cos(y*.99)
    ceilingPixels.data[i]=shade
    ceilingPixels.data[i+1]=shade-6
    ceilingPixels.data[i+2]=shade-14
    ceilingPixels.data[i+3]=255
  }
  ceilingPaint.putImageData(ceilingPixels,0,0)
  const ceilingMap=new CanvasTexture(ceilingGrain)
  ceilingMap.colorSpace=SRGBColorSpace
  ceilingMap.wrapS=ceilingMap.wrapT=RepeatWrapping
  ceilingMap.repeat.set(3.5,depth/2.55)
  ceilingMap.anisotropy=4
  const ceilingSurface=material('#aaa08e',.78,0,true)
  ceilingSurface.map=ceilingMap
  box(ceilingSurface,center,mid,campusCeiling-.04,width-.12,.108,depth)
  assets.push(ceilingMap)
  // Suspended continuous rectangular light rails and round timber booth.
  for(const u of [left+.84,right-.95]) {
    box(pale,u,mid,2.923,.137,.113,depth-1.47)
    box(light,u,mid,2.862,.095,.018,depth-1.47)
  }
  for(const v of [front+.73,back-.73,mid]){
    box(pale,center,v,2.923,width-1.67,.113,.137)
    box(light,center,v,2.862,width-1.67,.018,.095)
    for(const u of [left+.88,right-.91]) box(frame,u,v,3.085,.013,.31,.013)
  }
  function cylinder(mat:MeshStandardMaterial, radius:number,h:number,u:number,v:number,y:number) {
    const geo=new CylinderGeometry(radius,radius,h,24)
    const mesh=new Mesh(geo,mat)
    mesh.position.set(u,campusB1+y,-v)
    group.add(mesh)
    assets.push(geo)
  }
  cylinder(pale,.54,3.25,juicePillar.u,juicePillar.v,1.63)
  cylinder(chairLeather,.84,.66,juicePillar.u,juicePillar.v,.344)
  cylinder(wood,.87,.09,juicePillar.u,juicePillar.v,.82)
  cylinder(wood,.64,.034,juicePillar.u,juicePillar.v,1.76)
  for(const {u,v,w,d} of juiceTables) {
    box(wood,u,v,.745,w,.066,d)
    for(const x of [u-w/2+.13,u+w/2-.13]) for(const z of [v-d/2+.08,v+d/2-.08])
      box(frame,x,z,.355,.045,.71,.045)
    const places=Math.max(1,Math.floor(w/.71))
    for(let i=0;i<places;i++) for(const side of [-1,1]) {
      const x=u-w/2+(i+.5)*w/places,z=v+side*(d/2+.30)
      box(chairLeather,x,z,.45,.43,.07,.42)
      box(chairLeather,x,z+side*.177,.69,.42,.39,.058)
      for(const dx of [-.16,.16]) for(const dz of [-.16,.16]) box(wood,x+dx,z+dz,.24,.045,.42,.042)
    }
  }

  const display=juiceFittings[0]
  for(const item of juiceFittings) {
    if(item.kind==='kiosk') {
      box(white,item.u,item.v,.06,.46,.085,.42)
      box(white,item.u,item.v,.59,.21,1.02,.29)
      box(white,item.u,item.v,1.36,.37,.60,.133)
      box(screen,item.u,item.v+.073,1.44,.30,.40,.015)
      continue
    }
    box(counter,item.u,item.v,.456,item.w,.91,item.d)
    box(white,item.u,item.v,.93,item.w+.037,.061,item.d+.035)
    for(let v=item.v-item.d/2+.46;v<item.v+item.d/2;v+=.92)
      box(grout,item.u-item.w/2-.005,v,.50,.014,.81,.01)
  }
  box(glass,display.u-display.w/2,display.v,1.18,.035,.48,display.d)
  box(glass,display.u,display.v,1.44,display.w,.033,display.d)
  const fruitGeometry=new SphereGeometry(1,10,8)
  assets.push(fruitGeometry)
  const fruitColors=['#df922d','#da6541','#96a84a','#d8c457','#dc7c27'].map(color=>material(color,.51,0,true))
  const transform=new Object3D()
  for(const [i,fruit] of fruitColors.entries()) {
    const groupMesh=new InstancedMesh(fruitGeometry,fruit,21)
    for(let j=0;j<21;j++) {
      const scale=.055+.01*(j%3)
      transform.scale.set(scale,.055,scale)
      transform.position.set(display.u-.65+(j%7)*.166,campusB1+1.035+Math.floor(j/7)*.059,
        -(display.v-.84+i*.38+(j%3)*.064))
      transform.updateMatrix()
      groupMesh.setMatrixAt(j,transform.matrix)
    }
    groupMesh.computeBoundingSphere()
    group.add(groupMesh)
    assets.push(groupMesh)
  }
  for(let i=0;i<4;i++) {
    const v=62.19+i*.79
    box(frame,right-.19,v,2.47,.091,.48,.76)
    box(i===1?screen:ice,right-.245,v,2.47,.027,.423,.71)
    for(let row=0;row<4;row++) box(screen,right-.264,v-.06+row*.037,2.55-row*.055,.013,.016,.36)
  }
  return assets
}
