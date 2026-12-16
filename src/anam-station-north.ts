import {MeshStandardMaterial,Shape,ShapeGeometry,Mesh,DoubleSide} from 'three'
import type {Material} from 'three'
import type {RowKit} from './ku-anam138'
import {daehak,sehan,sehanSigns,sowon,tiger,stepHeight,type NorthUnit} from './anam-station-north-layout'

type Band=[label:string,background:string,ink:string]
const bands=new Map<NorthUnit,Band[]>([
  [sehan,[
    ['KFC','#a41d26','#fff9ef'],['SHABU DAN    1인샤브전문점','#e2d9cb','#493730'],
    ['닥터민치과의원     925-2879','#192748','#ffe490'],['THE STUDY     4F','#a3998f','#fff'],
    ['THE STUDY     5F','#473a40','#fff'],['','#c6b9ad','#483c36']]],
  [tiger,[
    ['The Coffee Bean','#53372c','#fff4ea'],['The C       더 씨     928-1259','#211c24','#fc675f'],
    ['한 정 식    母 心    Korean Restaurant','#48849f','#fff9e9'],['카 툰 앤 북 카 페    놀 숲','#191617','#ffe5a1'],
    ['P E O P L E    휘트니스피플우먼','#ac587c','#fff'],['위드치과의원','#413238','#ffe7a9']]],
  [daehak,[['대   학   약   국','#262770','#fff'],['에이치앤비 의원','#282765','#fff'],
    ['에이치앤비 의원     02-923-5905','#24235a','#fff'],['','#aa9d91','#fff']]],
  [sowon,[['소 원 약 국','#fff3ed','#c91624'],['','#e8e6e3','#333'],['','#e8e6e3','#333'],['','#e8e6e3','#333']]],
])

