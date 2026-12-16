import {PaintedTexture} from './ku-artwork'
import { BufferGeometry, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { lecture, lectureHeight, rowDepth } from './ku-posco-class-layout'

type Label=(text:string,u:number,v:number,y:number,w:number,rotation:number)=>void

// Keep the interior under its own ceiling lights when the outdoor sun changes.
function classroomPaint(color:string,finish:'plain'|'wood'|'carpet'|'board'='plain'){
  const material=new MeshBasicMaterial({color,toneMapped:false})
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 roomPos, roomNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        roomPos=(instanceMatrix*vec4(position,1.)).xyz-vec3(${lecture.center.toFixed(1)},${lecture.base.toFixed(4)},-${lecture.front});
        roomNormal=normalize(mat3(instanceMatrix)*normal);
      #else
        roomPos=position;
        roomNormal=normal;
      #endif
    `)
    shader.fragmentShader='varying vec3 roomPos, roomNormal;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p=roomPos;
      vec3 n=normalize(roomNormal);
      float edge=min(8.-abs(p.x),min(p.z,12.-p.z));
      float fleck=fract(sin(dot(floor(p*145.),vec3(43.11,17.35,8.49)))*8317.)-.5;
      float glow=pow(max(0.,cos(p.x*2.094)*cos((p.z-1.5)*2.094)),4.);
      float shade=.63+.32*max(0.,n.y)+.16*abs(n.z)+.09*abs(n.x);
      shade*=.77+.23*smoothstep(.03,.87,p.y);
      shade+=.15*smoothstep(2.1,3.6,p.y)+.13*glow;
      #ifdef CLASS_WOOD
        float grain=dot(p.xz,vec2(1.,.93))+.003*sin(p.y*7.+p.x*17.);
        shade*=1.+.048*sin(grain*173.)+.037*sin(grain*329.)+.069*fleck;
        shade+=.34*smoothstep(2.64,3.53,p.y);
      #endif
      #ifdef CLASS_BOARD
        shade*=1.+.13*fleck+.08*sin(p.x*4.+sin(p.y*7.));
      #endif
      #ifdef CLASS_CARPET
        shade*=.48+.52*smoothstep(0.,.78,edge);
        shade*=1.+.36*fleck;
        float row=p.z+.044*p.x*p.x;
        float gap=abs(fract((row-4.32)/1.67)-.24);
        float desk=smoothstep(.38,.98,abs(p.x))*(1.-smoothstep(5.,7.3,abs(p.x)));
        shade*=1.-.64*desk*smoothstep(3.35,4.18,row)*(1.-smoothstep(9.9,10.84,row))*(1.-smoothstep(.24,.64,gap));
      #endif
      diffuseColor.rgb*=vec3(1.04,1.,.93)*shade;
    `)
  }
  material.defines={['CLASS_'+finish.toUpperCase()]:1}
  return material
}

