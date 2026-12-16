import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {facade} from './ku-27-corners'
import {quanFloor,quanRise,quanSteps,quanStart,quanTread,quanEnd,quanTables} from './ku-27-dining-layout'

// The low window faces the street above the dining room. The right-hand
// stair is open to the pavement and meets a full-height room at the landing.
export function drawQuanBasement(k:RowKit,unit:Unit){
  const {depth:d,w,building:[h],front:{base:y}}=unit
  const {paint,slate,wood,ivory,green,dark,round,lamp,gold,lettering,gradient}=k
  const {box,panel}=facade(k,quanFloor,0,0,0)
  const drop=y-quanFloor,brick=paint('#744635'),wall=paint('#be935c'),trim=paint('#483228'),tile=paint('#8f8273')
  k.box(brick,w/2,d/2,y+(h+2.67)/2,w,d,h-2.67)
  box(tile,w/2,d/2,-.131,w,d,.262)
  for(let i=1;i<26;i++)box(k.grey,w/2,i*.48,-.002,w,.008,.005)
  for(let i=1;i<11;i++)box(k.grey,i*.48,d/2,-.002,.009,d,.005)
  box(wall,w/2,d-.067,(drop+2.69)/2,w,.139,drop+2.69)
  for(const x of [.071,w-.071])box(wall,x,d/2,(drop+2.69)/2,.145,d,drop+2.69)
  box(trim,1.536,quanEnd/2,drop*.5,3.074,quanEnd,drop)
  box(wall,1.532,quanEnd-.081,drop+1.35,3.069,.169,2.711)
  box(wood,1.54,1.12,drop+.237,2.858,.743,.473)
  for(const x of [3.079,4.671]){
    box(brick,x,quanEnd/2,drop+.11,.176,quanEnd,2*drop+.222)
    for(let j=0;j<22;j++)box(trim,x,quanEnd/2,.17+j*.209,.213,quanEnd,.042)
  }
  box(ivory,w/2,(d+quanEnd)/2,drop+.117,w,d-quanEnd,.214)
  box(slate,3.865,quanStart/2,drop-.367,1.436,quanStart,.734)
  box(trim,3.865,-.024,drop-.092,1.427,.064,.154)
  // Fill the return under the threshold where the terrain opening starts.
  box(brick,3.865,.079,drop-1.207,1.439,.132,1.791)
  for(const dir of [-1,1]){
    const side=facade(k,quanFloor,dir<0?.153:w-.153,8.472,-dir*Math.PI/2)
    side.box(wood,0,0,.407,7.94,.059,.819)
    for(let i=0;i<52;i++)side.box(trim,-3.919+i*.153,-.036,.395,.026,.036,.814)
    for(let j=0;j<3;j++){
      const x=(j-1)*2.106
      side.box(trim,x,-.032,1.587,1.034,.063,1.032)
      side.panel(x,-.073,1.587,.938,.951,c=>{
        gradient(c,.938,.951,'#f5d997','#d5b875')
        lettering(c,['PHỞ','BÚN','BẾP'][j],.469,.168,.135,.765,'#923913')
        c.fillStyle='#f5e1be';c.beginPath();c.ellipse(.469,.56,.357,.231,0,0,Math.PI*2);c.fill()
        for(let n=0;n<53;n++){
          c.fillStyle=['#6c913a','#c37a31','#92432c','#3f692e'][n%4]
          c.fillRect(.224+k.random()*.413,.416+k.random()*.187,.077,.054)
        }
      })
    }
  }
  for(let i=0;i<quanSteps;i++){
    const a=drop-(i+1)*quanRise,z=quanStart+(i+.5)*quanTread
    box(slate,3.865,z,a-.093,1.458,quanTread,.186)
    box(k.silver,3.865,z-quanTread/2+.018,a+.002,1.456,.037,.006)
    if(i%3===1)box(lamp,3.221,z,a+.212,.032,.166,.058)
  }
  for(const x of [3.246,4.471]){
    k.f.box(wood,x,quanFloor+drop/2+.826,-(quanStart+quanEnd)/2,Math.hypot(quanEnd-quanStart,drop),.058,.061,Math.PI/2,-Math.atan2(quanRise,quanTread))
    for(let i=0;i<quanSteps;i+=3)round(dark,x,quanStart+(i+.5)*quanTread,y+.438-(i+1)*quanRise,.018,.877)
  }
  const banner=facade(k,quanFloor,3.219,2.575,Math.PI/2)
  banner.panel(0,0,2.873,.882,1.106,c=>{
    gradient(c,.882,1.106,'#8e3021','#842117')
    lettering(c,'QUAN BUI',.441,.232,.121,.788,'#fff2c7')
    lettering(c,'쌀국수',.441,.592,.171,.729,'#ffe1b6')
    lettering(c,'↓  B1',.441,.889,.148,.707,'#fff7ca')
  })
  box(wood,2.55,12.22,.46,4.822,.902,.916)
  box(k.wall,2.55,12.22,.955,4.846,.938,.071)
  panel(2.55,12.662,1.738,4.235,.775,c=>{
    gradient(c,4.235,.775,'#183e34','#183124')
    lettering(c,'QUAN BUI',2.117,.237,.31,3.418,'#ffd177')
    lettering(c,'양지쌀국수     분보싸오     분리우',2.117,.573,.125,3.943,'#f4dbb7')
  })
  box(dark,4.658,5.204,.884,.461,.529,1.761)
  panel(4.658,4.934,1.291,.398,.724,c=>{
    c.fillStyle='#fbeac6';c.fillRect(0,0,.398,.724)
    lettering(c,'주문하기',.199,.127,.071,.333,'#802721')
    for(let i=0;i<6;i++){c.fillStyle=i%2?'#b57b43':'#557549';c.fillRect(.041+i%2*.164,.219+Math.floor(i/2)*.141,.146,.103)}
  })
  for(const [i,[x,z]] of quanTables.entries()){
    const wide=i%3!==0
    box(wood,x,z,.763,wide?1.316:.855,.827,.076)
    box(trim,x,z,.374,.276,.266,.748)
    for(const side of [-1,1])for(const dx of wide?[-.334,.334]:[0]){
      const u=x+dx,a=z+side*.584
      box(green,u,a,.413,.466,.378,.075)
      box(trim,u,a,.196,.307,.281,.392)
      box(green,u,a+side*.157,.669,.451,.067,.446)
      round(ivory,u,z+side*.185,quanFloor+.849,.145,.09)
      round(wall,u,z+side*.185,quanFloor+.901,.125,.016)
      k.box(green,u,z+side*.187,quanFloor+.921,.13,.051,.022,.24)
    }
    for(let j=0;j<3;j++)round([gold,k.red,dark][j],x+(x<2?-.31:.31),z+(j-1)*.089,quanFloor+.915,.041,.221)
    round(dark,x,z,quanFloor+2.228,.014,.346)
    round(gold,x,z,quanFloor+2.041,.185,.179)
    round(lamp,x,z,quanFloor+1.946,.15,.023)
  }
}
