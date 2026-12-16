import {
  AdditiveBlending, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Group,
  LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, Points, RingGeometry, ShaderMaterial, Sphere, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { bollards, fountain, fountainX, fountainZ } from './ku-plaza-fountain-layout'

export function addPlazaFountain(campus:Group) {
  const root=new Group()
  root.name='KU Central Plaza fountain'
  root.position.set(fountain.u,fountain.grade+fountain.lift,-fountain.v)
  campus.add(root)
  const resources:{dispose():void}[]=[]
  const stone=new MeshStandardMaterial({color:0xc0bbb1,roughness:.74})
  const wet=new MeshStandardMaterial({color:0x798991,roughness:.21,metalness:.28})
  const bronze=new MeshStandardMaterial({color:0x353432,roughness:.49,metalness:.62})
  const steel=new MeshStandardMaterial({color:0x9ca6aa,roughness:.34,metalness:.66})
  const parts=new Map<MeshStandardMaterial,BufferGeometry[]>()
  function add(surface:MeshStandardMaterial,g:BufferGeometry){
    if(!parts.has(surface))parts.set(surface,[])
    parts.get(surface)!.push(g)
  }
  function disc(surface:MeshStandardMaterial,r:number,h:number,top:number,x=0,z=0){
    add(surface,new CylinderGeometry(r,r,h,r>1?128:24).translate(x,top-h/2,z))
  }
  disc(stone,fountain.radius,.24,0)
  disc(wet,7.76,.02,.014)
  for(const r of [1.28,3.46,5.88,7.48,7.71,8.66]){
    add(r>7.5?bronze:steel,new RingGeometry(r-.055,r+.055,128).rotateX(-Math.PI/2).translate(0,.026,0))
  }
  for(const {u,v} of bollards){
    disc(bronze,.31,.68,.68,u,-v)
    for(const y of [.08,.48,.595,.69])disc(y===.595?steel:bronze,.325,.023,y,u,-v)
  }
  const time={value:0}
  let seed=733
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const spray:number[]=[],bulbs:number[]=[],wires:number[]=[]
  // Each drop has a launch speed, a drift velocity and a phase. y(t)=vt-gt²/2.
  for(const [count,r,height,drops] of [[1,0,9.8,3800],[8,3.46,4.7,1180],[16,5.88,1.46,360]]){
    for(let i=0;i<count;i++){
      const a=i*2*Math.PI/count,x=Math.sin(a)*r,z=Math.cos(a)*r
      disc(steel,.21,.035,.045,x,z)
      disc(bronze,.083,.028,.061,x,z)
      for(let j=0;j<drops;j++){
        const az=random()*Math.PI*2,drift=.018+random()**3*.35
        const speed=Math.sqrt(19.62*height)*(.89+.12*random())
        spray.push(x,speed,z,Math.cos(az)*drift,random(),Math.sin(az)*drift)
      }
    }
  }
  for(const [m,items] of parts){
    const geometry=mergeGeometries(items)
    for(const item of items)item.dispose()
    root.add(new Mesh(geometry,m))
    resources.push(m,geometry)
  }

  // Eight fan-shaped frames, with light strings stretched between their ribs.
  const arches=new Group()
  root.add(arches)
  for(let i=0;i<8;i++){
    const angle=(i+.5)*Math.PI/4,s=Math.sin(angle),c=Math.cos(angle)
    const frame=(t:number,w:number)=>{
      const a=t*Math.PI,r=4.17-3.09*Math.cos(a)
      const side=w*(.39+1.01*t)
      return [s*r+c*side,.06+(i%2===0?3.46:3.21)*Math.sin(a)-.085*w*w*Math.sin(a),c*r-s*side]
    }
    for(let j=0;j<=75;j++){
      const t=j/75
      wires.push(...frame(t,-1),...frame(t,1))
      if(j)for(const w of [-1,0,1])wires.push(...frame((j-1)/75,w),...frame(t,w))
      const n=10+Math.round(19*t)
      for(let k=0;k<=n;k++){
        const p=frame(t+(random()-.5)*.009,k/n*2-1)
        bulbs.push(...p,random(),random(),random())
      }
    }
  }
  const mesh=new BufferGeometry()
  mesh.setAttribute('position',new Float32BufferAttribute(wires,3))
  const wire=new LineBasicMaterial({color:0xb4bcda,transparent:true,opacity:.49,depthWrite:false})
  arches.add(new LineSegments(mesh,wire))
  resources.push(mesh,wire)

  function particles(data:number[],lights:boolean){
    const geometry=new BufferGeometry(),xyz=[],details=[]
    for(let i=0;i<data.length;i+=6){
      xyz.push(data[i],data[i+1],data[i+2])
      details.push(data[i+3],data[i+4],data[i+5])
    }
    geometry.setAttribute('position',new Float32BufferAttribute(xyz,3))
    geometry.setAttribute('detail',new Float32BufferAttribute(details,3))
    geometry.boundingSphere=new Sphere(new Vector3(0,4,0),11)
    const material=new ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{time},
      ...(lights?{blending:AdditiveBlending}:{}),
      vertexShader:`
        uniform float time;
        attribute vec3 detail;
        varying float shine;
        void main(){
          vec3 p=position;
          ${lights?`
            shine=(.46+.54*detail.x)*(.88+.12*sin(time*(1.+detail.z)+detail.y*31.));
          `:`
            float speed=p.y*(.94+.055*sin(time*1.6+length(p.xz)));
            float age=fract(detail.y+time*4.905/position.y)*speed/4.905;
            p.y=.06+age*(speed-4.905*age);
            p.xz+=detail.xz*age+vec2(.045,.012)*age*age;
            shine=.58+.4*fract(detail.y*43.);
          `}
          vec4 eye=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=clamp(${lights?'214.':'88.'}*shine/max(1.,-eye.z),1.85,${lights?'29.':'13.'});
        }`,
      fragmentShader:`
        varying float shine;
        void main(){
          vec2 d=gl_PointCoord*2.-1.;
          float r=dot(d,d);
          if(r>1.)discard;
          ${lights?`
            float glow=exp(-r*22.)+.118*exp(-r*3.6);
            gl_FragColor=vec4(.84,.89,1.,glow*shine);
          `:`
            gl_FragColor=vec4(.94,.98,1.,shine*(1.-r)*.89);
          `}
        }`,
    })
    const points=new Points(geometry,material)
    resources.push(geometry,material)
    return points
  }
  const water=particles(spray,false)
  root.add(water)
  arches.add(particles(bulbs,true))
  const glow=new Color(0x779ec7)
  wet.emissive.copy(glow)
  stone.emissive.copy(glow)
  return {
    advance(seconds:number,night:boolean,x:number,z:number){
      root.visible=(x-fountainX)**2+(z-fountainZ)**2<320**2
      time.value=seconds
      water.visible=!night
      arches.visible=night
      wet.emissiveIntensity=night ? .61 : 0
      stone.emissiveIntensity=night ? .24 : 0
    },
    dispose(){
      root.removeFromParent()
      for(const resource of resources)resource.dispose()
    },
  }
}
