import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {artbox} from './chamsari-artbox-layout'

// The curved north bay, lettering and the narrower restaurant lobby are
// visible from different positions along the one-way lane.
function dining(k:RowKit){
  const {box,surface,lettering,gradient,paint,random,dark,slate,silver,glass,gold}=k
  const brick=paint('#644742'),stone=paint('#aca095')
  box(brick,7.49,5.85,10.06,14.98,11.68,11.6)
  box(brick,15.73,6.59,10.06,1.49,10.22,11.6)
  box(stone,6.63,-.065,6.22,13.26,.2,4.08)
  for(const u of [.21,13.03])box(stone,u,-.29,6.23,.42,.28,4.07)
  surface(7.48,-.018,12.06,14.96,7.56,c=>{
    gradient(c,15,7.56,'#493736','#684743')
    for(let i=0;i<65;i++)for(let j=0;j<128;j++){
      c.fillStyle=random()>.5?'#d4a69923':'#160f1947'
      c.fillRect(j*.119,i*.12,.109,.107)
    }
  },1,1,86)
  for(const [y,h] of [[5.25,1.87],[9.02,1.42],[12.42,1.53]]){
    const front=y<6?-.22:-.086
    box(dark,6.7,front,y,12.35,.12,h)
    surface(6.7,front-.071,y,12.3,h-.08,c=>{
      gradient(c,12.3,h,y<6?'#708295':y<11?'#594353':'#aec0d0',y<6?'#756559':'#372e39')
      if(y<6){
        for(let i=0;i<6;i++){
          c.fillStyle='#f9c584';c.fillRect(i*2+.5,.37,.42,.07)
          c.fillStyle='#332c29';c.fillRect(i*2+.36,1.37,1.66,.12)
          lettering(c,'육쌈냉면',i*2+1,1,.2,1.4,'#f5e7d0')
        }
      }
    })
    for(let i=0;i<=7;i++)box(y<6?silver:dark,.53+i*1.76,front-.1,y,.065,.11,h)
    box(glass,6.7,front-.095,y,12.31,.018,h)
  }
  // Rounded brick tower on the alley side, with dark glazing on two floors.
  for(let i=0;i<12;i++){
    const a=(i+.5)*Math.PI/24
    for(const [start,end,m] of [[4.2,8.42,brick],[8.42,9.63,dark],[9.63,11.56,brick],[11.56,13.23,dark],[13.23,15.84,brick]] as const)
      k.f.box(m,14.95+1.49*Math.sin(a),(start+end)/2,-1.52+1.49*Math.cos(a),.21,end-start,.12,a)
  }
  for(const y of [6.16,9.36,12.49])for(const d of [3.8,7.42,10.18]){
    box(dark,16.51,d,y,.09,1.34,1.38)
    box(silver,16.58,d,y,.08,.06,1.36)
  }
  surface(6.68,-.45,7.14,12.32,1.7,c=>{
    gradient(c,12.32,1.7,'#988f88','#b8ada0')
    lettering(c,'숯불고기 주는 냉면집',5.8,.68,.89,9.15,'#8a5234')
    lettering(c,'SINCE 2006',8.53,1.29,.38,2.99,'#774327')
    c.fillStyle='#e6dfd2';c.fillRect(10.57,.09,1.64,1.52)
    lettering(c,'육 쌈',11.4,.46,.51,1.46,'#292526')
    lettering(c,'냉 면',11.4,1.19,.54,1.46,'#952628')
  })
  box(dark,7.55,-.21,10.68,13.99,.39,1.94)
  surface(7.55,-.416,10.68,13.9,1.86,c=>{
    gradient(c,13.9,1.86,'#43623d','#34512f')
    lettering(c,'O T S A L',7,.78,1.22,8,'#ddcd8a')
    lettering(c,'BRITISH  INDIAN  CURRY  HOUSE',7,1.56,.38,11,'#e3e5cc')
    lettering(c,'CURRY',12.86,.67,.34,1.74,'#efe7a4')
  })
  const blade=(y:number,h:number,bg:string,lines:string[],ink:string)=>{
    const m=surface(13.29,-1.08,y,2.11,h,c=>{
      c.fillStyle=bg;c.fillRect(0,0,2.11,h)
      lines.forEach((s,i)=>lettering(c,s,1.055,h*(i+.5)/lines.length,h/lines.length*.68,1.91,ink))
    })
    m.rotation.y=Math.PI/2
    box(dark,13.15,-1.08,y,.19,2,h)
  }
  blade(7.06,2.1,'#f0eee5',['육 쌈','냉 면 2F'],'#852225')
  blade(10.53,4.34,'#456340',['OTSAL','INDIAN','CURRY'],'#e9dfad')
  blade(14.01,2.32,'#eeeae3',[...'ARTBOX'],'#ab262b')
  box(dark,15.34,-.26,5.7,2.41,.67,3.53)
  surface(15.34,-.61,5.7,2.41,3.53,c=>{
    gradient(c,2.41,3.53,'#e8e2d2','#f6f3ed')
    lettering(c,'안암부동산',1.2,.49,.46,2.27,'#19191f')
    lettering(c,'928-0100',1.2,1.02,.33,1.98,'#41302a')
    lettering(c,'육 쌈',1.2,1.86,.86,2.11,'#322d2a')
    lettering(c,'냉 면 ②',1.2,2.93,.8,2.21,'#992420')
  })
  // Northern service alley. The shop sign returns along the louvred wall.
  const side=(d:number,y:number,w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void)=>{
    surface(16.65,d,y,w,h,draw).rotation.y=Math.PI/2
  }
  for(let i=0;i<36;i++)box(silver,16.54,6.74,1.64+i*.121,.15,9.91,.045)
  side(3.21,4.58,2.83,2.45,c=>{
    gradient(c,2.83,2.45,'#eee8d9','#e6dbbc')
    lettering(c,'안 암',1.415,.51,.77,2.43,'#302e2e')
    lettering(c,'부 동 산',1.415,1.35,.76,2.51,'#302e2e')
    lettering(c,'928-0100',1.415,2.09,.46,2.57,'#241d1d')
  })
  side(7.5,4.58,4.26,2.45,c=>{
    gradient(c,4.26,2.45,'#fbf5e8','#ebdbcb')
    lettering(c,'숯불고기 한접시   냉면 한그릇',2.13,.31,.28,3.92,'#7a3e32')
    lettering(c,'육 쌈',2.13,1.01,.99,3.65,'#38282a')
    lettering(c,'냉 면   2F',2.13,1.94,.78,3.58,'#93282a')
  })
  box(dark,16.56,.92,1.89,.08,1.07,1.99)
  for(let j=0;j<14;j++)box(slate,16.61,.92,1.03+j*.13,.07,1.03,.023)
  box(gold,13.02,-.41,7.99,.07,.15,.14)
}

