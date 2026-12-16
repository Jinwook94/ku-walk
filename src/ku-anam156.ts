import type { Material } from 'three'
import type { RowKit } from './ku-anam138'
import { corner24, cuAisles, yardStacks } from './ku-anam24-layout'

export function drawHomewith(kit:RowKit,opaque:Material){
  const {box,paint,surface,lettering,gradient,slate,grey,ivory,silver,dark}=kit
  const a=corner24.right,b=-64.4,w=b-a,x=(a+b)/2
  const stone=paint('#d3cdc1')
  for(let i=0;i<=11;i++)box(grey,a+w*i/11,-.093,6.71,.016,.036,6.89)
  for(const y of [3.37,4.18,5.36,6.13,6.73,8.69,9.43])box(grey,x,-.097,y,w,.038,.024)
  // Frosted sheets on the second floor, split by the opening casement.
  box(slate,x,-.141,4.895,w-.32,.116,2.44)
  const spans=[1.78,1.78,.92,.77,1.73,1.73,1.73,1.19,1.19]
  let edge=a+.21
  for(const [i,width] of spans.entries()){
    const u=edge+width/2
    box(stone,u,-.208,5.961,width-.043,.053,.253)
    box(opaque,u,-.21,4.748,width-.043,.038,2.063)
    if(i!==2 && i!==7)surface(u,-.247,4.748,width-.047,2.063,c=>{
      gradient(c,width,2.063,'#c8cdd2','#93a1ab')
      c.fillStyle='#c76b46';c.fillRect(0,.986,width,.16)
      if(width<1.4)return
      lettering(c,'⌂',width/2,.558,.232,.35,'#9e6555')
      lettering(c,'고 시 텔 홈 위 드',width/2,.822,.156,width*.844,'#263f54')
      lettering(c,'gositel homewith',width/2,1.068,.105,width*.71,'#fff')
    })
    edge+=width
  }
  for(const u of [a+.25,a+2.71,a+5.12,a+7.55,a+10.02,b-.512]){
    box(stone,u,-.19,7.841,.322,.305,2.89)
    box(ivory,u,-.21,9.213,.445,.353,.181)
  }
  for(const u of [a+1.45,a+3.91,a+6.29,a+8.81]){
    box(silver,u,-.141,7.92,1.654,.184,1.556)
    box(opaque,u,-.25,7.92,1.463,.048,1.344)
    box(stone,u,-.3,7.92,.081,.071,1.344)
    box(stone,u,-.291,7.177,1.743,.183,.121)
  }
  box(stone,x,-.238,9.768,w,.444,.947)
  surface(x,-.47,9.78,11.35,.78,c=>{
    lettering(c,'고 시 텔 홈 위 드',4.21,.413,.66,5.37,'#964f46')
    lettering(c,'고 대 점',7.977,.413,.354,1.63,'#3a3939')
    lettering(c,'953-8788',9.991,.413,.462,2.15,'#783631')
  },.997)
  for(const y of [9.244,10.282])box(silver,x,-.177,y,w+.214,.732,.131)
  box(stone,a+1.63,2.05,10.903,2.91,3.33,1.649)
  box(opaque,a+1.63,.356,10.926,2.67,.052,1.22)
  // Street-level lobby. The lodging entrance is closed in the survey.
  box(stone,-66.25,-.161,1.68,3.672,.214,3.307)
  surface(-66.25,-.28,2.676,3.51,.601,c=>lettering(c,'고시텔홈위드',1.751,.333,.433,3.12,'#994f3b'),.99)
  box(dark,-65.63,-.314,1.161,1.066,.109,2.314)
  box(opaque,-65.63,-.39,1.161,.957,.061,2.184)
  box(silver,-66.011,-.459,1.081,.042,.075,.522)
  surface(-66.956,-.32,1.15,1.533,2.236,c=>{
    gradient(c,1.533,2.236,'#ece9e2','#d2cfbf')
    lettering(c,'홈위드고시텔',.762,.42,.158,1.36,'#675538')
    lettering(c,'HOMEWITH',.762,.728,.113,1.26,'#5d5143')
    c.fillStyle='#5e3351';c.fillRect(0,1.921,1.533,.315)
    lettering(c,'Homewith Goshitel',.765,2.073,.122,1.44,'#fff')
  })
  surface(-68.063,-.341,1.913,.404,.315,c=>{
    c.fillStyle='#253a73';c.fillRect(0,0,.404,.315)
    lettering(c,'156',.202,.161,.152,.383,'#fff')
  })
}

