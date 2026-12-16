import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, gongChaFittings, gongChaFloors, gongChaFront, gongChaWalls } from './ku-campus-layout'

export function addPlazaGongCha(scene:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.62,metalness=0)=>{
    const mat=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.11})
    mat.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.20;
        reflectedLight.directSpecular *= 0.30;
        reflectedLight.indirectDiffuse *= 0.82;
      `)
    }
    assets.push(mat)
    return mat
  }
  const plaster=finish('#d5cdbd'), tile=finish('#a39b90',.45), wood=finish('#8f6544',.56)
  const dark=finish('#2d2b29',.38,.20), travertine=finish('#a9a08f'), burgundy=finish('#8e2335')
  const steel=finish('#959592',.38,.46), cushion=finish('#47352e'), white=finish('#e3ded2')
  const bronze=finish('#a7834f',.39,.30), plant=finish('#425835'), leaves=finish('#637747')
  const glass=finish('#8bb3a6',.24,.17)
  glass.transparent=true
  glass.depthWrite=false
  glass.opacity=.23
  const glow=new MeshBasicMaterial({color:'#ffe0a1'})
  const LED=new MeshBasicMaterial({color:'#fff4de'})
  assets.push(glow,LED)
  const box=(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number,yaw=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,yaw)
  const artwork=(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void)=>{
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function picture(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw=-Math.PI/2,tilt=0) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.11,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const m=new Mesh(geometry,material)
    m.rotation.set(tilt,yaw,0,'YXZ')
    m.position.set(u,campusB1+h,-v)
    scene.add(m)
    assets.push(material,geometry)
  }
  const woodMap=artwork(256,128,ctx=>{
    let state=109
    const grain=ctx.createImageData(256,128)
    for(let y=0;y<128;y++) for(let x=0;x<256;x++) {
      const index=(y*256+x)*4
      state=(Math.imul(state,1664525)+1013904223)>>>0
      const fibre=10*Math.sin(y*.83+1.8*Math.sin(x*.034))+7*Math.cos(y*1.9+x*.037)
      const value=186+fibre+(state>>>29)-(y%16===0?18:0)
      grain.data.set([value,value-14,value-33,255],index)
    }
    ctx.putImageData(grain,0,0)
    ctx.fillStyle='#a0896c'
    for(let j=0;j<8;j++) ctx.fillRect((j*89)%256,j*16,1,16)
  })
  woodMap.wrapS=woodMap.wrapT=RepeatWrapping
  wood.map=woodMap
  const tileMap=artwork(96,96,ctx=>{
    const grain=ctx.createImageData(96,96)
    let state=118
    for(let i=0;i<grain.data.length;i+=4) {
      state=(Math.imul(state,1664525)+1013904223)>>>0
      const value=190+(state>>>27)
      grain.data.set([value,value-3,value-9,255],i)
    }
    ctx.putImageData(grain,0,0)
    ctx.fillStyle='#a4a098'
    ctx.fillRect(0,0,1,96)
    ctx.fillRect(0,0,96,1)
  })
  tileMap.wrapT=tileMap.wrapS=RepeatWrapping
  tile.map=tileMap
  tile.bumpMap=tileMap
  tile.bumpScale=.015
  const rounds=new Map<MeshStandardMaterial|MeshBasicMaterial,[number,number,number,number,number][]>()
  function round(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number) {
    const shape:[number,number,number,number,number]=[u,h,v,w,y]
    const list=rounds.get(mat)
    if(list) list.push(shape)
    else rounds.set(mat,[shape])
  }
  for(const [l,f,r,b] of gongChaFloors) {
    const geometry=new PlaneGeometry(r-l,b-f)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(l+uv.getX(i)*(r-l))/.60,(f+uv.getY(i)*(b-f))/.60)
    const floor=new Mesh(geometry,tile)
    floor.rotation.x=-Math.PI/2
    floor.position.set((l+r)/2,campusB1+.014,-(f+b)/2)
    scene.add(floor)
    assets.push(geometry)
    box(dark,(l+r)/2,3.239,(f+b)/2,r-l,.077,b-f)
  }
  for(const [l,f,r,b] of gongChaWalls) {
    box(plaster,(l+r)/2,1.618,(f+b)/2,r-l+.198,3.24,b-f+.198)
    box(travertine,(l+r)/2,.068,(f+b)/2,r-l+.226,.135,b-f+.226)
    for(const h of [.89,1.76,2.63]) box(travertine,(l+r)/2,h,(f+b)/2,r-l+.202,.012,b-f+.202)
  }
  const {u:front,extent:[start,end],opening:[low,high],leaf}=gongChaFront
  const mid=(low+high)/2
  for(const u of [front+1.23,front+3.32,front+5.3]) {
    box(dark,u,3.179,(start+end)/2,.036,.046,end-start-.49)
    for(let v=start+.67;v<end-.30;v+=1.44) {
      round(dark,u,3.048,v,.108,.206)
      round(LED,u,2.939,v,.080,.021)
    }
  }
  const facadeName=artwork(1136,224,ctx=>{
    ctx.font='700 174px Georgia,serif'
    ctx.fillStyle='#9e2334'
    ctx.fillText('Gong cha',30,185)
    ctx.fillStyle='#fff9ec'
    ctx.fillText('Gong cha',19,169)
    ctx.fillStyle='#b51c33'
    ctx.font='700 111px serif'
    ctx.fillText('貢茶',825,168)
  })
  const secondName=artwork(1024,132,ctx=>{
    ctx.font='700 72px system-ui,sans-serif'
    ctx.fillStyle='#3d332c'
    ctx.fillText('공차 고려대중앙광장점',15,95)
  })
  box(plaster,front,2.856,(start+end)/2,.184,.567,end-start)
  box(burgundy,front-.018,2.520,(start+end)/2,.196,.17,end-start)
  box(glow,front-.10,3.133,(start+end)/2,.033,.032,end-start-.10)
  picture(facadeName,front-.099,2.868,mid+.18,3.37,.590)
  picture(secondName,front-.101,2.636,start+.83,1.51,.193)
  for(const [a,b] of [[start,low],[high,end]]) {
    const count=Math.ceil((b-a)/1.22), span=(b-a)/count
    for(let i=0;i<count;i++) {
      const v=a+(i+.5)*span
      box(glass,front,1.24,v,.026,2.45,span-.061)
      for(const h of [.056,1.15,2.435]) box(dark,front,h,v,.087,.069,span)
      box(dark,front,1.24,a+i*span,.092,2.48,.066)
    }
  }
  for(const v of [low,high,end]) box(dark,front,1.241,v,.099,2.482,.075)
  for(const v of [low,high]) {
    const u=front-leaf/2
    box(glass,u,1.193,v,leaf,2.34,.023)
    for(const h of [.044,2.361]) box(dark,u,h,v,leaf,.057,.058)
    box(dark,front-leaf+.024,1.201,v,.052,2.40,.062)
    for(const offset of [-.033,.033]) box(dark,front-leaf+.177,1.16,v+offset,.033,.66,.032)
  }

  const posters=[
    ['초코바른','#2d2b2d','#72894b'],['빠다 고구마','#684584','#d6ac66'],['피넛 버터','#9c2638','#947259'],
    ['납작복숭아','#c78993','#d99952'],['미니 펄','#bb9632','#daa3a1'],['그린티','#79528d','#a7c54f'],
  ] as const
  const adverts=posters.map(([label,bg,drink])=>artwork(320,500,ctx=>{
    const backdrop=ctx.createLinearGradient(0,0,320,500)
    backdrop.addColorStop(0,bg)
    backdrop.addColorStop(1,'#262329')
    ctx.fillStyle=backdrop
    ctx.fillRect(0,0,320,500)
    ctx.fillStyle='#fff2d9'
    ctx.textAlign='center'
    ctx.font='700 39px system-ui,sans-serif'
    ctx.fillText(label,160,80,297)
    ctx.font='600 23px Arial,sans-serif'
    ctx.fillText('Gong cha',160,459,280)
    ctx.save()
    ctx.translate(160,270)
    ctx.rotate(-.075)
    const liquid=ctx.createLinearGradient(-75,0,80,0)
    liquid.addColorStop(0,'#e4c4a2')
    liquid.addColorStop(.46,drink)
    liquid.addColorStop(1,'#805948')
    ctx.fillStyle=liquid
    ctx.beginPath()
    ctx.moveTo(-83,-101)
    ctx.lineTo(83,-101)
    ctx.lineTo(64,115)
    ctx.quadraticCurveTo(3,130,-63,115)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle='#e0d8c7'
    ctx.beginPath()
    ctx.ellipse(0,-102,84,14,0,0,Math.PI*2)
    ctx.fill()
    ctx.fillStyle='#aa2037'
    ctx.fillRect(32,-163,10,69)
    ctx.fillRect(-16,-36,32,45)
    ctx.fillStyle='#4f3329'
    for(let i=0;i<25;i++) {
      ctx.beginPath()
      ctx.arc(-49+(i*27)%100,79+(i*17)%33,4+i%3,0,Math.PI*2)
      ctx.fill()
    }
    ctx.restore()
  }))
  for(const [i,v] of [end-.39,end-1.10,end-1.80,end-2.51,end-3.21,low-.43].entries()) {
    picture(adverts[i],front-.042,1.37,v,.62,i===5?1.18:.92)
  }
  box(steel,front-.023,.801,start+.31,.161,1.40,.58)
  for(const h of [.31,.80,1.16]) box(dark,front-.107,h,start+.31,.014,.029,.52)

  const menu=artwork(860,510,ctx=>{
    ctx.fillStyle='#b1d5e3'
    ctx.fillRect(0,0,860,510)
    ctx.fillStyle='#52564f'
    ctx.font='600 39px system-ui,sans-serif'
    ctx.fillText('Gong cha',42,64)
    for(const [i,title] of ['밀크티','오리지널 티','과일 믹스','스무디'].entries()) {
      const x=33+(i%2)*423, y=114+Math.floor(i/2)*181
      ctx.fillStyle='#822738'
      ctx.font='700 29px system-ui,sans-serif'
      ctx.fillText(title,x,y)
      for(let row=0;row<5;row++) {
        ctx.fillStyle='#637073'
        ctx.fillRect(x,y+17+row*23,191-row*8,4)
        ctx.fillRect(x+286,y+17+row*23,47,4)
      }
    }
  })
  const interiorMark=artwork(770,132,ctx=>{
    ctx.fillStyle='#a17e51'
    ctx.font='700 98px Georgia,serif'
    ctx.fillText('Gong cha 貢茶',12,105,742)
  })
  for(const {kind,u,v,w,d} of gongChaFittings) {
    if(kind==='counter') {
      box(wood,u,.531,v,w,1.02,d)
      box(dark,u,1.067,v,w+.057,.081,d+.055)
      box(dark,u,.057,v,w-.055,.115,d-.08)
      box(glow,u-w/2-.006,.124,v,.038,.042,d-.06)
      box(wood,u+.46,3.027,v,1.89,.198,d+.52)
      box(plaster,u-.52,3.002,v,.118,.245,d+.50)
      box(glow,u-.585,3.131,v,.022,.028,d+.47)
      picture(interiorMark,u-.585,3.006,v-.80,1.54,.206)
      for(const side of [-1,1]) {
        const z=v+side*.718
        box(dark,u+.64,2.472,z,.091,.842,1.42)
        picture(menu,u+.590,2.469,z,1.354,.794)
        box(dark,u+.67,2.946,z,.028,.121,.039)
      }
      for(let i=0;i<6;i++) picture(adverts[i],u-.604,1.214,v-1.33+i*.45,.326,.296)
      box(dark,u+.06,1.232,v+1.12,.367,.266,.342)
      box(steel,u-.253,1.149,v+1.025,.196,.092,.169)
    } else if(kind==='prep') {
      box(wood,u,.507,v,w,1.015,d)
      box(white,u,1.059,v,w+.026,.086,d+.03)
      box(wood,u+.201,2.72,v,.288,.523,d)
      box(glow,u+.049,2.445,v,.036,.029,d-.19)
      for(let i=0;i<8;i++) {
        const z=v-1.39+i*.383
        box(i%2===0?steel:dark,u,1.249,z,.396,.301,.288)
        round(white,u-.13,1.471,z-.06,.109,.235)
        round(burgundy,u-.12,1.413,z+.073,.081,.137)
      }
    } else if(kind==='kiosk') {
      box(white,u,.611,v,w,1.222,d)
      box(dark,u,1.434,v+.048,w-.035,.518,.187)
      picture(adverts[u>gongChaFront.u+2?1:5],u,1.437,v+.15,w-.115,.451,Math.PI,-.17)
      box(dark,u,1.102,v+d/2+.002,.194,.065,.050)
      box(burgundy,u-.143,1.107,v+d/2+.021,.049,.064,.026)
      box(steel,u,.052,v,w+.03,.104,d+.029)
    } else if(kind==='table') {
      box(wood,u,.725,v,w,.070,d)
      box(dark,u,.356,v,.077,.695,.077)
      box(dark,u,.018,v,w-.22,.033,d-.15)
      for(const side of [-1,1]) {
        const x=u+side*(w*.5+.14)
        box(cushion,x,.465,v,.332,.065,.387)
        box(cushion,x+side*.149,.707,v,.075,.422,.399)
        for(const dx of [-.12,.12]) for(const dz of [-.14,.14]) {
          box(wood,x+dx,.212,v+dz,.032,.422,.032)
        }
      }
    } else if(kind==='bench') {
      box(cushion,u,.301,v,w,.481,d)
      box(cushion,u,.609,v+d*.34,w,.572,.148)
    } else if(kind==='plant') {
      round(travertine,u,.17,v,.32,.34)
      round(wood,u,.385,v,.030,.41)
      for(let i=0;i<17;i++) {
        const a=i*2.39996
        const radius=.054+i%5*.029
        box(i%2?plant:leaves,u+Math.cos(a)*radius,.48+i%7*.047,v+Math.sin(a)*radius,.151,.047,.071,a)
      }
    } else {
      box(dark,u,.412,v,w,.824,d)
      box(steel,u,.849,v,w+.027,.084,d+.023)
    }
  }
  const cylinder=new CylinderGeometry(.5,.5,1,18)
  const matrix=new Matrix4()
  assets.push(cylinder)
  for(const [material,items] of rounds) {
    const mesh=new InstancedMesh(cylinder,material,items.length)
    for(const [i,[u,h,v,w,y]] of items.entries()) mesh.setMatrixAt(i,matrix.makeScale(w,y,w).setPosition(u,campusB1+h,-v))
    mesh.computeBoundingSphere()
    scene.add(mesh)
    assets.push(mesh)
  }
  return {dispose() { for(const asset of assets) asset.dispose() }}
}
