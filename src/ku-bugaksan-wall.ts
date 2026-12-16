import { Color } from 'three'
import { anamSign } from './anam-signs'
import { cjRoadNorthEdgeAtX } from './ku-cj-utilities-layout'
import type { Geography } from './geo'
import { drawClippedCrown } from './ku-library-walk'
import { Wall } from './gwanak-facades'
import {
  bugaksanWallCrestHeight,
  bugaksanWallHydrant,
  bugaksanWallMaterialBreak,
  bugaksanWallNotices,
  bugaksanWallPole,
  bugaksanWallSections,
} from './ku-bugaksan-wall-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const paintedRelief=new Color('#596e85')
const paintedConcrete=new Color('#546671')
const coping=new Color('#91918a')
const ledge=new Color('#a09c8c')
const rock=new Color('#77756d')
const coursedRock=new Color('#767775')
const bank=new Color('#6a694c')
const darkRail=new Color('#454841')
const drain=new Color('#46494a')
const hydrant=new Color('#993e2c')
const steel=new Color('#a39d8e')
const concrete=new Color('#8e8d82')
const oxide=new Color('#5e5b51')
const gateMetal=new Color('#b6b2a1')
const black=new Color('#333633')
const hazard=new Color('#d7ab37')
const asphalt=new Color('#5b5c5a')
const bark=new Color('#534c38')
const vine=new Color('#647a32')
const deepVine=new Color('#556725')
const up:Normal=[0,1,0]
const noticeKeys=['bugaksanLitter','bugaksanWarning','bugaksanCigarettes'] as const

