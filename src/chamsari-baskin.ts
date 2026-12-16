import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {baskinRow,point31,shop31,base as y,diner,attic,coin,width as w,depth as l,core,mid,door,
  start,run,count,end,step31,freezer,tables,lounge,booths} from './chamsari-baskin-layout'
import {front31} from './chamsari-baskin-front'

function shell(k:RowKit){
  const {box,grey,dark,slate,silver,wall,wood,lamp,ivory}=k
  const roof=y+13.32,top=attic+3.188
  box(dark,w/2,l/2,coin-.103,w,l,.206)
  for(const [i,t] of [y,diner,attic].entries())box([ivory,wall,wood][i],core/2,l/2,t-.102,core,l,.204)
  box(wall,w/2,l/2,top-.102,w,l,.204)
  box(grey,w/2,l/2,(top+roof)/2,w,l,roof-top)
  box(slate,w/2,l/2,roof+.08,w+.124,l+.124,.16)
  box(wall,w-1.55,l-2.86,roof+1.037,3.1,5.72,2.074)
  for(const u of [.074,w-.074])box(wall,u,l/2,(top+coin)/2,.148,l,top-coin)
  box(wall,w/2,l-.074,(top+coin)/2,w,.148,top-coin)
  k.underFloor(dark,w/2,.081,w,.162,coin,y,.204)
  const sep=end+.14
  box(slate,core,sep/2,(coin+attic)/2,.148,sep,attic-coin)
  box(slate,core,(start+sep)/2,(attic+top)/2,.148,sep-start,top-attic)
  box(wall,core,(sep+l)/2,y+1.521,.148,l-sep,3.59)
  box(wall,core,(sep+l)/2,attic+1.321,.148,l-sep,3.74)
  box(slate,mid,(1.37+sep)/2,(top+coin)/2,.137,sep-1.37,top-coin)
  box(slate,mid,start/2,y-.101,w-core,start,.202)
  box(slate,mid,(end+l)/2,diner-.101,w-core,l-end,.202)
  box(slate,mid-.825,start/2,attic-.101,1.65,start,.202)
  box(wall,mid+.825,start/2,attic-.101,1.65,start,.202)
  box(dark,mid,.083,(attic+y+2.63)/2,w-core,.16,attic-y-2.63)
  box(wall,mid,.083,(top+attic)/2,w-core,.16,top-attic)
  for(const sign of [-1,1])box(grey,mid+sign*1.39,.095,y+1.315,.52,.19,2.63)
  for(const flight of [0,1,2]){
    const u=mid+(flight===1?.825:-.825),rail=u+(flight===1?-.607:.607)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=step31(d,flight)
      box(slate,u,d,b-.114,1.514,run,.228)
      box(silver,u,d+(flight===2?1:-1)*(run/2-.017),b-.009,1.501,.034,.018)
      if(i%4===0)box(lamp,rail,d,b+.297,.049,.061,.041)
      if(i%3===0)box(silver,rail,d,b+.418,.034,.034,.836)
    }
    const a=step31(0,flight),rise=step31(end,flight)-a
    k.f.box(silver,rail,a+rise/2+.87,-(start+end)/2,Math.hypot(rise,end-start),.046,.042,Math.PI/2,Math.atan2(rise,end-start))
  }
  frontage(k,.71,5.607,door,y,y+2.595)
  for(const u of [1.2,3.2,5.2])for(const d of [1.44,3.77,6.1,8.43]){
    for(const b of [diner,attic,top])k.round(lamp,u,d,b-.229,.086,.049)
    if(u===5.2)box(lamp,u,d,y-.244,.089,1.48,.056)
  }
}
function scoops(k:RowKit){
  const {box,round,wood,ivory,silver,glass,lamp}=k
  const pink=k.paint('#df89a1'),oak=k.paint('#c99560')
  const flavors=['#af6347','#d79188','#98c79b','#fff1c3','#aa7d4e','#8fc5bc','#e1aecc','#f09d52'].map(c=>k.paint(c))
  for(const [i,[u,d,a,b]] of freezer.entries()){
    box(i===3?pink:oak,u,d,y+.401,a,b,.802)
    box(ivory,u,d,y+.826,a+.037,b+.037,.058)
    if(i===0){
      for(let j=0;j<44;j++)box(wood,u-a/2-.007,d-b/2+.091+j*.137,y+.415,.018,.023,.698)
      for(let j=0;j<14;j++)for(let m=0;m<2;m++){
        const x=u+(m-.5)*.411,z=d-b/2+.32+j*.414
        round(silver,x,z,y+.878,.196,.094)
        round(flavors[(m*3+j)%8],x,z,y+.936,.168,.054)
        for(let s=0;s<9;s++)box(flavors[(j+s)%8],x+k.random()*.193-.098,z+k.random()*.193-.098,y+.966,.021,.03,.013)
      }
      box(glass,u-.514,d,y+1.093,.026,b,.485)
      box(glass,u,d,y+1.349,a,b,.024)
      box(lamp,u-.482,d,y+1.316,.024,b,.034)
      for(let j=0;j<=4;j++)box(silver,u-.52,d-b/2+j*b/4,y+1.097,.036,.036,.492)
    }else if(i===1){
      box(k.dark,u,d,y+1.129,.595,.147,.46)
      box(pink,u,d-.076,y+1.129,.534,.019,.403)
    }else if(i===2){
      box(silver,u,d,y+1.532,a,b,1.411)
      box(glass,u,d-b/2-.019,y+1.532,a-.163,.04,1.261)
    }else for(let j=0;j<4;j++)round(wood,1.088,1.674+j*1.144,y+.233,.224,.466)
  }
  for(let i=0;i<3;i++)k.surface(1.487+1.673*i,l-.169,y+1.97,1.592,1.186,c=>{
    k.gradient(c,1.592,1.186,['#f5c7d9','#ffe4b1','#b7dfdb'][i],'#fff6ed')
    k.lettering(c,['ICE CREAM','SUNDAE','DESSERT'][i],.796,.186,.158,1.388,'#733b47')
    for(let j=0;j<5;j++)k.lettering(c,['싱글레귤러','더블주니어','더블레귤러','파인트','패밀리'][j],.796,.429+j*.147,.102,1.247,'#603f39')
  })
}
function upper(k:RowKit){
  const {box,round,wood,dark,ivory,red,lamp}=k
  for(const [u,d] of tables){
    box(wood,u,d,diner+.737,1.44,.803,.089)
    for(const s of [-1,1])for(const q of [-1,1]){
      box(dark,u+s*.54,d+q*.279,diner+.35,.063,.069,.7)
      box(dark,u+s*.359,d+q*.681,diner+.232,.438,.414,.464)
      box(red,u+s*.359,d+q*.878,diner+.709,.438,.055,.501)
      round(ivory,u+s*.359,d+q*.216,diner+.812,.114,.062)
    }
    round(red,u,d,diner+.897,.064,.237)
  }
  const amber=k.paint('#bf702b'),jade=k.paint('#285856')
  box(wood,1.273,5.61,attic+.54,.589,6.891,1.08)
  box(dark,1.273,5.61,attic+1.086,.712,6.967,.069)
  for(let j=0;j<6;j++)round(dark,1.894,2.88+j*1.084,attic+.391,.22,.782)
  for(let j=0;j<3;j++){
    const b=attic+1.035+j*.538
    box(wood,.361,5.61,b,.411,6.83,.073)
    box(lamp,.514,5.61,b-.04,.039,6.775,.023)
    for(let i=0;i<29;i++){
      const d=2.591+i*.214,m=[amber,jade,ivory][i%3]
      round(m,.396,d,b+.177,.075,.283);round(m,.396,d,b+.364,.034,.116)
      round(ivory,.396,d,b+.181,.079,.104)
    }
  }
  for(const [u,d] of lounge.slice(1)){
    round(wood,u,d,attic+.348,.429,.696)
    for(const s of [-1,1])box(jade,u,d+s*.821,attic+.352,1.448,.518,.704)
  }
}
function karaoke(k:RowKit){
  const {box,dark,glass,slate,lamp}=k
  for(const [i,[d,l]] of booths.entries()){
    const hue=['#9351c6','#5d7fe2','#cc4267'][i],m=k.paint(hue)
    for(const s of [-1,1]){
      box(slate,2.25,d+s*(l/2-.036),coin+1.55,4.5,.072,3.1)
      box(glass,4.425,d+s*.814,coin+1.185,.056,.511,2.37)
      box(m,4.418,d+s*.563,coin+1.185,.068,.042,2.37)
      box(m,1.357,d+s*.771,coin+.318,2.218,.534,.636)
    }
    box(dark,4.42,d,coin+2.74,.147,l,.772)
    box(lamp,4.492,d,coin+2.444,.026,l,.029)
    box(dark,2.441,d,coin+1.452,.194,1.38,.932)
    box(m,2.546,d,coin+1.452,.019,1.297,.791)
    k.surface(2.562,d,coin+1.452,1.297,.791,c=>{
      k.gradient(c,1.297,.791,'#130f23',hue)
      k.lettering(c,'VINTAGE',.649,.246,.184,1.2,'#fff9ef')
      k.lettering(c,'곡 번호를 입력해 주세요',.649,.532,.087,1.127,'#ffeed8')
    }).rotation.y=Math.PI/2
    k.surface(4.509,d,coin+2.678,.807,.327,c=>{
      k.gradient(c,.807,.327,'#211f2a',hue)
      k.lettering(c,'ROOM  0'+(i+1),.403,.164,.126,.751,'#fff9ed')
    }).rotation.y=Math.PI/2
    box(dark,2.363,d,coin+.434,.42,1.044,.868)
    for(let j=0;j<10;j++)box(j%3?lamp:m,2.581,d-.422+.092*j,coin+.716,.033,.057,.063)
  }
}
export function addBaskin(world:Group){
  const k=createRowKit(world,baskinRow)
  const kit=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point31(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const kits=[k,kit(0,l,-1,0),kit(w,0,1,0),kit(w,l,0,-1)]
  shell(k);scoops(k);upper(k);karaoke(k);front31(k,kits.slice(1))
  for(const m of kits){m.g.name=shop31.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
