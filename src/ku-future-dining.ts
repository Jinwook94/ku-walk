import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, futureDiningCore, futureDiningEntry, futureDiningFittings, futureDiningRoom } from './ku-campus-layout'

export function addFutureDining(scene:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.62,metalness=0,emissiveIntensity=.08)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .21;
        reflectedLight.directSpecular *= .28;
        reflectedLight.indirectDiffuse *= .76;
      `)
    }
    assets.push(material)
    return material
  }
  const stone=finish('#bcb4aa',.40), cement=finish('#aca399'), cream=finish('#d6cfc0')
  const oak=finish('#a37c4e',.53), walnut=finish('#74513c',.57)
  const steel=finish('#9ba09d',.32,.43), trim=finish('#b3a99b',.45,.27)
  const dark=finish('#282b2a',.48), black=finish('#252728',.53)
  const accent=finish('#8d4930',.57), green=finish('#768575')
  const glass=finish('#a7b6ad',.19,.19)
  glass.transparent=true
  glass.depthWrite=false
  glass.opacity=.16
  const light=new MeshBasicMaterial({color:'#ffedc8',toneMapped:false})
  assets.push(light)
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

  const [l,f,r,b]=futureDiningRoom
  const [uMid,vMid]=[(l+r)/2,(f+b)/2]
  const {opening:[doorL,doorR],leaf}=futureDiningEntry
  const paving=artwork(128,128,ctx=>{
    const pixels=ctx.createImageData(128,128)
    for(let y=0;y<128;y++) for(let x=0;x<128;x++) {
      const grain=(Math.imul(x+y*128,1103515245)>>>28)*.42
      const value=(x===0 || y===0?134:167)+4*Math.sin(x*.051+y*.037)+grain
      pixels.data.set([value,value-6,value-12,255],(y*128+x)*4)
    }
    ctx.putImageData(pixels,0,0)
  })
  paving.wrapS=paving.wrapT=RepeatWrapping
  paving.repeat.set((r-l)/.61,(b-f)/.61)
  stone.map=paving
  stone.bumpMap=paving
  stone.bumpScale=.007
  const floorGeometry=new PlaneGeometry(r-l,b-f).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,stone)
  floor.position.set(uMid,campusB1+.014,-vMid)
  scene.add(floor)
  assets.push(floorGeometry)
  for(const u of [l,r]) {
    box(cream,u,1.595,vMid,.183,3.19,b-f)
    box(walnut,u,.085,vMid,.193,.17,b-f)
  }
  box(cream,uMid,1.595,b,r-l,3.19,.186)
  box(cement,uMid,3.245,vMid,r-l,.101,b-f)
  for(const u of [l+3.3,l+8.5,l+13.85,r-2.66]) {
    for(const v of [f+1.64,vMid,b-2.04]) {
      box(cream,u,3.164,v,2.64,.041,.118)
      box(light,u,3.133,v,2.45,.022,.061)
    }
  }
  const [coreL,coreF,coreR,coreB]=futureDiningCore
  const stairU=(coreL+coreR)/2, stairV=(coreF+coreB)/2
  box(cement,stairU,1.655,stairV,coreR-coreL,3.31,coreB-coreF)
  box(walnut,stairU,.095,stairV,coreR-coreL+.012,.186,coreB-coreF+.012)
  for(const v of [coreF-.008,coreB+.008]) {
    const side=v<stairV?1:-1
    box(dark,stairU,1.355,v,1.76,2.63,.045)
    for(const x of [-.86,0,.86]) box(trim,stairU+x,1.353,v-side*.027,.039,2.63,.030)
    box(trim,stairU,2.66,v-side*.027,1.76,.050,.041)
  }

  const lettering=(name:string,background:string,foreground:string)=>
    artwork(896,216,ctx=>{
      ctx.fillStyle=background
      ctx.fillRect(0,0,896,216)
      ctx.textAlign='center'
      ctx.fillStyle=foreground
      ctx.font='760 88px Apple SD Gothic Neo, system-ui, sans-serif'
      ctx.fillText(name,448,140,842)
    })
  const direction=lettering('식당  ↑   ·   로비','#2c2928','#f4ede3')
  decal(direction,stairU,2.922,coreF-.043,2.38,.32)
  decal(direction,stairU,2.922,coreB+.043,2.38,.32,Math.PI)

  box(walnut,uMid,2.855,f,r-l,.661,.183)
  box(oak,uMid,3.17,f,r-l,.059,.195)
  const lobbySign=lettering('SK미래관 지하 식당','#614632','#f7f0df')
  decal(lobbySign,(doorL+doorR)/2,2.843,f-.094,4.1,.44)
  for(const [start,end] of [[l,doorL],[doorR,r]]) {
    const count=Math.ceil((end-start)/1.88)
    const width=(end-start)/count
    for(let i=0;i<count;i++) {
      const u=start+(i+.5)*width
      box(glass,u,1.255,f,width-.045,2.49,.036)
      box(trim,start+i*width,1.262,f,.062,2.52,.071)
      box(walnut,u,.063,f,width,.126,.124)
      box(trim,u,2.51,f,width,.052,.082)
    }
  }
  for(const u of [doorL,doorR,r]) box(trim,u,1.262,f,.073,2.52,.086)
  box(steel,(doorL+doorR)/2,.012,f,doorR-doorL,.023,.179)
  for(const u of [doorL,doorR]) {
    box(glass,u,1.27,f+leaf/2,.026,2.43,leaf)
    for(const h of [.050,2.501]) box(steel,u,h,f+leaf/2,.054,.058,leaf)
    box(steel,u,1.268,f+leaf-.024,.067,2.53,.055)
    for(const offset of [-.052,.052]) box(dark,u+offset,1.23,f+leaf-.15,.032,.574,.041)
  }

  const menyaNames=['쿠로(흑)카츠','세븐마제소바','카라이마제소바','돈카츠','온센타마고','가라아게']
  const tigerNames=['소고기덮밥','제육볶음덮밥','김치제육덮밥']
  function bowl(ctx:CanvasRenderingContext2D,x:number,y:number,color:string,variant:number,radius:number) {
    ctx.beginPath()
    ctx.ellipse(x,y,radius,radius*.68,0,0,Math.PI*2)
    ctx.fillStyle=variant%2?'#27252a':'#943d35'
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(x,y,radius*.76,radius*.52,0,0,Math.PI*2)
    ctx.fillStyle=color
    ctx.fill()
    for(let i=0;i<18;i++) {
      const a=i*2.39, size=radius*(.15+(i%5)*.09)
      ctx.beginPath()
      ctx.ellipse(x+Math.cos(a)*size,y+Math.sin(a)*size*.74,radius*.071,radius*.06,a,0,Math.PI*2)
      ctx.fillStyle=i%4===0?'#63763b':i%4===1?'#edce8b':'#8b5437'
      ctx.fill()
    }
  }
  function menu(title:string,names:readonly string[],portrait=false) {
    return artwork(portrait?368:792,portrait?896:396,ctx=>{
      const [width,height]=[ctx.canvas.width,ctx.canvas.height]
      ctx.fillStyle=portrait?'#eee9df':'#e7ded1'
      ctx.fillRect(0,0,width,height)
      ctx.fillStyle='#24272c'
      ctx.textAlign='center'
      ctx.font=`800 ${portrait?52:37}px Apple SD Gothic Neo, sans-serif`
      ctx.fillText(title,width/2,portrait?83:62,width-30)
      if(portrait) {
        ctx.font='700 22px Apple SD Gothic Neo, sans-serif'
        ctx.fillText('추천 메뉴',width/2,126)
      }
      const columns=portrait?2:3, rows=Math.ceil(names.length/columns)
      const rowHeight=(height-(portrait?204:93))/rows
      const shades=['#bd8b55','#b36c49','#cab37e']
      for(const [i,name] of names.entries()) {
        const x=(i%columns+.5)*width/columns, y=(portrait?182:116)+Math.floor(i/columns)*rowHeight
        bowl(ctx,x,y+20,shades[i%shades.length],i,portrait?51:51)
        ctx.font=`680 ${portrait?18:24}px Apple SD Gothic Neo, sans-serif`
        ctx.fillStyle='#332e2c'
        ctx.fillText(name,x,y+72,width/columns-11)
      }
      if(portrait) {
        ctx.fillStyle='#303137'
        ctx.fillRect(0,height-58,width,58)
        ctx.fillStyle='#f3ece2'
        ctx.font='760 25px system-ui'
        ctx.fillText('MENYA SEVEN',width/2,height-22)
      }
    })
  }
  const menus=[menu('호랑이덮밥',tigerNames),menu('멘야세븐',menyaNames)]
  const banner=menu('수요미식회',menyaNames,true)
  const yellowBanner=artwork(305,793,ctx=>{
    ctx.fillStyle='#ceac33'
    ctx.fillRect(0,0,305,793)
    ctx.fillStyle='#fff8e8'
    ctx.textAlign='center'
    ctx.font='700 47px Apple SD Gothic Neo, sans-serif'
    ctx.fillText('멘야세븐',152.5,85,268)
    ctx.font='700 29px Apple SD Gothic Neo, sans-serif'
    ctx.fillText('추천 메뉴',152.5,167)
    for(const [i,name] of menyaNames.slice(0,3).entries()) {
      bowl(ctx,152.5,248+i*152,'#ca9a55',i,67)
      ctx.fillText(name,152.5,316+i*152,269)
    }
  })
  const names=[lettering('호랑이덮밥','#5a3c2b','#fff1dd'),lettering('멘야세븐','#252729','#fff3d8')]
  const order=lettering('주문 · 픽업','#ede7d9','#403939')
  const returnSign=lettering('퇴식 · 식기 반납','#e3dace','#443935')
  const rounds=new Map<Material,[number,number,number,number,number][]>()
  function round(material:Material,u:number,h:number,v:number,d:number,y:number) {
    const items=rounds.get(material)
    if(items) items.push([u,h,v,d,y])
    else rounds.set(material,[[u,h,v,d,y]])
  }

  for(const {kind,u,v,w,d} of futureDiningFittings) {
    if(kind==='table') {
      box(oak,u,.751,v,w,.059,d)
      for(const x of [-w*.42,w*.42]) for(const z of [-d*.37,d*.37]) box(dark,u+x,.365,v+z,.041,.73,.044)
      for(const side of [-1,1]) for(const x of [-w*.22,w*.22]) {
        const z=v+side*(d/2+.213)
        box(walnut,u+x,.46,z,.40,.056,.408)
        box(walnut,u+x,.727,z+side*.171,.398,.172,.037)
        for(const a of [-.156,.156]) for(const b of [-.154,.154]) {
          box(dark,u+x+a,.228,z+b,.025,.455,.026)
          if(b*side>0) box(dark,u+x+a,.580,z+b,.023,.254,.026)
        }
      }
    } else if(kind==='counter') {
      const index=u<-96?0:1
      box(index===0?walnut:dark,u,.511,v,w,1.02,d)
      for(let x=u-w/2+.053;x<u+w/2-.046;x+=.131) box(oak,x,.497,v-d/2-.014,.026,.976,.028)
      box(steel,u,1.044,v,w+.049,.075,d+.069)
      box(walnut,u,2.885,v,w+.12,.714,.29)
      decal(names[index],u,2.886,v-.158,w*.81,.516)
      box(dark,u,2.286,v+.111,w*.70,.684,.061)
      decal(menus[index],u,2.286,v+.073,w*.673,.637)
      decal(order,u+w*.29,.845,v-d/2-.034,.66,.190)
      box(black,u-w*.31,1.218,v-.06,.35,.262,.066)
      for(let j=0;j<7;j++) round(dark,u+w*.22,1.104+j*.024,v+.15,.186-j*.003,.022)
    } else if(kind==='kitchen') {
      box(cream,u,1.59,b-.112,w,3.16,.064)
      for(let z=0;z<11;z++) box(trim,u,.29+z*.25,b-.149,w,.009,.009)
      box(steel,u,.48,v,w,.96,d)
      box(steel,u,2.214,v,w,.249,d)
      box(black,u,2.09,v-d/2+.039,w*.96,.056,.031)
      for(let j=0;j<8;j++) {
        const x=u-w*.425+j*w*.12
        box(dark,x,.994,v,.63,.05,.57)
        round(steel,x,1.154,v,.321,.231)
      }
    } else if(kind==='kiosk' || kind==='menuStand') {
      box(black,u,.036,v,w,.071,d)
      if(kind==='kiosk') {
        box(steel,u,.697,v,.28,1.30,.30)
        box(dark,u,1.331,v,.46,.728,.144)
        decal(menus[u<-96?0:1],u,1.330,v-.093,.407,.643)
      } else {
        box(trim,u,.887,v,w,1.67,.038)
        decal(u>-100.4?banner:yellowBanner,u,.887,v-.021,w-.014,1.65)
      }
    } else if(kind==='return') {
      box(dark,u,.47,v,w,.94,d)
      box(steel,u,.957,v,w+.035,.047,d+.022)
      decal(returnSign,u,1.48,v-.32,w,.242)
      for(const offset of [-.49,0,.49]) {
        box(green,u+offset,1.042,v,.395,.06,.33)
        for(let i=0;i<4;i++) round(cream,u+offset,1.090+i*.021,v,.223-i*.006,.025)
      }
    } else if(kind==='bench') {
      box(walnut,u,.241,v,w,.482,d)
      box(oak,u,.496,v,w,.069,d)
      box(walnut,u,.772,v+.28,w,.515,.123)
    } else if(kind==='pier') {
      box(cream,u,1.593,v,w,3.185,d)
    }
  }
  const cylinder=new CylinderGeometry(.5,.5,1,15)
  const matrix=new Matrix4()
  assets.push(cylinder)
  for(const [material,items] of rounds) {
    const mesh=new InstancedMesh(cylinder,material,items.length)
    for(const [i,[u,h,v,d,y]] of items.entries()) {
      matrix.makeScale(d,y,d).setPosition(u,campusB1+h,-v)
      mesh.setMatrixAt(i,matrix)
    }
    scene.add(mesh)
    assets.push(mesh)
  }
  return {dispose(){for(const asset of assets) asset.dispose()}}
}
