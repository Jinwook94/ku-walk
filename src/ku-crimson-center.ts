import {
  CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SphereGeometry, SRGBColorSpace, TextureLoader, Vector3,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, crimsonDoor, crimsonFittings, crimsonPiers, crimsonRoom } from './ku-campus-layout'
import crestUrl from './assets/ku-campus-crest.png'
import tigerUrl from './assets/ku-campus-tiger.png'

export function addCrimsonCenter(campus:Group, batch:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  const standard=(color:string,roughness=.67,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.14})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.19;
        reflectedLight.directSpecular *= 0.31;
        reflectedLight.indirectDiffuse *= 0.81;
      `)
    }
    resources.push(material)
    return material
  }
  const plaster=standard('#ddd9d2'), oxide=standard('#75302e'), cherry=standard('#9c2d32')
  const enamel=standard('#e3dfd7',.46), stainless=standard('#8d9c95',.33,.49)
  const glass=standard('#76a9a0',.22,.13), slat=standard('#83664c'), granite=standard('#bbae96')
  const strip=standard('#644c40'), flooring=standard('#c1c8c2',.39)
  const velvet=standard('#6f1626',.82), gilt=standard('#ccb052',.53,.27), charcoal=standard('#343733')
  const upholstery=standard('#465562',.91), walnut=standard('#72472d',.53)
  const whiteSlat=standard('#eee9df'), slatReveal=standard('#aa9278')
  const leafGreen=standard('#536544'), sand=standard('#bfae97')
  const mullion=standard('#52736b',.38,.32)
  glass.transparent=true
  glass.opacity=.22
  glass.depthWrite=false
  const light=new MeshBasicMaterial({color:'#fff4db'})
  resources.push(light)
  const [left,front,right,back]=crimsonRoom
  const put=(m:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number,angle=0,roll=0)=>
    batch.box(m,u,campusB1+h,-v,w,y,d,angle,roll)

  function graphic(map:CanvasTexture|ReturnType<TextureLoader['load']>,u:number,h:number,v:number,
    w:number,y:number,angle:number,floor=false,color='#fff') {
    const material=new MeshBasicMaterial({map,color,transparent:true,alphaTest:.12,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.position.set(u,campusB1+h,-v)
    if(floor) mesh.rotation.x=-Math.PI/2
    else mesh.rotation.y=angle
    campus.add(mesh)
    resources.push(geometry,material)
    return mesh
  }
  const canvas=(w:number,h:number)=>{
    const sheet=document.createElement('canvas')
    sheet.width=w
    sheet.height=h
    const map=new CanvasTexture(sheet)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    resources.push(map)
    return {map,ctx:sheet.getContext('2d')!}
  }
  const grain=canvas(128,128)
  const pixels=grain.ctx.createImageData(128,128)
  let seed=107
  for(let i=0;i<pixels.data.length;i+=4) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const value=192+(seed>>>27)*1.45
    pixels.data[i]=value
    pixels.data[i+1]=value-4
    pixels.data[i+2]=value-7
    pixels.data[i+3]=255
  }
  grain.ctx.putImageData(pixels,0,0)
  grain.ctx.fillStyle='#aaa7a0'
  grain.ctx.fillRect(0,0,128,1)
  grain.ctx.fillRect(0,0,1,128)
  grain.map.wrapS=grain.map.wrapT=RepeatWrapping
  granite.map=flooring.map=grain.map
  const weave=canvas(128,128)
  weave.ctx.fillStyle='#828789'
  weave.ctx.fillRect(0,0,128,128)
  for(let row=0;row<64;row++) {
    for(let column=0;column<64;column++) {
      const level=138+(column*23+row*17+(row^column)*19)%93
      weave.ctx.fillStyle=`rgb(${level},${level},${level})`
      weave.ctx.fillRect(column*2+(row%2),row*2,1,2)
    }
  }
  weave.map.wrapS=weave.map.wrapT=RepeatWrapping
  weave.map.repeat.set(3,3)
  upholstery.map=weave.map
  const floor=new PlaneGeometry(right-left,back-front)
  const uv=floor.attributes.uv
  for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*(right-left)/.58,uv.getY(i)*(back-front)/.58)
  const surface=new Mesh(floor,flooring)
  surface.rotation.x=-Math.PI/2
  surface.position.set((left+right)/2,campusB1+.014,-(front+back)/2)
  campus.add(surface)
  resources.push(floor)

  put(plaster,(left+right)/2,3.227,(front+back)/2,right-left,.068,back-front)
  for(const v of [front,back]) {
    put(plaster,(left+right)/2,1.62,v,right-left,3.24,.154)
    put(strip,(left+right)/2,.071,v,right-left,.14,.174)
  }
  put(plaster,left,1.62,(front+back)/2,.16,3.24,back-front)
  const firstSlat=front+.085
  const slatPitch=.101
  const slatWidth=.064
  for(let v=firstSlat;v<back-.05;v+=slatPitch) {
    put(slatReveal,left+.109,1.61,v,.073,3.16,slatWidth)
    put(whiteSlat,left+.151,1.61,v,.012,3.16,slatWidth)
  }
  put(light,left+2.13,3.183,front+4.63,2.55,.014,3.3)
  put(strip,left+.124,.07,(front+back)/2,.055,.14,back-front)

  const cylinders=new Map<MeshStandardMaterial|MeshBasicMaterial,[number,number,number,number,number][]>()
  function round(material:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number) {
    const shape:[number,number,number,number,number]=[u,h,v,w,y]
    const items=cylinders.get(material)
    if(items) items.push(shape)
    else cylinders.set(material,[shape])
  }
  for(let v=front+1.13;v<back-.40;v+=1.8) {
    for(const u of [left+1.04,right-.88]) {
      round(stainless,u,3.201,v,.189,.024)
      round(light,u,3.184,v,.140,.016)
    }
  }
  for(const [l,f,r,b] of crimsonPiers) {
    put(granite,(l+r)/2,1.62,(f+b)/2,r-l,3.24,b-f)
    for(const height of [.17,.82,1.62,2.51,3.13]) put(strip,(l+r)/2,height,(f+b)/2,r-l+.016,.115,b-f+.016)
  }
  const {u:edge,v:pivot,start,end,leaf}=crimsonDoor
  for(const [f,b] of [[front,start],[end,back]]) {
    const span=b-f, sections=Math.round(span/1.183)
    put(glass,edge,1.55,(f+b)/2,.031,3.10,span)
    for(let i=0;i<=sections;i++) put(mullion,edge,1.55,f+span*i/sections,.069,3.10,.052)
    for(const h of [.046,3.05]) put(mullion,edge,h,(f+b)/2,.072,.071,span)
  }
  put(stainless,edge,2.755,pivot,.105,.065,end-start)
  put(glass,edge,2.93,pivot,.028,.288,end-start)
  put(glass,edge,1.355,pivot,leaf*2,2.68,.025)
  for(const h of [.038,2.702]) put(stainless,edge,h,pivot,leaf*2,.06,.058)
  for(const u of [edge-leaf+.02,edge+leaf-.02]) put(stainless,u,1.37,pivot,.041,2.73,.047)
  for(const v of [pivot-.043,pivot+.043]) put(stainless,edge+leaf-.18,1.16,v,.036,.48,.027)
  round(stainless,edge,.036,pivot,.105,.067)

  const roomSign=canvas(680,182)
  roomSign.ctx.fillStyle='#e3ded4'
  roomSign.ctx.fillRect(0,0,680,182)
  roomSign.ctx.fillStyle='#6f1c32'
  roomSign.ctx.fillRect(0,0,141,182)
  roomSign.ctx.font='600 51px system-ui,sans-serif'
  roomSign.ctx.fillStyle='#fff4e9'
  roomSign.ctx.fillText('107A',11,109)
  roomSign.ctx.fillStyle='#522233'
  roomSign.ctx.fillText('크림슨센터',163,76)
  roomSign.ctx.font='600 29px system-ui,sans-serif'
  roomSign.ctx.fillText('KU PRIDE CLUB LOUNGE',163,130)
  graphic(roomSign.map,edge+.049,2.52,end+1.08,1.42,.38,Math.PI/2)

  const crest=new TextureLoader().load(crestUrl)
  crest.colorSpace=SRGBColorSpace
  resources.push(crest)
  const wall=canvas(660,700)
  wall.ctx.fillStyle='#8e2734'
  wall.ctx.fillRect(0,0,660,700)
  wall.ctx.font='500 68px Arial,sans-serif'
  wall.ctx.fillStyle='#e4d9cf'
  wall.ctx.fillText('PRIDE KU',47,139)
  graphic(wall.map,left+2.30,2.05,front+.088,1.94,1.98,Math.PI)
  const mat=canvas(768,768)
  mat.ctx.fillStyle='#ba2938'
  mat.ctx.beginPath()
  mat.ctx.arc(384,384,375,0,Math.PI*2)
  mat.ctx.fill()
  mat.ctx.strokeStyle='#262322'
  for(const radius of [365,302]) {
    mat.ctx.lineWidth=radius===365?9:6
    mat.ctx.beginPath()
    mat.ctx.arc(384,384,radius,0,Math.PI*2)
    mat.ctx.stroke()
  }
  const university='KOREA UNIVERSITY'
  mat.ctx.font='600 50px Arial,sans-serif'
  mat.ctx.fillStyle='#242321'
  mat.ctx.textAlign='center'
  const letterWidths=[...university].map(letter=>mat.ctx.measureText(letter).width)
  let arc=-letterWidths.reduce((sum,width)=>sum+width,0)*.5
  for(const [i,letter] of [...university].entries()) {
    const width=letterWidths[i]
    mat.ctx.save()
    mat.ctx.translate(384,384)
    mat.ctx.rotate((arc+width*.5)/321)
    mat.ctx.fillText(letter,0,-314)
    mat.ctx.restore()
    arc+=width
  }
  const areaRug=graphic(mat.map,left+2.36,.021,front+4.09,3.05,3.05,0,true)
  areaRug.rotation.z=Math.PI

  const mural=canvas(1200,864)
  const muralStart=back-6.70, muralWidth=5.76
  graphic(mural.map,left+.159,1.70,muralStart+muralWidth/2,muralWidth,2.83,Math.PI/2)
  const display=canvas(848,128)
  display.ctx.fillStyle='#54212c'
  display.ctx.fillRect(0,0,848,128)
  display.ctx.fillStyle='#ffdeb1'
  display.ctx.font='bold 62px Arial,sans-serif'
  display.ctx.textAlign='center'
  display.ctx.fillText('KU PRIDE CLUB LOUNGE',424,85)
  const screens=[canvas(360,295),canvas(360,295)]
  for(const [i,{ctx}] of screens.entries()) {
    ctx.fillStyle=i?'#dce0dc':'#38202a'
    ctx.fillRect(0,0,360,295)
    ctx.fillStyle=i?'#802332':'#f1d7d2'
    ctx.textAlign='center'
    ctx.font='bold 23px Arial,sans-serif'
    ctx.fillText(i?'KU PRIDE CLUB':'PRIDE KU',180,112)
    if(i) {
      for(let y=136;y<250;y+=13) ctx.fillRect(111,y,138-(y%4)*14,2)
    }
  }

  const tiger=new Image()
  tiger.onload=()=>{
    const image=document.createElement('canvas')
    image.width=tiger.naturalWidth
    image.height=tiger.naturalHeight
    const ink=image.getContext('2d')!
    ink.drawImage(tiger,0,0)
    const source=ink.getImageData(0,0,image.width,image.height)
    const original=new Uint8ClampedArray(source.data)
    for(const [target,color,highlight,x,y,w,h] of [
      [wall.ctx,[231,220,209],true,274,149,470,455],
      [mat.ctx,[32,30,29],false,164,172,455,435],
    ] as const) {
      for(let i=0;i<source.data.length;i+=4) {
        const gold=Math.max(0,Math.min(1,(original[i]-original[i+2]-12)/58))
        source.data[i]=color[0]
        source.data[i+1]=color[1]
        source.data[i+2]=color[2]
        source.data[i+3]=original[i+3]*(highlight?gold:1-gold)
      }
      ink.putImageData(source,0,0)
      target.drawImage(image,x,y,w,h)
    }
    for(let i=0;i<source.data.length;i+=4) {
      const gold=Math.max(0,Math.min(1,(original[i]-original[i+2]-12)/58))
      source.data[i]=131
      source.data[i+1]=15
      source.data[i+2]=42
      source.data[i+3]=original[i+3]*gold
    }
    ink.putImageData(source,0,0)
    mural.ctx.drawImage(image,-28,-53,1270,953)
    mural.ctx.globalCompositeOperation='destination-in'
    mural.ctx.beginPath()
    for(let v=firstSlat;v<muralStart+muralWidth;v+=slatPitch) {
      const x=(v-muralStart-slatWidth/2)/muralWidth*1200
      mural.ctx.rect(x,0,1200*slatWidth/muralWidth,864)
    }
    mural.ctx.fill()
    mural.ctx.globalCompositeOperation='source-over'
    wall.map.needsUpdate=mat.map.needsUpdate=mural.map.needsUpdate=true
  }
  tiger.src=tigerUrl
  resources.push({dispose() { tiger.onload=null }})

  for(const fitting of crimsonFittings) {
    const {kind,u,v,w,d}=fitting
    if(kind==='desk') {
      put(enamel,u,.545,v,w,1.09,d)
      put(enamel,u,1.104,v,w+.016,.035,d+.018)
      put(strip,u,.031,v,w-.057,.061,d-.057)
      graphic(crest,u,.69,v+d/2+.009,.242,.327,Math.PI)
    } else if(kind==='cabinet') {
      put(cherry,u,.53,v,w,1.06,d)
      for(const dx of [-.45,.45]) {
        put(oxide,u+dx,.56,v+d/2,.017,.93,.017)
      }
      for(let i=0;i<8;i++) {
        const x=u-.80+i*.226, h=.134+(i%3)*.031
        put(enamel,x,1.064+h/2,v+.099,.165,h,.035,0,(i%3-1)*.07)
        put(i%2?oxide:slat,x,1.073+h/2,v+.120,.126,h-.045,.005)
      }
    } else if(kind==='banner') {
      put(velvet,u,1.542,v,w,1.18,.037)
      put(gilt,u,2.157,v,w+.16,.035,.045)
      put(gilt,u,.952,v,w+.012,.037,.039)
      for(let i=0;i<22;i++) put(gilt,u-w/2+i*w/21,.914,v,.010,.078,.020)
      for(const side of [-1,1]) put(stainless,u+side*.121,.455,v,.024,.92,.024,0,side*.20)
      graphic(crest,u,1.528,v+.022,.243,.329,Math.PI)
    } else if(kind==='stand') {
      put(slat,u,.57,v,.054,1.02,.056)
      put(slat,u,1.087,v,w,.052,d)
      put(slat,u,.034,v,w*.93,.065,d*.95)
      for(let i=0;i<5;i++) put(enamel,u+i*.009,1.124+i*.019,v,.329,.013,.235)
    } else if(kind==='chair') {
      put(upholstery,u,.471,v,w,.069,.43)
      put(upholstery,u,.711,v+.184,w,.429,.063,0,.045)
      for(const x of [-.181,.181]) for(const z of [-.169,.169]) put(slat,u+x,.218,v+z,.043,.437,.044)
    } else if(kind==='sofa') {
      const {facing}=fitting
      const cushions=d>1?2:1
      for(let i=0;i<cushions;i++) {
        const offset=(i+.5)*d/cushions-d/2
        put(upholstery,u+.032*facing,.422,v+offset,w-.17,.17,d/cushions-.062)
        put(upholstery,u-w*.34*facing,.727,v+offset,.166,.44,d/cushions-.079)
      }
      for(const side of [-1,1]) {
        const z=v+side*(d/2-.035)
        put(walnut,u,.641,z,w,.066,.050)
        put(walnut,u,.326,z,w,.050,.050)
        for(const leg of [-1,1]) put(walnut,u+leg*(w/2-.081),.330,z,.055,.63,.050,0,leg*.116)
      }
    } else if(kind==='table') {
      put(walnut,u,.487,v,w,.055,d)
      for(const x of [-.25,.25]) for(const z of [-d*.38,d*.38]) {
        put(walnut,u+x,.230,v+z,.043,.47,.044,0,-x*.63)
      }
      put(stainless,u,.535,v,.103,.042,d*.48)
      for(let i=0;i<8;i++) {
        put(leafGreen,u+(i%3-1)*.03,.585+(i%3)*.014,v+d*(i/18-.195),.065,.10,.055,i*.60,(i%2-.5)*.43)
      }
      for(const side of [-1,1]) {
        put(enamel,u+side*.186,.521,v+side*.10,.21,.009,.305,side*.08)
        put(cherry,u+side*.189,.527,v+side*.145,.172,.004,.072,side*.08)
      }
    } else if(kind==='dining') {
      for(const z of [v-.50,v+.50]) {
        round(enamel,u,.751,z,.69,.058)
        for(const x of [-.185,.185]) for(const off of [-.17,.17]) put(slat,u+x,.36,z+off,.042,.72,.041)
        for(const side of [-1,1]) {
          const x=u+side*.451
          put(sand,x,.438,z,.393,.080,.397)
          put(sand,x+side*.165,.620,z,.063,.34,.389)
          for(const dx of [-.127,.127]) for(const dz of [-.135,.135]) put(slat,x+dx,.202,z+dz,.040,.405,.040)
        }
      }
    } else if(kind==='display') {
      graphic(display.map,left+.178,2.69,v,2.36,.356,Math.PI/2)
      for(const [i,dz] of [-.55,.55].entries()) {
        put(charcoal,left+.184,2.06,v+dz,.085,.72,.87)
        graphic(screens[i].map,left+.229,2.062,v+dz,.797,.646,Math.PI/2)
        put(enamel,u+.077,.992,v+dz,.030,.42,.452,0,.20)
        put(cherry,u+.118,.931,v+dz,.038,.16,.404,0,.20)
      }
      for(let dz=-d*.48;dz<=d*.48;dz+=.085) {
        put(whiteSlat,u-.037,.67,v+dz,.042,.83,.050,0,-.13)
        put(whiteSlat,u,.865,v+dz,.433,.057,.050)
      }
    } else {
      round(charcoal,u,.26,v,w,.52)
      round(strip,u,.516,v,w*.91,.029)
      round(slat,u,.984,v,.047,.955)
      const foliage=new SphereGeometry(.5,8,6)
      resources.push(foliage)
      const matrix=new Matrix4()
      const scale=new Vector3()
      for(const [level,color] of ['#29402b','#3b5937','#536d3b'].entries()) {
        const mesh=new InstancedMesh(foliage,standard(color),38)
        for(let i=0;i<mesh.count;i++) {
          const angle=(i+level*38)*2.39996
          const radius=.062+(i%11)*.024
          const y=1.18+(i%13)*.055+level*.051
          matrix.makeRotationY(angle)
          matrix.scale(scale.set(.22+(i%4)*.029,.098+(i%3)*.018,.127))
          matrix.setPosition(u+Math.cos(angle)*radius,campusB1+y,-v+Math.sin(angle)*radius)
          mesh.setMatrixAt(i,matrix)
        }
        mesh.computeBoundingSphere()
        campus.add(mesh)
        resources.push(mesh)
      }
    }
  }
  const roundGeometry=new CylinderGeometry(.5,.5,1,20)
  const matrix=new Matrix4()
  resources.push(roundGeometry)
  for(const [material,items] of cylinders) {
    const mesh=new InstancedMesh(roundGeometry,material,items.length)
    for(const [i,[u,h,v,w,y]] of items.entries()) mesh.setMatrixAt(i,matrix.makeScale(w,y,w).setPosition(u,campusB1+h,-v))
    mesh.computeBoundingSphere()
    campus.add(mesh)
    resources.push(mesh)
  }
  return {dispose() { for(const resource of resources) resource.dispose() }}
}
