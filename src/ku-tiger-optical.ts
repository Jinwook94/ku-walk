import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SRGBColorSpace, TorusGeometry,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, tigerOpticalEntry, tigerOpticalFittings, tigerOpticalRoom } from './ku-campus-layout'

function tigerMark(ctx:CanvasRenderingContext2D,x:number,y:number,scale:number) {
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(scale,scale)
  ctx.fillStyle='#f6fcfa'
  ctx.fill(new Path2D('M1 17 Q-4 1 7 4 L20 7 Q31 -1 42 7 L54 4 Q64 0 60 17 L56 24 61 32 56 35 59 42 51 45 53 51 42 55 43 60 31 66 18 61 19 56 9 51 11 46 4 43 8 36 2 33 7 24 Z'))
  ctx.fillStyle='#343e42'
  for(const side of [-1,1]) {
    ctx.save()
    ctx.translate(31,0)
    ctx.scale(side,1)
    ctx.fill(new Path2D('M0 10 Q16 7 23 12 L17 10 16 15 10 14 20 19 16 19 12 17 6 18 2 21 5 14 Z M6 22 Q13 17 19 24 L15 23 13 28 9 27 10 25 Z M22 25 L25 27 21 29 25 32 20 34 25 37 20 40 24 42 14 45 18 40 15 39 21 34 17 32 Z M8 30 Q13 31 13 37 L7 38 2 44 1 40 6 35 Z M0 48 Q9 40 12 48 L11 56 7 50 0 53 Z'))
    ctx.restore()
  }
  ctx.restore()
}

