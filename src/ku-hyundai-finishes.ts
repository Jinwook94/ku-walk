import {
  BufferGeometry, CanvasTexture, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { hyundaiFlightY, hyundaiLevels } from './ku-hyundai-layout'

// One continuous tile grid across slab cuts, including along both stairwells.
export function hyundaiFinishes(group:Group,f:MetroFixtures) {
  let seed=708
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function surface(w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void) {
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    draw(canvas.getContext('2d')!)
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    map.wrapS=map.wrapT=RepeatWrapping
    map.anisotropy=4
    return map
  }
  const stone=surface(1024,1536,c=>{
    // 38.4 x 57.6 m, set out in 600 mm squares.
    c.fillStyle='#333935'
    c.fillRect(0,0,1024,1536)
    for(let x=0;x<1024;x+=16)for(let y=0;y<1536;y+=16){
      const n=127+Math.floor(random()*8)
      c.fillStyle='rgb('+n+','+n+','+(n-5)+')'
      c.fillRect(x,y,15.45,15.45)
    }
    for(let i=0;i<85000;i++){
      c.fillStyle=random()<.5?'#ffffff0a':'#1314190d'
      c.fillRect(random()*1024,random()*1536,1.4,.8)
    }
    const shade=(u:number,v:number,w:number,d:number,color:string)=>{
      c.save()
      c.translate((u-262)*80/3,(140-v)*80/3)
      c.scale(w*80/3,d*80/3)
      const g=c.createRadialGradient(0,0,0,0,0,1)
      g.addColorStop(0,color)
      g.addColorStop(1,'transparent')
      c.fillStyle=g
      c.fillRect(-1,-1,2,2)
      c.restore()
    }
    for(const u of [262,299])shade(u,112,2.4,62,'#20282b88')
    for(const u of [275,285])for(let v=103;v<=115;v+=2)shade(u,v,.94,1.45,'#14222799')
    for(const u of [268.5,291.5])for(const v of [122,130])shade(u,v,3.9,3.3,'#261f1b9c')
    for(const u of [274.7,285.3])shade(u,126,4.4,7.5,'#292624a3')
    for(const u of [266,273,287,296])for(const v of [90,98,111,121,131])shade(u,v,1.25,3.45,'#fffce524')
    shade(280,86,3.4,12,'#dbf9ff3c')
  })
  const grain=surface(1024,256,c=>{
    const colors=['#50271b','#623023','#50231a','#53271c','#69311c','#49211b']
    for(let row=0;row<8;row++){
      const y=row*32
      c.fillStyle=colors[row%colors.length]
      c.fillRect(0,y,1024,32)
      for(let i=0;i<270;i++){
        const x=random()*1100-200,sy=y+random()*30
        c.strokeStyle=random()<.5?'#ffa56719':'#16090a2a'
        c.lineWidth=.3+random()*1.6
        c.beginPath()
        c.moveTo(x,sy)
        c.bezierCurveTo(x+60,sy+2,x+85,sy-2,x+random()*340,sy)
        c.stroke()
      }
      c.fillStyle='#28171290'
      c.fillRect(0,y,1024,1)
      c.fillRect(random()*950,y,1.4,32)
    }
  })
  const wood=new MeshStandardMaterial({map:grain,color:0x997a77,roughness:.58,metalness:.12})
  const tile=new MeshStandardMaterial({map:stone,color:0xb7baba,roughness:.77})
  const plate=new MeshStandardMaterial({color:0xa29a90,metalness:.44,roughness:.43})
  const trim=new MeshStandardMaterial({color:'#321810',roughness:.46})
  const positions:number[]=[],uv:number[]=[]
  function panel(l:number,r:number,a:number,b:number,y:number){
    for(const [u,v] of [[l,a],[r,a],[r,b],[l,a],[r,b],[l,b]]){
      positions.push(u,y+.003,-v)
      uv.push((u-262)/38.4,(v-82.4)/57.6)
    }
  }
  function finish(){
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
    geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
    geometry.computeVertexNormals()
    const mesh=new Mesh(geometry,tile)
    group.add(mesh)
    return {dispose(){
      mesh.removeFromParent()
      for(const resource of [geometry,tile,stone,grain,wood,trim,plate])resource.dispose()
    }}
  }

  // Paired side treads flank deeper wooden tiers on the floating floor.
  function floatingFloor(){
    const base=hyundaiLevels[5]
    const step=(hyundaiLevels[6]-base)/26
    for(const [u,width,count] of [[280.48,.96,26],[282.5,3.08,13],[284.52,.96,26]]){
      const d=12/count,rise=step*26/count
      for(let j=0;j<count;j++){
        const v=115-(j+.5)*d,h=hyundaiFlightY(5,v)
        f.box(wood,u,h-rise/2-.025,-v,width,rise+.05,d+.002)
        f.box(trim,u,h-.033,-v-d/2,width,.024,.018)
        f.box(wood,u,h-.009,-v-d/2,width,.018,.041)
        if(count===13){
          if(j%3===1) {
            f.box(plate,u,h-rise*.52,-v-d/2-.006,.154,.089,.015)
            for(const side of [-1,1])f.box(trim,u+side*.035,h-rise*.52,-v-d/2-.015,.015,.022,.006)
          }
          f.box(trim,u,h-rise+.018,-v-d/2,width,.045,.01)
          f.box(trim,u,h-.012,-v,width,.024,.008)
        }
      }
    }
    for(let i=0;i<6;i++)f.box(wood,282.5,base+.008,-115.25-i*.5,5,.016,.499)
  }
  return {panel,finish,floatingFloor}
}
