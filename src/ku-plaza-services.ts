import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, RingGeometry, SRGBColorSpace, TextureLoader,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1, plazaClinicDoors, plazaServiceBoards, plazaServiceFixtures, plazaServiceFrontPiers,
  plazaServiceKiosks, plazaServiceRooms, plazaServiceWalls, plazaServicesLintel, plazaServicesPartition,
} from './ku-campus-layout'
import crestUrl from './assets/ku-campus-crest.png'

export function addPlazaServices(scene:Group, batch:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  const finish=(color:string,roughness=.62,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.11})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.15;
        reflectedLight.directSpecular *= 0.32;
        reflectedLight.indirectDiffuse *= 0.79;
      `)
    }
    resources.push(material)
    return material
  }
  const plaster=finish('#e0dfd4'), gray=finish('#b8b9b3'), floor=finish('#9b9d96',.37)
  const mint=finish('#577f78'), navy=finish('#203535'), white=finish('#e8e9df'), grayChair=finish('#5c776f')
  const anodized=finish('#1d2326',.31,.44), chrome=finish('#abafaa',.28,.57)
  const cabinet=finish('#a1a49f'), teal=finish('#467e79'), dark=finish('#242529')
  const floorBorder=finish('#543538',.39), kioskBezel=finish('#272c2b',.47)
  const clear=finish('#7faaa6',.25,.13), privacy=finish('#bfcfc9',.49)
  clear.transparent=privacy.transparent=true
  clear.depthWrite=privacy.depthWrite=false
  clear.opacity=.18
  privacy.opacity=.88
  const lighting=new MeshBasicMaterial({color:'#fff7e3',side:DoubleSide})
  resources.push(lighting)
  const box=(m:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number)=>
    batch.box(m,u,campusB1+h,-v,w,y,d)
  const flat=(g:PlaneGeometry|RingGeometry,m:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number)=>
    mount(g,m,u,h,v,-Math.PI/2,0)
  function mount(g:PlaneGeometry|RingGeometry|CylinderGeometry,m:MeshStandardMaterial|MeshBasicMaterial,
    u:number,h:number,v:number,tilt:number,yaw:number) {
    const mesh=new Mesh(g,m)
    mesh.position.set(u,campusB1+h,-v)
    mesh.rotation.set(tilt,yaw,0,'YXZ')
    scene.add(mesh)
    resources.push(g)
    return mesh
  }
  function artwork(w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void) {
    const texture=new PaintedTexture(w,h,draw)
    texture.colorSpace=SRGBColorSpace
    texture.anisotropy=4
    resources.push(texture)
    return texture
  }
  function imagePlane(map:CanvasTexture|ReturnType<TextureLoader['load']>,u:number,h:number,v:number,
    w:number,y:number,yaw=Math.PI,tilt=0) {
    const ink=new MeshBasicMaterial({map,transparent:true,alphaTest:.10,toneMapped:false})
    resources.push(ink)
    return mount(new PlaneGeometry(w,y),ink,u,h,v,tilt,yaw)
  }
  const terrazzo=artwork(128,128,ctx=>{
    const patch=ctx.createImageData(128,128)
    let seed=111
    for(let i=0;i<patch.data.length;i+=4) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const grain=172+(seed>>>26)
      patch.data[i]=grain
      patch.data[i+1]=grain
      patch.data[i+2]=grain-4
      patch.data[i+3]=255
    }
    ctx.putImageData(patch,0,0)
  })
  terrazzo.wrapS=terrazzo.wrapT=RepeatWrapping
  floor.map=terrazzo
  floor.bumpMap=terrazzo
  floor.bumpScale=.010
  for(const {bounds:[l,f,r,b]} of plazaServiceRooms) {
    const geometry=new PlaneGeometry(r-l,b-f)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(l+uv.getX(i)*(r-l))/.58,(f+uv.getY(i)*(b-f))/.58)
    flat(geometry,floor,(l+r)/2,.015,(f+b)/2)
    box(plaster,(l+r)/2,3.22,(f+b)/2,r-l,.069,b-f)
    for(let u=l+1.16;u<r-.65;u+=2.06) for(let v=f+1.07;v<b-.58;v+=2.14) {
      box(gray,u,3.181,v,.58,.028,.58)
      box(lighting,u,3.164,v,.533,.014,.533)
    }
  }
  for(const [l,f,r,b] of plazaServiceWalls) {
    box(plaster,(l+r)/2,1.61,(f+b)/2,r-l+.17,3.22,b-f+.17)
    box(gray,(l+r)/2,.066,(f+b)/2,r-l+.191,.132,b-f+.191)
  }
  for(const [l,f,r,b] of plazaServiceFrontPiers) {
    box(plaster,(l+r)/2,1.62,(f+b)/2,r-l,3.24,b-f)
    box(gray,(l+r)/2,.069,(f+b)/2,r-l+.02,.138,b-f+.02)
  }
  for(const [u,f,,b] of plazaServicesPartition) {
    box(clear,u,1.61,(f+b)/2,.027,3.22,b-f)
    for(const h of [.043,3.19]) box(anodized,u,h,(f+b)/2,.088,.072,b-f)
    for(const v of [f,b]) box(anodized,u,1.61,v,.081,3.22,.064)
  }

  const front=plazaServicesLintel
  const rowLeft=plazaServiceRooms[0].bounds[0]
  const rowRight=plazaServiceRooms[1].bounds[2]
  box(floorBorder,(rowLeft+rowRight)/2,.018,front+1.06,rowRight-rowLeft,.015,.146)
  for(let u=rowLeft+1.4;u<rowRight-1;u+=2.94) {
    const v=front+3.41
    for(const side of [-1,1]) {
      box(floorBorder,u,.018,v+side*1.11,2.343,.015,.123)
      box(floorBorder,u+side*1.11,.018,v,.123,.015,2.22)
    }
    box(anodized,u,.019,v,.29,.015,.29)
  }
  function plaque(u:number,h:number,v:number,name:string,english:string,number:string,w=.49,y=.30) {
    const map=artwork(688,408,ctx=>{
      ctx.fillStyle='#1b2326'
      ctx.fillRect(0,0,688,408)
      ctx.fillStyle='#f2eee6'
      ctx.font='600 100px system-ui,sans-serif'
      ctx.fillText(name,30,143,625)
      ctx.font='600 46px system-ui,sans-serif'
      ctx.fillText(english,30,214,625)
      ctx.font='600 58px system-ui,sans-serif'
      ctx.fillText(number,30,342)
    })
    return imagePlane(map,u,h,v,w,y)
  }
  function frostedPane(u:number,v:number,width:number) {
    box(clear,u,1.59,v,width,3.18,.019)
    for(const [h,height] of [[.179,.066],[.274,.077],[1.015,1.326],[1.743,.082]]) {
      box(privacy,u,h,v+.012,width,height,.019)
    }
  }
  function lettering(u:number,name:string,english:readonly string[],number:string) {
    const map=artwork(438,840,ctx=>{
      ctx.fillStyle='#121b1d'
      ctx.font='700 68px system-ui,sans-serif'
      ctx.fillText(name,23,94,395)
      ctx.font='600 55px system-ui,sans-serif'
      for(const [i,line] of english.entries()) ctx.fillText(line,24,197+i*65,390)
      ctx.font='600 89px system-ui,sans-serif'
      ctx.fillText(number,24,747,395)
    })
    imagePlane(map,u,1.00,front+.026,.69,1.40)
  }
  for(const {number,name,english,bounds:[l,,r],opening:[left,right]} of plazaServiceRooms) {
    for(const [a,b] of [[l,left],[right,r]]) {
      const count=Math.max(1,Math.ceil((b-a)/1.26)), width=(b-a)/count
      for(let i=0;i<count;i++) {
        const edge=a+i*width
        frostedPane(edge+width/2,front,width-.063)
        box(anodized,edge,1.60,front,.066,3.20,.109)
      }
    }
    for(const h of [.041,3.178]) box(anodized,(l+r)/2,h,front,r-l,.082,.10)
    for(const u of [left,right]) {
      box(anodized,u,1.60,front,.079,3.20,.121)
      // 90° outward-opening leaves, as drawn in plan.
      const depth=.96, v=front+depth/2
      box(clear,u,1.144,v,.024,2.21,depth)
      box(privacy,u+.014,1.037,v,.024,1.33,depth)
      for(const h of [.038,2.255]) box(anodized,u,h,v,.071,.067,depth)
      box(anodized,u,1.15,front+depth-.022,.069,2.29,.052)
      for(const off of [-.048,.048]) box(anodized,u+off,1.10,front+depth-.153,.032,.77,.028)
    }
    const middle=(left+right)/2
    box(clear,middle,2.72,front,right-left,.85,.023)
    box(anodized,middle,2.287,front,right-left,.094,.14)
    plaque(left-.37,2.55,front+.081,name,english.join(' '),number)
    lettering(left-.59,name,english,number)
  }
  plaque(plazaServiceRooms[1].opening[1]+.40,2.54,front+.081,
    '의료공제','MEDICAL EXPENSE DEDUCTION CENTER','B112J')
  lettering(plazaServiceRooms[1].opening[1]+.51,'의료공제',['MEDICAL','EXPENSE','DEDUCTION','CENTER'],'B112J')

  for(const {u,v,width,axis,room} of plazaClinicDoors) {
    const side=axis==='u'
    if(side) {
      for(const z of [v,v+width]) box(anodized,u,1.08,z,.075,2.16,.061)
      box(anodized,u,2.15,v+width/2,.091,.069,width)
      box(teal,u+width/2,1.07,v,width,2.12,.038)
      box(chrome,u+width-.113,1.03,v+.038,.078,.041,.041)
      plaque(u-.30,2.40,v+width*.50,room,'KU HEALTH CARE','',.48,.21).rotation.y=-Math.PI/2
    } else {
      for(const x of [u,u+width]) box(anodized,x,1.08,v,.061,2.16,.075)
      box(anodized,u+width/2,2.15,v,width,.069,.091)
      box(teal,u,1.07,v-width/2,.038,2.12,width)
      box(chrome,u+.038,1.03,v-width+.11,.041,.041,.078)
    }
  }

  const crest=new TextureLoader().load(crestUrl)
  crest.colorSpace=SRGBColorSpace
  resources.push(crest)
  const machineLabel=artwork(700,106,ctx=>{
    ctx.fillStyle='#6c2035'
    ctx.fillRect(0,0,700,106)
    ctx.font='700 56px system-ui,sans-serif'
    ctx.fillStyle='#f4f1e9'
    ctx.textAlign='center'
    ctx.fillText('스 마 트 자 동 발 급 기',350,74,651)
  })
  const instructions=artwork(670,620,ctx=>{
    ctx.fillStyle='#eae8e2'
    ctx.fillRect(0,0,670,620)
    ctx.fillStyle='#70293a'
    ctx.fillRect(72,32,526,73)
    ctx.fillStyle='#fff'
    ctx.font='600 38px system-ui,sans-serif'
    ctx.fillText('증명 발급 시 유의사항',129,82)
    for(let i=0;i<5;i++) {
      const y=163+i*83
      ctx.fillStyle='#722239'
      ctx.font='600 35px system-ui,sans-serif'
      ctx.fillText(String(i+1),61,y)
      ctx.fillStyle='#777b76'
      for(const line of [0,19,38]) ctx.fillRect(111,y-16+line,455-(i*17+line)%80,4)
    }
  })
  const kioskScreen=artwork(620,370,ctx=>{
    ctx.fillStyle='#bdc9bc'
    ctx.fillRect(0,0,620,370)
    ctx.fillStyle='#742d43'
    ctx.fillRect(176,80,270,57)
    ctx.font='600 31px system-ui,sans-serif'
    ctx.fillStyle='#f3efdf'
    ctx.fillText('증명서 발급',231,121)
    ctx.fillStyle='#6d8078'
    for(let i=0;i<4;i++) ctx.fillRect(120,166+i*29,250-i*18,6)
  })
  for(const [u,v] of plazaServiceKiosks) {
    box(dark,u,.83,v,.628,1.66,.518)
    box(white,u,.527,v+.093,.529,.976,.350)
    box(dark,u,.748,v+.272,.373,.128,.029)
    box(chrome,u,.771,v+.293,.314,.034,.022)
    box(white,u,1.685,v-.044,.625,.286,.314)
    box(white,u,1.864,v-.048,.636,.115,.348)
    imagePlane(machineLabel,u,1.861,v+.130,.566,.084)
    imagePlane(instructions,u,1.660,v+.120,.407,.228)
    mount(new PlaneGeometry(.521,.374),kioskBezel,u,1.265,v+.245,-.39,Math.PI)
    imagePlane(kioskScreen,u,1.266,v+.256,.454,.311,Math.PI,-.39)
    imagePlane(crest,u,.488,v+.278,.150,.204)
    for(const side of [-1,1]) box(dark,u+side*.249,.045,v+.129,.057,.08,.108)
  }
  for(const {u,v,title,english} of plazaServiceBoards) {
    const map=artwork(550,1400,ctx=>{
      ctx.fillStyle='#a6a6a5'
      ctx.fillRect(0,0,550,1400)
      ctx.fillStyle='#741d34'
      ctx.fillRect(0,0,550,221)
      ctx.fillRect(0,1290,550,110)
      ctx.fillStyle='#f3efea'
      ctx.textAlign='center'
      ctx.font='600 56px system-ui,sans-serif'
      ctx.fillText(title,275,113,510)
      ctx.font='500 36px system-ui,sans-serif'
      ctx.fillText(english,275,166,510)
      ctx.fillText('고려대학교',275,1366)
      for(const [i,x,y] of [[0,28,256],[1,286,432],[2,62,806],[3,275,917]]) {
        ctx.fillStyle='#e8e8e0'
        ctx.fillRect(x,y,168+i*13,236-i*16)
        ctx.fillStyle='#697a73'
        for(let line=0;line<7;line++) ctx.fillRect(x+16,y+44+line*18,126+i*5-line*6,3)
      }
    })
    box(cabinet,u,.91,v,.54,1.76,.059)
    box(chrome,u,.045,v,.59,.09,.43)
    imagePlane(map,u,.91,v+.037,.486,1.68)
  }

  for(const {type,u,v,w,d} of plazaServiceFixtures) {
    if(type==='counter') {
      box(mint,u,.523,v,w,1.047,d)
      box(white,u,1.075,v,w+.072,.065,d+.068)
      const aligned=w>d, span=aligned?w:d
      for(let a=-span/2+.034;a<span/2;a+=.055) {
        box(teal,u+(aligned?a:w*.5),.547,v+(aligned?d*.5:a),.023,.90,.023)
      }
      for(const side of [-.23,.24]) {
        const x=u+(aligned?span*side:0), z=v+(aligned?0:span*side)
        box(dark,x,1.30,z,.44,.299,.069)
        box(chrome,x,1.13,z,.119,.062,.141)
      }
    } else if(type==='chairs') {
      const count=Math.round(w/.54), pitch=w/count
      for(let i=0;i<count;i++) {
        const x=u+(i-(count-1)*.5)*pitch
        box(grayChair,x,.462,v,pitch-.047,.081,d-.084)
        box(grayChair,x,.722,v-d*.37,pitch-.049,.465,.081)
        for(const xSign of [-1,1]) for(const zSign of [-1,1]) {
          box(chrome,x+xSign*(pitch/2-.071),.219,v+zSign*(d/2-.093),.027,.439,.027)
        }
      }
    } else if(type==='bed') {
      box(chrome,u,.346,v,w,.075,d)
      box(white,u,.453,v,w,.177,d-.028)
      box(teal,u,.553,v+.24,w-.023,.044,d-.513)
      box(white,u,.551,v-d*.33,w-.083,.092,.404)
      for(const x of [-.221,.221]) for(const z of [-.71,.71]) box(chrome,u+x,.185,v+z,.041,.37,.041)
    } else if(type==='desk') {
      box(white,u,.76,v,w,.057,d)
      for(const x of [-w*.40,w*.40]) box(chrome,u+x,.365,v,.056,.725,d-.13)
      box(cabinet,u+.228,.838,v+.09,.41,.096,.28)
    } else {
      box(cabinet,u,.54,v,w,1.08,d)
      box(white,u,1.086,v,w+.04,.051,d+.035)
    }
  }
  const [oneStop]=plazaServiceRooms
  const [lo,,hi]=oneStop.bounds
  const counterMark=artwork(768,155,ctx=>{
    ctx.fillStyle='#274956'
    ctx.fillRect(0,0,768,155)
    ctx.font='600 64px Arial,sans-serif'
    ctx.fillStyle='#e2eeef'
    ctx.fillText('ONE-STOP SERVICE CENTER',26,102,715)
  })
  imagePlane(counterMark,(lo+hi)/2,2.36,oneStop.bounds[1]+.091,2.3,.458)
  for(const [du,dv,r,h] of [[-1.38,72.47,1.36,2.986],[.71,71.64,1.57,2.994],
    [1.28,73.59,.72,2.944],[-.45,74.51,1.20,3.047]]) {
    const u=(lo+hi)/2+du,v=front-(75.277-dv)
    mount(new CylinderGeometry(r,r,.060,56,1,true),chrome,u,h,v,0,0)
    flat(new RingGeometry(r-.047,r,56),lighting,u,h-.031,v)
    for(const angle of [0,Math.PI*2/3,Math.PI*4/3]) {
      box(chrome,u+Math.cos(angle)*(r-.051),(h+3.20)/2,v+Math.sin(angle)*(r-.051),.008,3.20-h,.008)
    }
  }
  return {dispose() { for(const resource of resources) resource.dispose() }}
}