export function drawBugaksanWall(batch:GeometryBatch,geo:Geography,storefrontCount:number) {
  const sections=bugaksanWallSections.map(section=>{
    const {x,edge,toe,crest,cap,rise}=section
    const y=geo.meshHeight(x,edge)
    const bankZ=Math.max(crest+.22,Math.min(crest+7.6,cjRoadNorthEdgeAtX(x)))
    return {
      foot:[x,y-.31,edge] as Vertex,
      cap:[x,y+cap,edge] as Vertex,
      toe:[x,y+cap-.087,toe] as Vertex,
      crest:[x,bugaksanWallCrestHeight(x,edge,rise,(px,pz)=>geo.meshHeight(px,pz)),crest] as Vertex,
      bank:[x,geo.meshHeight(x,bankZ)-.21,bankZ] as Vertex,
    }
  })
  const move=(p:Vertex,y:number,z=0):Vertex=>[p[0],p[1]+y,p[2]+z]
  for(let i=1;i<sections.length;i++) {
    const a=sections[i-1],b=sections[i]
    const length=Math.hypot(b.foot[0]-a.foot[0],b.foot[2]-a.foot[2])
    const dx=(b.foot[0]-a.foot[0])/length,dz=(b.foot[2]-a.foot[2])/length
    const outward:Normal=[dz,0,-dx]
    const relief=a.foot[0]<bugaksanWallMaterialBreak
    batch.quad(a.foot,b.foot,move(b.cap,-.094),move(a.cap,-.094),relief?paintedRelief:paintedConcrete,outward,63,relief?0:1)
    batch.quad(move(a.cap,-.094,-.024),move(b.cap,-.094,-.024),move(b.cap,0,-.024),move(a.cap,0,-.024),coping,outward,63,2)
    batch.quad(move(a.cap,0,-.024),move(b.cap,0,-.024),move(b.cap,0,.19),move(a.cap,0,.19),coping,up,63,2)
    batch.quad(move(a.cap,0,.19),move(b.cap,0,.19),b.toe,a.toe,ledge,up,63,2)
    const tilt=((a.crest[2]-a.toe[2])+(b.crest[2]-b.toe[2]))/((a.crest[1]-a.toe[1])+(b.crest[1]-b.toe[1]))
    const factor=1/Math.hypot(1,tilt)
    const wallNormal:Normal=[outward[0]*factor,tilt*factor,outward[2]*factor]
    batch.quad(a.toe,b.toe,b.crest,a.crest,relief?rock:coursedRock,wallNormal,64,relief?0:1,length,1)
    batch.quad(a.crest,b.crest,b.bank,a.bank,bank,up,63,2)
    if(b.crest[0]===bugaksanWallMaterialBreak) {
      const joint=(p:Vertex,x:number,depth:number):Vertex=>[p[0]+x,p[1],p[2]-depth]
      batch.quad(joint(b.toe,-.12,.052),joint(b.toe,.14,.037),joint(b.crest,.08,.052),joint(b.crest,-.23,.19),
        oxide,wallNormal,64,0,.27,1)
      batch.quad(joint(b.toe,-.12,.052),joint(b.crest,-.23,.19),joint(b.crest,-.30,0),joint(b.toe,-.27,0),
        rock,[-.94,.12,-.28],64,0,.14,1)
    }
    const railLength=Math.hypot(b.crest[0]-a.crest[0],b.crest[2]-a.crest[2])
    if(a.crest[0]>=bugaksanWallMaterialBreak) {
      for(const level of [.13,1.02]) tube(batch,move(a.crest,level,.085),move(b.crest,level,.085),.025,darkRail,.025,6)
      for(let j=0;j<railLength;j+=.137) {
        const t=j/railLength
        const p:Vertex=[a.crest[0]+(b.crest[0]-a.crest[0])*t,a.crest[1]+(b.crest[1]-a.crest[1])*t,
          a.crest[2]+(b.crest[2]-a.crest[2])*t+.085]
        tube(batch,p,move(p,1.032),j===0?.047:.013,darkRail,j===0?.047:.013,5)
        if(p[0]<-194 || p[0]>-191.4 && p[0]<-184.3) {
          const length=.27+.69*Math.abs(Math.sin(p[0]*9.2))
          const top=move(p,1.07,-.089)
          const bottom=move(p,1.05-length,-.128)
          tube(batch,top,bottom,.019,deepVine,.010,5)
          for(let h=.07;h<length;h+=.069) {
            const side=Math.sin(h*185+p[0]*5.7)*.054
            const leaf=move(p,1.07-h,-.154)
            const tip:Vertex=[leaf[0]+side,leaf[1]-.044,leaf[2]-.038]
            batch.tri(leaf,[leaf[0]-.035,leaf[1]-.016,leaf[2]],tip,vine,outward,56)
            batch.tri(leaf,tip,[leaf[0]+.034,leaf[1]-.030,leaf[2]],deepVine,outward,56)
          }
        }
      }
    }
    for(const [j,{x,width,height}] of bugaksanWallNotices.entries()) {
      if(x<a.foot[0] || x>=b.foot[0]) continue
      const wall=new Wall(batch,a.foot,b.foot,outward,2)
      const along=(x-a.foot[0])/dx
      const t=along/length
      const bottom=a.foot[1]+(b.foot[1]-a.foot[1])*t
      const cap=a.cap[1]+(b.cap[1]-a.cap[1])*t
      wall.signFace(anamSign(noticeKeys[j],storefrontCount),width,height,along,cap-bottom-.31,.018)
    }
    if(i===1 || i===sections.length-1) {
      const end=i===1?a:b
      const d=i===1?-1:1
      batch.quad(end.foot,end.toe,end.crest,end.bank,rock,[dx*d,0,dz*d],63,2)
    }
    // Thin gutter follows the road side of the lower wall.
    const gutter=(p:Vertex,d:number):Vertex=>[p[0],geo.meshHeight(p[0],p[2]-d)+.184,p[2]-d]
    batch.quad(gutter(a.foot,.014),gutter(b.foot,.014),gutter(b.foot,.21),gutter(a.foot,.21),drain,up,63,2)
    // Replace the mottled terrain strip between the mapped road ribbon and the wall.
    const span=b.foot[0]-a.foot[0]
    const pavePoint=(t:number,d:number):Vertex=>{
      const x=a.foot[0]+span*t,z=a.foot[2]+(b.foot[2]-a.foot[2])*t-d
      return [x,geo.meshHeight(x,z)+.175,z]
    }
    for(let t=0;t<1;t+=.09) {
      const next=Math.min(1,t+.09)
      batch.quad(pavePoint(t,.006),pavePoint(next,.006),pavePoint(next,4.65),pavePoint(t,4.65),asphalt,up,4)
    }
  }

  // The rocky end of the wall is screened by deciduous trees from the street.
  for(const [i,[x,z,height,width]] of [[-209.7,-203.35,6.7,1.91],[-204.8,-201.4,7.9,2.36],
    [-199.38,-201.10,7.1,2.2],[-192.14,-202.16,5.9,1.73],[-215.47,-212.62,6.24,1.77]].entries()) {
    const y=Math.max(geo.meshHeight(x,z),36.18-(i===4?4.7:0))
    tube(batch,[x,y,z],[x+.19,y+height*.79,z+.23],.155,bark,.068,8)
    for(let j=0;j<5;j++) {
      const angle=i*1.89+j*2.39
      const elevation=y+height*(.63+j*.065)
      const crown:Vertex=[x+Math.cos(angle)*width*.69,elevation,z+Math.sin(angle)*width*.69]
      tube(batch,[x+.11,elevation-height*.31,z+.12],crown,.073,bark,.029,7)
      drawClippedCrown(batch,crown,width*.73,height*.186,i*5+j)
    }
  }

  const grateX=-209.21,grateZ=-208.66
  const grate=(u:number,v:number,lift:number):Vertex=>{
    const gx=grateX+u,gz=grateZ+.16*u+v
    return [gx,geo.meshHeight(gx,gz)+lift,gz]
  }
  const grateStrip=(u:number,v:number,w:number,d:number,lift:number,color:Color)=>
    batch.quad(grate(u,v,lift),grate(u+w,v,lift),grate(u+w,v+d,lift),grate(u,v+d,lift),color,up,6)
  grateStrip(-.24,-.142,.48,.284,.183,black)
  for(let u=-.235;u<.24;u+=.034) grateStrip(u,-.142,.013,.284,.188,drain)
  grateStrip(-.24,-.142,.48,.022,.189,drain)
  grateStrip(-.24,.121,.48,.021,.189,drain)

  const [x,z]=bugaksanWallHydrant
  const y=geo.meshHeight(x,z)
  const at=(h:number,dx=0,dz=0):Vertex=>[x+dx,y+h,z+dz]
  tube(batch,at(.016),at(.086),.137,hydrant,.121)
  tube(batch,at(.06),at(.59),.098,hydrant,.100)
  tube(batch,at(.54),at(.64),.115,hydrant,.061)
  tube(batch,at(.63),at(.68),.025,steel,.020,6)
  for(const direction of [-1,1]) {
    tube(batch,at(.419,.081*direction),at(.419,.171*direction),.056,hydrant,.056,8)
    tube(batch,at(.419,.159*direction),at(.419,.184*direction),.065,steel,.054,8)
  }
  tube(batch,at(.404,0,-.082),at(.404,0,-.162),.057,hydrant,.064,8)

  const [px,pz]=bugaksanWallPole
  const py=geo.meshHeight(px,pz)
  const pole=(h:number):Vertex=>[px+.012*h,py+h,pz-.009*h]
  tube(batch,pole(0),pole(9.7),.144,concrete,.089)
  tube(batch,pole(.16),pole(1.72),.149,black,.144)
  const enclosure=new Wall(batch,[px-.159,py+2.02,pz-.108],[px+.163,py+2.02,pz-.108],[0,0,-1],.39)
  enclosure.fixture(0,.322,0,.39,-.014,.079,gateMetal)
  enclosure.fixture(.225,.251,.116,.267,.078,.020,drain)
  for(let strip=0;strip<5;strip++) {
    const low=.23+strip*.29
    batch.quad([px-.135,py+low+.18,pz-.083],[px+.138,py+low,pz-.080],
      [px+.141,py+low+.107,pz-.084],[px-.134,py+low+.284,pz-.085],hazard,[0,0,-1],6)
  }
}