export function addTigerOptical(scene:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.58,metalness=0,emissiveIntensity=.10)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .21;
        reflectedLight.directSpecular *= .28;
        reflectedLight.indirectDiffuse *= .79;
      `)
    }
    assets.push(material)
    return material
  }
  const fascia=finish('#292929',.79,0,.03), charcoal=finish('#222325',.46,0,.04)
  const walnut=finish('#79553d',.44), brass=finish('#c4aa78',.42,.35)
  const oak=finish('#b99862',.47,0,.16), cream=finish('#cdc7b7'), green=finish('#667c65')
  const steel=finish('#9b9994',.29,.47), white=finish('#d0cbb9',.49)
  const glass=finish('#91aea7',.16,.18,.02)
  glass.transparent=true
  glass.depthWrite=false
  glass.opacity=.15
  const warmLight=new MeshBasicMaterial({color:'#fff0c2',toneMapped:false})
  assets.push(warmLight)
  type Material=MeshStandardMaterial|MeshBasicMaterial
  const box=(mat:Material,u:number,h:number,v:number,w:number,y:number,d:number,yaw=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,yaw)
  function artwork(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function decal(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw=0) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.06,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.rotation.y=yaw
    mesh.position.set(u,campusB1+h,-v)
    scene.add(mesh)
    assets.push(material,geometry)
  }

  const [l,f,r,b]=tigerOpticalRoom
  const {opening:[doorL,doorR],display:[displayL,displayR],leaf}=tigerOpticalEntry
  const [uMid,vMid]=[(l+r)/2,(f+b)/2]
  const stone=artwork(144,144,ctx=>{
    const pixels=ctx.createImageData(144,144)
    for(let y=0;y<144;y++) for(let x=0;x<144;x++) {
      const cloud=4*Math.sin(.065*x+.036*y)+3*Math.sin(.048*y-.08*x)
      const speckle=(Math.imul(x+y*144,1664525)>>>28)*.28
      const tone=x<1 || y<1 ? 124 : 192+cloud+speckle
      pixels.data.set([tone,tone-9,tone-24,255],(y*144+x)*4)
    }
    ctx.putImageData(pixels,0,0)
  })
  stone.wrapS=stone.wrapT=RepeatWrapping
  stone.repeat.set((r-l)/.605,(b-f)/.605)
  const tile=finish('#e6decc',.39,0,.06)
  tile.map=stone
  tile.bumpMap=stone
  tile.bumpScale=.009
  const floorGeometry=new PlaneGeometry(r-l,b-f).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,tile)
  floor.position.set(uMid,campusB1+.013,-vMid)
  scene.add(floor)
  assets.push(floorGeometry)

  walnut.map=artwork(256,256,ctx=>{
    const grain=ctx.createImageData(256,256)
    for(let y=0;y<256;y++) for(let x=0;x<256;x++) {
      const wave=Math.sin(y*.30+1.34*Math.sin(x*.049))+Math.cos(y*.97+x*.017)
      const tone=210+6*wave+2*Math.cos(x*.16-y*.12)
      grain.data.set([tone,tone-16,tone-30,255],(y*256+x)*4)
    }
    ctx.putImageData(grain,0,0)
  })
  for(const u of [l,r]) {
    box(green,u,1.625,vMid,.186,3.25,b-f)
    box(charcoal,u,.063,vMid,.21,.126,b-f)
  }
  box(walnut,uMid,1.625,b,r-l,3.25,.188)
  box(cream,uMid,3.274,vMid,r-l,.112,b-f)
  for(let u=l+.66;u<r-.29;u+=1.16) box(fascia,u,1.29,b-.095,.019,2.57,.015)

  const sign=artwork(1792,256,ctx=>{
    tigerMark(ctx,28,24,3.08)
    ctx.font='720 167px Avenir Next, sans-serif'
    ctx.fillStyle='#111619'
    ctx.fillText('T I G E R   O P T I C A L',274,191,1452)
    ctx.shadowColor='#e1f5ff'
    ctx.shadowBlur=12
    ctx.fillStyle='#f6fcff'
    ctx.fillText('T I G E R   O P T I C A L',266,179,1452)
  })
  box(fascia,uMid,2.849,f,r-l,.771,.201)
  box(charcoal,uMid,3.246,f,r-l,.047,.231)
  box(charcoal,uMid,2.453,f,r-l,.055,.226)
  decal(sign,uMid,2.867,f-.108,5.35,.625)
  for(const [a,z] of [[l,l+.59],[displayL,displayR],[r-.59,r]]) {
    box(charcoal,(a+z)/2,1.23,f,z-a,2.47,.21)
  }
  for(const [a,z] of [[l+.59,doorL],[doorR,displayL],[displayR,r-.59]]) {
    box(glass,(a+z)/2,1.248,f,z-a,2.40,.026)
    box(charcoal,(a+z)/2,.049,f,z-a,.098,.156)
    box(steel,z,1.239,f,.028,2.47,.052)
  }
  box(steel,(doorL+doorR)/2,.014,f,doorR-doorL,.02,.167)
  box(glass,doorL,1.24,f+leaf/2,.025,2.39,leaf)
  for(const h of [.052,2.421]) box(steel,doorL,h,f+leaf/2,.05,.057,leaf)
  box(steel,doorL,1.24,f+leaf-.012,.046,2.43,.032)
  for(const off of [-.044,.044]) box(charcoal,doorL+off,1.214,f+leaf-.108,.042,.67,.034)
  for(const off of [-.048,.048]) box(charcoal,doorR+.079,1.21,f+off,.034,.61,.043)

  const windowLogo=artwork(330,240,ctx=>{
    tigerMark(ctx,104,1,1.96)
    ctx.fillStyle='#e8e6d7'
    ctx.textAlign='center'
    ctx.font='700 36px sans-serif'
    ctx.fillText('TIGER OPTICAL',165,171)
  })
  decal(windowLogo,doorR+.33,1.37,f-.026,.67,.48)
  const discount=artwork(610,260,ctx=>{
    ctx.fillStyle='#e8e7e2'
    ctx.font='600 46px Apple SD Gothic Neo, system-ui'
    for(const [index,line] of ['교직원 및 학생, 가족 할인매장','International student','discount store','中国留学生优惠商店'].entries()) {
      ctx.fillText(line,8,48+index*61,589)
    }
  })
  const displayU=(displayL+displayR)/2
  decal(discount,displayU,.818,f-.113,.91,.403)
  const promotion=(title:string,lines:readonly string[],bg:string,ink:string)=>
    artwork(240,680,ctx=>{
      ctx.fillStyle=bg
      ctx.fillRect(0,0,240,680)
      ctx.fillStyle=ink
      ctx.font='700 42px Apple SD Gothic Neo, sans-serif'
      ctx.fillText(title,21,71,196)
      ctx.fillRect(20,93,200,4)
      for(const [i,line] of lines.entries()) {
        ctx.font=i===0?'700 29px sans-serif':'500 24px Apple SD Gothic Neo, sans-serif'
        ctx.fillText(line,21,153+i*52,197)
      }
      for(let i=0;i<7;i++) {
        ctx.globalAlpha=.24
        ctx.fillRect(23,478+i*24,194-i%3*26,2)
      }
    })
  decal(promotion('TIGER EVENT',['학생 할인 행사','안경테 · 렌즈','시력 검사','# 타이거안경원'],'#f5e5ce','#982529'),
    l+.88,1.39,f-.027,.51,1.82)
  decal(promotion('블루라이트',['Blue Light','차단 렌즈','TIGER OPTICAL','눈을 편안하게'],'#254778','#e0edf5'),
    r-.87,1.42,f-.027,.53,1.87)
  const campaign=artwork(360,536,ctx=>{
    const bg=ctx.createLinearGradient(20,18,340,531)
    bg.addColorStop(0,'#98c3cf')
    bg.addColorStop(1,'#343b49')
    ctx.fillStyle=bg
    ctx.fillRect(0,0,360,536)
    for(const [x,y,color,skin] of [[251,240,'#26383b','#d9b490'],[139,327,'#a64445','#e4c1ad']] as const) {
      ctx.save()
      ctx.translate(x,y)
      ctx.fillStyle=color
      ctx.fill(new Path2D('M-30 9 Q-27 66 -70 78 L-108 217 117 217 72 76 Q39 71 29 11 Z'))
      ctx.fillStyle=skin
      ctx.fill(new Path2D('M-58 -59 Q-55 -103 0 -108 Q54 -105 58 -59 L50 -5 Q30 44 0 46 Q-28 43 -49 -8 Z'))
      ctx.fillStyle='#e5dfb1'
      ctx.fill(new Path2D('M-61 -58 Q-58 -113 -6 -121 Q34 -126 59 -88 L63 -56 Q3 -77 -61 -58 Z'))
      ctx.fillStyle='#172226'
      ctx.fill(new Path2D('M-57 -52 Q-34 -59 -8 -50 L4 -48 Q25 -58 55 -51 L48 -26 Q35 -17 15 -29 L3 -44 -3 -43 Q-16 -21 -40 -28 Z'))
      ctx.restore()
    }
    ctx.fillStyle='#ab3641'
    ctx.fillRect(15,20,148,37)
    ctx.font='italic 700 23px Georgia, serif'
    ctx.fillStyle='#f9efe9'
    ctx.fillText('Eyewear',33,46)
  })
  decal(campaign,displayU,1.659,f-.116,.745,1.10)
  for(let i=0;i<4;i++) {
    const color=['#f2ded4','#e9d0c2','#41454d','#e9e0d2'][i]
    const ink=i===2?'#e7dada':'#473234'
    const card=artwork(160,210,ctx=>{
      ctx.fillStyle=color
      ctx.fillRect(0,0,160,210)
      ctx.fillStyle='#423335'
      ctx.beginPath()
      ctx.ellipse(86,88,48,75,-.19,0,2*Math.PI)
      ctx.fill()
      ctx.fillStyle='#dfb79e'
      ctx.beginPath()
      ctx.ellipse(86,76,30,42,-.14,0,2*Math.PI)
      ctx.fill()
      ctx.fillStyle='#372c29'
      ctx.fillRect(60,68,52,9)
      ctx.fillStyle=ink
      ctx.font='700 16px sans-serif'
      ctx.fillText(i%2?'CLEAR LENS':'TIGER OPTICAL',10,182)
    })
    decal(card,displayR+.329+i*.525,.505,f-.029,.47,.72)
  }

  const frames=[charcoal,finish('#683c33',.46),finish('#9b7549',.34,.27),finish('#5e5753',.49)]
  const eyewear=new Map<Material,[number,number,number,number,number][]>()
  function glasses(u:number,h:number,v:number,yaw:number,index:number) {
    const color=frames[index%frames.length]
    const w=.046+(index%3)*.005
    const items=eyewear.get(color) ?? []
    if(!eyewear.has(color)) eyewear.set(color,items)
    for(const offset of [-.034,.034]) {
      items.push([u+Math.cos(yaw)*offset,h,v+Math.sin(yaw)*offset,w,yaw])
    }
    box(color,u,h+.002,v,.028,.009,.009,yaw)
    const offset=.046
    for(const side of [-.065,.065]) {
      box(color,u+Math.cos(yaw)*side-Math.sin(yaw)*offset,h-.008,
        v+Math.sin(yaw)*side+Math.cos(yaw)*offset,.006,.007,.090,yaw)
    }
  }
  for(const {kind,u,v,w,d} of tigerOpticalFittings) {
    if(kind==='wallRack') {
      const side=u<uMid?1:-1
      box(walnut,u,.417,v,w,.834,d)
      box(oak,u+side*.038,.854,v,w+.061,.048,d)
      box(oak,u-side*w*.43,1.74,v,.073,1.76,d)
      for(let h=1.115;h<2.54;h+=.346) {
        box(oak,u,h,v,w,.041,d)
        box(warmLight,u+side*w*.35,h-.027,v,.023,.012,d-.095)
        for(let i=0;i<Math.floor(d/.215);i++) {
          const position=v-d/2+.125+i*.215
          glasses(u+side*.069,h+.045,position,side*Math.PI/2,i+Math.round(h*9))
        }
      }
      for(let z=v-d/2;z<v+d/2+.04;z+=d/8) {
        box(brass,u+side*w*.44,1.252,z,.039,2.50,.049)
        box(walnut,u,.42,z,w+.009,.811,.014)
      }
    } else if(kind==='island' || kind==='case') {
      box(charcoal,u,.396,v,w,.79,d)
      box(cream,u,.840,v,w+.031,.034,d+.038)
      box(glass,u,.973,v,w+.046,.026,d+.036)
      for(const side of [-1,1]) {
        box(glass,u+w*.50*side,.905,v,.018,.132,d)
        box(glass,u,.905,v+d*.50*side,w,.132,.018)
        box(brass,u+w*.506*side,.968,v,.019,.023,d)
      }
      for(const x of [-.31,0,.31]) for(let i=0;i<Math.floor(d/.31);i++) {
        glasses(u+x,.899,v-d/2+.20+i*.31,0,i)
      }
    } else if(kind==='register' || kind==='backRack') {
      box(walnut,u,.45,v,w,.90,d)
      box(cream,u,.918,v,w+.044,.069,d+.034)
      if(kind==='register') {
        box(charcoal,u-.51,1.25,v+.20,.33,.39,.068)
        box(steel,u-.51,1.004,v+.20,.28,.079,.20)
        box(white,u+.57,1.071,v+.12,.47,.24,.36)
      } else {
        for(const h of [1.15,1.55,1.95,2.35]) {
          box(oak,u,h,v,w,.043,d)
          for(let i=0;i<7;i++) box(frames[i%frames.length],u-w*.37+i*w*.12,h+.079,v,.24,.12,.24)
        }
      }
    } else if(kind==='pier') {
      box(v>vMid?green:charcoal,u,1.607,v,w,3.215,d)
    } else if(kind==='bench') {
      box(walnut,u,.23,v,w,.46,d)
      box(charcoal,u,.487,v,w+.035,.101,d+.032)
    }
  }

  const frameGeometry=new TorusGeometry(1,.12,5,11)
  const lightGeometry=new CylinderGeometry(.5,.5,1,14)
  assets.push(frameGeometry,lightGeometry)
  const matrix=new Matrix4()
  const scaling=new Matrix4()
  for(const [material,items] of eyewear) {
    const mesh=new InstancedMesh(frameGeometry,material,items.length)
    for(const [i,[u,h,v,w,yaw]] of items.entries()) {
      matrix.makeRotationY(yaw).multiply(scaling.makeScale(w/2,.018,.026)).setPosition(u,campusB1+h,-v)
      mesh.setMatrixAt(i,matrix)
    }
    scene.add(mesh)
    assets.push(mesh)
  }
  const lamps:[number,number][]=[]
  for(const u of [l+.96,uMid,r-.96]) {
    box(charcoal,u,3.179,vMid,.032,.063,b-f-.62)
    for(let v=f+.54;v<b-.37;v+=.91) {
      box(charcoal,u,3.086,v,.098,.167,.113)
      lamps.push([u,v])
    }
  }
  const spots=new InstancedMesh(lightGeometry,warmLight,lamps.length)
  for(const [i,[u,v]] of lamps.entries()) {
    matrix.makeScale(.088,.014,.088).setPosition(u,campusB1+3.004,-v)
    spots.setMatrixAt(i,matrix)
  }
  scene.add(spots)
  assets.push(spots)
  return {dispose(){for(const asset of assets) asset.dispose()}}
}
