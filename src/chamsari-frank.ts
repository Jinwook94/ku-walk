import {Color,IcosahedronGeometry,InstancedMesh,Object3D,type Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {frankRow,shop37,point37,width,depth,core,mid,poster,burger as y,lobby,chicken,frog,
  start,run,end,count,door,step37,bar37,burgerSeats,chickenSeats,songRooms} from './chamsari-frank-layout'
import {frankFront} from './chamsari-frank-front'

function levels(k:RowKit){
  const {box,slate,dark,silver,grey,wall,ivory,lamp}=k
  const top=chicken+3.287
  box(slate,width/2,depth/2,frog-.102,width,depth,.204)
  box(grey,core/2,depth/2,y-.127,core,depth,.254)
  box(grey,core/2,depth/2,chicken-.112,core,depth,.224)
  box(ivory,width/2,depth/2,top-.093,width,depth,.186)
  box(wall,.078,depth/2,(top+frog)/2,.156,depth,top-frog)
  box(wall,width/2,depth-.079,(top+frog)/2,width,.158,top-frog)
  box(wall,width-.078,depth/2,(top+frog)/2,.156,depth,top-frog)
  k.underFloor(slate,core/2,.08,core,.16,frog,y,.254)
  box(slate,(core+width)/2,.08,(lobby+frog)/2,width-core,.16,lobby-frog)
  box(wall,core,(end+.202)/2,(top+frog)/2,.156,end+.202,top-frog)
  box(wall,core,(end+.202+depth)/2,y+.04,.156,depth-end-.202,3.42)
  box(wall,mid,(1.241+end+.171)/2,(top+frog)/2,.122,end+.171-1.241,top-frog)
  box(grey,(core+width)/2,start/2,lobby-.111,width-core,start,.222)
  box(grey,(core+width)/2,(end+depth)/2,chicken-.105,width-core,depth-end,.21)
  for(const [a,b] of [[core,6.759],[8.872,width]])box(slate,(a+b)/2,.079,lobby+1.443,b-a,.158,2.886)
  for(const up of [true,false]){
    const u=up?(core+mid)/2:(mid+width)/2,rail=u+(up?.548:-.548)
    const rise=step37(8,up)-lobby
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=step37(d,up)
      box(i%2?k.tile:slate,u,d,b-.121,1.369,run,.242)
      box(silver,u,d-run/2+.017,b-.011,1.36,.033,.022)
      if(i%3===0)box(silver,rail,d,b+.435,.036,.038,.871)
      if(i%4===1)box(lamp,u+(up?-.611:.611),d,b+.24,.027,.116,.037)
      if(up&&i%5===0)k.surface(u,d-run/2-.004,b-.087,1.012,.141,c=>{
        k.gradient(c,1.012,.141,'#efe5d3','#c8baaa')
        k.lettering(c,'안암아줌마치킨  2F',.506,.074,.082,.973,'#6b3526')
      })
    }
    k.f.box(silver,rail,lobby+rise/2+.88,-start-count*run/2,Math.hypot(rise,count*run),.053,.055,Math.PI/2,Math.atan2(rise,count*run))
  }
  box(wall,(width+poster)/2,.57,lobby+1.621,poster-width,1.14,3.242)
  box(ivory,(width+poster)/2,.354,lobby+3.266,poster-width+.075,1.604,.083)
  box(slate,core/2,-.36,y-.201,core,.724,.298)
  box(grey,(core+width)/2,-.283,lobby-.153,width-core,.566,.228)
  box(dark,door,-.468,y-.04,1.367,.796,.031)
  box(k.green,core/2,.029,y+2.828,core,.123,1.108)
  frontage(k,0,core,door,y,y+2.378)
  for(const b of [y,chicken])for(const d of [1.362,4.172,6.923]){
    for(const u of [1.432,3.662,5.248]){
      k.round(dark,u,d,b+3.018,.101,.073)
      k.round(lamp,u,d,b+2.977,.081,.021)
    }
    box(lamp,7.144,d,top-.208,.112,.557,.042)
  }
}
function burgerShop(k:RowKit){
  const {box,round,dark,green,silver,wood,ivory,lamp}=k
  const cream=k.paint('#d2b994')
  box(green,3.181,7.883,y+1.574,6.225,.16,3.148)
  for(const [u,d,w,l] of bar37){
    box(green,u,d,y+.511,w,l,1.022)
    box(silver,u,d,y+1.057,w+.043,l+.037,.07)
  }
  for(let j=0;j<3;j++){
    const u=.886+j*1.166
    box(dark,u,7.731,y+2.184,1.129,.12,.737)
    k.surface(u,7.661,y+2.184,1.064,.684,c=>{
      k.gradient(c,1.07,.69,'#194530','#102617')
      k.lettering(c,['FRANK BURGER','CHEESE BURGER','BACON BURGER'][j],.537,.111,.094,.958,'#f6e9b9')
      for(const [i,t] of ['#e0a14d','#ecdb76','#884c2e','#669451','#d99b4f'].entries()){
        c.fillStyle=t;c.fillRect(.121,.211+i*.068,.474,.072)
        c.fillStyle='#e8ddbf';c.fillRect(.669,.224+i*.068,.281,.014)
      }
    })
  }
  box(dark,1.484,6.953,y+1.319,.486,.276,.437)
  box(lamp,1.484,6.801,y+1.357,.413,.022,.279)
  for(const [u,d] of burgerSeats){
    box(cream,u,d,y+.744,1.824,.631,.074)
    for(const sign of [-1,1]){
      box(dark,u+sign*.62,d,y+.354,.081,.459,.708)
      for(const x of [u-.502,u+.502]){
        box(wood,x,d+sign*.538,y+.427,.438,.352,.084)
        box(green,x,d+sign*.706,y+.708,.446,.048,.593)
        for(const a of [-1,1])box(dark,x+a*.162,d+sign*.537,y+.206,.039,.317,.411)
      }
    }
    round(ivory,u-.351,d,y+.916,.062,.272)
    round(dark,u-.351,d,y+1.058,.072,.018)
  }
  box(dark,5.72,2.016,y+1.417,.616,.23,1.07)
  box(lamp,5.72,1.891,y+1.529,.532,.019,.689)
  k.surface(5.72,1.873,y+1.529,.528,.683,c=>{
    k.gradient(c,.53,.69,'#e7e5d7','#fff2d3')
    c.fillStyle='#1b4027';c.fillRect(0,0,.53,.11);c.fillRect(.066,.574,.398,.077)
    k.lettering(c,'FRANK BURGER',.264,.054,.047,.443,'#fffaed')
    k.lettering(c,'주문하기',.264,.614,.038,.339,'#ffffff')
    for(let i=0;i<6;i++){
      const x=.041+i%3*.159,b=.159+Math.floor(i/3)*.193
      for(const [j,t] of ['#edb84b','#69361d','#75a351','#db973d'].entries()){
        c.fillStyle=t;c.fillRect(x,b+j*.021,.122,.021)
      }
      c.fillStyle='#5b5144';c.fillRect(x+.013,b+.112,.091,.009)
    }
  },1,1,571)
  for(let i=0;i<6;i++)round(i%2?ivory:green,5.61,4.46+.462*i,y+1.274,.088,.356)
}
function chickenShop(k:RowKit){
  const {box,round,wood,slate,dark,ivory,silver,lamp}=k
  const oak=k.paint('#623b2b')
  const platter=new InstancedMesh(new IcosahedronGeometry(1,1),k.paint('#ffffff'),chickenSeats.length*21)
  const vertices=platter.geometry.getAttribute('position')
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i)
    const r=1+.158*Math.sin(33*x+15*y-7*z)
    vertices.setXYZ(i,x*r,y*r,z*r)
  }
  platter.geometry.computeVertexNormals()
  const piece=new Object3D(),tint=new Color()
  let index=0
  for(const [u,d] of chickenSeats){
    box(wood,u,d,chicken+.754,1.884,.826,.081)
    box(slate,u,d,chicken+.35,.373,.446,.7)
    for(const sign of [-1,1]){
      box(oak,u,d+sign*.652,chicken+.217,2.018,.447,.434)
      box(oak,u,d+sign*.853,chicken+.651,2.018,.062,.498)
      round(ivory,u+sign*.644,d,chicken+.831,.154,.058)
    }
    round(ivory,u,d,chicken+.824,.312,.051)
    for(let j=0;j<21;j++){
      const t=j*2.4,r=.241*Math.sqrt((j%14)/14)
      piece.position.set(u+Math.cos(t)*r,chicken+.892+(j>=14?.084:0),-d+Math.sin(t)*r)
      piece.scale.set(.084,.059,.054+k.random()*.033)
      piece.rotation.set(.48*k.random(),t,.515*k.random());piece.updateMatrix()
      platter.setMatrixAt(index,piece.matrix)
      platter.setColorAt(index++,tint.setHSL(.059+k.random()*.034,.749,.136+k.random()*.216))
    }
    round(dark,u,d,chicken+2.682,.013,.723)
    round(dark,u,d,chicken+2.286,.204,.138)
    round(lamp,u,d,chicken+2.212,.165,.039)
  }
  k.g.add(platter);k.resources.push(platter,platter.geometry)
  for(const s of [-1,1])for(const h of [1.082,1.216,2.438]){
    box(oak,s<0?.174:6.275,3.442,chicken+h,.065,6.477,.064)
  }
  box(oak,3.203,8.886,chicken+.449,6.192,.688,.898)
  box(silver,3.204,8.886,chicken+.929,6.198,.709,.062)
  for(let j=0;j<10;j++)round(j<6?ivory:silver,.59+j*.557,8.829,chicken+1.086,.208,.26)
  k.surface(3.1,9.227,chicken+1.983,2.642,.453,c=>{
    k.gradient(c,2.643,.454,'#42291e','#231813')
    k.lettering(c,'셀프바    SELF BAR',1.321,.226,.191,2.4,'#f6deb6')
  })
}
function songHall(k:RowKit){
  const {box,slate,dark,lamp}=k
  const plum=k.paint('#652740'),blue=k.paint('#35567a')
  for(const [i,u] of songRooms.entries()){
    for(const s of [-1,1]){
      box(slate,u+s*.969,3.352,frog+1.548,.106,6.52,3.096)
      box(dark,u+s*.772,6.532,frog+1.548,.449,.144,3.096)
      box(lamp,u+s*.56,6.616,frog+1.146,.029,.03,2.289)
      box(plum,u+s*.704,1.863,frog+.218,.384,2.118,.436)
    }
    box(plum,u,.584,frog+.467,1.849,.794,.934)
    box(dark,u,1.242,frog+1.388,1.647,.115,1.035)
    box(blue,u,1.308,frog+1.388,1.564,.025,.976)
    k.surface(u,1.326,frog+1.388,1.551,.964,c=>{
      k.gradient(c,1.56,.97,'#111736','#382952')
      for(let j=0;j<36;j++){
        const v=.055+.181*k.random()
        c.fillStyle=j%3?'#887bd4':'#de84a7';c.fillRect(.043+j*.041,.873-v,.021,v)
      }
      k.lettering(c,'청개구리 노래연습장',.776,.294,.116,1.408,'#fbdee7')
      k.lettering(c,'곡 번호를 입력하세요',.776,.518,.064,1.24,'#cccfef')
    }).rotation.y=Math.PI
    for(const s of [-1,1]){
      box(dark,u+s*.614,1.242,frog+2.262,.381,.354,.546)
      box(lamp,u+s*.891,3.724,frog+2.671,.036,5.53,.041)
      box(plum,u+s*.841,2.238,frog+.711,.127,1.644,.549)
      for(let j=0;j<9;j++)box(i%2?blue:plum,u+s*.899,1.748+j*.521,frog+1.723,.04,.494,1.264)
    }
    box(lamp,u,3.65,frog+3.066,.376,.376,.038)
    k.surface(u+.75,6.614,frog+1.638,.34,.313,c=>{
      k.gradient(c,.341,.314,'#116557','#27352b')
      k.lettering(c,'0'+(i+1),.17,.156,.144,.294,'#fff5bd')
    })
  }
}
export function addFrank(world:Group){
  const k=createRowKit(world,frankRow)
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=point37(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const left=kit(0,depth,-1,0),right=kit(width,0,1,0),back=kit(width,depth,0,-1)
  levels(k);burgerShop(k);chickenShop(k);songHall(k);frankFront(k,left,right,back)
  const kits=[k,left,right,back]
  for(const m of kits){m.g.name=shop37.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
