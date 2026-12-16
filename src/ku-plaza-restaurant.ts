import {PaintedTexture} from './ku-artwork'
import {
  type CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1, plazaRestaurantEntry, plazaRestaurantFittings, plazaRestaurantNorthDoor, plazaRestaurantRoom,
} from './ku-campus-layout'

export function addPlazaRestaurant(scene:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  const finish=(color:string,roughness=.63,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.13})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .22;
        reflectedLight.directSpecular *= .32;
        reflectedLight.indirectDiffuse *= .87;
      `)
    }
    assets.push(material)
    return material
  }
  const ply=finish('#f4d5a6',.58), oak=finish('#bd955b',.48), slat=finish('#69432e')
  const black=finish('#242527',.44), steel=finish('#b8babe',.31,.47), frame=finish('#afb4af',.42,.35)
  const ceiling=finish('#d7d0be'), white=finish('#d9ddda',.45), sage=finish('#89978b',.43,.13)
  const fascia=finish('#597772',.47), coffer=finish('#6d6c5e')
  const dishes=finish('#9bad91'), bin=finish('#2864a7')
  const glass=finish('#94b5a9',.22,.15)
  glass.transparent=true
  glass.depthWrite=false
  glass.opacity=.20
  const light=new MeshBasicMaterial({color:'#fff4de'})
  assets.push(light)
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
  function decal(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw=Math.PI/2,tilt=0) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.07,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.rotation.set(tilt,yaw,0,'YXZ')
    mesh.position.set(u,campusB1+h,-v)
    scene.add(mesh)
    assets.push(material,geometry)
  }

  const [l,f,r,b]=plazaRestaurantRoom
  const {u:front,opening:[low,high],leaf}=plazaRestaurantEntry
  const [northDoorL,northDoorR]=plazaRestaurantNorthDoor
  const [uMid,vMid]=[(l+r)/2,(f+b)/2]
  const checker=artwork(192,192,ctx=>{
    const image=ctx.createImageData(192,192)
    for(let y=0;y<192;y++) for(let x=0;x<192;x++) {
      const seam=x%96===0 || y%96===0
      const same=(x<96)===(y<96)
      const tone=(seam?100:same?224:34)+Math.sin(x*.77+y*.29)*2+Math.cos(y*.43-x*.19)*2
      image.data.set([tone,tone,tone+1,255],(y*192+x)*4)
    }
    ctx.putImageData(image,0,0)
  })
  checker.wrapT=checker.wrapS=RepeatWrapping
  checker.repeat.set((r-l)/1.02,(b-f)/1.02)
  const tile=finish('#ededed',.38)
  tile.emissiveIntensity=.022
  tile.map=checker
  tile.bumpMap=checker
  tile.bumpScale=.009
  const floorGeometry=new PlaneGeometry(r-l,b-f).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,tile)
  floor.position.set(uMid,campusB1+.016,-vMid)
  scene.add(floor)
  assets.push(floorGeometry)

  ply.map=artwork(256,512,ctx=>{
    const image=ctx.createImageData(256,512)
    for(let y=0;y<512;y++) for(let x=0;x<256;x++) {
      const knot=Math.atan2(y-340,(x-136)*.34)
      const grain=8*Math.sin(x*.35+2.8*Math.sin(y*.022)+knot)+5*Math.cos(x*.97-y*.016)
      const tone=211+grain+Math.sin(y*.22+x*.16)*3
      image.data.set([tone,tone-23,tone-48,255],(y*256+x)*4)
    }
    ctx.putImageData(image,0,0)
  })
  const height=3.20
  box(ceiling,uMid,height,vMid,r-l,.10,b-f)
  for(const u of [l+3.72,l+10.63,l+15.31]) {
    box(coffer,u,3.140,vMid,3.42,.027,2.13)
    box(ceiling,u,3.118,vMid,3.21,.022,1.92)
  }
  const fullWall=(u:number,v:number,w:number,d:number)=>{
    box(ply,u,height/2,v,w,height,d)
    box(slat,u,.06,v,w+.02,.12,d+.02)
  }
  fullWall(l,vMid,.191,b-f)
  const kitchenTiles=artwork(128,128,ctx=>{
    ctx.fillStyle='#c8cbc4'
    ctx.fillRect(0,0,128,128)
    ctx.fillStyle='#8c938e'
    ctx.fillRect(0,0,128,2)
    ctx.fillRect(0,0,2,128)
  })
  kitchenTiles.wrapT=kitchenTiles.wrapS=RepeatWrapping
  kitchenTiles.repeat.set(25,9)
  const backsplash=finish('#dedad5',.46)
  backsplash.map=kitchenTiles
  const kitchenWall=new PlaneGeometry(b-f,2.32).rotateY(Math.PI/2)
  const kitchenWallMesh=new Mesh(kitchenWall,backsplash)
  kitchenWallMesh.position.set(l+.099,campusB1+1.42,-vMid)
  scene.add(kitchenWallMesh)
  assets.push(kitchenWall)
  box(steel,l+.48,2.19,b-2.06,.77,.24,1.92)
  box(steel,l+.37,1.00,b-2.06,.56,.15,1.52)
  box(black,l+.895,2.17,b-2.06,.062,.062,1.79)
  for(const v of [b-2.55,b-1.63]) {
    box(steel,l+.98,1.131,v,.34,.095,.29)
    box(black,l+.98,1.188,v,.29,.027,.24)
  }
  fullWall(uMid,f,r-l,.191)
  for(const [a,z] of [[l,northDoorL],[northDoorR,r]]) fullWall((a+z)/2,b,z-a,.191)
  const northDoorU=(northDoorL+northDoorR)/2
  box(frame,northDoorU,1.16,b,northDoorR-northDoorL,2.32,.17)
  box(white,northDoorU,1.12,b,northDoorR-northDoorL-.115,2.23,.20)
  box(steel,northDoorR-.19,1.03,b,.13,.043,.243)
  box(ply,northDoorU,2.74,b,northDoorR-northDoorL,.87,.191)

  const facade=artwork(880,255,ctx=>{
    ctx.lineJoin='round'
    ctx.lineWidth=13
    ctx.strokeStyle='#ffffed'
    ctx.fillStyle='#db76a0'
    ctx.font='italic 850 119px Apple SD Gothic Neo, sans-serif'
    ctx.strokeText('끼니와새참',247,183,606)
    ctx.fillText('끼니와새참',247,183,606)
    ctx.save()
    ctx.translate(-627,0)
    ctx.beginPath()
    ctx.ellipse(757,127,99,90,0,0,2*Math.PI)
    ctx.fillStyle='#5477b1'
    ctx.stroke()
    ctx.fill()
    ctx.fillStyle='#62c5aa'
    ctx.beginPath()
    ctx.ellipse(748,132,65,55,-.24,0,2*Math.PI)
    ctx.fill()
    ctx.fillStyle='#e5749e'
    ctx.beginPath()
    ctx.ellipse(780,151,31,21,-.44,0,2*Math.PI)
    ctx.fill()
    ctx.fillStyle='#29483f'
    for(const x of [721,763]) {
      ctx.beginPath()
      ctx.ellipse(x,112,6,8,0,0,2*Math.PI)
      ctx.fill()
    }
    ctx.restore()
  })
  const decals=['끼니와새참','동경규동'].map(name=>artwork(420,104,ctx=>{
    ctx.fillStyle='#e1e6db'
    ctx.font='750 66px Apple SD Gothic Neo, sans-serif'
    ctx.textAlign='center'
    ctx.fillText(name,210,75)
  }))
  box(fascia,front,2.81,vMid,.156,.68,b-f)
  box(frame,front,3.150,vMid,.19,.079,b-f)
  box(frame,front,2.470,vMid,.18,.082,b-f)
  box(black,front+.084,2.84,(low+high)/2,.039,.092,2.96)
  decal(facade,front+.109,2.836,(low+high)/2,2.81,.81)
  for(const [a,z] of [[f,low],[high,high+1.99],[high+1.99,b]]) {
    const m=(a+z)/2
    box(glass,front,1.23,m,.028,2.42,z-a)
    for(let h=.16;h<.81;h+=.083) box(sage,front,h,m,.044,.067,z-a-.054)
    for(const h of [.053,.839,1.563]) box(frame,front,h,m,.088,.056,z-a)
    decal(decals[m<low?1:0],front+.031,1.155,m,.68,.169)
    box(frame,front,1.242,a,.094,2.484,.069)
  }
  for(const v of [low,b]) box(frame,front,1.242,v,.094,2.484,.069)
  for(const v of [low,high]) {
    const u=front+leaf/2
    box(glass,u,1.203,v,leaf,2.35,.024)
    for(const h of [.052,2.38]) box(frame,u,h,v,leaf,.061,.063)
    box(frame,front+leaf-.024,1.217,v,.053,2.42,.065)
    for(let h=.16;h<.81;h+=.083) box(sage,u,h,v,leaf-.06,.067,.038)
    for(const side of [-.032,.032]) box(steel,front+leaf-.18,1.15,v+side,.032,.62,.033)
  }

  const rounds=new Map<Material,[number,number,number,number,number][]>()
  function round(material:Material,u:number,h:number,v:number,diameter:number,length:number) {
    const item:[number,number,number,number,number]=[u,h,v,diameter,length]
    const list=rounds.get(material)
    if(list) list.push(item)
    else rounds.set(material,[item])
  }
  for(const u of [l+2.08,l+5.42,l+9.46,l+13.40,l+16.28]) {
    for(const v of [f+1.29,vMid,b-1.34]) round(light,u,3.138,v,.103,.027)
  }
  for(const [u,v,diameter] of [[l+5.34,vMid,.86],[l+10.36,vMid+.57,1.07],[l+14.22,vMid-.30,1.20]]) {
    round(white,u,3.015,v,diameter,.242)
    round(light,u,2.890,v,diameter*.91,.018)
  }
  const pendant=finish('#ca9350',.51)
  for(const v of [vMid-.87,vMid+.04,vMid+.95]) {
    round(steel,l+5.88,2.98,v,.019,.31)
    round(pendant,l+5.88,2.765,v,.205,.15)
    round(light,l+5.88,2.685,v,.171,.018)
  }
  const screen=artwork(480,288,ctx=>{
    ctx.fillStyle='#222b2a'
    ctx.fillRect(0,0,480,288)
    ctx.fillStyle='#e9eeeb'
    ctx.font='700 40px sans-serif'
    ctx.fillText('메뉴 선택',22,55)
    for(const [i,name] of ['끼니와새참','동경규동'].entries()) {
      const x=19+i*225
      ctx.fillStyle=i?'#a75e44':'#408875'
      ctx.fillRect(x,78,211,150)
      ctx.fillStyle='#fff7e6'
      ctx.font='700 31px sans-serif'
      ctx.fillText(name,x+14,184)
    }
    ctx.font='500 21px sans-serif'
    ctx.fillText('매장 식사   ·   포장',20,265)
  })
  box(frame,r-.49,2.97,f+1.25,.048,.43,.048)
  box(black,r-.49,2.64,f+1.25,.08,.51,.87,0,-.22)
  decal(screen,r-.535,2.65,f+1.25,.80,.45,-Math.PI/2,-.22)

  function chair(u:number,v:number,direction:number) {
    box(black,u,.463,v,.415,.055,.405)
    box(oak,u,.669,v+.18*direction,.408,.13,.051)
    for(const x of [-.164,.164]) for(const z of [-.153,.155]) {
      box(oak,u+x,.222,v+z,.042,.446,.045)
      if(z*direction>0) box(oak,u+x,.575,v+z,.041,.227,.044)
    }
  }
  for(const {kind,u,v,w,d} of plazaRestaurantFittings) {
    if(kind==='table') {
      box(oak,u,.746,v,w,.052,d)
      for(const x of [-w*.41,w*.41]) for(const z of [-d*.37,d*.37]) {
        box(oak,u+x,.361,v+z,.048,.722,.048)
      }
      for(const x of [-.35,.35]) for(const direction of [-1,1]) chair(u+x,v+direction*(d/2+.18),direction)
      box(slat,u,.803,v,.152,.071,.105)
      box(white,u,.856,v,.058,.044,.023,0,.43)
    } else if(kind==='pier') {
      box(ply,u,1.597,v,w,3.194,d)
    } else if(kind==='slats') {
      box(ply,u,.48,v,w,.96,d)
      box(slat,u,3.122,v,w,.12,d)
      for(let z=v-d/2+.036;z<v+d/2;z+=.106) box(slat,u,2.035,z,.105,2.18,.048)
    } else if(kind==='counter') {
      box(white,u,.495,v,w,.99,d)
      box(black,u,1.008,v,w+.086,.094,d+.072)
      for(let row=1;row<8;row++) {
        box(frame,u+w/2+.002,row*.123,v,.006,.006,d)
        for(let z=v-d/2+.15+(row%2)*.15;z<v+d/2;z+=.30) box(frame,u+w/2+.003,row*.123-.061,z,.005,.122,.005)
      }
      box(ply,u,2.702,v,w,.92,d)
      box(black,u-.24,1.14,v-.92,.44,.17,.34)
      box(white,u-.06,1.22,v+.58,.16,.31,.38)
    } else if(kind==='prep' || kind==='shelf') {
      box(white,u,.46,v,w,.92,d)
      box(steel,u,.93,v,w+.026,.045,d+.026)
      for(const y of [1.31,1.66,2.01]) box(white,u,y,v,w,.041,d)
      for(const x of [-.44,.44]) for(const z of [-.46,.46]) box(white,u+w*x,1.50,v+d*z,.045,1.19,.049)
      for(const z of [-.30,0,.30]) round(black,u,1.37,v+d*z,.24,.085)
    } else if(kind==='sides' || kind==='water') {
      box(steel,u,.45,v,w,.90,d)
      box(steel,u,1.43,v,w,.04,d)
      for(const x of [-.43,.43]) for(const z of [-.45,.45]) box(steel,u+w*x,1.18,v+d*z,.039,.48,.038)
      if(kind==='sides') {
        for(const [index,color] of ['#aaa44c','#a63c28','#22272c','#a45736'].entries()) {
          const x=u+(index%2-.5)*w*.47, z=v+(Math.floor(index/2)-.5)*d*.47
          box(black,x,.907,z,w*.416,.035,d*.412)
          box(finish(color),x,.925,z,w*.352,.019,d*.324)
        }
        for(const z of [-.30,0,.30]) round(dishes,u,1.52,v+z,.187,.14)
      } else {
        round(steel,u,1.15,v,.42,.47)
        round(black,u,1.415,v,.12,.064)
        box(black,u+.23,1.03,v,.083,.048,.037)
      }
    } else if(kind==='kiosk') {
      box(black,u,.043,v,w,.086,d)
      box(white,u,.70,v,.30,1.23,.36)
      box(black,u,1.38,v,.148,.70,.46)
      decal(screen,u-.079,1.40,v,.402,.586,-Math.PI/2)
      box(steel,u-.08,.994,v,.035,.051,.136)
    }
  }
  box(bin,l+3.28,.26,b-.38,.33,.52,.33)
  const cylinder=new CylinderGeometry(.5,.5,1,24)
  assets.push(cylinder)
  for(const [material,items] of rounds) {
    const mesh=new InstancedMesh(cylinder,material,items.length)
    const matrix=new Matrix4()
    for(const [index,[u,h,v,d,y]] of items.entries()) {
      matrix.makeScale(d,y,d).setPosition(u,campusB1+h,-v)
      mesh.setMatrixAt(index,matrix)
    }
    scene.add(mesh)
    assets.push(mesh)
  }
  return {dispose(){for(const asset of assets) asset.dispose()}}
}
