import type {Material} from 'three'
import type {MetroBox} from './metro-fixtures'

// Instanced floors, landings and nosings share local axes within a building.
// A thin finish owns its footprint. Remove only the volume it occupies from
// the thicker support. Do not move the remaining floor, walls or walking plane.
type Top = {box:MetroBox; material:Material; left:number; right:number; front:number; back:number}

function subtract(box:MetroBox, cover:Top, pieces:MetroBox[]) {
  const [x,y,z,w,h,d]=box
  const l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2
  const left=Math.max(l,cover.left),right=Math.min(r,cover.right)
  const front=Math.max(a,cover.front),back=Math.min(b,cover.back)
  if(right-left<1e-5 || back-front<1e-5) {
    pieces.push(box)
    return
  }
  const add=(u:number,v:number,s:number,t:number)=>{
    if(v-u>1e-6 && t-s>1e-6)pieces.push([(u+v)/2,y,(s+t)/2,v-u,h,t-s])
  }
  add(l,left,a,b)
  add(right,r,a,b)
  add(left,right,a,front)
  add(left,right,back,b)
  const depth=cover.box[4]
  if(h>depth+1e-6)pieces.push([(left+right)/2,y-depth/2,(front+back)/2,right-left,h-depth,back-front])
}

export function partitionFloorBoxes(batches:Map<Material,MetroBox[]>) {
  const levels=new Map<number,Top[]>()
  for(const [material,items] of batches){
    if(material.transparent || !material.depthWrite)continue
    for(const box of items){
      const [x,y,z,w,h,d,angle,roll]=box
      if(angle || roll || w<=0 || d<=0 || h<=0 || w*d<.002)continue
      const level=Math.round((y+h/2)*1e5)
      const group=levels.get(level)??[]
      group.push({box,material,left:x-w/2,right:x+w/2,front:z-d/2,back:z+d/2})
      levels.set(level,group)
    }
  }
  const replacements=new Map<MetroBox,MetroBox[]>()
  for(const group of levels.values()){
    if(group.length<2)continue
    group.sort((a,b)=>a.left-b.left)
    for(let i=0;i<group.length;i++){
      const a=group[i]
      for(let j=i+1;j<group.length && group[j].left<a.right-1e-5;j++){
        const b=group[j]
        if(a.material===b.material || a.back<=b.front+1e-5 || b.back<=a.front+1e-5)continue
        const [finish,body]=a.box[4]<=b.box[4]?[a,b]:[b,a]
        if(finish.box[4]>Math.max(finish.box[3],finish.box[5]))continue
        const old=replacements.get(body.box)??[body.box],next:MetroBox[]=[]
        for(const part of old){
          // Pieces already recessed under a different finish have no exposed top.
          if(part[4]===body.box[4])subtract(part,finish,next)
          else next.push(part)
        }
        replacements.set(body.box,next)
      }
    }
  }
  if(replacements.size)for(const [material,items] of batches){
    if(!items.some(box=>replacements.has(box)))continue
    const out:MetroBox[]=[]
    for(const box of items){
      const parts=replacements.get(box)
      if(parts)out.push(...parts)
      else out.push(box)
    }
    if(out.length)batches.set(material,out)
    else batches.delete(material)
  }
}
