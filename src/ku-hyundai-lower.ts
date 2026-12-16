import {PaintedTexture} from './ku-artwork'
import {
  BufferGeometry, CanvasTexture, Float32BufferAttribute, Mesh, MeshStandardMaterial, SRGBColorSpace,
  type Group, type Material,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { addReadingTables } from './ku-hyundai-b1'
import { leeTables, lockerBanks, lockerPitch, namchonBays } from './ku-hyundai-lower-layout'

export function addLowerHalls(group:Group,f:MetroFixtures,levels:number[],m:{
  metal:Material,steel:Material,white:Material,light:Material,
  paint:(color:string,metalness?:number,roughness?:number,opacity?:number)=>Material,
}) {
  const {metal,steel,white,light,paint}=m
  const black=paint('#101213',.05,.7),leather=paint('#1a1717',.05,.64)
  const walnut=paint('#251918',.04,.55),shade=paint('#160e12',0,.98,.41)
  const tables=addReadingTables(f,levels[0],leeTables,[109,12.94,13.06],{metal,steel,leather,walnut,shade,black})
  const box=(mat:Material,u:number,v:number,y:number,w:number,d:number,h:number)=>
    f.box(mat,u,levels[1]+y,-v,w,h,d)
  const carpet=document.createElement('canvas')
  carpet.width=carpet.height=512
  const ctx=carpet.getContext('2d')!
  ctx.fillStyle='#491013'
  ctx.fillRect(0,0,512,512)
  for(let i=0;i<32000;i++){
    ctx.fillStyle=i%2?'#fa92711e':'#1b030942'
    ctx.fillRect((i*149+i*i*3)%512,Math.floor(i*1.731+i*i*.11)%512,2,1)
  }
  for(const {u,v} of namchonBays){
    const x=256+(u-280)*512/13.94,z=256-(v-123.85)*512/12.97
    const shadow=ctx.createRadialGradient(x,z,15,x,z,118)
    shadow.addColorStop(0,'#1b0809ae')
    shadow.addColorStop(.56,'#1b0809a1')
    shadow.addColorStop(1,'#19080900')
    ctx.fillStyle=shadow
    ctx.fillRect(x-118,z-118,236,236)
  }
  const carpetMap=new CanvasTexture(carpet)
  carpetMap.anisotropy=4
  carpetMap.colorSpace=SRGBColorSpace
  const rug=new MeshStandardMaterial({map:carpetMap,roughness:1})
  box(rug,280,123.85,.014,13.94,12.97,.017)
  // Leather sofas around two low tables, facing the balustrade.
  for(const {u,v} of namchonBays){
    for(const side of [-1,1]){
      const back=v+side*1.36
      box(shade,u,back,.026,3.56,1.31,.008)
      box(black,u,back,.196,3.16,.893,.314)
      for(const i of [-1,0,1]){
        box(leather,u+i*.983,back-side*.105,.397,.969,.706,.166)
        box(black,u+i*.983,back+side*.367,.562,.977,.237,.723)
        box(leather,u+i*.983,back+side*.199,.673,.962,.136,.424)
      }
      for(const arm of [-1,1])box(black,u+arm*1.555,back,.453,.16,.924,.578)
      const x=u+side*1.566
      box(shade,x,v,.026,1.18,1.69,.008)
      box(black,x,v,.217,.924,1.49,.369)
      box(leather,x-side*.079,v,.426,.709,1.23,.146)
      box(black,x+side*.363,v,.62,.217,1.478,.617)
      for(const arm of [-1,1])box(black,x,v+arm*.675,.524,.92,.14,.39)
      box(shade,u+side*.406,v,.026,.93,.89,.008)
      box(walnut,u+side*.406,v,.214,.728,.68,.38)
      box(leather,u+side*.406,v,.421,.798,.747,.045)
    }
  }
  const ceiling=levels[2]-levels[1]-.32
  for(let j=0;j<13;j++){
    const v=116.12+j*1.24
    box(white,280,v,ceiling-.148,15.74,.578,.296)
    box(light,280,v+.316,ceiling-.122,15.54,.082,.106)
    for(let k=0;k<10;k++)box(light,273.25+k*1.5,v,ceiling-.304,.086,.086,.02)
  }
  box(white,281.52,130.16,ceiling/2,.774,.61,ceiling)
  box(metal,281.52,130.473,1.83,.574,.029,.275)
  box(metal,281.52,130.473,1.603,.574,.029,.129)
  const lockers=addLockers(group,f,levels,paint('#56602c'),paint('#83931e',.1,.46),light)
  return {dispose(){rug.dispose();carpetMap.dispose();tables.dispose();lockers.dispose()}}
}

// One atlas of numbered fronts. The two facing rows use opposite winding
// so the recess and number plates read correctly from either side of the aisle.
function addLockers(group:Group,f:MetroFixtures,levels:number[],casework:Material,green:Material,light:Material){
  const widthPx=2048,heightPx=2112
  const positions:number[]=[],uv:number[]=[]
  let id=0
  for(const {floor,u,v,columns,side} of lockerBanks){
    const base=levels[floor],width=columns*lockerPitch
    f.box(casework,u,base+1.109,-v,width,2.218,.475)
    f.box(green,u,base+.073,-v,width,.138,.502)
    f.box(green,u,base+2.26,-v,width,.082,.526)
    if(side<0){
      f.box(green,u,base+.011,-136.87,12.63,.013,3.22)
      f.box(green,u,base+2.503,-136.87,12.63,.405,3.22)
      f.box(light,u,base+2.286,-136.87,11,.032,.23)
    }
    for(let col=0;col<columns;col++)for(let row=0;row<4;row++){
      const x=id%32*64,z=Math.floor(id/32)*64
      id++
      const center=u+(col+.5-columns/2)*lockerPitch*(-side)
      for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
        positions.push(center-side*(a-.5)*lockerPitch,base+.14+(3-row+b)*.52,-v-side*.242)
        uv.push((x+.45+63.1*a)/widthPx,1-(z+.45+63.1*(1-b))/heightPx)
      }
    }
  }
  const map=new PaintedTexture(widthPx,heightPx,ctx=>{
    for(let i=0;i<id;i++){
      const x=i%32*64,z=Math.floor(i/32)*64
      ctx.fillStyle='#35471a'
      ctx.fillRect(x,z,64,64)
      const face=ctx.createLinearGradient(x,z,x+62,z+63)
      face.addColorStop(0,'#9eb52e')
      face.addColorStop(1,'#819017')
      ctx.fillStyle=face
      ctx.fillRect(x+1,z+1,62,62)
      const inset=ctx.createLinearGradient(x,z+15,x,z+46)
      inset.addColorStop(0,'#162508')
      inset.addColorStop(.56,'#435517')
      inset.addColorStop(.6,'#647715')
      inset.addColorStop(1,'#94a925')
      ctx.fillStyle=inset
      ctx.beginPath()
      ctx.ellipse(x+32,z+32,15,12,0,0,2*Math.PI)
      ctx.fill()
      ctx.fillStyle='#242913'
      ctx.fillRect(x+30,z+34,4,5)
      ctx.fillRect(x+2,z+2,20,9)
      ctx.fillStyle='#f3f3b7'
      ctx.font='bold 8px Arial'
      ctx.fillText(String(i+1),x+3,z+9,18)
    }
  })
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geometry.computeVertexNormals()
  const material=new MeshStandardMaterial({map,roughness:.47,metalness:.12})
  const mesh=new Mesh(geometry,material)
  group.add(mesh)
  return {dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();map.dispose()}}
}
