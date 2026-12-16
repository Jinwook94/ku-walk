import {PaintedTexture} from './ku-artwork'
import {
  CanvasTexture, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PlaneGeometry, SRGBColorSpace, type Material,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1,cdlDesk,cdlDoor,cdlEquipment,cdlMobile,cdlPeriodicals,cdlRoom,cdlSeats,
  cdlStacks,cdlTables,cdlTerminals,
} from './ku-campus-layout'

export function addCentennialLibrary(group:Group,batch:MetroFixtures) {
  const assets:{dispose():void}[]=[]
  function paint(color:string,roughness=.59,metalness=0){
    const m=new MeshStandardMaterial({color,roughness,metalness})
    m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .19;
        reflectedLight.directSpecular *= .28;
        reflectedLight.indirectDiffuse *= .85;
      `)
    }
    assets.push(m)
    return m
  }
  const oak=paint('#bd8955'),walnut=paint('#74492e'),graphite=paint('#282c31',.42,.15)
  const steel=paint('#929793',.33,.45),fabric=paint('#6b3037'),cream=paint('#ddd8cc')
  const sage=paint('#778781'),paper=paint('#f4ecd8'),screen=paint('#244359',.25)
  const glass=new MeshStandardMaterial({color:'#83afb2',roughness:.21,transparent:true,opacity:.26,depthWrite:false})
  const light=new MeshBasicMaterial({color:'#fff8e8',toneMapped:false})
  assets.push(glass,light)
  function box(m:Material,u:number,v:number,h:number,w:number,d:number,t:number,yaw=0,roll=0){
    batch.box(m,u,campusB1+h,-v,w,t,d,yaw,roll)
  }
  function texture(w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void){
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    draw(canvas.getContext('2d')!)
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    return map
  }
  function sign(u:number,v:number,h:number,w:number,d:number,angle:number,lines:string[],background='#652134'){
    const pixels=Math.ceil(1024*d/w)
    const map=new PaintedTexture(1024,pixels,ctx=>{
      ctx.fillStyle=background
      ctx.fillRect(0,0,1024,pixels)
      ctx.fillStyle='#e0c397'
      ctx.fillRect(0,pixels-5,1024,5)
      ctx.fillStyle='#fffdf5'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      const row=pixels/lines.length
      for(const [i,line] of lines.entries()){
        ctx.font='600 '+Math.round(row*.66)+'px sans-serif'
        ctx.fillText(line,512,row*(i+.5),963)
      }
    })
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    assets.push(map)
    const plane=new Mesh(new PlaneGeometry(w,d),new MeshBasicMaterial({map,toneMapped:false}))
    plane.position.set(u,campusB1+h,-v)
    plane.rotation.y=angle
    group.add(plane)
    assets.push(plane.geometry,plane.material)
  }

  // The through route turns twice. Keep the B109 door, kiosk and escalator clear.
  for(const v of [87.32,90.08])box(steel,92.14,v,3.135,.032,.032,.43)
  box(graphite,92.14,88.7,2.74,.136,3.84,.55)
  sign(92.064,88.7,2.74,3.78,.49,-Math.PI/2,['백주년기념삼성관  B1','CENTENNIAL MEMORIAL SAMSUNG HALL'])
  sign(92.216,88.7,2.74,3.78,.49,Math.PI/2,['중앙광장   ·   SK미래관','CENTRAL PLAZA    /    SK FUTURE HALL'])
  box(walnut,102.72,89.12,1.63,.12,5.58,3.21)
  box(graphite,102.638,89.12,1.62,.085,4.67,1.52)
  sign(102.58,89.12,1.62,4.58,1.45,-Math.PI/2,
    ['←   국제기구자료실     CDL','국제원격회의실  B109   →','LG-POSCO경영관   →'],'#363839')
  box(steel,96.58,63.15,1.62,3.45,.11,1.2)
  sign(96.58,63.214,1.62,3.38,1.13,Math.PI,['←  LG-POSCO경영관','에스컬레이터  ·  계단'])
  sign(94.11,75.8,1.64,3.43,.69,Math.PI/2,['중앙광장  ·  SK미래관   →'],'#343537')
  for(let u=96;u<137;u+=3.6){
    box(steel,u,66.84,3.269,1.32,.55,.12)
    box(light,u,66.84,3.196,1.24,.48,.045)
  }
  for(let v=71;v<85;v+=3.4)box(light,98.42,v,3.25,.69,1.31,.063)

  const [l,front,r,back]=cdlRoom
  const {left,right}=cdlDoor
  for(const [a,b] of [[l,left],[right,103]]){
    box(glass,(a+b)/2,front,1.5,b-a,.052,3)
    box(sage,(a+b)/2,front,1.03,b-a,.062,.27)
    for(const u of [a,(a+b)/2,b])box(steel,u,front,1.52,.083,.14,3.04)
    box(graphite,(a+b)/2,front,.08,b-a,.13,.16)
  }
  for(const u of [left,right]){
    box(glass,u,98.56,1.23,.05,1.12,2.46)
    for(const h of [.06,2.43])box(steel,u,98.56,h,.084,1.12,.08)
    box(steel,u,99.1,1.24,.08,.05,2.42)
    for(const side of [-1,1])box(steel,u+side*.075,98.91,1.18,.029,.038,.57)
  }
  box(walnut,98.5,front,3,9,.22,.7)
  box(graphite,98.5,front,2.57,2.54,.19,.2)
  sign(98.5,97.88,2.976,4.16,.6,0,['국제기구자료실','INTERNATIONAL ORGANIZATIONS COLLECTION'])
  sign(98.5,98.12,2.976,4.16,.6,Math.PI,['중앙광장  ·  국제원격회의실','CENTRAL PLAZA    /    B109'])

  let seed=1957
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const floor=paint('#c0beba',.83)
  // Bake carpet weave, perimeter shading and contact shadows into a single map.
  const weave=texture(2048,812,ctx=>{
    const tile=document.createElement('canvas')
    tile.width=tile.height=104
    const yarn=tile.getContext('2d')!
    yarn.fillStyle='#777871'
    yarn.fillRect(0,0,104,104)
    for(let i=0;i<3800;i++){
      const x=random()*104,z=random()*104
      yarn.fillStyle=random()>.5?'#e9d6b42b':'#25282926'
      if((x<52)===(z<52))yarn.fillRect(x,z,4,1)
      else yarn.fillRect(x,z,1,4)
    }
    ctx.fillStyle=ctx.createPattern(tile,'repeat')!
    ctx.fillRect(0,0,2048,812)
    ctx.scale(2048/(r-l),812/(back-front))
    ctx.translate(-l,back)
    ctx.scale(1,-1)
    const contact=(u:number,v:number,w:number,d:number,blur:number)=>{
      ctx.shadowBlur=blur
      ctx.shadowColor='#180c08cc'
      ctx.fillStyle='#342c27aa'
      ctx.fillRect(u-w/2,v-d/2,w,d)
    }
    for(const q of [...cdlEquipment,...cdlPeriodicals,...cdlStacks,...cdlMobile,cdlDesk])
      contact(q.u,q.v,q.w,q.d,29)
    for(const q of cdlTables)contact(q.u,q.v,6.6,1.48,41)
    for(const q of cdlSeats)contact(q.u,q.v,.44,.48,16)
    for(const q of cdlTerminals){
      contact(q.u,q.v,1.5,.85,30)
      contact(q.u,q.v-.88,.43,.49,16)
    }
    contact(115.88,117.15,10.98,.92,28)
    for(const u of [l,r])contact(u,107.9,.16,20,49)
    for(const v of [front,back])contact(119,v,50,.16,49)
  })
  floor.map=weave
  const carpet=new Mesh(new PlaneGeometry(r-l,back-front).rotateX(-Math.PI/2),floor)
  carpet.position.set((l+r)/2,campusB1+.014,-(front+back)/2)
  group.add(carpet)
  assets.push(carpet.geometry)
  for(let u=l+1.9;u<r;u+=3.84)for(let v=front+1.82;v<back;v+=3.25){
    box(steel,u,v,3.267,1.72,.52,.122)
    box(light,u,v,3.197,1.63,.437,.02)
    for(const side of [-1,0,1])box(steel,u+side*.42,v,3.18,.015,.45,.029)
  }
  for(const v of [98.16,117.64])box(walnut,123.35,v,.125,40.9,.12,.23)
  for(const u of [94.13,143.87]){
    box(walnut,u,107.9,.47,.093,19.68,.88)
    box(oak,u,107.9,.934,.14,19.68,.062)
    for(let v=98.9;v<117.75;v+=.81)box(graphite,u+(u<100?.052:-.052),v,.459,.013,.009,.87)
  }
  sign(143.8,107.8,1.65,2.95,.57,-Math.PI/2,['국제기구자료실','UN   ·   EU   ·   OECD'],'#364748')
  for(let i=0;i<4;i++){
    const u=106.73+i*4.22
    box(walnut,u,98.14,1.77,3.46,.115,1.4)
    box(cream,u,98.21,1.76,3.32,.045,1.26)
    for(let k=0;k<5;k++){
      const x=u+(k-2)*.62
      box([sage,oak,screen,paper,fabric][(i+k)%5],x,98.245,1.79,.51,.024,.77)
      for(let line=0;line<4;line++)box(cream,x,98.26,1.97-line*.052,.36-.027*line,.009,.018)
    }
  }
  const {u:deskU,v:deskV,w,d}=cdlDesk
  box(walnut,deskU,deskV,.51,w,d,1)
  box(oak,deskU,deskV,1.034,w+.1,d+.1,.076)
  for(let i=0;i<34;i++)box(oak,deskU-.633,deskV-2+i*.12,.51,.03,.057,.93)
  sign(deskU-.666,deskV,.67,1.8,.36,-Math.PI/2,['대출  ·  반납'])
  sign(98.5,117.69,1.74,3.64,.83,0,['국제기구자료실','UN    ·    EU    ·    OECD    →'])
  function chair(u:number,v:number,side:number){
    box(fabric,u,v,.47,.49,.48,.095)
    box(fabric,u,v+side*.243,.756,.49,.071,.47)
    for(const x of [-.186,.186])for(const z of [-.178,.178])
      box(graphite,u+x,v+z,.23,.033,.033,.45)
  }
  function desk(u:number,v:number,w:number,d:number){
    box(oak,u,v,.765,w,d,.07)
    box(walnut,u,v,.698,w-.063,d-.11,.079)
    for(const x of [-1,1])for(const z of [-1,1])box(graphite,u+x*(w/2-.085),v+z*(d/2-.08),.36,.063,.063,.698)
  }
  for(const q of cdlSeats)chair(q.u,q.v,q.side)
  for(const {u,v} of cdlTables){
    desk(u,v,6.64,1.46)
    box(sage,u,v,1.055,6.51,.053,.53)
    for(const side of [-1,1]){
      box(steel,u+side*2.77,v,1.137,.063,.068,.675)
      box(light,u,v+side*.095,1.402,6.38,.09,.018)
    }
    box(walnut,u,v,1.449,6.42,.31,.09)
    for(let j=0;j<4;j++){
      const a=u+random()*5.6-2.8,b=v+(j%2?.39:-.39)
      box(paper,a,b,.819,.25,.32,.034,j*.13)
      box(j%2?fabric:sage,a,b,.84,.254,.324,.009,j*.13)
    }
  }
  desk(115.88,117.15,10.98,.92)
  for(let i=0;i<10;i++)box(sage,110.39+i*1.22,117.15,1.04,.034,.89,.49)
  function monitor(u:number,v:number,h:number){
    box(graphite,u,v,h+.18,.067,.08,.37)
    box(graphite,u,v,h+.39,.594,.079,.368)
    box(screen,u,v-.045,h+.39,.547,.014,.324)
    box(steel,u,v-.06,h+.39,.33,.012,.037)
    box(graphite,u,v-.39,h+.022,.384,.143,.038)
  }
  monitor(101.9,102.4,1.08)
  for(const {name,u,v} of cdlTerminals){
    desk(u,v,1.48,.86)
    monitor(u,v+.18,.8)
    chair(u,v-.88,-1)
    sign(u,v+.127,1.18,.455,.088,0,[name],'#203748')
  }
  for(const {u,v,w,d,name} of cdlEquipment){
    if(name==='마이크로필름'){
      desk(u,v,w,d)
      box(cream,u,v,1.18,.77,.61,.75)
      box(screen,u,v-.315,1.255,.615,.023,.44)
      box(graphite,u,v-.35,.902,.72,.18,.065)
    }else{
      const printer=name==='프린터'
      box(cream,u,v,.503,w,d,.98)
      for(const h of [.21,.43,.65])box(steel,u+w/2,v,h,.036,d*.82,.025)
      box(graphite,u,v,.93,w+.02,d+.01,.17)
      box(cream,u,v,1.088,w,d,.148)
      if(!printer){
        box(graphite,u+.365,v,1.18,.25,.38,.055)
        box(steel,u-.095,v,1.23,.52,.77,.145)
      }
    }
  }
  addShelves()
  function addShelves(){
    function spines(bound:boolean){return texture(2048,768,ctx=>{
      const colors=['#ece1d5','#465970','#a86441','#7e3733','#c9b28e','#446364','#eee9db','#34384b']
      ctx.fillStyle='#2d231d'
      ctx.fillRect(0,0,2048,768)
      for(let j=0;j<6;j++){
        let x=0
        while(x<2048){
          const w=bound?13:6+Math.floor(random()*12),h=bound?108:83+random()*37,b=128*(j+1)-4
          ctx.fillStyle=bound?(j%2?"#36414a":"#383a32"):colors[Math.floor(random()*colors.length)]
          ctx.fillRect(x,b-h,w-1,h)
          ctx.fillStyle='#fff5e5'
          ctx.fillRect(x+1,b-21,w-3,11)
          ctx.fillStyle='#242323'
          ctx.fillRect(x+2,b-16,w-5,2)
          ctx.fillStyle='#ccb998'
          ctx.fillRect(x+1,b-h+13,w-3,2)
          for(let k=0;k<6;k++)ctx.fillRect(x+w*.38,b-h+22+k*5,w*.28,3)
          x+=w
        }
      }
    })}
    for(const bound of [false,true]){
      const rows=cdlStacks.filter(q=>(q.name==='학위논문')===bound)
      const material=paint('#ffffff')
      material.map=spines(bound)
      const books=new InstancedMesh(new PlaneGeometry(6.61,2.06),material,rows.length*2)
      assets.push(books,books.geometry)
      group.add(books)
      let index=0
      for(const {u,v,w,d,name} of rows){
        for(const z of [-2.21,0,2.21])box(oak,u,v+z,1.113,w,.037,2.09)
        box(walnut,u,v,1.115,w-.071,d,2.18)
        for(let i=0;i<=6;i++)box(oak,u,v,.09+i*.343,w,d,.036)
        for(const s of [-1,1]){
          box(oak,u,v+s*(d/2-.03),1.115,w,.075,2.19)
          books.setMatrixAt(index++,new Matrix4().makeRotationY(s*Math.PI/2).setPosition(u+s*.331,campusB1+1.12,-v))
          sign(u,v+s*(d/2+.022),1.68,.587,.175,s>0?Math.PI:0,[name],'#37484c')
        }
      }
    }
    for(const {u,v,w,d} of cdlMobile){
      box(steel,u,v,1.16,w,d,2.29)
      box(cream,u,v-d/2,1.22,w-.05,.068,2.09)
      box(sage,u,v-d/2-.049,1.745,.57,.043,.25)
      box(graphite,u,v-d/2-.075,1.1,.098,.08,.41,0,.69)
      box(walnut,u-.13,v-d/2-.156,1.25,.064,.138,.064)
    }
    for(const v of [109.71,112.8,115.92])box(steel,139.31,v,.035,8.06,.09,.03)
    sign(139.2,109.32,2.08,2.13,.303,0,['보존서고   ·   STACKS'])
    for(const {u,v,w,d} of cdlPeriodicals){
      box(walnut,u,v,.874,w,d,1.72)
      for(let j=0;j<3;j++)for(let k=0;k<14;k++){
        const x=u-2.44+k*.375,h=.42+j*.476
        box([fabric,cream,screen,oak,sage][Math.floor(random()*5)],x,v+.331,h,.304,.055,.406)
        box(paper,x,v+.367,h+.113,.223,.016,.033)
        box(oak,x,v+.35,h-.202,.376,.09,.037)
      }
    }
    sign(131.6,98.11,2.12,3.16,.38,Math.PI,['교양잡지   ·   신문'],'#37484c')
  }
  return {dispose(){for(const asset of assets)asset.dispose()}}
}