export function drawNorth(k:RowKit,unit:NorthUnit){
  const {box,f,paint,dark,slate,grey,ivory,silver,red,wood,lamp,surface,lettering,round,gradient,random}=k
  const {base:y,span:w,depth:l,edge,door,obstacles,shop}=unit
  const rows=bands.get(unit)!
  const cafe=unit===tiger,chicken=unit===sehan,rx=!cafe&&!chicken
  const stone=paint(cafe?'#ad776b':unit===sowon?'#eae6df':'#c4b7a8')
  const glass=new MeshStandardMaterial({color:0x3e525d,roughness:.14,metalness:.62,opacity:.48,transparent:true,depthWrite:false})
  const tint=new MeshStandardMaterial({color:cafe?0x426976:unit===daehak?0x355856:0x343f49,roughness:.18,metalness:.64})
  k.resources.push(glass,tint)
  const trim=unit===sowon?red:cafe?wood:chicken?dark:silver
  const top=unit.building[0],a=shop.plan.left-.12,b=shop.plan.right+.12
  k.g.name=shop.name
  // Keep the chamfer and the glazed stair drum outside the rectangular dining space.
  box(stone,w/2,(l+unit.corner)/2,y+top/2+1.8,w,l-unit.corner,top-3.6)
  box(stone,(a+b)/2,unit.corner/2+.18,y+top/2+1.8,b-a,unit.corner+.3,top-3.6)
  box(slate,w*.53,l*.65,y+top+.98,w*.53,l*.42,1.96)
  for(let i=0;i<4;i++){
    box(silver,w*.28+i*.97,l*.29,y+top+.41,.86,.68,.82)
    for(let j=0;j<5;j++)box(slate,w*.28+i*.97,l*.29-.345,y+top+.2+j*.1,.7,.022,.042)
  }
  box(stone,shop.az>0?.09:w-.09,l/2,y+1.36,.18,l,4.5)
  box(ivory,w/2,l-.09,y+1.36,w,.18,4.5)
  const floor=new Shape()
  floor.moveTo(edge[0].u,edge[0].d)
  for(const p of edge.slice(1))floor.lineTo(p.u,p.d)
  floor.lineTo(shop.az>0?0:w,l)
  floor.closePath()
  const slab=new ShapeGeometry(floor)
  const tile=paint(rx?'#dedcd1':cafe?'#916e50':'#696463')
  tile.side=DoubleSide
  k.resources.push(slab)
  for(const h of [0,2.79,top]){
    const mesh=new Mesh(slab,tile)
    mesh.rotation.x=-Math.PI/2
    mesh.position.y=y+h
    k.g.add(mesh)
  }
  for(let j=1;j<l;j++)box(slate,(a+b)/2,j,y+.003,b-a,.011,.006)
  for(let j=a+.9;j<b;j+=.9)box(slate,j,l/2,y+.003,.011,l,.006)

  for(let j=0;j<4;j++){
    const level=y-stepHeight(shop)*j
    box(grey,door,-.225-j*.45,level-.5,3.04,.45,1)
    box(silver,door,-.434-j*.45,level+.004,3.04,.032,.012)
  }
  for(let i=1;i<edge.length;i++){
    const p=edge[i-1],q=edge[i],du=q.u-p.u,dd=q.d-p.d
    const length=Math.hypot(du,dd),angle=Math.atan2(dd,du),front=dd===0,curve=dd!==0&&du!==0
    const at=(u:number,d:number)=>[p.u+(u*du-d*dd)/length,p.d+(u*dd+d*du)/length]
    function bar(m:Material,u:number,d:number,h:number,width:number,depth:number,height:number){
      const [x,z]=at(u,d)
      f.box(m,x,y+h,-z,width,height,depth,angle)
    }
    function panel(u:number,h:number,width:number,height:number,[label,bg,ink]:Band,inset=-.24){
      const [x,z]=at(u,inset)
      surface(x,z,y+h,width,height,c=>{
        gradient(c,width,height,bg,bg)
        c.fillStyle='#0003';c.fillRect(0,height*.9,width,height*.1)
        if(cafe&&label==='The Coffee Bean')for(let j=0;j<width;j+=.15){
          c.fillStyle='#ae8161';c.fillRect(j,0,.086,height)
          c.fillStyle='#d3a484';c.fillRect(j,0,.012,height)
        }
        if(chicken&&h<4)for(let j=0;j<height;j+=.15)c.fillRect(0,j,width,.015)
        lettering(c,label,width/2,height*.51,height*.72,width*(label==='더 씨'?.79:.93),ink,cafe&&h<8||chicken&&h<4)
      },1,1,104).rotation.y=angle
    }
    const mid=length/2
    bar(stone,mid,.11,-.55,length,.22,1.06)
    if(front){
      const opening=door-p.u
      for(const [lo,hi] of [[0,opening-.87],[opening+.87,length]]){
        bar(glass,(lo+hi)/2,.02,1.4,hi-lo,.045,2.8)
        for(let j=lo;j<hi;j+=1.44)bar(trim,j,0,1.4,.075,.14,2.8)
      }
      for(const sign of [-1,1]){
        const u=opening+sign*.87
        bar(trim,u,0,1.4,.08,.14,2.8)
        bar(glass,u,.42,1.28,.045,.84,2.56)
        bar(silver,u,.84,1.28,.048,.04,2.56)
        bar(silver,u-sign*.06,.74,1.1,.034,.04,.63)
      }
      for(const [lo,hi] of [[0,opening-.87],[opening+.87,length]]){
        bar(trim,(lo+hi)/2,-.045,.12,hi-lo,.12,.24)
        bar(trim,(lo+hi)/2,-.044,2.53,hi-lo,.09,.075)
        bar(rx?red:silver,(lo+hi)/2,-.043,1.25,hi-lo,.03,.047)
      }
      bar(trim,opening,0,2.68,1.74,.16,.26)
      panel(opening,2.67,1.44,.19,[shop.name,'#262426','#fff'],-.09)
      panel(length-.91,1.53,1.39,1.93,rx?['약','#fff3ea','#d21931']:chicken?['KFC   BIG 10','#571317','#ffdf92']:['PC   B1','#e2d9d7','#ae2234'],-.094)
    }else{
      bar(glass,mid,.06,1.4,length,.1,2.8)
      bar(trim,mid,0,.12,length,.14,.24)
      bar(trim,mid,0,2.54,length,.13,.08)
      if(!curve&&chicken){
        bar(stone,(length-4)/2,.03,1.4,length-4,.24,2.8)
        bar(dark,length-6,-.105,1.34,3.85,.09,2.68)
        panel(length-6,2.53,3.86,.46,['SHABU DAN    2F','#312728','#fff'])
        panel(length-2,1.42,1.57,2.35,['OPEN','#f5eee3','#ac1b2b'])
      }
      for(let j=0;j<length;j+=1.27)bar(trim,j,0,1.4,.067,.12,2.8)
    }
    for(let n=0;n<rows.length;n++){
      const base=n===0?0:4+(n-1)*3.45
      const h=n===0?3.4:base+2.94
      if(n){
        const solid=unit===sowon||chicken&&!front
        bar(solid?stone:tint,mid,-.035,base+1.22,length+.01,.095,2.48)
        if(solid){
          for(let j=1.6;j<length-1;j+=4){
            bar(tint,j,-.088,base+1.12,1.87,.05,1.24)
            for(const s of [-.92,0,.92])bar(silver,j+s,-.13,base+1.12,.044,.058,1.27)
            bar(silver,j,-.14,base+.48,1.98,.12,.065)
          }
        }else{
          for(let j=0;j<length;j+=1.37){
            bar(cafe?dark:silver,j,-.102,base+1.22,.045,.048,2.48)
            if(j+.55<length&&random()>.65)for(let s=0;s<20;s++)bar(slate,j+.28,-.088,base+.12+s*.116,.48,.013,.058)
          }
          bar(dark,mid,-.11,base+.12,length,.07,.09)
        }
      }
      const signHeight=n?1.02:1.2
      bar(curve&&cafe?tint:stone,mid,-.07,h,length+.025,.24,signHeight)
      bar(silver,mid,-.175,h+signHeight/2-.03,length+.07,.12,.06)
      if(!rows[n][0]||curve&&cafe)continue
      if(chicken&&!front){
        panel(length-2.84,h,5.25,signHeight,rows[n])
      }else if(cafe&&front&&!n){
        // Separate basement wayfinding boards interrupt the timber fascia
        // just before the glazed stair drum. Neither is a street-level door.
        panel(mid-2.72,h,length-5.44,signHeight,rows[n])
        surface(length-3.71,-.272,y+h,3.46,signHeight,c=>{
          gradient(c,3.46,signHeight,'#f4edec','#d7d2d6')
          lettering(c,'피피엘',.73,.4,.31,1.21,'#a82033')
          lettering(c,'PC',2.39,.41,.76,1.65,'#9b1f32')
          lettering(c,'PC PLATFORM LINE   B1',1.73,.95,.23,3.24,'#4a3743')
        })
        surface(length-.99,-.273,y+h,1.98,signHeight,c=>{
          gradient(c,1.98,signHeight,'#24252b','#131419')
          c.beginPath();c.ellipse(.99,.55,.84,.27,0,0,2*Math.PI)
          c.fillStyle='#275368';c.fill();c.strokeStyle='#ddddce';c.lineWidth=.025;c.stroke()
          lettering(c,'FORCE GYM',.99,.55,.235,1.46,'#f7f2ec')
          lettering(c,'B2',.22,1,.16,.34,'#e6cf8c')
        })
      }else panel(mid,h,length,signHeight,curve&&!n?['약 국',rows[n][1],'#fff']:rows[n])
    }
    if(!curve){
      for(const u of [.14,length-.14])bar(stone,u,-.12,top/2+.12,.27,.2,top-.24)
      if(cafe){
        for(let j=.08;j<(front?length-5.44:length);j+=.15)bar(wood,j,-.207,3.4,.06,.064,1.18)
      }
    }
    if(unit===daehak&&!front&&!curve){
      for(let j=0;j<3;j++)bar(grey,mid,-.18-.34*j,-.49-.14*j,length,.35,.86)
      bar(red,length-1.65,-.06,1.45,1.29,.22,2.73)
      panel(length-1.65,1.48,1.27,1.34,['약','#d41d23','#fff'])
    }
    if(unit===sowon){
      bar(red,mid,-.36,2.75,length,.86,.1)
      bar(red,mid,-.77,2.63,length,.06,.24)
      bar(red,mid,-.14,4.02,length,.38,.17)
    }
    if(cafe&&front){
      const guides:Band[]=[
        ['예약 문의','#1c1924','#f45b50'],['예약·포장','#34465a','#f0f3f5'],
        ['NOLSOOP','#e7c553','#37251e'],['PEOPLE','#bb5d83','#fff'],
      ]
      for(const [i,guide] of guides.entries()){
        const h=6.86+i*3.45
        bar(dark,length-1.16,-.32,h,2.28,.25,1.21)
        panel(length-1.16,h,2.13,1.02,guide,-.46)
      }
      for(let j=0;j<4;j++){
        const u=length-7+j*.76
        bar(dark,u,-.19,5.17,.017,.017,2.4)
        for(let h=4.38;h<6.32;h+=.52){
          round(red,u,-.2,y+h,.187,.32)
          round(k.gold,u,-.2,y+h-.18,.065,.06)
        }
      }
      panel(length-8.76,5.19,2.56,2.25,['더 씨','#99282a','#fff'])
    }
  }
  if(chicken){
    for(const u of sehanSigns){
      const d=-.54
      box(dark,u,d,y+.87,1.04,.13,1.65)
      surface(u,d-.075,y+.88,.96,1.53,c=>{
        gradient(c,.96,1.53,'#b91d22','#38130b')
        lettering(c,'KFC',.48,.2,.24,.78,'#fff',true)
        for(let i=0;i<75;i++){
          c.fillStyle=['#efa94c','#d48731','#af511d'][i%3]
          c.beginPath();c.arc(.23+random()*.5,.53+random()*.42,.043+random()*.081,0,Math.PI*2);c.fill()
        }
        lettering(c,'CHICKEN',.48,1.29,.16,.77,'#fff')
      })
    }
  }
  // Counter, POS terminals, backlit menu or prescription shelving.
  const width=b-a,center=(a+b)/2
  box(cafe?wood:ivory,center,l-1.7,y+.52,width-.32,.8,1.04)
  box(dark,center,l-1.7,y+1.05,width-.25,.84,.06)
  for(const u of [door-1,door+1]){
    box(slate,u,l-1.7,y+1.24,.16,.18,.36)
    box(dark,u,l-1.77,y+1.46,.5,.09,.34)
  }
  surface(center,l-.22,y+1.93,width-.54,1.24,c=>{
    const count=rx?18:5,size=(width-.54)/count
    for(let j=0;j<count;j++){
      const x=size*j
      c.fillStyle=chicken?'#9a1a1d':cafe?'#372723':'#e6e4dd'
      c.fillRect(x,0,size-.025,1.24)
      if(rx){
        for(let i=0;i<6;i++){
          c.fillStyle=['#95ada9','#c98483','#6a88a5'][Math.floor(random()*3)]
          c.fillRect(x,.2*i,size-.03,.055)
        }
      }else{
        lettering(c,chicken?['CHICKEN','BURGERS','BOX','SIDES','DRINKS'][j]:['ESPRESSO','LATTE','TEA','ICE BLENDED','BAKERY'][j],x+size/2,.22,.16,size*.92,'#ffecce')
        for(let i=0;i<5;i++){
          c.fillStyle='#f3e4d6'
          c.fillRect(x+.14,.45+i*.14,size*(.3+random()*.36),.022)
          c.fillRect(x+size-.36,.45+i*.14,.21,.022)
        }
      }
    }
  })
  for(const {left,right,near,far} of obstacles.slice(1)){
    const u=(left+right)/2,d=(near+far)/2
    if(rx){
      for(let i=0;i<5;i++){
        box(ivory,u,d,y+.27+i*.34,.87,far-near,.05)
        for(let j=near+.19;j<far;j+=.34)box([red,tint,ivory][Math.floor(random()*3)],u,j,y+.41+i*.34,.71,.28,.22)
      }
    }else{
      box(dark,u,d,y+.36,.085,.085,.72)
      box(wood,u,d,y+.75,.94,.76,.065)
      for(const s of [-1,1]){
        box(chicken?red:slate,u,d+.66*s,y+.235,.65,.47,.47)
        box(wood,u,d+.86*s,y+.68,.65,.07,.43)
      }
    }
  }
  for(let u=a+1.5;u<b;u+=2.5)for(let d=1.38;d<l;d+=2.4){
    box(lamp,u,d,y+2.75,rx?1.15:.22,.21,.05)
  }
}
