import {PaintedTexture} from './ku-artwork'
import {partitionFloorBoxes} from './ku-floor-boxes'
import { Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import { MetroFixtures } from './metro-fixtures'
import { kebyDepth, kebyFloor, kebyFrame, kebyFrontY, kebyPosts, kebyUnits, kebyWidth } from './ku-keby-layout'

export function addKeby(world:Group){
  const g=new Group(),fixtures=new MetroFixtures(partitionFloorBoxes),resources:{dispose():void}[]=[fixtures]
  const {x,z,ax,az}=kebyFrame,w=kebyWidth,d=kebyDepth
  g.name='안암로 140 KEBY타워'
  g.position.set(x,kebyFloor,z)
  g.rotation.y=-Math.atan2(az,ax)
  world.add(g)
  const box=(m:Material,u:number,v:number,y:number,b:number,l:number,h:number,roll=0)=>
    fixtures.box(m,u,y,-v,b,h,l,0,roll)
  function finish(color:string,opacity=1){
    const m=new MeshLambertMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1})
    m.color.multiplyScalar(.34)
    resources.push(m)
    return m
  }
  const stone=finish('#262729'),onyx=finish('#151819'),granite=finish('#393837'),steel=finish('#565962')
  const pale=finish('#d3d4d5'),slate=finish('#39465f'),silver=finish('#c7c8c9'),blue=finish('#1d3f69')
  const glass=finish('#35536b',.64),frost=finish('#8b9fa3',.92),walnut=finish('#805335')
  const ivory=finish('#ddd3be'),green=finish('#87b839'),coral=finish('#e54c33'),brass=finish('#bc9b5d')
  const leaf=finish('#45653a'),light=new MeshBasicMaterial({color:'#fff1c8'})
  resources.push(light)
  function art(u:number,v:number,y:number,b:number,h:number,draw:(c:CanvasRenderingContext2D)=>void,columns=1,rows=1){
    const width=Math.min(1536,Math.ceil(b*248))
    const map=new PaintedTexture(width,Math.ceil(width*h/b),(c,canvas)=>{
      c.scale(canvas.width/1000,canvas.height/300)
      draw(c)
    })
    map.colorSpace=SRGBColorSpace;map.anisotropy=4
    const m=new MeshBasicMaterial({map})
    const mesh=new Mesh(new PlaneGeometry(b,h,columns,rows),m)
    mesh.position.set(u,y,-v)
    g.add(mesh);resources.push(map,m,mesh.geometry)
    return mesh
  }
  function text(c:CanvasRenderingContext2D,label:string,ink:string,x=500,y=150,size=204,max=942){
    c.font='900 '+size+'px sans-serif';c.fillStyle=ink;c.textBaseline='middle';c.textAlign='center'
    c.shadowColor='#0009';c.shadowOffsetY=4;c.shadowBlur=4
    c.fillText(label,x,y,max)
    c.shadowOffsetY=c.shadowBlur=0
  }
  function board(u:number,y:number,b:number,h:number,bg:string,draw:(c:CanvasRenderingContext2D)=>void){
    box(onyx,u,-.23,y,b+.046,.29,h+.044)
    art(u,-.387,y,b,h,c=>{c.fillStyle=bg;c.fillRect(0,0,1000,300);draw(c)})
  }
  // Four ranks of apartments above two glazed commercial storeys.
  box(steel,w/2,d/2,11.38,w,d,16.12)
  box(slate,w/2,d/2,19.57,w+.09,d+.1,.32)
  box(pale,14.36,d/2,20.09,4.5,d,1.12)
  for(let i=0;i<12;i++){
    const a=i*w/12
    for(let j=0;j<14;j++){
      const top=i>=9?20.63:19.72,step=(top-7.48)/14
      box(i<7?slate:pale,a+w/24,-.061,7.48+step*(j+.5),w/12-.015,.124,step-.013)
    }
  }
  box(pale,4.91,-.25,19.71,9.99,.62,.21)
  box(steel,4.91,-.21,19.46,9.94,.44,.26)
  box(pale,9.78,-.158,13.58,.26,.32,12.29)
  box(pale,4.89,-.17,7.8,9.77,.34,.42)
  for(let i=0;i<4;i++){
    const y=9.38+2.85*i
    for(const u of [1.62,4.88,8.08,11.27]){
      const balcony=u===4.88||u===11.27,h=balcony?1.98:1.16,b=balcony?1.72:1.58
      const cy=y+(balcony?0:.21)
      box(onyx,u,-.136,cy,b+.14,.069,h+.14)
      box(silver,u,-.19,cy,b+.085,.067,h+.084)
      for(const side of [-1,1])box((i+side+Math.round(u))%3===0?slate:blue,u+side*b/4,-.24,cy,b/2-.038,.05,h)
      box(silver,u,-.243,cy-h/2-.067,b+.24,.24,.078)
      if(balcony){
        for(const dy of [-.94,-.27,-.15])box(steel,u,-.55,y+dy,2.08,.052,.048)
        for(let j=-7;j<=7;j++)box(silver,u+j*.14,-.55,y-.54,.021,.022,.81)
        for(const side of [-1,1])box(steel,u+side*1.01,-.36,y-.15,.04,.42,.05)
      }
    }
    for(const side of [-1,1])for(const v of [2.8,6,9.23]){
      box(silver,w/2+side*(w/2+.04),v,y,.09,1.36,1.36)
      box(blue,w/2+side*(w/2+.092),v,y,.036,1.25,1.25)
    }
    for(const u of [1.73,5,8.29,11.58,14.81]){
      box(silver,u,d+.037,y,1.61,.09,1.45)
      for(const side of [-1,1])box(blue,u+side*.39,d+.098,y,.727,.042,1.32)
    }
  }
  for(const u of [13.41,16.14]){
    const start=u>15?.12:7.51,n=u>15?14:9
    box(onyx,u,-.17,(start+20.64)/2,.86,.21,20.64-start)
    for(let j=0;j<n;j++){
      const h=(20.64-start)/n,y=start+h*(j+.5)
      box(j%3?blue:slate,u,-.298,y,.756,.056,h-.05)
      if(j%2===1&&u<15)box(steel,u,-.393,y-.59,.83,.33,.067)
    }
  }
  // Retail shell and pivoted glass doors below the two upper window bands.
  for(const {a,b,door,fixtures:items} of kebyUnits){
    const mid=(a+b)/2,span=b-a
    box(steel,mid,d/2,-.46,span,d,.87)
    box(ivory,mid,d/2,-.023,span,d,.046)
    box(pale,mid,d/2,3.26,span,d,.16)
    for(const u of [a+.04,b-.04])box(stone,u,d/2,1.64,.079,d,3.27)
    for(const v of [1.45,3.84,6.18,9.07])box(light,mid,v,3.16,span*.64,.12,.025)
    box(steel,mid,10.88,1.64,span,.16,3.28)
    for(const [l,r] of [[a+.12,door-.66],[door+.66,b-.12]]){
      if(l>=r)continue
      box(glass,(l+r)/2,.049,1.54,r-l,.029,3.08)
      const count=Math.ceil((r-l)/1.29)
      for(let j=0;j<=count;j++)box(silver,l+j*(r-l)/count,0,1.54,.051,.087,3.08)
      for(const y of [.044,2.28,3.07])box(silver,(l+r)/2,0,y,r-l,.084,.068)
      if(a===6.94)box(frost,(l+r)/2,-.027,.56,r-l,.029,1.05)
    }
    box(silver,door,0,2.65,1.34,.085,.076)
    box(glass,door,0,2.89,1.31,.035,.43)
    box(glass,door+.661,.61,1.31,.033,1.19,2.57)
    for(const v of [.035,1.21])box(silver,door+.661,v,1.31,.055,.055,2.59)
    for(const y of [.051,2.58])box(silver,door+.661,.61,y,.059,1.22,.071)
    box(silver,door+.591,1.05,1.09,.036,.042,.64)
    for(const {left,right,near,far} of items){
      const u=(left+right)/2,v=(near+far)/2,bw=right-left,l=far-near
      if(a===6.94 && u<10){
        box(walnut,u,v,.773,1.25,l-.23,.077)
        box(steel,u,v,.37,.42,.6,.75)
        for(const side of [-1,1]){
          box(onyx,u+side*.92,v,.45,.49,l-.18,.09)
          box(walnut,u+side*1.15,v,.48,.057,l-.19,.94)
        }
      }else{
        box(a===3.93?green:walnut,u,v,.484,bw,l,.97)
        box(pale,u,v,1.01,bw+.046,l+.048,.082)
        if(a===0 || a===3.93){
          for(let j=0;j<5;j++){
            box(a===0?blue:green,u,v-l*.4+j*l*.2,1.135,.21,.112,.17)
          }
          box(glass,u,v,1.23,bw,.97*l,.38)
        }
      }
    }
  }
  for(const u of [0,3.93,6.94,10.03,12.86,15.61]){
    const start=u===10.03?3.1:0
    for(let i=0;i<9;i++)box(i%3?stone:granite,Math.max(.08,u),-.071,start+(7.49-start)*(i+.5)/9,.19,.19,(7.49-start)/9-.012)
  }
  box(onyx,7.8,-.014,5.33,15.61,.16,4.28)
  for(const y of [3.15,3.99,7.34])box(granite,7.8,-.14,y,15.63,.13,.16)
  // Reflected sky and canopy across the continuous run of second-floor glazing.
  for(const [i,[a,b]] of [[.26,3.66],[4.08,6.76],[7.21,9.9],[10.23,12.59],[13.09,13.95]].entries()){
    const mid=(a+b)/2
    box(silver,mid,-.114,5.45,b-a+.081,.086,2.87)
    art(mid,-.166,5.45,b-a,2.78,c=>{
      const grad=c.createLinearGradient(0,0,0,300)
      grad.addColorStop(0,'#173451');grad.addColorStop(.63,'#6a919e');grad.addColorStop(1,'#33404c')
      c.fillStyle=grad;c.fillRect(0,0,1000,300)
      let seed=531+i
      const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
      const trunk=[820,70,495,122,900][i]
      c.fillStyle='#182632';c.fillRect(trunk,98,24,202)
      for(let k=0;k<17;k++){
        const x=trunk+random()*1090-545,y=60+random()*114
        c.strokeStyle='#18253288';c.lineWidth=9
        c.beginPath();c.moveTo(trunk+11,240);c.lineTo(x,y);c.stroke()
        for(let j=0;j<129;j++){
          const t=random()*Math.PI*2,r=Math.sqrt(random())
          c.fillStyle=['#182e4188','#1b3d3aab','#46635186','#111e2ec1'][j%4]
          c.beginPath();c.ellipse(x+Math.cos(t)*r*205,y+Math.sin(t)*r*67,5+random()*18,2+random()*5,0,0,Math.PI*2);c.fill()
        }
      }
      c.fillStyle='#fff1';c.fillRect(0,205,1000,4)
      c.fillStyle='#0b1f3a55';c.fillRect(0,0,493,300)
    })
    box(steel,mid,-.18,5.45,.045,.032,2.78)
  }
  board(3.49,7.15,6.56,.58,'#252630',c=>text(c,'北京英才宏业教育','#d95173'))
  board(13.95,7.05,3.16,.65,'#1b2534',c=>text(c,'ZTO · 中通国际','#e2e6ec'))
  board(1.98,3.58,3.58,.91,'#e7e9e5',c=>{
    c.fillStyle='#11171e'
    for(const [x,y,r] of [[89,75,41],[216,75,41],[152,125,100]]){
      c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
    }
    c.fillStyle='white';c.beginPath();c.ellipse(152,133,90,83,0,0,Math.PI*2);c.fill()
    c.fillStyle='#101316'
    for(const x of [116,188]){c.beginPath();c.ellipse(x,128,22,28,0,0,Math.PI*2);c.fill()}
    text(c,'熊猫通信','#16171a',620,111,157,681)
    text(c,'판다통신    PANDA MOBILE','#192034',617,242,56,673)
  })
  board(5.45,3.54,2.73,.79,'#a19582',c=>text(c,'샌디앤샐리','#1c496b'))
  board(9.89,3.58,5.83,.94,'#29232a',c=>{
    text(c,'마라탕    ◉    마라샹궈','#e08287',500,116,170,960)
    text(c,'백미향                   고대점','#cf6765',500,253,64)
  })
  box(onyx,14.34,-.54,3.27,2.84,1.21,.16)
  for(const u of [13.23,14.31,15.41])box(light,u,-.79,3.17,.085,.086,.032)
  box(brass,14.32,-.084,2.83,2.62,.28,.38)
  box(onyx,15.4,-.084,1.43,.52,.32,2.84)
  art(15.39,-.263,2.35,.43,.59,c=>{c.fillStyle='#1f1e1e';c.fillRect(0,0,1000,300);text(c,'A','#f8c46f')})
  for(const u of [13.99,14.87])box(silver,u,10.74,1.27,.87,.1,2.55)
  box(onyx,14.43,10.69,1.27,.025,.045,2.55)
  for(let j=0;j<4;j++){
    const u=2.16+j*.44
    box(pale,u,.19,.48,.39,.13,.94)
    for(let i=0;i<5;i++)box(i===0?blue:steel,u,.114,.79-i*.12,.27,.012,.044)
  }
  // Inferred interior details: chilled ingredient bar, serving pass and table settings.
  for(let i=0;i<11;i++){
    const v=1.29+i*.604
    box(silver,12.16,v,1.08,.73,.54,.082)
    box([green,coral,brass,ivory,leaf][i%5],12.16,v,1.124,.62,.46,.031)
    for(const side of [-1,1])box([leaf,ivory,brass][i%3],12.17+side*.124,v+.068,1.16,.15,.21,.063)
  }
  box(glass,12.54,4.37,1.43,.036,6.89,.74)
  box(light,12.16,4.37,1.81,.69,6.87,.049)
  box(walnut,7.09,5.32,.64,.2,10.5,1.28)
  for(const v of [1.91,4.39,6.87]){
    box(ivory,8.49,v,.836,.34,.21,.066)
    box(onyx,8.49,v+.24,.9,.17,.17,.25)
    for(const offset of [-.22,.22])box(brass,8.51+offset,v+.24,.91,.077,.075,.24)
    box(onyx,8.51,v,2.78,.029,.029,.77)
    box(brass,8.51,v,2.36,.51,.43,.12)
    box(light,8.51,v,2.295,.45,.37,.028)
  }
  box(walnut,9.93,10.69,1.52,5.55,.062,3.02)
  for(let i=0;i<3;i++){
    art(8.3+i*1.61,10.641,1.98,1.42,.87,c=>{
      c.fillStyle='#351c18';c.fillRect(0,0,1000,300)
      text(c,['마라탕','마라샹궈','백미향'][i],'#ebcd95',500,130,152)
      c.fillStyle='#bc8755';c.fillRect(89,246,822,4)
    })
  }
  // The two planters bookend the restaurant windows.
  for(const u of [7.4,12.31]){
    box(pale,u,-.34,.265,.42,.42,.53)
    box(walnut,u,-.34,.89,.041,.043,.92)
    for(let j=0;j<20;j++){
      const theta=j*2.4,r=.19*Math.cos(j*1.23)
      box(j%3?leaf:green,u+r*Math.cos(theta),-.34+r*Math.sin(theta),.7+j*.034,.067,.088,.21,Math.sin(theta))
    }
  }
  // Pavers follow the surveyed footprint and rise toward the curb.
  const paving=art(w/2,0,0,w,8.83,c=>{
    c.fillStyle='#6c6f74';c.fillRect(0,0,1000,300)
    for(let j=0;j<44;j++)for(let i=-1;i<56;i++){
      c.fillStyle=(i%9===3&&j%6===3)?'#54565b':['#aaa9a4','#999a99','#a2a1a1','#a3a2a3'][(i*7+j*5+i*j+4)&3]
      c.fillRect((i+.5*(j%2))*18.2,j*6.82,17.76,6.52)
    }
    for(let i=0;i<56;i++){
      c.fillStyle='#c6993d';c.fillRect(i*18.2,139,17.89,10)
      c.fillStyle='#ebc664'
      for(let j=0;j<4;j++)c.fillRect(i*18.2,140+j*2.3,17.5,.88)
    }
    const shade=c.createLinearGradient(0,0,0,91)
    shade.addColorStop(0,'#191922a8');shade.addColorStop(1,'#14162200')
    c.fillStyle=shade;c.fillRect(0,0,1000,91)
  },34,10)
  const surface=paving.geometry
  const positions=surface.attributes.position
  for(let j=0;j<positions.count;j++){
    const u=positions.getX(j),v=4.415-positions.getY(j)
    positions.setXYZ(j,u,kebyFrontY(u+w/2,-v)-kebyFloor,v)
  }
  surface.computeVertexNormals()
  surface.computeBoundingSphere()
  for(let j=0;j<18;j++){
    const u=(j+.5)*w/18,y=kebyFrontY(u,-8.83)-kebyFloor
    box(steel,u,-8.88,y-.17,w/18-.01,.16,.34,.04)
  }
  for(const {u,d:v,r} of kebyPosts){
    const y=kebyFrontY(u,v)-kebyFloor
    if(r===.19){
      box(coral,u,v,y+.06,.41,.41,.12)
      box(coral,u,v,y+.49,.112,.112,.84)
      box(coral,u,v,y+.84,.43,.12,.38)
      art(u,v-.071,y+.84,.4,.19,c=>{c.fillStyle='#b73321';c.fillRect(0,0,1000,300);text(c,'주차금지','#fff')})
    }else if(r===.32){
      box(silver,u,v,y+.55,.59,.19,1.1)
      art(u,v-.12,y+.59,.54,.92,c=>{c.fillStyle='#e8e9e2';c.fillRect(0,0,1000,300);text(c,'熊猫通信','#1d315a',500,71,59);text(c,'판다통신','#3b4a75',500,170,56)})
    }else if(r===.48){
      for(let i=0;i<6;i++)fixtures.box(onyx,u,y+.22,-v,.96,.42,.31,i*Math.PI/6)
      box(silver,u,v,y+.45,.67,.67,.036)
    }else{
      box(steel,u,v,y+4.75,.22,.22,9.5)
      for(let i=0;i<6;i++)box(i%2?onyx:brass,u,v,y+.2+i*.12,.224,.224,.122)
      box(steel,u,v-1.13,y+9.47,.12,2.28,.12)
      box(onyx,u,v-2.07,y+9.4,.36,1.11,.13)
    }
  }
  for(const y of [6.32,6.44,6.61,6.73,9.13])box(onyx,w/2,-7.98,y,w,.037,.032)
  fixtures.attach(g)
  return {dispose(){world.remove(g);for(const r of resources)r.dispose()}}
}
