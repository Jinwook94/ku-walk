import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { gateFinish } from './ku-gate-finish'
import { ExtrudeGeometry, Mesh, MeshStandardMaterial, Shape, SphereGeometry, type Group, type Texture } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusGateLeaves, campusGatePiers } from './ku-campus-layout'

type Outline = readonly (readonly [number,number])[]

export function drawKuMainGate(group:Group,fixtures:MetroFixtures,granite:Texture,ground:number) {
  // Rest the dressed base on the forecourt, with a skirt below the paving.
  const level=ground+.286
  const carvings=new Map<MeshStandardMaterial,ExtrudeGeometry[]>()
  const resources:{dispose():void}[]=[]
  const material=(color:string,stone=true)=>{
    const surface=new MeshStandardMaterial({color,roughness:stone ? .91 : .58,metalness:stone ? 0 : .27})
    if(stone) {
      surface.map=granite
      surface.bumpMap=granite
      surface.bumpScale=.021
    }
    gateFinish(surface,granite,level)
    resources.push(surface)
    return surface
  }

  const blocks=['#a09996','#aea6a0','#a89c93','#968d89','#b0a59f','#9d9590'].map(tint=>material(tint))
  const mortar=material('#504542')
  const limestone=material('#bfb2a8')
  const reveal=material('#978980')
  const plinth=material('#b29990')
  const metal=material('#52716e',false)
  const metalEdges=material('#66807a',false)
  const plates=material('#3e5450',false)
  const box=(surface:MeshStandardMaterial,u:number,y:number,v:number,width:number,height:number,depth:number)=>
    fixtures.box(surface,u,level+y,-v,width,height,depth)

  const relief=(outline:Outline,depth:number,surface:MeshStandardMaterial,u:number,y:number,v:number,angle=0)=>{
    const path = new Shape()
    path.moveTo(...outline[0])
    for(const point of outline.slice(1)) path.lineTo(...point)
    path.closePath()
    const geometry=new ExtrudeGeometry(path,{depth,bevelEnabled:false})
    geometry.rotateY(angle)
    geometry.translate(u,level+y,-v)
    const pieces=carvings.get(surface)
    if(pieces)pieces.push(geometry)
    else carvings.set(surface,[geometry])
  }

  function pierFace(u:number,angle:number,depth:number,tower:number) {
    const normalU=Math.sin(angle), normalV=-Math.cos(angle)
    const tangentU=Math.cos(angle), tangentV=Math.sin(angle)
    const place=(x:number,y:number,progress:number,outline:Outline,d:number,tint:MeshStandardMaterial)=>
      relief(outline,d,tint,u+tangentU*x+normalU*(depth+progress),y,tangentV*x+normalV*(depth+progress),angle)
    // The sides under the two pedestrian arches have a smooth lining.
    if(normalU*Math.sign(u)*(Math.abs(u)>8 ? -1 : 1)>.9) {
      place(0,.51,.035,[[-.92,0],[.92,0],[.92,2.23],[-.92,2.23]],.038,limestone)
      return
    }
    const gable=(x:number,y:number,w:number,h:number,d:number)=>{
      place(x,y,.041,[[-w,0],[w,0],[w,h-w],[0,h],[-w,h-w]],d,limestone)
      const edge=w*.73
      place(x,y+.026,d+.042,[[-edge,0],[edge,0],[edge,h-w-.04],[0,h-.065],[-edge,h-w-.04]],.012,reveal)
      place(x,y+h-w,.037,[[-w-.03,-.025],[0,w],[w+.03,-.025],[w+.03,.04],[0,w+.071],[-w-.03,.04]],d+.063,limestone)
    }
    const shelf=(x:number,y:number,w:number)=>{
      place(x,y,.032,[[-w,0],[w,0],[w*.68,.218],[-w*.68,.218]],.245,limestone)
      place(x,y-.035,.036,[[-w,0],[w,0],[w,.039],[-w,.039]],.249,reveal)
    }
    gable(0,.59,.123,1.10,.097)
    gable(0,1.78,.114,tower-3.21,.094)
    for(const side of [-1,1]) {
      const x=side*(Math.abs(normalU)>.5 ? .68 : .55)
      shelf(x,2.37,.205)
      shelf(x,tower-2.42,.232)
      gable(x,tower-2.202,.149,1.29,.157)
      // Lower pilasters continue the rough courses around the two corners.
      for(let i=0;i<Math.floor((tower-3.04)/.227);i++){
        const y=.605+i*.227
        if(y>2.18 && y<2.57)continue
        place(x,y,.029,[[-.143,0],[.143,0],[.143,.216],[-.143,.216]],.10+.012*(i%3),blocks[i%6])
      }
    }
  }

  const courses=(a:number,b:number,height:number,depth:number,face:number,u:number,axis:'front'|'east',row:number,index:number)=>{
    const span=b-a
    const joins = row%2 ? [0,.25,.68,1] : [0,.42,.79,1]
    for(let i=1;i<joins.length;i++) {
      const from=a+span*joins[i-1],to=a+span*joins[i]
      const key=Math.abs(Math.sin(index*173+row*523+i*151+face*33))
      const tint=blocks[Math.floor(key*5.999)]
      const rise=.006+.029*key
      const skin=face+Math.sign(face)*rise*.5
      if(axis==='front') box(tint,u+(from+to)*.5,height,skin,to-from-.014,.208,depth+rise)
      else box(tint,u+skin,height,(from+to)*.5,depth+rise,.208,to-from-.014)
    }
  }

  for(const [i,u] of campusGatePiers.entries()) {
    const tower=Math.abs(u)>8 ? 5.56 : 7.32
    box(plinth,u,.07,0,1.88,.84,2.15)
    box(limestone,u,.52,0,1.92,.10,2.18)
    box(reveal,u,.437,0,1.896,.042,2.17)
    box(mortar,u,(tower+.55)*.5,0,1.50,tower-.55,1.80)
    for(const [row,y] of Array.from({length:Math.floor((tower-.83)/.227)},(_,n)=>.68+n*.227).entries()) {
      for(const side of [-1,1]) {
        courses(-.76,.76,y,.104,side*.894,u,'front',row,i)
        courses(-.87,.87,y,.086,side*.756,u,'east',row,i+1)
      }
    }
    for(const angle of [0,Math.PI,Math.PI/2,-Math.PI/2]) pierFace(u,angle,Math.abs(Math.cos(angle))>.5 ? .938 : .793,tower)
    for(const [height,width,length] of [[tower-.81,1.73,2.07],[tower-.49,1.60,1.92],[tower-.27,1.63,1.96],[tower-.15,1.71,2.02]]) {
      box(limestone,u,height,0,width,.107,length)
    }
    for(const v of [-.84,.84]) {
      for(const dx of [-.67,-.23,.23,.67]) {
        box(blocks[4],u+dx,tower-.037,v,.19,.177,.22)
        box(limestone,u+dx,tower+.057,v,.235,.055,.267)
      }
    }
    for(const offset of [-.735,.735]) {
      for(const v of [-.40,0,.40]) {
        box(blocks[1],u+offset,tower-.037,v,.195,.177,.20)
        box(limestone,u+offset,tower+.057,v,.238,.055,.24)
      }
    }
  }

  const spring=2.72, inner=1.452, outer=1.75, crown=4.97, offset=.16
  const arc=(radius:number,t:number):[number,number]=>{
    // Two circular segments meet at a shallow point above the keystone.
    const side=t<Math.PI/2 ? 1 : -1
    const angle=Math.min(t,Math.PI-t)*2/Math.PI*Math.acos(offset/(radius+offset))
    return [side*((radius+offset)*Math.cos(angle)-offset),spring+(radius+offset)*Math.sin(angle)]
  }
  const apex=arc(inner,Math.PI/2)[1]
  const faceRelief=new SphereGeometry(1,10,7)
  resources.push(faceRelief)
  function carvedStone(u:number,y:number,v:number,sx:number,sy:number,sz:number,tint:MeshStandardMaterial) {
    const mesh=new Mesh(faceRelief,tint)
    mesh.position.set(u,level+y,-v)
    mesh.scale.set(sx,sy,sz)
    group.add(mesh)
  }

  for(const center of [-7.375,7.375]) {
    // A continuous arch backs the individual voussoirs so the joints never expose sky.
    const opening=Array.from({length:41},(_,i)=>arc(inner+.022,Math.PI*i/40))
    relief([...opening,[-1.58,spring],[-1.58,crown],[1.58,crown],[1.58,spring]],1.82,reveal,center,0,.91)
    for(let i=0;i<20;i++) {
      const from=Math.PI*i/20+.003,to=Math.PI*(i+1)/20-.003
      const face=[arc(inner,from),arc(outer,from),arc(outer,to),arc(inner,to)] as const
      for(const v of [-.755,.755]) {
        const roll=[arc(inner-.042,from),arc(inner+.018,from),arc(inner+.018,to),arc(inner-.042,to)] as const
        relief(roll,.055,limestone,center,0,v+.028)
      }
      relief(face,1.91,blocks[i%blocks.length],center,0,.955)
      for(const faceSide of [-1,1]) {
        const rim=[arc(inner-.011,from),arc(inner+.052,from),arc(inner+.052,to),arc(inner-.011,to)] as const
        relief(rim,.05,limestone,center,0,faceSide*.971+.025)
      }
    }
    // Scribe the ends of each course to the extrados. Rectangles leave
    // conspicuous triangular patches of bare mortar near the crown.
    const boundary=(y:number)=>Math.max(0,Math.sqrt(Math.max(0,(outer+offset)**2-(y-spring)**2))-offset)
    const peak=arc(outer,Math.PI/2)[1]
    for(let row=0;row<10;row++) {
      const low=spring+.006+row*.208, high=low+.198
      if(boundary(high)>1.64)continue
      const points:number[]=[low,low+.066,low+.132,high]
      if(low<peak && high>peak)points.push(peak)
      points.sort((a,b)=>a-b)
      for(const side of [-1,1]){
        const end=boundary(low)<.8 ? 1.06 : 1.66
        const shape:[number,number][]=points.map(y=>[side*(Math.min(end-.035,boundary(y))+.005),y])
        shape.push([side*end,high],[side*end,low])
        for(const face of [-1,1]){
          relief(shape,.052,blocks[(row+3)%6],center,0,.026+face*.95)
          if(end<1.66)box(blocks[(row+4)%6],center+side*1.36,low+.099,face*.926,.58,.198,.112)
        }
      }
    }
    box(reveal,center,crown-.515,0,3.19,.048,2.03)
    box(reveal,center,crown-.158,0,3.27,.094,1.99)
    box(limestone,center,crown-.05,0,3.36,.109,2.05)
    for(let i=0;i<7;i++) {
      const u=center-1.42+i*.475
      for(const side of [-1,1]) box(blocks[1],u,crown-.22,side*.977,.18,.12,.116)
      box(limestone,u,crown+.047,0,.342,.088,2.04)
    }
    for(const side of [-1,1]) {
      const v=side*1.013
      box(reveal,center,apex+.076,v,.314,.284,.13)
      carvedStone(center,apex+.043,side*1.106,.155,.145,.123,limestone)
      for(const x of [-.102,.102]) {
        carvedStone(center+x,apex+.074,side*1.133,.047,.051,.075,reveal)
        carvedStone(center+x*.62,apex+.055,side*1.197,.018,.016,.015,mortar)
      }
      carvedStone(center,apex-.041,side*1.203,.093,.049,.052,limestone)
    }
  }

  // The reliefs are static. Submit one draw per finish, not one per stone.
  for(const [surface,pieces] of carvings){
    const geometry=mergeGeometries(pieces)
    for(const piece of pieces)piece.dispose()
    const mesh=new Mesh(geometry,surface)
    mesh.name='KU gateway carved stone'
    mesh.castShadow=mesh.receiveShadow=true
    group.add(mesh)
    resources.push(geometry)
  }

  for(const {u,near,length,height} of campusGateLeaves) {
    const middle=near+length*.5
    const small=height<3
    const rails=small ? [.14,.41,.63,.91] : [.12,.18,.30,.54,.81,.945]
    for(const h of rails) {
      const y=h*height
      box(metalEdges,u,y,middle,.092,small ? .121 : .154,length)
      box(metal,u,y+.064,middle,.104,.021,length)
    }
    for(const v of [near,near+length]) {
      box(metal,u,height*.5,v,.133,height+.075,.122)
      box(metalEdges,u,height*.91,v,.163,.09,.167)
    }
    const count=Math.round(length/(small ? .236 : .21))
    for(let i=1;i<count;i++) {
      const v=near+length*i/count
      box(i%4===0 ? metalEdges:metal,u,height*.5,v,.058,height,.059)
      box(metal,u,height+.034,v,.083,.079,.081)
      box(metalEdges,u,height+.083,v,.054,.024,.052)
      for(const h of small ? [.23,.34,.72,.86] : [.24,.35,.73,.85]) {
        box(plates,u,height*h,v,.093,.066,.093)
      }
    }
    for(const h of [.21,.54,.86]) {
      box(plates,u,height*h,near+.038,.157,.167,.27)
      box(metalEdges,u,height*h,near-.06,.19,.24,.072)
    }
  }

  return {dispose:()=>{for(const item of resources)item.dispose()}}
}
