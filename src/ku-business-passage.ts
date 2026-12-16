import { ExtrudeGeometry, Mesh, MeshBasicMaterial, Shape, type Group, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { passage, passageY } from './ku-business-passage-layout'

export function addBusinessPassage(group:Group,f:MetroFixtures,materials:{
  stone:Material,ivory:Material,joint:Material,steel:Material,lit:Material,teal:Material
}){
  const {stone,ivory,joint,steel,lit,teal}=materials
  // Local coordinates keep the aggregate and soft shadows continuous at tile seams.
  const granite=['#aaa9a2','#adaeaa','#a2a39f','#b4b3af','#bdbcb6'].map(color=>{
    const m=new MeshBasicMaterial({color,toneMapped:false})
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 stonePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        stonePoint=(instanceMatrix*vec4(position,1.)).xyz;
      `)
      shader.fragmentShader='varying vec3 stonePoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 p=stonePoint.xz*vec2(1.,-1.);
        float grain=fract(sin(dot(floor(p*190.),vec2(37.31,62.13)))*423.75);
        float arch=smoothstep(2.,5.,abs(p.x-244.));
        float roof=smoothstep(0.,3.,max(263.-p.x,p.x-272.));
        float edges=smoothstep(0.,1.2,min(p.y-74.15,(p.x<266.?78.65:85.25)-p.y));
        diffuseColor.rgb*=vec3(.93,.966,1.)*(.55+.45*arch*roof)*(.72+.28*edges)*(.9+.2*grain);
      `)
    }
    return m
  })
  const {start,rise,near,far,turn,level,back,landing,end,portal}=passage
  const box=(m:Material,u:number,v:number,y:number,w:number,d:number,h:number)=>f.box(m,u,y,-v,w,h,d)
  const center=(near+far)/2
  const slope=Math.atan2(passageY(level)-passageY(rise),level-rise)
  // Continue the stone paving up to the level terrace. A solid backing below
  // the paving covers the grade change but leaves the B1 gallery clear.
  for(let i=0;i<(end-start)*2;i++){
    const u=start+(i+.5)/2,y=passageY(u),roll=u>=rise && u<level?slope:0
    const a=u<275?near:landing,b=u<turn?far:back
    const strip=(m:Material,v:number,h:number,d:number,t:number,w:number)=>
      f.box(m,u,y+h,-v,w/Math.cos(roll),t,d,0,roll)
    strip(joint,(a+b)/2,-.14,b-a,.24,.51)
    const n=Math.round((b-a)/.375),d=(b-a)/n
    for(let j=0;j<n;j++)strip(granite[(j*7+i*3+i*j)%5],a+(j+.5)*d,-.012,d-.008,.024,.493)
    if(u<portal){
      for(const v of [near,far]){
        strip(stone,v,-1.96,.16,3.91,.51)
        strip(ivory,v,.03,.155,.08,.499)
      }
    }
  }
  box(stone,230.85,91.6,31.7,.48,25.64,3.66)
  for(let j=0;j<7;j++)box(granite[j%5],230.56,91.6,31.47+j*.31,.13,25.64,.3)
  // Follow the POSCO wall as it recedes and form a parapet at the opposite gap.
  for(let i=0;i<40;i++){
    const u=222.5+i
    const roll=u>=rise?slope:0
    const edge=73.58-(u-222)*.052
    const d=near-edge
    f.box(granite[i%5],u,passageY(u)+.18,-(near+edge)/2,1.01,.38,d,0,roll)
    f.box(steel,u,passageY(u)+.38,-(near+edge)/2,1.01,.044,d,0,roll)
  }
  for(const side of [near,far]){
    for(let i=0;i<5;i++){
      const u=258.56+i*.91
      box(steel,u,side,passageY(u)+.52,.05,.05,1.02)
    }
    for(const h of [.55,1.03])f.box(steel,260.38,passageY(260.38)+h,-side,3.73,.06,.06,0,slope)
  }
  box(stone,244.6,78.95,31.7,27.94,.59,3.66)
  // Close the gap between the two mapped buildings below the walkway.
  box(stone,260.35,center,33.25,4.15,far-near,4.3)
  box(stone,275.47,(landing+back)/2,33.17,1.03,back-landing,6.3)
  // A guard protects the drop onto the lower treads of the entrance stairs.
  for(let i=0;i<=8;i++)box(steel,274.95,near+i*(landing-near)/8,37.07,.048,.048,1.06)
  for(const h of [36.68,37.14,37.61])box(steel,274.95,(near+landing)/2,h,.06,landing-near,.064)
  // Recessed gallery opens onto the terrace.
  const ceiling=40.52
  box(stone,(portal+275)/2,near-.09,37.9,275-portal,.18,5.9)
  box(stone,(portal+turn)/2,far+.09,37.9,turn-portal,.18,5.9)
  box(stone,turn-.09,(back+far)/2,38.02,.18,back-far,5.5)
  box(stone,270.6,back+.07,38.28,9.5,.14,4.61)
  box(ivory,268.8,(near+back)/2,ceiling+.12,13.05,back-near,.24)
  for(const side of [-1,1]){
    const v=center+side*2.44
    box(stone,262,v,38.15,.58,.38,5.19)
    for(let i=0;i<10;i++)box(granite[i%5],261.69,v,35.87+i*.48,.055,.39,.47)
  }
  box(stone,261.97,center,40.73,.68,5.26,.43)
  for(const u of [264,267,270,273]){
    box(steel,u,center,ceiling-.04,.64,.64,.08)
    box(lit,u,center,ceiling-.09,.53,.53,.025)
    if(u>266)box(lit,u,82.1,ceiling-.03,.56,.56,.06)
    for(const v of [near,back])if(u>266 || v===near){
      const face=v===near?1:-1
      box(teal,u,v+.015*face,38.39,2.72,.05,2.95)
      for(const x of [-1.35,0,1.35])box(steel,u+x,v+.06*face,38.39,.046,.09,2.99)
      for(const h of [36.93,39.3,39.85])box(steel,u,v+.06*face,h,2.75,.09,.05)
    }
  }
  // Arch beneath the enclosed bridge in panorama ZiKVhvK81VfRXVpwYafOFA.
  // Profile coordinates are transverse metres and elevation, extruded along u.
  const radius=2.23,spring=39.26
  const profile=new Shape()
  profile.moveTo(-radius,42.88)
  profile.lineTo(-radius,spring)
  profile.absarc(0,spring,radius,Math.PI,0,true)
  profile.lineTo(radius,42.88)
  profile.closePath()
  const arch=new ExtrudeGeometry(profile,{depth:4.76,bevelEnabled:false,curveSegments:24})
  const mesh=new Mesh(arch,stone)
  mesh.rotation.y=Math.PI/2
  mesh.position.set(241.7,0,-center)
  group.add(mesh)
  for(const side of [-1,1]){
    const v=center+side*2.53
    box(stone,244.08,v,37.94,4.76,.62,9.86)
    for(const u of [241.66,246.5]){
      for(let i=0;i<19;i++)box(i%3?stone:granite[4],u,v,33.30+.504*i,.16,.63,.494)
      box(ivory,u,v,spring,.29,.81,.2)
      box(stone,u,v,34.16,.32,.78,.89)
    }
  }
  for(const u of [241.66,246.5]){
    for(let i=0;i<23;i++){
      const theta=(i+.5)*Math.PI/23
      f.box(i===11?ivory:granite[i%5],u,spring+2.42*Math.sin(theta),-center-2.42*Math.cos(theta),
        .316,i===11?.52:.38,.17,Math.PI/2,Math.PI/2-theta)
    }
    for(const v of [center-1.36,center,center+1.36]){
      box(teal,u,v,44.44,.14,1.04,1.87)
      box(ivory,u,v,43.46,.24,1.23,.14)
      box(steel,u-.08,v,44.4,.05,.043,1.82)
      for(const side of [-1,1]){
        box(ivory,u,v+side*.57,44.4,.22,.1,1.81)
        f.box(ivory,u,45.47,-v-side*.276,.72,.105,.22,Math.PI/2,-side*.68)
      }
    }
    box(ivory,u,center,42.86,.25,4.88,.19)
  }
  return {dispose(){arch.dispose();for(const m of granite)m.dispose()}}
}
