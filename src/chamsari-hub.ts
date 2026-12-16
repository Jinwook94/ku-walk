import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {hubRow,point8,shop8,width as w,depth as l,core,split,up,down,estate,partition,officeDoor,grillDoor,
  base as y,upper,lower,start,count,run,end,stair,meat,beer,lounge,bar,fridges,grillPrep,desks} from './chamsari-hub-layout'
import {hubStreet} from './chamsari-hub-street'
import {hubUpper} from './chamsari-hub-upper'

function shell(k:RowKit,e:RowKit){
  const {box,dark,wall,slate,silver,wood}=k
  const walnut=k.paint('#462523'),charcoal=k.paint('#252127')
  box(walnut,w/2,l/2,lower-.104,w,l,.208)
  box(slate,split/2,l/2,y-.249,split,l,.182)
  // Leave the descending stairwell open through the street slab.
  box(slate,split/2,l/2,y-.079,split,l,.158)
  box(slate,down,start/2,y-.079,w-split,start,.158)
  box(slate,down,(end+l)/2,y-.079,w-split,l-end,.158)
  box(dark,core/2,l/2,upper-.096,core,l,.192)
  box(dark,(core+w)/2,(end+l)/2,upper-.096,w-core,l-end,.192)
  box(dark,down,end/2,upper-.096,w-split,end,.192)
  box(wall,w/2,l/2,y+10.055,w,l,6.678)
  box(slate,w/2,l/2,y+13.446,w+.123,l+.105,.104)
  box(wall,w-1.804,l-2.083,y+14.134,3.52,4.061,1.48)
  for(const d of [.069,l-.069])box(walnut,w/2,d,lower+1.581,w,.138,3.162)
  for(const a of [.069,w-.069])box(charcoal,a,l/2,lower+1.581,.138,l,3.162)
  box(slate,w-.071,l/2,y+3.393,.142,l,6.786)
  box(slate,w/2,l-.073,y+3.393,w,.146,6.786)
  box(wall,partition,(l+estate)/2,y+1.82,.156,l-estate,3.64)
  box(wall,core/2,estate,y+1.82,core,.156,3.64)
  box(slate,core,l/2,y+1.82,.151,l,3.64)
  box(wall,core,(end+.208)/2,upper+1.52,.152,end+.208,3.04)
  box(charcoal,split,(end+.212)/2,lower+3.39,.142,end+.212,6.78)
  box(dark,split,end/2,upper+1.534,.142,end,3.068)
  box(wall,down,end/2,upper+1.534,w-split,end,3.068)
  for(const a of [up,down]){
    const desc=a===down
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,h=stair(d,desc)
      box(desc?walnut:slate,a,d,h-.119,1.634,run,.238)
      box(desc?wood:silver,a,d+(desc?1:-1)*(run/2-.015),h-.007,1.641,.029,.014)
      for(const u of [a-.718,a+.718]){
        if(i%3===1)box(silver,u,d,h+.442,.041,.046,.884)
        if(i%4===0)box(k.lamp,u,d,h+.291,.047,.095,.035)
      }
    }
    for(const u of [a-.718,a+.718])k.f.box(silver,u,(y+(desc?lower:upper))/2+.938,-(start+end)/2,
      Math.hypot((desc?lower:upper)-y,end-start),.046,.046,Math.PI/2,Math.atan2((desc?lower:upper)-y,end-start))
  }
  frontage({...k,silver:dark},.045,core,grillDoor,y,y+2.559)
  for(const a of [up,down])frontage(k,a-.837,a+.837,a,y,y+2.338)
  e.box(e.grey,l-officeDoor,-.421,y-.277,1.686,.857,.202)
  frontage(e,.061,l-estate,l-officeDoor,y,y+2.623)
  frontage({...e,silver:e.dark},l-estate,l-.063,0,y,y+2.574)
  for(let a=l-estate;a<l-.1;a+=.707)e.box(e.dark,a,.028,y+1.279,.053,.063,2.558)
  box(slate,w/2,.069,y+3.021,w,.141,1.08)
  box(slate,split,.081,y+2.401,w-core,.145,.209)
  e.box(e.slate,l/2,.072,y+3.027,l,.144,1.024)
  for(const a of [.102,core])box(dark,a,.103,y+1.341,.209,.228,2.682)
}
function dining(k:RowKit){
  const {box,round,wood,dark,silver,green,ivory,lamp,surface,lettering:t}=k
  const leather=k.paint('#693a30'),amber=k.paint('#c77724'),metal=k.paint('#86766a')
  for(const [floor,seats] of [[lower,lounge],[y,meat],[upper,beer]] as const){
    const club=floor===lower,grill=floor===y
    for(const [u,d] of seats){
      const offset=grill?.641:.693
      box(dark,u,d,floor+.354,.164,.145,.708)
      box(dark,u,d,floor+.048,.792,.535,.096)
      box(grill?metal:wood,u,d,floor+.749,1.373,grill?.937:.836,.083)
      for(const s of [-1,1])for(const v of [-1,1]){
        const a=u+s*(grill?.371:offset),b=d+v*(grill?offset:.226)
        if(grill){
          round(dark,a,b,floor+.239,.201,.478)
          round(silver,a,b,floor+.484,.197,.034)
        }else{
          box(dark,a,b,floor+.226,.345,.327,.452)
          box(club?leather:wood,a,b,floor+.479,.463,.424,.106)
          box(club?leather:wood,a+.213*s,b,floor+.718,.071,.418,.499)
        }
      }
      if(grill){
        round(dark,u,d,floor+.803,.329,.03)
        for(let j=-6;j<=6;j++)box(silver,u+j*.048,d,floor+.824,.017,2*Math.sqrt(.31**2-(j*.048)**2),.009)
        round(silver,u,d,floor+2.558,.116,1.824)
        for(let j=0;j<5;j++)round(metal,u,d,floor+1.645-j*.043,.121+j*.029,.048)
      }else{
        round(amber,u,d,floor+.933,.049,.284);round(green,u,d,floor+1.112,.021,.101)
        round(ivory,u-.222,d,floor+.814,.117,.047)
      }
      round(dark,u+.459,d,floor+2.717,.017,.777)
      round(club?amber:dark,u+.459,d,floor+2.342,.159,.182)
      round(lamp,u+.459,d,floor+2.235,.137,.041)
    }
  }
  for(const [floor,items] of [[lower,bar],[y,grillPrep],[upper,fridges]] as const){
    for(const [u,d,a,b] of items){
      const fridge=floor===upper,h=fridge?2.157:1.034
      box(fridge?dark:wood,u,d,floor+h/2,a,b,h)
      box(fridge?silver:metal,u,d,floor+h+.034,a,b,.068)
      if(fridge){
        const n=Math.max(1,Math.round(a/.881))
        for(let j=0;j<n;j++){
          const x=u-a/2+(j+.5)*a/n
          surface(x,d-b/2-.009,floor+1.102,a/n-.074,1.907,c=>{
            const w=a/n-.074
            k.gradient(c,w,1.907,'#a5bbbf','#404a50')
            for(let i=0;i<5;i++){
              c.fillStyle='#dee4d9';c.fillRect(0,.368*i+.338,w,.027)
              for(let v=.038;v<w-.079;v+=.134){
                c.fillStyle=['#3f6b3d','#865625','#493729'][(i+j)%3]
                c.fillRect(v,.368*i+.133,.096,.202);c.fillRect(v+.029,.368*i+.064,.038,.091)
                c.fillStyle='#eee3c5';c.fillRect(v,.368*i+.195,.096,.071)
              }
            }
          })
        }
      }
    }
  }
  for(let j=0;j<3;j++){
    const h=lower+1.249+j*.501
    box(wood,3.475,13.753,h,6.3,.516,.059)
    box(lamp,3.475,13.952,h+.065,6.176,.021,.029)
    for(let i=0;i<25;i++){
      const a=.534+i*.242,m=[green,amber,leather][(i+j)%3]
      round(m,a,13.647,h+.157,.064,.247);round(m,a,13.647,h+.325,.029,.115)
      box(ivory,a,13.584,h+.17,.091,.016,.11)
    }
  }
  surface(3.456,13.969,lower+2.852,3.667,.411,c=>{
    c.fillStyle='#281d24';c.fillRect(0,0,3.667,.411)
    t(c,'The HUB   ·   CASUAL COCKTAIL BAR',1.834,.209,.174,3.416,'#f3c18d')
  })
  surface(3.476,estate-.087,y+1.988,5.942,1.196,c=>{
    k.gradient(c,5.942,1.196,'#271e19','#523b2c')
    t(c,'이룬삼겹',1.174,.563,.352,1.887,'#f9ad60')
    for(const [i,v] of ['숙성삼겹살','숙성목살','셀프바'].entries()){
      t(c,v,2.839+i*1.156,.412,.181,1.093,'#f8e2b6')
      t(c,i===2?'SELF':'8,900원',2.839+i*1.156,.839,.176,.984,'#fac176')
    }
  })
  for(let j=0;j<7;j++){
    box(silver,1.002+j*.796,6.649,y+1.143,.653,.423,.141)
    box(j%2?green:k.red,1.002+j*.796,6.649,y+1.223,.535,.339,.033)
  }
  surface(3.756,estate+.088,y+1.894,3.348,1.706,c=>{
    c.fillStyle='#e3e4c8';c.fillRect(0,0,3.348,1.706)
    for(let i=0;i<17;i++)for(let j=0;j<8;j++){
      c.fillStyle=['#d7c4b1','#c2d3b1','#d3c3b7','#c4c6c2'][(i+2*j)%4]
      c.fillRect(i*.198,j*.214,.178,.194)
    }
    c.strokeStyle='#fdfade';c.lineWidth=.073;c.beginPath();c.moveTo(0,.792);c.lineTo(3.348,1.173);c.stroke()
    t(c,'안암동',1.674,.738,.163,.817,'#544c49')
  }).rotation.y=Math.PI
  for(const [i,[u,d,a,b]] of desks.entries()){
    if(i===0||i===2){
      box(wood,u,d,y+1.037,a,b,2.074)
      for(let j=0;j<5;j++)box(ivory,u,d-b/2-.019,y+.243+j*.384,a-.068,.05,.273)
    }else if(i===1){
      box(wood,u,d,y+.38,a,b,.76)
      box(dark,u,d,y+.984,.068,.066,.47);box(silver,u,d,y+1.247,.726,.067,.461)
    }else{
      box(dark,u,d,y+.258,a,b,.516);box(dark,u+.477,d,y+.664,.156,b,.542)
    }
  }
}
export function addHub(world:Group){
  const k=createRowKit(world,hubRow)
  const [x,z]=point8(0,l)
  const east=createRowKit(world,{x,z,ax:0,az:-1,width:1})
  const rear=createRowKit(world,{x:x-w,z,ax:1,az:0,width:1})
  shell(k,east);dining(k);hubUpper(k,east,rear);hubStreet(k,east)
  for(const m of [k,east,rear]){m.g.name=shop8.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,east,rear]){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
