import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SphereGeometry, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, gs25Entry, gs25Fittings, gs25Floors, gs25Walls } from './ku-campus-layout'

export function addPlazaGs25(scene:Group, batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.65,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.12})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.18;
        reflectedLight.directSpecular *= 0.29;
        reflectedLight.indirectDiffuse *= 0.78;
      `)
    }
    assets.push(material)
    return material
  }
  const porcelain=finish('#b7b5ae',.35), ceiling=finish('#dadcd3'), wall=finish('#e0dfd5')
  const trim=finish('#687372'), steel=finish('#9fa8a3',.40,.45), white=finish('#e4e4d8')
  const dark=finish('#252c2e'), blue=finish('#204b70'), cyan=finish('#16799b')
  const shelf=finish('#737a74'), wood=finish('#956e4f'), ash=finish('#484240')
  const teal=finish('#277381'), plushPink=finish('#bb7c81'), plushCream=finish('#c8b99d')
  const glass=finish('#8bb6ae',.22,.13)
  glass.transparent=true
  glass.opacity=.19
  glass.depthWrite=false
  const panelLight=new MeshBasicMaterial({color:'#f8f8ea'})
  assets.push(panelLight)
  const box=(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number,yaw=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,yaw)
  const draw=(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void)=>{
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function picture(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw=0,lit=true) {
    const mat=lit?new MeshBasicMaterial({map,toneMapped:false})
      : new MeshStandardMaterial({map,roughness:.71,emissive:'#9ba29c',emissiveIntensity:.20})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,mat)
    mesh.rotation.y=yaw
    mesh.position.set(u,campusB1+h,-v)
    scene.add(mesh)
    assets.push(mat,geometry)
  }

  const tile=draw(128,128,ctx=>{
    const field=ctx.createImageData(128,128)
    let state=109
    for(let i=0;i<field.data.length;i+=4) {
      state=(Math.imul(state,1664525)+1013904223)>>>0
      const value=200+(state>>>27)-10
      field.data[i]=value
      field.data[i+1]=value-2
      field.data[i+2]=value-4
      field.data[i+3]=255
    }
    ctx.putImageData(field,0,0)
    ctx.fillStyle='#9c9d96'
    ctx.fillRect(0,0,128,1)
    ctx.fillRect(0,0,1,128)
  })
  tile.wrapS=tile.wrapT=RepeatWrapping
  porcelain.map=tile
  for(const [l,f,r,b] of gs25Floors) {
    const geometry=new PlaneGeometry(r-l,b-f)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(l+uv.getX(i)*(r-l))/.59,(f+uv.getY(i)*(b-f))/.59)
    const floor=new Mesh(geometry,porcelain)
    floor.rotation.x=-Math.PI/2
    floor.position.set((l+r)/2,campusB1+.013,-(f+b)/2)
    scene.add(floor)
    assets.push(geometry)
    box(ceiling,(l+r)/2,3.245,(f+b)/2,r-l,.065,b-f)
    for(let u=l+.94;u<r-.6;u+=1.95) for(let v=f+1.12;v<b-.62;v+=2.06) {
      box(steel,u,3.197,v,1.327,.035,.32)
      box(panelLight,u,3.175,v,1.272,.012,.262)
    }
  }
  for(const [l,f,r,b] of gs25Walls) {
    box(wall,(l+r)/2,1.62,(f+b)/2,r-l+.18,3.24,b-f+.18)
    box(trim,(l+r)/2,.083,(f+b)/2,r-l+.201,.153,b-f+.201)
  }

  const {v:front,front:[left,right],opening:[doorL,doorR]}=gs25Entry
  const doorCenter=(doorL+doorR)/2
  for(const [a,b] of [[left,doorL],[doorR,right]]) {
    const count=Math.ceil((b-a)/1.43)
    const span=(b-a)/count
    for(let i=0;i<count;i++) {
      const u=a+(i+.5)*span
      box(glass,u,1.19,front,span-.051,2.32,.028)
      box(steel,a+i*span,1.19,front,.060,2.40,.092)
      box(cyan,u,.828,front+.022,span-.054,.062,.014)
      box(white,u,.748,front+.022,span-.054,.024,.012)
    }
  }
  for(const u of [doorL,doorR,right]) box(steel,u,1.20,front,.055,2.40,.087)
  box(steel,(left+right)/2,2.365,front,right-left,.097,.093)
  box(blue,(left+right)/2,2.761,front,right-left,.72,.148)
  box(cyan,(left+right)/2,2.440,front+.079,right-left,.062,.018)
  box(glass,doorL,1.17,front+.487,.023,2.28,.974)
  for(const h of [.053,2.325]) box(steel,doorL,h,front+.487,.057,.053,.974)
  box(steel,doorL,1.171,front+.951,.057,2.35,.048)
  box(dark,doorL+.048,1.14,front+.823,.031,.287,.029)
  const brand=draw(1270,230,ctx=>{
    ctx.fillStyle='#234e70'
    ctx.fillRect(0,0,1270,230)
    ctx.fillStyle='#e8f7fb'
    ctx.font='600 152px Arial,sans-serif'
    ctx.fillText('GS',58,166)
    ctx.fillStyle='#55c5e6'
    ctx.fillText('25',274,166)
    ctx.fillStyle='#eaf3ef'
    ctx.font='600 53px Arial,sans-serif'
    ctx.fillText('Lifestyle Platform',456,106)
    ctx.font='500 43px system-ui,sans-serif'
    ctx.fillText('고대중앙광장점',456,178)
  })
  picture(brand,doorCenter+.72,2.79,front+.084,3.28,.594,Math.PI)
  const screen=draw(720,405,ctx=>{
    ctx.fillStyle='#161c23'
    ctx.fillRect(0,0,720,405)
    const beam=ctx.createLinearGradient(0,0,660,330)
    beam.addColorStop(0,'#1f2a38')
    beam.addColorStop(1,'#3a3a47')
    ctx.fillStyle=beam
    ctx.beginPath()
    ctx.moveTo(376,405)
    ctx.lineTo(626,0)
    ctx.lineTo(720,0)
    ctx.lineTo(720,405)
    ctx.fill()
    const vessel=ctx.createLinearGradient(0,155,0,342)
    vessel.addColorStop(0,'rgba(21,26,40,.34)')
    vessel.addColorStop(.82,'rgba(86,106,95,.56)')
    vessel.addColorStop(.85,'#bb9b30')
    vessel.addColorStop(1,'#7b6425')
    ctx.beginPath()
    ctx.moveTo(299,103)
    ctx.bezierCurveTo(311,77,352,74,398,89)
    ctx.bezierCurveTo(402,142,467,237,469,282)
    ctx.bezierCurveTo(466,331,263,331,255,286)
    ctx.bezierCurveTo(251,245,297,181,299,103)
    ctx.fillStyle=vessel
    ctx.fill()
    ctx.strokeStyle='#a2b4be'
    ctx.lineWidth=3
    ctx.stroke()
    ctx.fillStyle='#f1edda'
    ctx.font='500 66px Georgia,serif'
    ctx.textAlign='center'
    ctx.fillText('NEW PARADIGM',360,229,655)
  })
  const labels=['간편식','스낵','음료','생활용품','라면']
  const palettes=[
    ['#bc3d35','#e1a640','#584632','#e8d7a6','#565f44','#d28b64','#a9263b'],
    ['#bbc54c','#d05f29','#193c65','#e8d5a2','#c63945','#726a40','#eaab5c'],
    ['#1e6254','#399096','#e3b87b','#a84837','#d6dce1','#584c53','#857341'],
  ]
  const productFaces=palettes.map((palette,variant)=>draw(1024,512,ctx=>{
    ctx.fillStyle='#4b504b'
    ctx.fillRect(0,0,1024,512)
    const levels=5
    for(let row=0;row<levels;row++) {
      const base=95+row*102
      const count=variant===2?23:17
      const pitch=1024/count
      for(let j=0;j<count;j++) {
        const x=j*pitch+3
        const col=palette[(j*3+row*5+variant)%palette.length]
        const h=58+(j*19+row*7)%23
        ctx.fillStyle=col
        ctx.fillRect(x,base-h,pitch-6,h)
        ctx.fillStyle='rgba(255,255,255,.25)'
        ctx.fillRect(x+3,base-h+5,pitch-12,3)
        ctx.fillStyle='#eee6d1'
        ctx.fillRect(x+5,base-h*.62,pitch-17,15)
        ctx.fillStyle='#3b3935'
        ctx.font='bold 9px system-ui,sans-serif'
        ctx.fillText(labels[(row+j)%labels.length],x+7,base-h*.62+10,pitch-20)
      }
      ctx.fillStyle='#d3d6ca'
      ctx.fillRect(0,base,1024,6)
      ctx.fillStyle='#e5dcb5'
      for(let j=1;j<20;j+=2) ctx.fillRect(j*51,base+2,28,4)
    }
  }))
  const checkoutAds=['#5b85ba','#349fb1','#aa79b2'].map((color,i)=>draw(i?310:700,405,ctx=>{
    ctx.fillStyle=color
    ctx.fillRect(0,0,i?310:700,405)
    ctx.fillStyle='#d8edf2'
    ctx.font='700 34px system-ui,sans-serif'
    ctx.fillText('GS25',23,49)
    ctx.font='600 25px system-ui,sans-serif'
    ctx.fillText('신상품',23,82)
    for(let j=0;j<3;j++) {
      const x=37+j*(i?80:170)
      ctx.fillStyle=['#e6bbce','#e7e7c0','#ada3d0'][j]
      ctx.fillRect(x,124+j*13,i?66:140,180-j*13)
      ctx.fillStyle='#413d50'
      ctx.fillRect(x+8,213,i?51:115,11)
    }
  }))
  const selfCheckout=draw(240,240,ctx=>{
    ctx.fillStyle='#367e8a'
    ctx.fillRect(0,0,240,240)
    ctx.fillStyle='#333b3d'
    ctx.beginPath()
    ctx.arc(120,120,94,0,Math.PI*2)
    ctx.fill()
    ctx.textAlign='center'
    ctx.fillStyle='#f0efe7'
    ctx.font='600 39px system-ui,sans-serif'
    ctx.fillText('GS25',120,110)
    ctx.font='700 29px system-ui,sans-serif'
    ctx.fillText('셀프계산대',120,155)
  })
  for(const {kind,u,v,w,d} of gs25Fittings) {
    if(kind==='island' || kind==='wallRack') {
      const height=kind==='island'?1.51:2.10
      box(shelf,u,height*.49,v,.090, height*.99,d)
      for(let i=0;i<=5;i++) box(trim,u,.055+i*height/5,v,w,.045,d)
      for(const end of [-1,1]) box(blue,u,height/2,v+end*(d/2-.02),w,.98*height,.051)
      for(const side of kind==='island'?[-1,1]:[1]) {
        const map=productFaces[Math.round(Math.abs(u+side)*3)%productFaces.length]
        picture(map,u+side*(w*.5-.07),height*.507,v,d-.102,height-.10,side*Math.PI/2,false)
      }
    } else if(kind==='checkout') {
      box(blue,u,.51,v,w,1.02,d)
      box(white,u,1.047,v,w+.05,.073,d+.052)
      for(const h of [1.814,1.917]) box(teal,u+.95,h,v,.041,.079,d+1.05)
      for(const off of [-.88,.48]) {
        box(dark,u+.21,1.196,v+off,.383,.238,.138)
        box(steel,u+.02,1.106,v+off-.14,.227,.027,.228)
        box(dark,u-.30,1.117,v+off+.21,.176,.085,.133)
      }
      for(const side of [-1,1]) {
        const z=v+side*.747
        box(dark,u+.13,2.586,z,.091,.795,1.478)
        picture(screen,u+.078,2.585,z,1.415,.747,-Math.PI/2)
        box(steel,u+.16,3.082,z,.030,.222,.035)
      }
      for(const [i,dz,width,height] of [[0,.95,.91,.36],[1,.344,.244,.51],[2,.055,.232,.50]]) {
        const z=v+dz
        box(steel,u+.59,1.64,z,.121,height+.045,width+.045)
        picture(checkoutAds[i],u+.522,1.64,z,width,height,-Math.PI/2)
      }
      box(trim,u-.09,1.196,v-.78,.10,.291,.035)
      picture(selfCheckout,u-.146,1.349,v-.78,.264,.264,-Math.PI/2)
      const toys=new SphereGeometry(.5,9,7)
      assets.push(toys)
      for(const [index,mat] of [plushCream,plushPink].entries()) {
        const mesh=new InstancedMesh(toys,mat,12)
        const matrix=new Matrix4()
        const pieces=index===0
          ? [[0,.243,0,.113,.105,.092],[0,.139,.006,.116,.143,.089]]
          : [[-.044,.293,.008,.039,.092,.038],[.044,.293,.008,.039,.092,.038]]
        for(let i=0;i<6;i++) {
          for(const [j,[x,h,z,sx,sy,sz]] of pieces.entries()) {
            matrix.makeScale(sx,sy,sz).setPosition(u+.21+x,campusB1+1+h,-v+1.04+i*.12+z)
            mesh.setMatrixAt(i*2+j,matrix)
          }
        }
        mesh.computeBoundingSphere()
        scene.add(mesh)
        assets.push(mesh)
      }
    } else if(kind==='fridge') {
      box(dark,u,1.093,v,w,2.18,d)
      const count=7
      const span=w/count
      for(let i=0;i<count;i++) {
        const x=u-w/2+span*(i+.5)
        picture(productFaces[2],x,1.10,v+d/2+.014,span-.083,1.69,Math.PI,false)
        box(glass,x,1.11,v+d/2+.035,span-.048,1.79,.024)
        box(steel,x+span*.495,1.10,v+d/2+.037,.047,1.85,.057)
        box(panelLight,x,2.008,v+d/2+.051,span-.096,.032,.035)
        box(dark,x+span*.37,1.066,v+d/2+.068,.022,.465,.036)
      }
    } else if(kind==='meal') {
      box(white,u,.516,v,w,1.03,d)
      box(ash,u,1.043,v,w+.03,.056,d+.031)
      for(const offset of [-1.38,-.49,.40,1.29]) {
        box(steel,u+offset,1.245,v,.66,.32,.51)
        box(dark,u+offset-.061,1.249,v+.258,.438,.232,.021)
        box(trim,u+offset+.251,1.262,v+.271,.065,.157,.014)
      }
    } else if(kind==='table') {
      box(wood,u,.749,v,w,.074,d)
      for(const dz of [-.34,.34]) box(ash,u,.357,v+dz,.069,.714,.070)
      for(const side of [-1,1]) {
        const x=u+side*(w*.5+.151)
        box(ash,x,.454,v,.34,.066,.374)
        for(const dz of [-.12,.12]) box(steel,x,.226,v+dz,.026,.453,.027)
      }
    } else {
      box(wall,u,1.618,v,w,3.24,d)
      box(trim,u,.153,v,w+.039,.302,d+.039)
    }
  }
  return {dispose() { for(const item of assets) item.dispose() }}
}