export function drawCu156(kit:RowKit,opaque:Material,glass:Material){
  const {box,paint,lettering,surface,gradient,slate,grey,ivory,silver,dark,lamp,random,f,red}=kit
  const a=corner24.right,b=-68.1,w=b-a,x=(a+b)/2
  const purple=paint('#56385e'),white=paint('#f2ede5')
  function logo(c:CanvasRenderingContext2D){
    for(const [u,len,color] of [[0,1.196,'#99c844'],[2.44,3.921,'#99c844'],[6.39,1.064,'#65519d']] as const){
      c.fillStyle=color;c.beginPath();c.roundRect(u,.18,len,.416,.207);c.fill()
    }
    lettering(c,'Nice to',.58,.4,.211,1.048,'#483675')
    lettering(c,'CU',1.817,.409,.722,1.199,'#604894')
    lettering(c,'CU',1.817,.409,.62,1.041,'#f7f4fa')
    lettering(c,'서울고대1호점',6.92,.401,.11,.936,'#fff')
  }
  box(ivory,x,-.135,2.922,w,.228,.949)
  surface(x,-.281,3.057,7.47,.765,logo,.998)
  f.box(purple,x,2.428,.78,1.23,.04,w-.19,-Math.PI/2,-.261)
  box(purple,x,-1.364,2.161,w-.19,.033,.246)
  for(const u of [x-3,x,x+3])surface(u,-1.388,2.163,.51,.21,c=>lettering(c,'CU',.255,.106,.171,.39,'#fff'),.99)
  for(const u of [a+.239,b-.22])box(ivory,u,-.122,1.222,.42,.32,2.444)
  for(const [j,u] of [a+1.621,a+2.768,a+3.921,b-1.216].entries()){
    surface(u,-.083,1.145,.876,.621,c=>{
      gradient(c,.876,.621,['#38664a','#68a0ac','#e3dac6','#59294b'][j],'#e2e5dd')
      lettering(c,['GET COFFEE','delaffe','CU','1 + 1'][j],.438,.137,.119,.788,'#fff')
      for(let i=0;i<3;i++){c.fillStyle=['#66372c','#bf8d57','#e8d1a3'][i];c.fillRect(.206+i*.174,.276,.135,.256)}
    })
  }
  for(let j=0;j<11;j++)box(j%3?dark:slate,b-1.133,-.34,.046+j*.087,.633,.514,.077)
  // Return elevation faces the turf beside the chicken shop.
  box(opaque,a-.027,2.977,1.425,.052,5.326,1.812)
  for(let i=0;i<=5;i++)box(silver,a-.068,.316+i*1.065,1.425,.066,.041,1.821)
  const side=surface(a-.102,2.965,3.047,7.47,.765,logo,.998)
  side.rotation.y=-Math.PI/2;side.scale.x=.718
  for(const d of [1.51,4.162])for(const y of [4.788,7.947]){
    box(ivory,a-.045,d,y,.123,1.732,.986)
    box(opaque,a-.12,d,y,.043,1.522,.791)
    box(silver,a-.154,d,y,.065,.067,.865)
  }
  for(const d of [2.613,5.01]){
    box(ivory,a-.31,d,7.646,.551,.911,.754)
    for(let i=0;i<11;i++)box(grey,a-.599,d,7.374+i*.055,.031,.727,.018)
  }
  for(const {u,d} of yardStacks){
    for(let j=0;j<7;j++){
      const y=.458+j*.081
      box(red,u,d,y,.451,.438,.048)
      box(red,u,d+.207,y+.213,.436,.04,.394)
    }
    for(const i of [-1,1])for(const k of [-1,1])box(red,u+.188*i,d+.171*k,.228,.04,.043,.453)
  }
  const products=[ivory,kit.gold,red,kit.green,kit.wood,paint('#306592'),white]
  for(let i=1;i<10;i+=2)box(lamp,x,i,3.109,w-.833,.134,.051)
  for(const [i,o] of cuAisles.entries()){
    const width=o.right-o.left,length=o.far-o.near
    const u=(o.right+o.left)/2,d=(o.near+o.far)/2
    if(i===4){
      box(purple,u,d,.51,width,length,1.02)
      box(white,u,d,1.044,width+.04,length+.04,.06)
      for(const z of [d-.87,d+.87]){
        box(dark,u,z,1.284,.09,.072,.421)
        box(slate,u,z,1.456,.119,.571,.37)
      }
      continue
    }
    const back=i===1,levels=i<2?6:4
    for(let j=0;j<levels;j++){
      const y=.168+j*.342
      box(white,u,d,y,width,length,.044)
      for(let t=.112;t<(back?width:length)-.068;t+=.197){
        box(products[Math.floor(random()*products.length)],back?o.left+t:u,back?d:o.near+t,y+.144,back?.163:width-.08,back?.491:.161,.229)
      }
    }
    if(back){
      box(glass,u,o.near,1.116,width,.028,2.22)
      for(let t=o.left;t<=o.right;t+=width/9)box(silver,t,o.near-.033,1.139,.055,.071,2.272)
      box(lamp,u,o.near,2.243,width,.202,.16)
    }
  }
}