// KUBS facility gallery 4 and 5. Positive depth points away from the board.
export function addPoscoClass(campus:Group,f:MetroFixtures,label:Label){
  const {center,front,half,depth,base,doorHalf,aisle,rise,rows,counts,pitch}=lecture
  const resources:{dispose():void}[]=[]
  const paint=(...args:Parameters<typeof classroomPaint>)=>{
    const mat=classroomPaint(...args)
    resources.push(mat)
    return mat
  }
  const maple=paint('#af532b','wood'),trim=paint('#c97743'),walnut=paint('#7a3323','wood'),ink=paint('#1e2224')
  const wall=paint('#c1ac89'),plaster=paint('#d4cbbb'),tile=paint('#bcb5a9'),seam=paint('#766c5c')
  const carpet=paint('#625d54','carpet'),seat=paint('#48635e'),back=paint('#69817d'),steel=paint('#ada99e')
  const chalk=paint('#18372e','board'),top=paint('#aaa89e'),screen=paint('#e7e6dc')
  const lamp=new MeshBasicMaterial({color:'#fff4cd'})
  resources.push(lamp)
  const box=(m:Material,x:number,d:number,y:number,w:number,l:number,h:number,yaw=0)=>
    f.box(m,center+x,base+y,d-front,w,h,l,yaw)
  // Each riser follows the continuous arc across both aisles.
  const points:number[]=[]
  type Point=[number,number,number]
  function quad(a:Point,b:Point,c:Point,d:Point){points.push(...a,...b,...c,...a,...c,...d)}
  for(let col=0;col<64;col++){
    const x=-half+col*.25,z=x+.25
    const edge=(u:number,i:number)=>i<0?lecture.threshold:i===rows.length?depth:rowDepth(u,rows[i])-.49
    quad([x,lectureHeight(x,0)-base,0],[x,0,lecture.threshold],[z,0,lecture.threshold],[z,lectureHeight(z,0)-base,0])
    for(let i=0;i<=rows.length;i++){
      const y=i*rise
      const a:Point=[x,y,edge(x,i-1)],b:Point=[z,y,edge(z,i-1)]
      quad(a,[x,y,edge(x,i)],[z,y,edge(z,i)],b)
      if(i)quad(a,b,[z,y-rise,b[2]],[x,y-rise,a[2]])
    }
  }
  const floor=new BufferGeometry()
  floor.setAttribute('position',new Float32BufferAttribute(points,3))
  floor.computeVertexNormals()
  const tiers=new Mesh(floor,carpet)
  tiers.position.set(center,base,-front)
  campus.add(tiers)
  resources.push(floor)
  box(carpet,0,depth/2,-.375,half*2,depth,.31)
  for(const side of [-1,1]){
    box(wall,side*half,6,2,.14,depth,4.4)
    box(maple,side*(half-.09),6,.71,.1,depth,1.44)
    for(let i=0;i<5;i++)box(maple,side*(half-.085),.44+i*2.78,2,.12,.73,4.15)
    for(let i=0;i<4;i++)box(seam,side*(half-.08),6,1.46+i*.59,.016,depth,.014)
    box(wall,side*3.98,depth,2,8,.16,4.3)
    for(let i=0;i<4;i++)box(maple,side*(i*2.14+1.07),depth-.1,2,.36,.1,4.1)
    const x=lecture.doors[1]*side
    box(walnut,x,0,3.21,2*doorHalf,.19,1.82)
    for(const s of [-1,1]){
      box(walnut,x+s*doorHalf,0,1.1,.14,.22,2.72)
      box(steel,x+s*(doorHalf-.07),0,1.19,.026,.2,2.42)
    }
    box(walnut,x,0,2.31,1.86,.23,.09)
    box(wall,side*7.445,0,1.91,1.11,.17,4.44)
    label('원형강의실',center+x,front+.119,base+2.57,1.76,Math.PI)
    // Narrow vision strip and push bar on the leaf folded against the front wall.
    box(walnut,side*7.41,.16,1.12,.99,.077,2.24)
    box(screen,side*7.25,.204,1.43,.112,.02,1.26)
    box(steel,side*7.41,.234,.95,.88,.054,.046)
    box(ink,x,.11,2.63,.54,.05,.185)
    box(seat,x,.14,2.63,.5,.025,.15)
    box(lamp,x,.158,2.63,.12,.01,.087)
  }
  box(maple,0,0,1.91,10.22,.17,4.44)
  for(let x=-4.8;x<5;x+=.6)box(walnut,x,.09,2,.013,.012,4)
  box(walnut,0,.127,1.96,8.98,.086,1.98)
  box(chalk,0,.178,1.96,8.87,.025,1.87)
  box(steel,0,.22,1,9,.14,.036)
  box(ink,0,.235,2.14,3.69,.065,2.81)
  box(screen,0,.275,2.14,3.62,.023,2.74)
  // A standby slide gives the screen a lit surface without inventing lecture content.
  const slideMap=new PaintedTexture(768,576,ctx=>{
    const wash=ctx.createLinearGradient(0,0,0,576)
    wash.addColorStop(0,'#d8e6e2')
    wash.addColorStop(1,'#fffaeb')
    ctx.fillStyle=wash
    ctx.fillRect(0,0,768,576)
    ctx.fillStyle='#895151'
    ctx.fillRect(0,0,768,76)
    ctx.fillRect(0,486,768,4)
    ctx.fillStyle='#fef8ed'
    ctx.font='bold 30px sans-serif'
    ctx.fillText('KOREA UNIVERSITY BUSINESS SCHOOL',38,49)
    ctx.fillStyle='#764443'
    ctx.font='bold 61px sans-serif'
    ctx.fillText('고려대학교 경영대학',74,273)
    ctx.fillStyle='#546565'
    ctx.font='30px sans-serif'
    ctx.fillText('LG-POSCO경영관',78,345)
  })
  slideMap.colorSpace=SRGBColorSpace
  const slide=new Mesh(new PlaneGeometry(3.53,2.65),new MeshBasicMaterial({map:slideMap,toneMapped:false}))
  slide.position.set(center,base+2.14,.29-front)
  campus.add(slide)
  resources.push(slide.geometry,slide.material,slideMap)
  box(steel,0,.255,3.59,3.89,.13,.11)
  box(walnut,-1.14,1.47,.49,1.54,.72,.98)
  box(maple,-1.14,1.84,.5,1.42,.035,.8)
  box(top,-1.14,1.47,1.01,1.71,.82,.075)
  box(ink,-1.25,1.42,1.22,.53,.09,.34)
  for(const [i,row] of rows.entries()){
    const y=(i+1)*rise
    for(const side of [-1,1])for(let j=0;j<counts[i];j++){
      const x=side*(aisle+(j+.5)*pitch),d=rowDepth(x,row)
      const yaw=Math.atan(.088*x),w=pitch/Math.cos(yaw)+.028
      function piece(m:Material,u:number,v:number,h:number,a:number,b:number,c:number){
        box(m,x+Math.cos(yaw)*u+Math.sin(yaw)*v,d+Math.cos(yaw)*v-Math.sin(yaw)*u,y+h,a,b,c,yaw)
      }
      piece(walnut,0,-.249,.46,w,.086,.92)
      piece(maple,0,-.19,.866,w,.066,.12)
      piece(top,0,.014,.748,w,.53,.056)
      piece(trim,0,.283,.747,w,.045,.074)
      piece(ink,0,.626,.242,.075,.075,.44)
      piece(ink,0,.626,.068,.49,.048,.055)
      for(const a of [-1,1]){
        piece(steel,a*.254,.666,.545,.028,.31,.044)
        piece(steel,a*.254,.775,.64,.029,.026,.225)
      }
      piece(seat,0,.626,.45,.518,.49,.102)
      piece(back,0,.85,.734,.526,.088,.54)
      piece(ink,0,.898,.72,.46,.021,.414)
      piece(walnut,0,.915,.856,.137,.018,.047)
    }
  }
  // Suspended square panels, perimeter lighting and ceiling projector.
  box(seam,0,6,4.19,16,12,.12)
  for(let i=0;i<16;i++)for(let j=0;j<12;j++){
    box(i%3===1 && j%3===1 ? lamp : tile,i-7.5,j+.5,4.124,.984,.984,.04)
  }
  for(const s of [-1,1]){
    box(plaster,s*7.51,6,3.83,1,12,.39)
    box(lamp,s*6.992,6,3.93,.041,12,.17)
    box(plaster,0,6+s*5.49,3.83,14.04,1,.39)
    box(lamp,0,6+s*4.97,3.93,14,.04,.17)
    for(let i=0;i<8;i++)box(lamp,i*1.84-6.44,6+s*5.48,3.626,.145,.145,.024)
  }
  box(steel,0,5.12,3.93,.057,.057,.4)
  box(plaster,0,5.12,3.69,.54,.405,.152)
  box(ink,.126,4.906,3.69,.112,.04,.105)
  return {dispose(){campus.remove(tiers,slide);for(const asset of resources)asset.dispose()}}
}
