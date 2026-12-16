import { CylinderGeometry,InstancedMesh,Matrix4,Quaternion,Vector3,type Material } from 'three'
import type { RowKit } from './ku-anam138'
import { belts,racks,studioFloor,studioMachines,weightsFloor } from './ku-gukbap-layout'

export function drawTrainingRooms(k:RowKit){
  const {box,paint,wall,slate,silver,grey,dark,red,glass,lamp,ivory,surface,gradient,random}=k
  const concrete=paint('#938679'),white=paint('#ebe5dc'),iron=paint('#26262a')
  const rubber=paint('#19191e'),clay=paint('#b99777'),mirror=paint('#a4afac')
  const a=studioFloor,b=weightsFloor
  const batches=new Map<Material,Matrix4[]>()
  const rod=(m:Material,x:number,d:number,y:number,u:number,z:number,h:number,r:number)=>{
    const vector=new Vector3(u-x,h-y,d-z)
    const scale=new Vector3(r,vector.length(),r)
    const q=new Quaternion().setFromUnitVectors(new Vector3(0,1,0),vector.normalize())
    const list=batches.get(m)??[]
    list.push(new Matrix4().compose(new Vector3((x+u)/2,(y+h)/2,-(d+z)/2),q,scale))
    batches.set(m,list)
  }
  box(wall,12.725,5.17,a+3.19,.29,10.34,7.06)
  box(wall,21.36,5.17,a+3.19,.16,10.34,7.06)
  box(concrete,17.01,9.28,a+3.19,8.86,2.12,7.06)
  box(wall,17.01,5.17,b+3.274,8.86,10.34,.402)
  box(wall,14.03,.04,a+3.1,2.9,.193,6.83)
  box(white,18.46,.04,b+1.47,5.96,.193,3.22)
  box(wall,18.46,.04,a+.123,5.96,.193,.777)
  box(wall,18.46,.04,a+2.94,5.96,.193,.726)
  box(wall,21.177,.04,a+1.56,.526,.193,2.24)
  box(glass,18.15,-.04,a+1.56,5.58,.05,2.16)
  for(const h of [.48,2.64])box(slate,18.15,-.061,a+h,5.65,.208,.079)
  for(let j=0;j<=4;j++)box(slate,15.36+1.395*j,-.061,a+1.56,.056,.209,2.16)
  for(const floor of [a,b]){
    const studio=floor===a,finish=studio?concrete:white
    box(studio?clay:rubber,18.41,4.11,floor-.17,6.14,8.22,.34)
    box(finish,15.444,studio?4.925:3.2,floor+1.52,.212,studio?6.59:6.4,3.08)
    const door=studio?.875:7.31
    box(finish,15.444,door,floor+2.675,.212,studio?1.51:1.82,.774)
    box(slate,15.441,door,floor+2.28,.217,studio?1.51:1.82,.058)
    box(glass,16.177,studio?1.665:6.397,floor+1.131,1.246,.044,2.262)
    box(silver,16.773,studio?1.665:6.397,floor+1.131,.05,.062,2.262)
    box(silver,16.644,studio?1.602:6.46,floor+1.08,.03,.041,.53)
    box(finish,18.414,4.1,floor+3.027,5.921,8.19,.103)
    for(const d of [1.5,4.14,6.73]){
      box(finish,18.419,d,floor+2.854,5.932,.283,.286)
      rod(silver,15.52,d+.26,floor+2.823,21.27,d+.26,floor+2.823,.049)
      box(lamp,18.43,d-.21,floor+2.809,5.511,.046,.045)
    }
    for(const x of [16.88,19.81]){
      box(iron,x,4.1,floor+2.681,.043,7.94,.044)
      for(let j=0;j<5;j++){
        const d=.828+1.58*j
        rod(white,x,d,floor+2.69,x,d,floor+2.51,.053)
        rod(lamp,x,d,floor+2.512,x,d,floor+2.498,.05)
      }
    }
    const flooring=surface(18.413,4.19,floor+.003,5.716,8.04,c=>{
      gradient(c,5.716,8.04,studio?'#b59a80':'#554f50',studio?'#d6bfa0':'#3e3939')
      c.fillStyle='#201f1b44'
      const w=studio?.176:.91
      for(let j=1;j*w<5.716;j++)c.fillRect(j*w,0,.006,8.04)
      if(!studio)for(let j=1;j<=8;j++)c.fillRect(0,j*.91,5.716,.007)
      for(let j=0;j<23000;j++){
        c.fillStyle=j%2?'#ede2c85a':'#241f1955'
        c.fillRect(random()*5.72,random()*8.04,studio?.005:.014,studio?.175:.014)
      }
      const shadows=studio?studioMachines:[...racks.map(d=>({u:20.11,d})),...belts.map(u=>({u,d:1.5}))]
      for(const {u,d} of shadows){
        const x=u-15.555,y=8.21-d,g=c.createRadialGradient(x,y,.28,x,y,1.34)
        g.addColorStop(0,'#150f0ab9');g.addColorStop(1,'#25181000')
        c.fillStyle=g;c.fillRect(x-1.34,y-1.34,2.68,2.68)
      }
    },1,1,112)
    flooring.rotation.x=-Math.PI/2
  }
  // Exposed ceiling, plants in a lit timber trough and cable stacks.
  box(white,18.253,4.196,a+2.632,1.077,1.077,.126)
  box(dark,18.253,4.196,a+2.563,.906,.906,.022)
  box(white,18.253,4.196,a+2.55,.788,.788,.03)
  box(clay,20.92,1.92,a+.214,.675,3.19,.428)
  const glow=paint('#26cba8'),leaf=paint('#356f47')
  box(glow,20.91,1.92,a+.43,.617,3.14,.034)
  for(let j=0;j<18;j++){
    const d=.59+2.68*random(),h=a+.99+.887*random(),x=20.93-.272*random()
    rod(leaf,20.94,d,a+.45,x,d,h,.012)
    box(j%3?leaf:k.green,x,d,h,.158,.053,.456,random()*1.5-.73)
  }
  for(const {u,d} of studioMachines){
    const dir=u<18?1:-1,x=u-dir*.619
    for(const z of [d-.498,d+.498]){
      box(white,u,z,a+.06,1.59,.11,.12)
      rod(white,x,z,a+.1,x,z,a+2.13,.051)
      rod(silver,x+.14*dir,z,a+.1,x+.14*dir,z,a+2.07,.02)
    }
    box(white,x,d,a+2.086,.238,1.145,.116)
    for(let j=0;j<17;j++)box(iron,x,d,a+.137+j*.053,.324,.672,.046)
    rod(dark,x,d,a+.994,x,d,a+2.105,.014)
    rod(dark,x,d,a+2.105,u+.335*dir,d,a+1.57,.014)
    rod(silver,u+.335*dir,d-.633,a+1.57,u+.335*dir,d+.633,a+1.57,.026)
    box(iron,u,d,a+.318,.079,.09,.588)
    box(rubber,u,d,a+.531,.53,.478,.115)
    box(rubber,u-.286*dir,d,a+.876,.113,.453,.651,-dir*.14)
  }
  for(let j=0;j<9;j++){
    const x=18.33+j*.34
    box(ivory,x,7.753,a+1.044,.329,.918,2.088)
    for(const h of [.61,1.596])box(iron,x+.106,7.28,a+h,.056,.056,.088)
  }
  for(const d of [3.43,4.846,6.26])box(iron,15.831,d,b+.487,.102,.084,.974)
  for(const h of [.419,.877]){
    box(iron,15.831,4.844,b+h,.521,3.042,.079)
    for(let i=0;i<7;i++){
      const d=3.547+i*.433,r=.081+.007*i
      rod(silver,15.831,d-.166,b+h+r+.04,15.831,d+.166,b+h+r+.04,.021)
      for(const side of [-1,1])rod(rubber,15.831,d+side*.097,b+h+r+.04,15.831,d+side*.173,b+h+r+.04,r)
    }
  }
  for(const d of racks){
    box(mirror,21.222,d,b+1.279,.058,2.691,2.51)
    for(const sign of [-1,1]){
      const z=d+.59*sign
      box(iron,20.22,z,b+.063,1.791,.091,.126)
      for(const x of [19.782,20.938]){
        box(iron,x,z,b+1.167,.083,.089,2.334)
        for(let j=0;j<19;j++)box(grey,x-.044,z,b+.33+j*.096,.006,.024,.024)
        box(red,x-.041,z,b+1.23,.188,.118,.115)
      }
      box(iron,20.36,z,b+2.279,1.293,.092,.118)
      for(let j=0;j<3;j++){
        const inner=d+sign*(.731+j*.068)
        rod(rubber,19.714,inner,b+1.324,19.714,inner+sign*.06,b+1.324,.23-j*.026)
      }
    }
    box(red,19.78,d,b+2.251,.081,1.285,.143)
    rod(silver,19.714,d-1.094,b+1.324,19.714,d+1.094,b+1.324,.024)
    for(const x of [19.185,20.24])box(iron,x,d,b+.229,.081,.068,.458)
    box(rubber,19.695,d,b+.477,1.375,.359,.095)
  }
  for(const u of belts){
    box(iron,u,1.354,b+.138,.962,1.984,.227)
    box(rubber,u,1.354,b+.256,.726,1.927,.023)
    for(const x of [u-.422,u+.422]){
      rod(grey,x,.632,b+.21,x,.871,b+1.147,.042)
      rod(iron,x,.871,b+1.147,x,1.46,b+1.147,.038)
    }
    box(iron,u,.871,b+1.247,.91,.202,.34)
    box(slate,u,.976,b+1.263,.63,.013,.239)
  }
  for(const [material,items] of batches){
    const mesh=new InstancedMesh(new CylinderGeometry(1,1,1,16),material,items.length)
    items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
    mesh.computeBoundingSphere()
    k.g.add(mesh);k.resources.push(mesh,mesh.geometry)
  }
}
