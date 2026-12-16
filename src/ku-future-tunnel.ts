import {PaintedTexture} from './ku-artwork'
import {
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, futureTunnel } from './ku-campus-layout'

const glassColors=[
  ['#fafab7','#dfd85b','#aaa749'],
  ['#ffffd2','#ede473','#c5bd40'],
  ['#f7beac','#ae625e','#8a5a50'],
  ['#dce8ef','#90b2bd','#87949a'],
  ['#fff7ca','#dfdc6f','#a4a056'],
] as const
const patterns=[
  [0,0,1,1,0,0,1,1,0,0,1,0,4,0,0,1,1,0,0,1,1,0,4,4],
  [0,0,1,0,4,0,0,0,1,1,2,2,2,1,1,4,0,0,2,2,3,3,4,4],
] as const

export function addFutureTunnel(scene:Group,batch:MetroFixtures) {
  const [l,f,r,b]=futureTunnel
  const width=r-l, depth=b-f
  const uMid=(l+r)/2,vMid=(f+b)/2
  const assets:{dispose():void}[]=[]
  function surface(w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(w,h,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  const dark=new MeshStandardMaterial({color:'#212022',roughness:.54,metalness:.24})
  const frame=new MeshStandardMaterial({color:'#29262b',roughness:.42,metalness:.44})
  const finish=new MeshBasicMaterial({color:'#706066'})
  const exitLight=new MeshBasicMaterial({color:'#fbffeb',toneMapped:false})
  assets.push(dark,frame,finish,exitLight)
  const box=(mat:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d)

  const panelWidth=width/patterns[0].length
  for(const [index,colors] of patterns.entries()) {
    const v=index===0?f:b
    const map=surface(2048,416,ctx=>{
      const span=2048/colors.length
      for(const [column,color] of colors.entries()) {
        const x=(index===0?colors.length-1-column:column)*span
        const [top,middle,bottom]=glassColors[color]
        const glow=ctx.createLinearGradient(0,0,0,416)
        glow.addColorStop(0,top)
        glow.addColorStop(.55,middle)
        glow.addColorStop(1,bottom)
        ctx.fillStyle=glow
        ctx.fillRect(x,0,span,416)
        ctx.fillStyle=top
        for(let row=0;row<8;row++) {
          ctx.globalAlpha=.10+((column+row*7)%4)*.045
          const a=x+span*.14+(row%3)*span*.13
          ctx.fillRect(a,row*56-19,span*.46,33+(row%3)*8)
        }
        ctx.globalAlpha=1
      }
    })
    const lightbox=new MeshBasicMaterial({map,toneMapped:false})
    const geometry=new PlaneGeometry(width,2.92)
    const panel=new Mesh(geometry,lightbox)
    panel.rotation.y=index===0?Math.PI:0
    panel.position.set(uMid,campusB1+1.579,-(v+(index===0?.206:-.206)))
    scene.add(panel)
    assets.push(lightbox,geometry)
    const panelFace=v+(index===0?.216:-.216)
    box(dark,uMid,1.57,v,width,3.14,.408)
    for(const h of [.081,3.048]) box(frame,uMid,h,panelFace,width,.13,.059)
    for(let i=0;i<=colors.length;i++) {
      const u=l+i*panelWidth
      box(frame,u,1.58,panelFace,i%6===0?.085:.036,2.98,.053)
    }
  }

  // The panel colors repeat in the polished granite, falling away towards
  // the center where the overhead lights and the dark tile joints dominate.
  const reflection=surface(1536,640,ctx=>{
    const base=ctx.createLinearGradient(0,0,0,640)
    base.addColorStop(0,'#443c30')
    base.addColorStop(.42,'#242329')
    base.addColorStop(.58,'#27242a')
    base.addColorStop(1,'#403b30')
    ctx.fillStyle=base
    ctx.fillRect(0,0,1536,640)
    for(const [side,colors] of patterns.entries()) {
      const span=1536/colors.length
      for(const [index,color] of colors.entries()) {
        const edge=side===0?640:0
        const reach=138+(index*71)%64
        const inward=edge+(side===0?-reach:reach)
        const gradient=ctx.createLinearGradient(0,edge,0,inward)
        gradient.addColorStop(0,glassColors[color][1]+'ab')
        gradient.addColorStop(.35,glassColors[color][2]+'66')
        gradient.addColorStop(1,glassColors[color][2]+'00')
        ctx.fillStyle=gradient
        ctx.fillRect(index*span+1,Math.min(edge,inward),span-2,reach)
      }
    }
    ctx.fillStyle='#8c7d6c46'
    for(let x=0;x<1536;x+=56) ctx.fillRect(x,0,1.4,640)
    for(let y=0;y<640;y+=51) ctx.fillRect(0,y,1536,1.3)
    ctx.fillStyle='#f5ebe291'
    for(const x of [290,1027]) for(const y of [218,420]) ctx.fillRect(x,y,40,5)
  })
  const floorMaterial=new MeshBasicMaterial({map:reflection,toneMapped:false})
  const floorGeometry=new PlaneGeometry(width,depth-.340).rotateX(-Math.PI/2)
  const floor=new Mesh(floorGeometry,floorMaterial)
  floor.position.set(uMid,campusB1+.018,-vMid)
  scene.add(floor)
  assets.push(floorMaterial,floorGeometry)
  const ceiling=surface(480,148,ctx=>{
    const spread=ctx.createLinearGradient(0,0,0,148)
    spread.addColorStop(0,'#827759')
    spread.addColorStop(.22,'#6b6361')
    spread.addColorStop(.58,'#62515e')
    spread.addColorStop(1,'#877950')
    ctx.fillStyle=spread
    ctx.fillRect(0,0,480,148)
  })
  const ceilingMaterial=new MeshBasicMaterial({map:ceiling})
  const ceilingGeometry=new PlaneGeometry(width,depth-.34).rotateX(Math.PI/2)
  const ceilingMesh=new Mesh(ceilingGeometry,ceilingMaterial)
  ceilingMesh.position.set(uMid,campusB1+3.095,-vMid)
  scene.add(ceilingMesh)
  assets.push(ceilingMaterial,ceilingGeometry)
  for(const u of [l+.035,r-.035]) box(finish,u,3.091,vMid,.15,.092,depth-.4)
  for(const u of [l+2.62,l+11.48]) for(const v of [f+1.56,b-1.52]) {
    box(dark,u,3.068,v,.22,.071,.19)
    box(exitLight,u,3.027,v,.143,.018,.136)
  }
  return {dispose(){for(const asset of assets) asset.dispose()}}
}
