import { Color, type Group } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { streetShrub } from './kkachigogae-street'
import { kuSidewalkPavers,kuTactileDots,kuTactileGuide } from './ku-street-materials'
import { jegiGrass,jegiPostSites,jegiWalk,jegiCycles } from './ku-jegi-island-layout'
import { createRowKit } from './ku-anam138'

type Site=[number,number]
type Pave=(outline:Site[],lift:number,color:Color,kind:number)=>void
const zinc=new Color('#85898c'),stone=new Color('#a8a4a0'),yellow=new Color('#dba636')
export function drawJegiIsland(batch:GeometryBatch,geo:Geography,pave:Pave){
  const point=([x,z]:Site,h:number):Vertex=>[x,geo.meshHeight(x,z)+h,z]
  const band=([x,z]:Site,[u,v]:Site,w:number,lift:number,color:Color,kind:number)=>{
    const r=.5*w/Math.hypot(u-x,v-z),a=r*(z-v),b=r*(u-x)
    pave([[x+a,z+b],[u+a,v+b],[u-a,v-b],[x-a,z-b]],lift,color,kind)
  }
  pave(jegiWalk,.244,new Color('#ada9a5'),kuSidewalkPavers)
  for(const ring of jegiGrass)pave(ring,.241,new Color('#89a155'),3)
  for(const ring of [jegiWalk,...jegiGrass])for(const [i,a] of ring.entries()){
    const b=ring[(i+1)%ring.length]
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.92)
    const at=(t:number):Site=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n]
    for(let j=0;j<n;j++){
      const p=at(j+.007),q=at(j+.993)
      band(p,q,.176,.255,stone,6)
      tube(batch,point(p,.173),point(q,.173),.089,stone,.089,8)
    }
  }
  const tactile=(a:Site,b:Site,dots=false)=>band(a,b,dots?.54:.32,dots?.271:.261,yellow,dots?kuTactileDots:kuTactileGuide)
  tactile([-220.59,357.67],[-214.58,357.46],true)
  tactile([-222.79,355.99],[-218.49,349.91],true)
  tactile([-207.84,341.43],[-207.23,345.08],true)
  tactile([-217.67,357.5],[-217.84,353.53])
  tactile([-220.81,353.26],[-217.84,353.53])
  tactile([-217.84,353.53],[-210.71,343.84])
  tactile([-210.71,343.84],[-207.49,343.1])
  for(let j=0;j<4;j++)for(let i=0;i<14;i++){
    const x=-212.6+i*.58+j*.29,z=354.53+.61*j-.038*i
    streetShrub(batch,x,geo.meshHeight(x,z)+.174,z,13+14*j+i,.553,true)
  }
  for(let j=0;j<18;j++){
    const x=-210.84+.22*j,z=339.82-.31*j
    streetShrub(batch,x,geo.meshHeight(x,z)+.187,z,72+j,.637,true)
  }
  for(const {u:x,d:z,angle} of jegiCycles){
    const pin:Site=[x+.61*Math.cos(angle),z+.61*Math.sin(angle)]
    tube(batch,point(pin,.238),point(pin,.59),.068,zinc)
    tube(batch,point(pin,.59),point(pin,.726),.091,new Color('#469574'))
  }
  const [umbrella,gantry,utility,plate,light,back]=jegiPostSites
  const top=point(umbrella,3.46),lavender=['#8f66bb','#8861ab'].map(c=>new Color(c))
  tube(batch,point(umbrella,.22),top,.065,zinc)
  tube(batch,point(umbrella,.2),point(umbrella,.61),.126,zinc)
  function rim(i:number):Vertex{
    const a=i*Math.PI/6
    return [top[0]+2.24*Math.cos(a),top[1]-.69,top[2]+2.24*Math.sin(a)]
  }
  for(let i=0;i<12;i++){
    const p=rim(i),q=rim(i+1),c=lavender[i%2]
    batch.tri(top,q,p,c,[0,1,0],6)
    batch.tri(top,p,q,c,[0,-1,0],6)
    batch.quad(p,q,[q[0],q[1]-.131,q[2]],[p[0],p[1]-.131,p[2]],c,[Math.cos(i*Math.PI/6),0,Math.sin(i*Math.PI/6)],6)
    tube(batch,point(umbrella,3.32),p,.019,zinc)
  }
  const high=point(gantry,7.46)
  tube(batch,point(gantry,.02),high,.192,zinc,.139)
  tube(batch,high,[high[0],high[1],high[2]+9.78],.135,zinc)
  for(let j=0;j<11;j++){
    const z=high[2]+.79+j*.861
    tube(batch,[high[0],high[1],z],[high[0],high[1]-1.86,z],.041,zinc)
  }
  tube(batch,point(plate,.08),point(plate,4.85),.086,zinc)
  tube(batch,point(light,.14),point(light,11.89),.156,zinc,.092)
  const bulb=point(light,11.84)
  for(const side of [-1,1]){
    const end:Vertex=[bulb[0]+side*2.86,bulb[1]+.62,bulb[2]]
    tube(batch,bulb,end,.065,zinc)
    tube(batch,end,[end[0]+.82*side,end[1],end[2]],.154,new Color('#383839'))
  }
  tube(batch,point(utility,0),point(utility,12.49),.184,zinc,.122)
  for(let i=0;i<9;i++)tube(batch,point(utility,.33+i*.118),point(utility,.448+i*.118),.192,i%2?yellow:new Color('#26272a'))
  tube(batch,point(back,0),point(back,12.49),.184,zinc,.122)
  for(const h of [8.42,11.26,12.06]){
    const [x,y,z]=point(utility,h)
    tube(batch,[x-1.24,y,z],[x+1.24,y,z],.044,zinc)
    const [bx,by,bz]=point(back,h)
    tube(batch,[bx-1.24,by,bz],[bx+1.24,by,bz],.044,zinc)
    for(const side of [-1,0,1]){
      let prev:Vertex=[x+side,y,z]
      for(let j=1;j<=16;j++){
        const t=j/16,next:Vertex=[x+side+(bx-x)*t,y+(by-y)*t-3.28*t*(1-t),z+(bz-z)*t]
        tube(batch,prev,next,.018,new Color('#272832'),.018,5)
        prev=next
      }
    }
  }
}

