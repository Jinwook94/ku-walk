import type {ScienceContext} from './ku-sci-types'
import {edge,type Hall} from './ku-sci-b-layout'
import {kit} from './ku-sci-b-kit'

// Kakao Skyview, latest mosaic. The strips, roof colours and service cores
// follow the aerial outlines. Unit spacing and heights are estimates.
// u runs along the selected facade, negative v points into the building.
export function roofPlant(c:ScienceContext,id:Hall['id']|'cj'|'west'|'east',ring:number[],y:number,wingY=y){
  const side={hana:4,health:0,medi:0,asan:0,basic:2,industry:1,cj:8,west:2,east:2}[id]
  const main=kit(c,edge(ring,side))
  const {flat,box,face}=main
  const core=(l:number,r:number,b:number,f:number,h:number)=>{
    box(l,r,y-.06,y+h,b,f,'#a6a5a1',21,true)
    box(l-.09,r+.09,y+h,y+h+.14,b-.09,f+.09,'#cbc9c0',20,true)
    face(l+.42,l+1.29,y+.04,y+Math.min(2.1,h-.07),f+.019,'#646d71')
  }
  const bank=(l:number,v:number,count:number,base=0)=>{
    const r=l+count*1.5
    box(l,r,y+base-.04,y+base+.16,v-.78,v+.78,'#706e68',20,true)
    for(let i=0;i<count;i++){
      const u=l+1.5*i
      box(u+.08,u+1.42,y+base+.16,y+base+1.24,v-.65,v+.65,'#bdbdb5',20,true)
      flat(u+.27,u+1.23,v-.47,v+.47,y+base+1.26,'#5d6362')
      face(u+.17,u+1.33,y+base+.38,y+base+1.06,v+.672,'#838b8c')
    }
  }
  const panels=(l:number,r:number,b:number,f:number,rows:number,color:string,target=main,base=y)=>{
    const n=Math.ceil((r-l)/3),dx=(r-l)/n,dz=(f-b)/rows
    target.box(l,r,base-.04,base+.29,b,f,'#a2a5a3',20,true)
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      target.flat(l+i*dx+.053,l+(i+1)*dx-.053,b+j*dz+.082,b+(j+1)*dz-.082,base+.315,color)
    }
  }
  if(id==='industry'){
    // Central longitudinal penthouse inside a planted perimeter walk.
    flat(.64,75.75,-26.05,-.72,y+.026,'#7b8058')
    flat(3,73,-24,-3,y+.049,'#c4bfb4')
    flat(3.72,72.28,-23.27,-3.72,y+.068,'#666b4e')
    flat(12,64.2,-18.9,-8.12,y+.089,'#938574')
    core(15,61.2,-17.4,-9.7,2.23)
    for(const u of [7,66]){
      bank(u,-13.62,3)
      flat(u-.45,u+4.95,-16.95,-10.39,y+.099,'#8d8677')
    }
    for(const v of [-19,-8.1])for(const u of [17,29,42,54])bank(u,v,3)
    return
  }
  if(id==='cj'){
    for(const u of [1.2,46.3]){
      flat(u,u+4.6,-7.05,-.82,y+.04,'#716d68')
      for(let j=0;j<7;j++)box(u+j*.66,u+j*.66+.24,y,y+.36,-7,-.85,'#b3b4b1',20,true)
    }
    core(8.4,41.3,-13.74,-7.94,2.42)
    for(const l of [10,20.3,31])bank(l,-10.63,5,2.58)
    bank(30,-18.46,6)
    bank(41.8,-18.46,5)
    bank(42,-11.5,5)
    return
  }
  if(id==='hana'){
    panels(1.6,37.3,-6.27,-1,3,'#78909d')
    core(37.9,47.9,-18.4,-3.4,2.83)
    for(const l of [5.5,16.3,27.4])bank(l,-8.28,5)
    core(9,22,-53,-44.4,2.42)
    bank(10,-42,9)
    bank(32,-28.6,6)
    return
  }
  if(id==='basic'){
    // Green membrane on both wings and the long exhaust spine.
    core(2.5,7.04,-30.68,-15.74,2.16)
    core(15.16,20.62,-19.6,-7.54,2.42)
    flat(15.38,20.4,-19.43,-7.75,y+2.59,'#70877a')
    box(24,55.7,y-.03,y+1.16,-12,-9.84,'#969c97',20,true)
    for(let x=24.4;x<55;x+=1.33)flat(x,x+.71,-11.66,-10.33,y+1.18,'#5c6462')
    bank(8,-13.51,4)
    return
  }
  if(id==='medi'){
    panels(3,31,-27,-20.22,4,'#364c63')
    panels(24,31,-19.9,-3.8,8,'#394d63')
    panels(1.1,6.5,-12,-5,4,'#374e66')
    core(7.1,14,-11.75,-2.47,2.25)
    panels(7.32,13.88,-19.4,-13.6,3,'#445d76')
    bank(1.24,-18.27,3)
    bank(1.24,-15.87,3)
    bank(15,-18.2,5)
    box(14.6,15.25,y,y+1,-16,-5.4,'#babcaf',20,true)
    box(15.25,21.26,y,y+1,-16,-15.35,'#babcaf',20,true)
    return
  }
  if(id==='west'){
    const lower=kit(c,edge(ring,9))
    for(const v of [-17,-11,-5])panels(4,32,v,v+3.6,2,'#899fa1',lower,wingY)
    core(6.7,29.4,-12.3,-5.3,2.52)
    for(const u of [33,45,57,69])bank(u,-7.52,5)
    box(31.3,77.8,y,y+.63,-6.51,-5.85,'#aaa9a4',20,true)
    core(78.6,85,-10.5,-4.1,2.43)
    return
  }
  if(id==='asan'){
    core(6,14,-36,-19,2.64)
    core(36,65,-12.4,-7.6,1.4)
    bank(17,-10,9)
    bank(66,-10,5)
    return
  }
  if(id==='health'){
    core(3,27,-12.61,-6.47,1.98)
    core(29,43,-13.44,-6.74,2.48)
    core(47,55,-18,-8,2.56)
    for(const u of [4,16,29,45])bank(u,-3.34,6)
    for(const u of [11,25,38])bank(u,-16.7,5)
    bank(1,-18.5,4)
    return
  }
  if(id==='east'){
    for(const u of [3,10,23,36])panels(u,u+(u===3?6:11),-11.4,-8,2,'#59626a')
    panels(19,34,-4.4,-1.63,2,'#636d72')
    core(35.5,44,-6.4,1.8,2.16)
    core(36,47,23,32,2.44)
    for(const v of [6,8.3,10.6,12.9,15.2,17.5])bank(43,v,6)
  }
}
