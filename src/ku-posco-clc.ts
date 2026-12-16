import { CatmullRomCurve3, ExtrudeGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial, MeshStandardMaterial, Shape, SphereGeometry, TubeGeometry, Vector3, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { clc,clcStart,clcMid,clcEnd,clcBottom,clcStepY } from './ku-posco-clc-layout'

type Label=(text:string,u:number,v:number,y:number,w:number,rotation:number)=>void
export function addClc(campus:Group,f:MetroFixtures,label:Label){
  const paints:Material[]=[]
  const paint=(color:string,wood=false,carpet=false)=>{
    const m=new MeshBasicMaterial({color,toneMapped:false})
    m.defines=wood?{CLC_WOOD:1}:carpet?{CLC_CARPET:1}:{}
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 clcPoint,clcNormal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        clcPoint=(instanceMatrix*vec4(position,1.)).xyz;
        clcNormal=normalize(mat3(instanceMatrix)*normal);
      `)
      shader.fragmentShader='varying vec3 clcPoint,clcNormal;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 p=clcPoint;
        float height=p.y-${clc.y};
        float grain=fract(sin(dot(floor(p*119.),vec3(49.19,31.43,23.7)))*4517.)-.5;
        float amount=.67+.24*abs(clcNormal.y)+.10*abs(clcNormal.z)+.09*grain;
        amount+=.16*smoothstep(.27,2.8,height);
        float glow=cos((p.x-214.95)*2.1)*cos(p.z*1.98);
        amount+=.14*glow;
        #ifdef CLC_CARPET
          vec2 q=vec2(abs(p.x-214.95),-p.z);
          vec2 local=vec2(abs(q.x-5.625),min(abs(q.y-43.25),abs(q.y-47.78)));
          float shadow=0.;
          if(q.y<50.95){
            shadow=(1.-smoothstep(1.1,1.85,local.y))*smoothstep(.42,1.41,local.x);
          }else if(q.y>54.3){
            shadow=1.-smoothstep(.87,1.6,q.x+max(abs(q.y-57.14)-1.55,0.));
            shadow=max(shadow,1.-smoothstep(1.08,2.23,length(vec2(q.x,q.y-60.67))));
            shadow=max(shadow,smoothstep(3.45,4.88,q.x));
          }
          amount*=1.-.43*shadow;
          amount+=.124*grain;
        #endif
        #ifdef CLC_WOOD
          float t=p.x+p.z+.012*sin(5.*p.y+p.x*17.);
          amount+=.073*sin(108.*t)+.043*sin(t*375.)+.18*smoothstep(1.98,2.51,height);
        #endif
        diffuseColor.rgb*=amount*vec3(1.04,1.,.95);
      `)
    }
    paints.push(m)
    return m
  }
  const plaster=paint('#f0eee7'),mat=paint('#ccc9c5',false,true),steel=paint('#91928e'),oak=paint('#a6754f',true)
  const walnut=paint('#573322',true),table=paint('#996346',true),black=paint('#1e1d1c'),lcd=paint('#191e23')
  const trim=paint('#d4d2cc'),fabric=paint('#848d91'),linen=paint('#d6c7ad'),brass=paint('#ab885a')
  const lamp=new MeshBasicMaterial({color:'#fff6de',toneMapped:false})
  const glass=new MeshStandardMaterial({color:'#d8eef3',transparent:true,opacity:.13,roughness:.17,depthWrite:false})
  paints.push(lamp,glass)
  const {center,top,foot,stairU,stairHalf,landing,count,flight,labDoor,rear,far,left,right,y,roomHalf,loungeHalf}=clc
  function box(m:Material,u:number,v:number,h:number,w:number,d:number,b:number,yaw=0,roll=0){
    f.box(m,u,y+h,-v,w,b,d,yaw,roll)
  }
  function instances(shape:ExtrudeGeometry|TubeGeometry|SphereGeometry,m:Material,transforms:Matrix4[]){
    const mesh=new InstancedMesh(shape,m,transforms.length)
    transforms.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
    campus.add(mesh)
    return ()=>{mesh.removeFromParent();mesh.dispose();shape.dispose()}
  }
  const bends:Matrix4[]=[],bulbs:Matrix4[]=[],chairs:Matrix4[]=[]
  const floor=(a:number,b:number,l:number,r:number)=>{
    box(mat,(l+r)/2,(a+b)/2,-.063,r-l,b-a,.126)
    box(plaster,(l+r)/2,(a+b)/2,3.45,r-l,b-a,.14)
  }
  floor(labDoor,top,left,right)
  floor(top,far,center-loungeHalf,center+loungeHalf)
  floor(rear,labDoor,left,right)
  // Two runs on the same axis, opening straight onto the 3F gallery.
  const step=flight/count
  for(const [a,b,n] of [[foot,clcStart,1],[clcStart,clcMid,count],[clcMid,clcMid-landing,1],
    [clcMid-landing,clcEnd,count],[clcEnd,top,1]]){
    for(let i=0;i<n;i++){
      const v=a-(i+.5)*(a-b)/n,h=clcStepY(stairU,v)-y
      box(mat,stairU,v,h-.12,stairHalf*2,(a-b)/n+.001,.24)
      if(n>1)box(steel,stairU,v+step/2-.029,h+.002,stairHalf*2,.045,.006)
    }
    const dh=clcStepY(stairU,b)-clcStepY(stairU,a)
    for(const side of [-1,1]){
      box(walnut,stairU+side*(stairHalf-.17),(a+b)/2,clcStepY(stairU,a)+dh/2-y+.93,
        Math.hypot(dh,b-a),.064,.069,Math.PI/2,-Math.atan2(dh,a-b))
    }
  }
  const drop=y-clcBottom
  for(const side of [-1,1]){
    box(plaster,stairU+side*stairHalf,(foot+top)/2,(3.42-drop)/2,.13,foot-top,drop+3.69)
    for(let v=top+.2;v<foot;v+=1.12)
      box(steel,stairU+side*(stairHalf-.1),v,clcStepY(stairU,v)-y+.84,.17,.032,.06)
  }
  for(const [v,h] of [[foot,2.3-drop],[top,2.34]])
    box(plaster,stairU,v,(h+3.42)/2,stairHalf*2,.14,3.42-h)
  box(plaster,stairU,(foot+top)/2,3.45,stairHalf*2,foot-top,.14)
  label('3F   수당 CLC   ↑',stairU,foot+.08,clcBottom+2.5,2.34,Math.PI)
  label('2F   원형강의실   ↓',stairU,top-.08,y+2.57,2.33,0)
  for(const u of [left,right])box(plaster,u,(labDoor+top)/2,1.7,.14,top-labDoor,3.4)
  for(const [a,b] of [[left,center-loungeHalf],[center+loungeHalf,stairU-stairHalf],[stairU+stairHalf,right]])
    box(plaster,(a+b)/2,top,1.7,b-a,.14,3.4)
  for(let x=left+.6;x<right;x+=1.4)box(lamp,x,52.6,3.37,.56,.56,.027)
  // Glazed wooden leaves folded back into the rooms.
  function entrance(u:number,v:number,sign:string,half:number,direction:number,m:Material){
    for(const s of [-1,1]){
      const w=half-1.1
      box(m,u+s*(1.1+w/2),v,1.23,w,.15,2.46)
      box(plaster,u+s*(1.1+w/2),v,2.92,w,.15,.92)
      box(walnut,u+s*1.07,v,1.2,.095,.25,2.4)
      const x=u+s*1.015
      box(glass,x,v+direction*.525,1.16,.018,.89,2.23)
      for(const z of [.07,.98])box(walnut,x,v+direction*z,1.17,.071,.095,2.34)
      for(const h of [.07,.74,1.52,2.28])box(walnut,x,v+direction*.52,h,.076,1,.097)
      box(brass,x-s*.06,v+direction*.89,1.12,.039,.042,.56)
    }
    box(walnut,u,v,2.39,2.27,.28,.17)
    box(plaster,u,v,2.92,2.25,.15,.92)
    label(sign,u,v-direction*.105,y+2.77,2.86,direction>0?0:Math.PI)
  }
  entrance(center,top,'수당 Creative Learning Center',loungeHalf,1,walnut)
  box(walnut,center,top-.10,2.47,10.2,.09,.07)
  for(const s of [-1,1]){
    box(plaster,center+s*2.59,56.25,3.19,1.14,3.91,.41)
    box(walnut,center+s*2.01,56.25,3,.052,3.91,.061)
    box(lamp,center+s*2.02,56.25,3.108,.027,3.91,.053)
    box(lamp,center+s*3.01,56.25,2.58,.06,3.91,.042)
    box(walnut,center+s*3.81,60.36,3.02,2.56,4.04,.053)
    for(let i=0;i<6;i++){
      box(steel,center+s*1.42,55.02+i*1.24,3.356,.174,.174,.038)
      box(lamp,center+s*1.42,55.02+i*1.24,3.33,.117,.117,.036)
    }
  }
  const monitor=(u:number,v:number,h:number)=>{
    box(black,u,v,h+.24,.08,.084,.45)
    box(lcd,u,v,h+.419,.625,.082,.361)
    box(steel,u,v,h+.024,.29,.19,.035)
    box(black,u,v-.21,h+.021,.414,.134,.031)
  }
  // Lounge photographed in the 2022 reopening article.
  for(const side of [-1,1]){
    const near=center+side*3.08
    box(walnut,near,56.25,1.26,.13,3.9,2.52)
    box(plaster,near,56.25,2.95,.13,3.9,.88)
    box(walnut,center+side*4.09,58.24,1.26,2.07,.13,2.52)
    box(plaster,center+side*4.09,58.24,2.95,2.07,.13,.88)
    box(walnut,center+side*loungeHalf,60.34,1.26,.14,4.2,2.52)
    box(plaster,center+side*loungeHalf,60.34,2.95,.14,4.2,.88)
    for(let z=54.6;z<58.2;z+=.63)box(black,near-side*.072,z,1.24,.018,.012,2.4)
    box(lamp,near-side*.08,56.22,1.86,.042,.128,.62)
    box(walnut,near-side*.08,56.24,.087,.06,3.91,.174)
    box(black,center+side*4.65,60.37,.72,.78,4.02,.074)
    for(const v of clc.pc){
      box(lcd,center+side*4.79,v,1.11,.073,.672,.39)
      box(steel,center+side*4.79,v,.876,.073,.076,.22)
      box(black,center+side*4.45,v,.774,.156,.476,.024)
      box(black,center+side*4.03,v,.45,.52,.51,.078)
      box(black,center+side*3.81,v,.685,.066,.51,.47)
      box(steel,center+side*4.03,v,.22,.066,.072,.44)
    }
    for(let i=0;i<5;i++){
      const v=55.89+i*.615
      box(black,center+side*.91,v,.449,.51,.46,.091)
      chairs.push(new Matrix4().makeRotationY(side>0?0:Math.PI).setPosition(center+side*.91,y+.46,-v))
      for(const k of [-1,1]){
        box(walnut,center+side*.96,v+k*.2,.225,.051,.053,.45)
        box(walnut,center+side*.76,v+k*.194,.225,.041,.045,.45)
      }
    }
    for(const v of [59.98,61.02]){
      box(linen,center+side*1.23,v,.38,.772,.79,.394)
      box(linen,center+side*1.56,v,.653,.174,.8,.511)
      for(const k of [-1,1])box(linen,center+side*1.22,v+k*.336,.57,.73,.127,.263)
    }
    for(const v of [55.98,58.36])box(walnut,center+side*.427,v,.39,.093,.11,.78)
  }
  box(table,center,57.12,.788,1.16,3.18,.075)
  box(black,center,60.55,.438,1.02,1.53,.077)
  box(black,center,60.55,.228,.68,1.25,.415)
  box(walnut,center,far,1.68,10.2,.16,3.36)
  box(mat,center,far-.104,1.73,3.51,.086,2.79)
  box(walnut,center,far-.155,1.93,.139,.046,2.34)
  box(black,center,far-.306,.576,3.09,.55,1.15)
  box(linen,center-2.63,56.42,.41,.68,2.13,.39)
  box(linen,center-2.89,56.42,.856,.15,2.13,.61)
  for(let i=0;i<7;i++){
    const a=i*2.4,h=2.38+.11*(i%4),x=center+.24*Math.sin(a),z=57.12+.24*Math.cos(a)
    box(brass,x,z,(3.38+h)/2,.014,.014,3.38-h)
    bulbs.push(new Matrix4().setPosition(x,y+h,-z))
    box(brass,x,z,h+.098,.064,.064,.081)
  }
  for(const c of clc.labCenters){
    entrance(c,labDoor,'수당 CLC LAB',roomHalf,-1,oak)
    box(oak,c,rear,1.66,roomHalf*2,.14,3.4)
    box(plaster,c,rear+.11,1.76,9,.09,1.46)
    box(oak,c,rear+.413,.777,5.51,.744,.092)
    for(const i of [-1,0,1])monitor(c+i*1.26,rear+.445,.829)
    for(const s of [-1,1]){
      const x=c+s*(roomHalf-.05)
      box(oak,x,45.75,1.155,.11,10.4,2.31)
      box(plaster,x,45.75,2.847,.11,10.4,1.08)
      for(const v of clc.pods){
        box(trim,x-s*.08,v,1.69,.061,2.5,2.47)
        box(plaster,x-s*.119,v,1.77,.051,2.38,2.22)
        box(steel,x-s*.155,v,1.69,.028,.034,2.44)
        box(steel,x-s*.155,v,.74,.036,2.56,.06)
        box(black,x-s*.12,v+1.47,2.911,.196,.26,.35)
        box(lamp,x-s*.143,v+1.47,1.7,.085,.181,.58)
        // Each U-shaped table faces a screen at its open end.
        const end=c+s*4.52,curve=c+s*1.92
        box(steel,end,v,.051,.55,1.24,.086)
        box(black,end,v,.68,.113,.18,1.26)
        box(lcd,end,v,1.421,.108,1.77,.998)
        box(black,end-s*.064,v,1.421,.025,1.68,.911)
        bends.push(new Matrix4().makeRotationY(s>0?Math.PI:0).setPosition(curve,y+.727,-v))
        for(const side of [-1,1]){
          box(table,curve+s*1.177,v+side*.65,.766,2.36,.58,.078)
          box(walnut,curve+s*1.177,v+side*.89,.692,2.36,.074,.12)
          for(const r of [.03,2.22])box(walnut,curve+s*r,v+side*.72,.371,.067,.069,.742)
          for(let i=0;i<3;i++){
            const a=curve+s*(.28+i*.788),z=v+side*1.221
            box(fabric,a,z,.444,.504,.49,.082)
            box(fabric,a,z+side*.219,.727,.447,.067,.394)
            box(trim,a,z+side*.25,.549,.519,.052,.11)
            box(steel,a,z,.244,.061,.061,.455)
            for(const k of [-1,1]){
              box(trim,a+k*.245,z,.62,.037,.38,.046)
              box(trim,a+k*.245,z+side*.19,.561,.04,.043,.29)
              box(steel,a,z,.093,.59,.039,.049,k*.78)
              box(black,a+k*.206,z-.204,.042,.059,.054,.075)
            }
          }
        }
        box(black,end-s*.59,v-.68,.824,.157,.422,.033)
      }
    }
    for(let i=-5;i<=5;i++){
      box(plaster,c+i,45.75,3.246,.136,10.36,.237)
      box(plaster,c,45.75+i,3.246,11.2,.136,.237)
    }
    box(oak,c,45.75,3.109,1.86,10.31,.06)
    for(let i=-4;i<=4;i++)for(const dx of [-3.5,0,3.5])
      box(lamp,c+dx,45.75+i,dx===0?3.07:3.298,dx===0?.12:.571,.58,.018)
  }
  // A continuous rounded return keeps the wood edge smooth between the two runs.
  const shape=new Shape()
  shape.absarc(0,0,.94,-Math.PI/2,Math.PI/2,false)
  shape.absarc(0,0,.36,Math.PI/2,-Math.PI/2,true)
  shape.closePath()
  const bend=new ExtrudeGeometry(shape,{depth:.078,bevelEnabled:false,curveSegments:28}).rotateX(-Math.PI/2)
  const back=new CatmullRomCurve3([[-.19,0,.21],[-.12,.139,.224],[.12,.21,.212],[.27,.273,.148],
    [.292,.293,0],[.27,.273,-.148],[.12,.21,-.212],[-.12,.139,-.224],[-.19,0,-.21]].map(([x,y,z])=>new Vector3(x,y,z)))
  const remove=[instances(bend,table,bends),instances(new TubeGeometry(back,28,.033,7,false),table,chairs),
    instances(new SphereGeometry(.102,16,12),lamp,bulbs)]
  return {dispose(){
    for(const release of remove)release()
    for(const m of paints)m.dispose()
  }}
}