export function addArtbox(world:Group){
  const k=createRowKit(world,artbox)
  const {g,box,paint,ivory,grey,slate,lamp,glass,dark,silver,red,gold,surface,lettering,gradient,random}=k
  g.name=artbox.name;g.position.y=artbox.base
  const white=paint('#e8e6df'),blue=paint('#4e6995'),pink=paint('#d28f92')
  box(grey,8.25,5.85,-.24,16.5,11.7,.48)
  box(white,8.25,5.85,3.44,16.5,11.7,1.67)
  box(ivory,8.25,11.62,1.4,16.5,.16,2.8)
  for(const u of [.09,3.29,16.41])box(white,u,5.85,1.34,.18,11.7,2.68)
  box(slate,1.67,3.86,1.34,3.18,.17,2.68)
  for(const [l,r] of [[0,1.16],[2.87,3.39],[3.39,4.05],[8.14,9.06],[13.41,16.48]])
    box(l>3?white:slate,(l+r)/2,.05,1.33,r-l,.19,2.66)
  box(dark,8.25,-.14,4.22,16.65,.56,.14)
  for(const [l,r] of [[4.04,8.14],[10.94,13.42]]){
    box(glass,(l+r)/2,-.025,1.36,r-l,.04,2.49)
    for(const u of [l,r])box(slate,u,-.07,1.33,.075,.14,2.65)
    box(slate,(l+r)/2,-.07,.1,r-l,.15,.2)
  }
  for(const u of [9.06,10.94]){
    box(silver,u,.02,1.29,.07,.11,2.61)
    box(glass,u,.69,1.3,.05,1.3,2.51)
    box(silver,u,.99,1.2,.086,.05,.62)
  }
  for(const u of [5.6,9.9,14.2])box(lamp,u,5.61,2.57,.12,10.6,.059)
  const colors=[white,ivory,blue,pink,gold,red,grey]
  for(const {left,right,near,far} of artbox.plan.adjacent!.obstacles){
    const edge=near<1||far>10.5,w=right-left,d=far-near
    for(let j=0;j<(edge?7:4);j++){
      const h=.1+j*.33
      box(slate,left+w/2,near+d/2,h,w,d,.054)
      for(let u=left+.11;u<right-.09;u+=.214){
        const height=.18+.114*random()
        box(colors[Math.floor(random()*colors.length)],u,near+d/2,h+.03+height/2,.189,d-.07,height)
        box(white,u,near-.014,h,.14,.023,.042)
      }
    }
  }
  surface(9.95,-.078,3.4,13.03,1.52,c=>{
    gradient(c,13.03,1.52,'#d6d2cc','#f1ede9')
    lettering(c,'A R T B O',5.9,.79,.96,6.4,'#b3271e')
    for(const i of [-1,1]){
      c.save();c.translate(9.02,.8);c.rotate(i*.79)
      c.fillStyle=i<0?'#b1291b':'#393b3b';c.fillRect(-.51,-.13,1.02,.26);c.restore()
    }
  })
  surface(1.68,-.09,3.38,3.24,1.41,c=>{
    gradient(c,3.24,1.41,'#dfd8cd','#fcfbef')
    lettering(c,'숯불고기 한접시  냉면 한그릇',1.62,.22,.17,3,'#753632')
    lettering(c,'육 쌈 냉 면',1.62,.81,.65,2.97,'#372d2c')
  })
  // Pastel animal decals grouped beside the right display window.
  surface(14.91,-.064,1.32,2.9,2.56,c=>{
    c.fillStyle='#e6e3de';c.fillRect(0,0,2.9,2.56)
    c.strokeStyle='#37303a';c.lineWidth=.028
    const oval=(x:number,y:number,w:number,h:number,tint:string)=>{
      c.fillStyle=tint;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();c.stroke()
    }
    for(const [i,[x,y]] of [[.81,1.16],[1.86,.75],[2.26,1.58],[.59,2],[1.41,1.64]].entries()){
      const tint=['#c2d3df','#e4b9cc','#f2e8de','#b4c9d4','#e7b5af'][i]
      for(const side of [-1,1])oval(x+side*.22,y-.29,.115,i===1?.288:.124,tint)
      oval(x,y,.409,.342,tint)
      for(const side of [-1,1])oval(x+side*.137,y-.012,.014,.026,'#332b36')
      oval(x,y+.079,.044,.031,'#66515b')
    }
  })
  dining(k)
  k.f.attach(g)
  return {dispose(){world.remove(g);for(const r of k.resources)r.dispose()}}
}
