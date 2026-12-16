import {type Group,IcosahedronGeometry,InstancedMesh,Object3D,Color} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {width,depth,base as y,door,point85,row85,shop85,tables,lampU} from './chamsari-85-layout'

function shell(k:RowKit,left:RowKit,right:RowKit){
  const {box,dark,slate,silver}=k
  box(slate,width/2,depth/2,y+5.63,width,depth,5.02)
  box(dark,width/2,depth/2,y+8.14,width+.11,depth+.13,.092)
  for(const [kit,w] of [[k,width],[left,depth],[right,depth]] as const){
    for(let j=0;j<=w;j+=.473){
      kit.box(dark,j,-.021,y+5.61,.048,.061,4.99)
      kit.box(kit.grey,j-.019,-.052,y+5.61,.011,.01,4.99)
    }
    kit.box(dark,w/2,-.087,y+7.13,w+.1,.091,.099)
    kit.box(slate,w/2,-.127,y+7.193,w+.1,.047,.044)
    if(kit!==k){
      const u=kit===left?w-1.06:1.06
      kit.box(dark,u,-.097,y+5.53,1.42,.126,1.56)
      kit.surface(u,-.167,y+5.53,1.41,1.55,c=>logo(kit,c,1.41,1.55,'#303234'))
    }
  }
  for(const [u,w,h] of [[1.72,1.12,.938],[4.99,2.683,1.56]]){
    box(dark,u,-.085,y+5.481,w+.1,.074,h+.15)
    box(silver,u,-.139,y+5.481,w,.042,h)
    k.surface(u,-.165,y+5.481,w-.064,h-.063,c=>{
      k.gradient(c,w,h,'#122328','#637373')
      c.fillStyle='#0a1115aa';c.fillRect(0,0,w*.27,h)
      if(w>2)for(let j=.08;j<h;j+=.032){
        c.fillStyle='#d1d9d245';c.fillRect(w*.27,j,w*.464,.014)
      }
    })
    if(w>2)for(const sign of [-1,1])box(silver,u+sign*.623,-.181,y+5.48,.041,.048,h)
    else box(dark,u,-.264,y+5.871,w,.37,.058)
    box(k.grey,u,-.189,y+5.48-h/2,w+.128,.196,.053)
  }
}
function logo(k:RowKit,c:CanvasRenderingContext2D,w:number,h:number,bg:string){
  k.gradient(c,w,h,bg,bg)
  for(const [i,s] of [...'안암꼬치'].entries())
    k.lettering(c,s,(.258+i%2*.484)*w,(i<2?.258:.74)*h,.443*h,.459*w,'#fff5e9')
}
function storefront(k:RowKit){
  const {box,dark,slate,silver,lettering:text}=k
  const red=k.paint('#d52625'),oak=k.paint('#714330')
  box(slate,.82,.19,y+1.56,1.64,.34,3.12)
  box(dark,.71,-.009,y+1.193,.995,.04,2.385)
  for(let i=0;i<7;i++)for(let j=0;j<6;j++)for(const side of [-1,1])
    box(silver,.315+i*.131,-.05+side*.011,y+.203+j*.396,.022,.025,.426,side*.32)
  box(slate,.013,depth/2,y+1.56,.053,depth,3.12)
  box(slate,width-.013,depth/2,y+1.56,.053,depth,3.12)
  box(dark,3.092,.081,y+1.23,2.94,.177,2.46)
  box(slate,6.31,.081,y+1.23,1.471,.177,2.46)
  for(let i=0;i<19;i++)box(i%3?oak:k.wood,1.714+i*.119,-.026,y+1.357,.114,.079,2.057)
  for(let i=0;i<4;i++)for(let j=0;j<11;j++)
    box((i+j)%3?oak:k.red,1.766+j*.251+(i%2)*.108,-.089,y+.052+i*.102,.245,.185,.095)
  box(dark,2.941,-.085,y+1.762,1.912,.09,1.249)
  k.surface(2.941,-.137,y+1.762,1.84,1.17,c=>{
    k.gradient(c,1.84,1.17,'#e6ded4','#cfc8bf')
    text(c,'안암꼬치는',.389,.246,.09,.644,'#372d27')
    text(c,'1983년 안암골에 자리 잡아 지금까지',.863,.427,.075,1.536,'#372d27')
    text(c,'고려대학교 앞에서 추억을 쌓아 왔습니다.',.906,.562,.075,1.57,'#372d27')
    text(c,'안암꼬치 고대안암본점',1.174,.929,.069,1.079,'#372d27')
  })
  for(const [u,s] of [[4.242,'안암골의 명물'],[5.936,'민족고대']] as const){
    box(dark,u,-.048,y+1.284,.523,.098,2.174)
    k.surface(u,-.104,y+1.284,.441,1.911,c=>{
      k.gradient(c,.441,1.911,u>5?'#c6bdb0':'#252425','#625950')
      for(const [i,t] of [...s].entries()){
        const v=.056+(i+.5)*1.82/s.length
        text(c,t,.219,v,.317,.384,'#eee2cc')
        text(c,t,.219,v,.28,.346,'#a11d1c')
      }
    })
  }
  // Door leaf swung in on its right hinge.
  for(const u of [door-.536,door+.536])box(red,u,.074,y+1.198,.062,.191,2.396)
  box(red,door,.074,y+2.389,1.12,.194,.076)
  for(const d of [.217,.726,1.185])box(red,door+.48,d,y+1.169,.084,.067,2.338)
  box(k.glass,door+.48,.701,y+1.312,.028,.939,1.734)
  for(let i=0;i<=5;i++)box(red,door+.48,.7,y+.454+i*.349,.076,1,.042)
  box(red,door+.48,.701,y+.235,.084,1,.47)
  box(red,door+.48,.701,y+2.268,.084,1,.156)
  box(silver,door+.4,1.099,y+1.113,.043,.038,.494)
  box(dark,width/2,.086,y+2.796,width,.211,.756)
  box(silver,width/2,-.134,y+2.812,width,.34,.491)
  for(const h of [2.555,2.684,2.989,3.076])box(slate,width/2,-.317,y+h,width,.043,.028)
  for(const [u,w,t] of [[2.274,1.534,'고대안암본점'],[5.876,1.697,'SINCE 1983']] as const){
    box(dark,u,-.351,y+2.813,w,.089,.359)
    k.surface(u,-.402,y+2.813,w,.352,c=>text(c,t,w/2,.178,.221,w-.089,'#dfcaa2'))
    for(const v of [u-.6,u+.6])box(k.lamp,v,-.341,y+2.52,.059,.08,.042)
  }
  box(red,4.012,-.397,y+3.018,.915,.221,.947)
  k.surface(4.012,-.513,y+3.018,.908,.939,c=>logo(k,c,.908,.939,'#eb4041'))
  k.surface(1.471,-.081,y+2.254,.394,.322,c=>{
    k.gradient(c,.394,.322,'#252843','#141431')
    text(c,'안암로',.197,.074,.054,.26,'white')
    text(c,'85',.197,.206,.146,.28,'white')
  })
}
function hall(k:RowKit){
  const {box,dark,wood,ivory}=k
  const oak=k.paint('#623e2c'),walnut=k.paint('#3f261c')
  box(oak,width/2,depth/2,y-.146,width,depth,.292)
  for(const u of [.078,1.661,width-.078])box(walnut,u,depth/2,y+1.56,.156,depth,3.12)
  for(const d of [10.48,depth-.08])box(walnut,width/2,d,y+1.56,width,.16,3.12)
  box(oak,4.33,5.27,y+2.943,5.22,10.54,.374)
  for(let j=0;j<64;j++){
    box(oak,1.756,.092+j*.163,y+1.36,.037,.153,2.72)

  }
  box(walnut,6.34,5.93,y+.49,1.133,8.94,.98)
  box(wood,6.34,5.93,y+1.012,1.175,8.94,.066)
  for(let j=0;j<24;j++)box(j%4?oak:walnut,1.854+j*.213,5.22,y-.014,.211,10.44,.032)
  for(const v of tables){
    box(oak,6.788,v,y+1.764,.198,2.114,1.34)
    for(const h of [1.37,1.83,2.29])box(wood,6.64,v,y+h,.474,2.114,.058)
    for(let j=0;j<11;j++){
      const d=v-.858+j*.172
      for(const h of [1.4,1.86]){
        const m=j%3===0?k.green:j%3===1?k.gold:walnut
        box(m,6.579,d,y+h+.116,.117,.118,.232)
        box(m,6.579,d,y+h+.271,.052,.052,.083)
        box(ivory,6.517,d,y+h+.121,.011,.092,.105)
      }
    }
    box(wood,2.86,v,y+.733,1.73,.827,.087)
    for(const sign of [-1,1]){
      box(walnut,2.852,v+sign*.766,y+.222,2.013,.464,.444)
      box(oak,2.852,v+sign*.962,y+.65,2.013,.092,.504)
      box(dark,2.86+sign*.58,v,y+.344,.09,.56,.689)
      k.round(ivory,2.86+sign*.539,v,y+.796,.122,.037)
    }
    k.round(dark,2.86,v,y+.796,.252,.033)
    for(let i=0;i<6;i++)box(k.silver,2.66+i*.08,v,y+.818,.023,.319,.01)
    for(const u of [2.84,6.123]){
      k.round(dark,u,v,y+2.463,.014,.61)
      k.round(k.gold,u,v,y+2.148,.189,.113)
      k.round(k.lamp,u,v,y+2.066,.126,.058)
    }
    box(dark,1.797,v,y+1.739,.083,1.267,.806)
    box(ivory,1.844,v,y+1.739,.018,1.17,.713)
    for(let j=0;j<5;j++)box(walnut,1.857,v-.401+j*.193,y+1.74,.01,.055,.463)
    for(let j=0;j<7;j++)k.round(j%2?k.green:ivory,6.586,v-.52+j*.169,y+1.2,.055,.31)
  }
}
function verge(k:RowKit){
  const {box,grey,silver,random}=k
  for(let i=0;i<8;i++)k.round(grey,-4.84+i*1.693,-3.204,y+.486,.049,1.057)
  for(let i=0;i<4;i++)box(grey,1.085,-3.204,y+.192+i*.25,11.86,.046,.047)
  const shrubs=new InstancedMesh(new IcosahedronGeometry(1),k.paint('#ffffff'),111*7)
  const sprig=new Object3D(),tint=new Color()
  let count=0
  for(let j=0;j<111;j++){
    const u=-4.81+j*.106
    if(Math.abs(u-3.04)<.47||Math.abs(u-lampU)<.23)continue
    for(let n=0;n<7;n++){
      const top=n>0
      sprig.position.set(u,y+(top?.45+random()*.182:.274),top?2.624+random()*.438:2.851)
      sprig.scale.setScalar(top?.071+random()*.093:.327)
      sprig.rotation.set(random(),random(),random())
      sprig.updateMatrix()
      shrubs.setMatrixAt(count,sprig.matrix)
      shrubs.setColorAt(count++,tint.setHSL(.206+random()*.062,.39,top?.091+random()*.164:.054))
    }
  }
  shrubs.count=count
  k.g.add(shrubs);k.resources.push(shrubs.geometry,shrubs)
  k.surface(lampU,-2.983,y+2.477,.221,.25,c=>{
    k.gradient(c,.221,.25,'#ddd9cb','#bcb8ae')
    k.lettering(c,'26',.11,.124,.137,.212,'#272629')
  })
  box(k.wall,7.08,-.46,y+.46,.918,.891,.92)
  box(silver,7.08,-.46,y+.945,.946,.925,.053)
  for(let j=0;j<9;j++)box(grey,7.211,-.909,y+.65+j*.023,.342,.015,.01)
  box(k.gold,6.793,-.963,y+.754,.397,.092,1.508)
  k.surface(6.793,-1.014,y+.754,.39,1.5,c=>{
    k.gradient(c,.39,1.5,'#eed048','#b9922b')
    for(const [i,t] of [...'대영자동차'].entries())k.lettering(c,t,.195,.186+i*.286,.268,.35,'#b8261e')
  })
}
export function add85(world:Group){
  const k=createRowKit(world,row85)
  const {ax,az}=row85
  const side=(u:number,d:number,s:number)=>{
    const [x,z]=point85(u,d)
    return createRowKit(world,{x,z,ax:s*az,az:-s*ax,width:1})
  }
  const l=side(0,depth,-1),r=side(width,0,1)
  shell(k,l,r);storefront(k);hall(k);verge(k)
  const kits=[k,l,r]
  for(const m of kits){m.g.name=shop85.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