export function addJegiSigns(world:Group,geo:Geography){
  const k=createRowKit(world,{x:0,z:0,ax:1,az:0,width:1})
  k.g.name='고대앞 교차로 · 양면 이정표'
  const {surface,lettering}=k
  const [,[x,z],,[px,pz]]=jegiPostSites
  for(const west of [true,false]){
    surface(x+(west?-.103:.103),-z-5.09,geo.meshHeight(x,z)+6.4,8.97,1.74,c=>{
      c.fillStyle='#195e50';c.fillRect(0,0,8.97,1.74)
      c.strokeStyle='#d7ece4';c.lineWidth=.026
      const panels=west?[['고려대역','Korea Univ. Stn','← 안암로'],['홍릉  洪陵','Hongneung','홍파초교'],['안암오거리','Anam Jct','안암로 →']]:
        [['안암오거리','Anam Jct','← 안암로'],['성신여대','Sungshin Women’s Univ.','고대병원'],['고려대역','Korea Univ. Stn','안암로 →']]
      panels.forEach(([ko,en,road],i)=>{
        const u=1.495+i*2.99+(i===1?.246:0)
        c.strokeRect(i*2.99+.027,.028,2.934,1.682)
        lettering(c,ko,u,.428,.393,2.36,'white')
        lettering(c,en,u,.841,.172,2.26,'#f1f8ed')
        lettering(c,road,u,1.303,i===1?.359:.303,2.38,'white')
      })
      lettering(c,'↑',3.344,1.013,.939,.62,'white')
    }).rotation.y=west?-Math.PI/2:Math.PI/2
  }
  for(const [i,text] of ['안암로','제기로'].entries()){
    const angle=i?-Math.PI/2:-.632
    const [u,d]=i?[px,pz+1.088]:[px+.86,pz+.651]
    for(const side of [-1,1]){
      surface(u+.031*side*Math.sin(angle),-d+.031*side*Math.cos(angle),geo.meshHeight(px,pz)+4.43-.635*i,2.199,.541,c=>{
        c.fillStyle='#153e76';c.fillRect(0,0,2.2,.541)
        c.strokeStyle='white';c.lineWidth=.016;c.strokeRect(.021,.021,2.157,.499)
        lettering(c,text,1.1,.186,.217,1.16,'white')
        lettering(c,i?'Jegi-ro':'Anam-ro',1.1,.397,.112,1.16,'white')
        lettering(c,'◀',.19,.262,.136,.164,'white');lettering(c,'▶',2,.262,.136,.164,'white')
      }).rotation.y=angle+(side<0?Math.PI:0)
    }
  }
  // The round limit plate hangs in the gap between the two animated signal heads.
  const level=geo.meshHeight(-215.07,376.09)+5.71
  for(const side of [-1,1]){
    surface(-215.344+side*.105,-368.175,level,.921,.921,c=>{
      const circle=(r:number,fill:string)=>{
        c.beginPath();c.arc(.46,.46,r,0,2*Math.PI);c.fillStyle=fill;c.fill()
      }
      if(side>0)circle(.45,'#7e8288')
      else{
        circle(.45,'#b91d25');circle(.368,'#f7f6f3')
        lettering(c,'50',.46,.461,.45,.587,'#161719')
      }
    },.999).rotation.y=side*Math.PI/2
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
