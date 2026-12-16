import {BufferGeometry,Color,CylinderGeometry,DoubleSide,Float32BufferAttribute,Mesh,MeshLambertMaterial} from 'three'
import type {RowKit} from './ku-anam138'
import {arcEnd,cones,center,entry,half,rampLocal,rampY,stop,straight} from './chamsari-ramp49-layout'

type Vertex=[number,number,number]
function descent(k:RowKit){
  const positions:number[]=[],colors:number[]=[]
  function vertex(s:number,w:number,h:number):Vertex{
    const [u,d]=rampLocal(s,w)
    return [d,rampY(s)+h,-u]
  }
  function quad(a:Vertex,b:Vertex,c:Vertex,d:Vertex,color:Color){
    for(const p of [a,b,c,a,c,d]){
      positions.push(...p)
      colors.push(color.r,color.g,color.b)
    }
  }
  const dark=new Color('#15161a'),gold=new Color('#e8ac27'),wall=new Color('#dad8c9')
  const road=new Color('#626068'),curb=new Color('#858284'),track=new Color('#545359')
  const bands=[-half,-1.055,-.663,.663,1.055,half]
  // Lower the soffit before the bend enters the footprint of the surface lot.
  const ceiling=(s:number)=>s<5.5?2.928+.229*s:2.134+Math.max(0,straight-s)*.361
  const stations=[0,5.5,straight,arcEnd,stop]
  for(let i=1;i*.32<stop;i++)stations.push(i*.32)
  stations.sort((a,b)=>a-b)
  for(let i=1;i<stations.length;i++){
    const s=stations[i-1],t=stations[i]
    const p=(w:number,h:number)=>vertex(s,w,h),q=(w:number,h:number)=>vertex(t,w,h)
    const shade=(c:Color)=>c.clone().multiplyScalar(.45-.34*Math.min(1,s/16))
    // Split the driving surface along the wheel paths. Overlapping ribbons
    // cut through the sloped triangles at the inner edge of the bend.
    for(let j=1;j<bands.length;j++){
      const l=bands[j-1],r=bands[j]
      quad(p(l,0),p(r,0),q(r,0),q(l,0),shade(j%2?road:track))
    }
    quad(p(-half,ceiling(s)),q(-half,ceiling(t)),q(half,ceiling(t)),p(half,ceiling(s)),shade(curb))
    if(i%13===0)quad(p(-.678,ceiling(s)-.026),q(-.678,ceiling(t)-.026),q(.678,ceiling(t)-.026),p(.678,ceiling(s)-.026),wall)
    for(const sign of [-1,1]){
      const a=sign*(half-.172),b=sign*(half-.035)
      quad(p(a,0),p(a,.21),q(a,.21),q(a,0),shade(i%2?gold:dark))
      quad(p(a,.21),p(b,.21),q(b,.21),q(a,.21),shade(curb))
      const high=(v:number)=>s>=5.5?ceiling(v):Math.max(1.22,25.607-rampY(v))
      quad(p(b,.21),p(b,high(s)),q(b,high(t)),q(b,.21),shade(wall))
      for(const [h,color] of [[.914,dark],[1.061,gold]] as const){
        const w=sign*(half-.055)
        quad(p(w,h),p(w,h+.116),q(w,h+.116),q(w,h),shade(color))
      }
    }
  }
  quad(vertex(stop,-half,0),vertex(stop,half,0),vertex(stop,half,2.61),vertex(stop,-half,2.61),dark)
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  const material=new MeshLambertMaterial({vertexColors:true,side:DoubleSide})
  const mesh=new Mesh(geometry,material)
  mesh.name='안암로 · 지하 경사로'
  k.resources.push(geometry,material)
  k.g.add(mesh)
}
function shell(k:RowKit){
  const {box,grey,silver,slate,dark,glass,ivory,wall}=k
  const y=rampY(0)
  for(const sign of [-1,1]){
    const x=center+sign*(half+.149)
    const outside=x+sign*.153
    box(grey,x,12.407,y+3.48,.298,18.362,1.041)
    box(slate,x,12.407,y+4.01,.326,18.367,.072)
    box(grey,x,12.407,y+.039,.298,18.362,.852)
    box(wall,x-sign*.154,7.013,y-.035,.03,7.574,1.775)
    let start=entry
    for(const u of [4.499,6.323,8.147]){
      const end=u-.46
      box(grey,x,(start+end)/2,y+1.709,.298,end-start,2.52)
      for(const t of [-1,1]){
        box(silver,x,u+t*.43,y+1.924,.316,.064,2.146)
        box(silver,x,u,y+1.924+t*1.047,.317,.918,.069)
      }
      box(glass,x,u,y+1.915,.025,.824,2.044)
      box(grey,x,u,y+.656,.298,.92,.432)
      box(slate,x,u,y+1.383,.116,.872,.048)
      if(sign===-1)box(slate,x-.231,u,y+3.127,.392,.291,.117)
      start=u+.46
    }
    box(grey,x,(start+21.588)/2,y+1.709,.298,21.588-start,2.52)
    for(let i=0;i<20;i++)box(slate,outside,3.329+i*.948,y+1.932,.01,.019,4.022)
    box(ivory,x-sign*.161,8.282,y+2.971,.037,10.112,.217)
  }
  box(grey,center,21.46,y+1.803,4.31,.28,4.336)
  box(grey,center,12.252,y+3.94,4.325,18.635,.168)
  box(slate,center,12.252,y+4.041,4.351,18.693,.054)
  box(grey,center,entry-.159,y+3.355,4.321,.616,1.157)
  box(silver,center,entry+.061,y+2.532,3.731,.124,.563)
  for(let i=0;i<16;i++)box(grey,center,entry-.008,y+2.287+i*.032,3.708,.018,.01)
  box(dark,center,entry+.039,y+2.249,3.728,.117,.053)
  for(const sign of [-1,1]){
    box(silver,center+sign*1.79,entry+.082,y+1.111,.101,.181,2.271)
    box(dark,center+sign*1.896,entry+.082,y+1.068,.042,.201,2.218)
  }
  for(let i=0;i<6;i++)box(slate,center-1.76+i*.704,entry-.471,y+3.355,.009,.012,1.151)
  const orange=k.paint('#e85021')
  const cone=new CylinderGeometry(.034,.145,.586,16)
  k.resources.push(cone)
  for(const d of cones){
    const mesh=new Mesh(cone,orange)
    mesh.position.set(d,y+.331,-3.686)
    k.g.add(mesh)
    box(dark,d,3.686,y+.022,.362,.362,.058)
    for(const t of [.252,.453])k.round(ivory,d,3.686,y+t,.161-.187*t,.079)
  }
  box(slate,center,entry-.298,y-.019,3.79,.718,.044)
  for(let i=0;i<52;i++)box(silver,center-1.812+i*.071,entry-.339,y+.007,.035,.206,.014)
}
function notices(k:RowKit){
  const {box,surface,lettering}=k
  const y=rampY(0)
  const left=center-2.015
  box(k.slate,left,entry-.128,y+1.979,.293,.301,.984)
  k.round(k.red,left,entry-.128,y+2.579,.091,.2)
  surface(left,entry-.287,y+1.979,.289,.979,c=>{
    k.gradient(c,.29,.98,'#2a498a','#202956')
    for(const [i,t] of [...'출차주의'].entries())lettering(c,t,.144,.137+i*.229,.195,.234,'white')
  })
  for(const s of [-1,1])box(k.slate,center+.41*s,entry+.221,y+2.068,.016,.017,.435)
  box(k.silver,center,entry+.23,y+2.007,.901,.021,.379)
  surface(center,entry+.215,y+2.007,.888,.371,c=>{
    k.gradient(c,.89,.38,'#fffeca','#efc540')
    lettering(c,'환기 중 입니다.',.444,.109,.097,.827,'#182141')
    lettering(c,'셔터를 내리지 마세요!',.444,.263,.064,.798,'#202039')
  })
  surface(center+2.012,entry-.029,y+1.384,.284,.466,c=>{
    k.gradient(c,.29,.47,'#737378','#7b787b')
    lettering(c,'주차금지',.142,.21,.066,.255,'white')
    lettering(c,'No Parking',.142,.349,.041,.253,'white')
  })
}
export function ramp49(k:RowKit){
  descent(k);shell(k);notices(k)
}
