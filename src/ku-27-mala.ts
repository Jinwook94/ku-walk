import {CylinderGeometry,Mesh} from 'three'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {malaFirst,malaSteps,malaTread,malaRiser,malaTop,malaFloor,malaTables,malaRows} from './ku-27-mala-layout'

// The exterior and direction of approach are observed. Interior dimensions
// and fittings behind the landing are a reconstruction within the 22-3 shell.
export function drawMalaStair(k:RowKit,unit:Unit){
  const {box,paint,surface,round,silver,ivory,red,wood,dark,slate,grey,lamp,gold,lettering}=k
  const {front:{base:y},w}=unit,m=w/2,F=malaFloor
  const enamel=paint('#8d1720'),plaster=paint('#e1d4b9'),stone=paint('#666466')
  const walnut=paint('#613322'),tile=paint('#b7ada0'),brick=paint('#78392d')
  box(stone,m,1.64,y-.49,w,3.28,.98)
  box(brick,m,.07,y+3.7,w,.24,2.06)
  box(brick,m,1.66,y+4.76,w,3.32,.23)
  box(slate,m,1.65,y+4.93,w+.09,3.39,.13)
  // Continue the upper brick courses across the strip cut out of the cafe.
  box(brick,m,3.31,F+3.17,w,.16,6.5)
  box(dark,m,3.18,F+1.82,1.62,.16,2.16)
  for(let j=0;j<4;j++)box(k.glass,m,3.09,F+1.08+j*.51,1.55,.06,.46)
  for(const x of [.22,w-.22]){
    box(enamel,x,1.63,y+2.4,.44,3.27,4.8)
    box(plaster,x,4.41,y+3.58,.44,2.28,5.42)
    box(red,x,.03,y+1.34,.42,.37,2.68)
    const text=x<m?'마라샹궈':'마라탕'
    surface(x,-.168,y+1.34,.39,2.52,c=>{
      k.gradient(c,.39,2.52,'#872331','#5d0c16')
      for(let j=0;j<text.length;j++)lettering(c,text[j],.195,.36+j*.54,.29,.34,'#fff1cd')
    },1,1,170)
  }
  box(enamel,m,-.21,y+3.09,w+.07,.34,.89)
  surface(m,-.394,y+3.09,w+.03,.86,c=>{
    k.gradient(c,w+.03,.86,'#b12d33','#831824')
    c.strokeStyle='#f1d4bc';c.lineWidth=.009;c.strokeRect(.052,.048,w-.071,.76)
    lettering(c,unit.label,m+.028,.42,.397,w-.19,'#ffeadb')
    lettering(c,'2F',.213,.154,.146,.235,'#ffcf44')
    lettering(c,'CHUNLA KUNGFU',m,.713,.085,1.58,'#fae5cd')
  },1,1,193)
  for(let i=0;i<malaSteps;i++){
    const h=y+(i+1)*malaRiser,d=malaFirst+i*malaTread
    box(stone,m,d+malaTread/2,(h+y)/2,w-.84,malaTread,h-y)
    box(grey,m,d+malaTread/2,h-.018,w-.84,malaTread,.036)
    for(const a of [.019,.039])box(silver,m,d+a,h+.002,w-.88,.008,.005)
    for(const side of [-1,1]){
      const x=m+side*.91
      if(i%4===0)round(silver,x,d+.13,h+.434,.021,.87)

    }
  }
  const run=malaSteps*malaTread,rise=malaSteps*malaRiser
  const tube=new CylinderGeometry(.031,.031,Math.hypot(run,rise),12)
  k.resources.push(tube)
  for(const x of [m-.91,m+.91]){
    const rail=new Mesh(tube,silver)
    rail.position.set(x,y+.875+(rise+malaRiser)/2,-(malaFirst+run/2))
    rail.rotation.x=-Math.atan2(run,rise)
    k.g.add(rail)
    round(silver,x,malaTop-.11,F+.435,.021,.87)
  }
  // Warm wall lights and tiled dado follow the climb.
  for(let i=0;i<5;i++){
    const d=.66+i*1.04,a=y+1.89+i*.66
    box(slate,.456,d,a,.041,.299,.32)
    box(lamp,.49,d,a,.036,.232,.215)
  }
  // Separate landing and dining slabs leave the full stair open.
  box(tile,m,(9.64+malaTop)/2,F-.093,w,9.64-malaTop,.186)
  box(tile,-3.75,6.55,F-.093,7.5,6.1,.186)
  box(plaster,-2.29,6.49,F+2.98,10.36,6.21,.145)
  box(plaster,-2.29,9.635,F+1.47,10.36,.15,2.94)
  box(plaster,-7.427,6.56,F+1.47,.134,6.19,2.94)
  box(plaster,2.658,7.59,F+1.47,.456,4.13,2.94)
  box(plaster,.155,8.65,F+1.47,.57,1.84,2.94)
  box(plaster,.155,4.51,F+1.47,.57,2.08,2.94)
  for(const d of [5.55,7.73])box(walnut,.13,d,F+1.31,.62,.085,2.62)
  box(walnut,.13,6.64,F+2.63,.62,2.26,.26)
  for(const a of [1.97,2.41])box(silver,.49,6.64,F+a,.058,2.23,.038)
  for(let i=0;i<11;i++)box(enamel,.469,5.66+i*.196,F+2.204,.037,.182,.415)
  // Floor joints continue through the dining-room doorway.
  for(let i=0;i<16;i++){
    const x=-7.24+i*.614,near=x<0?3.59:malaTop
    box(k.grey,x,(near+9.57)/2,F+.002,.009,9.57-near,.004)
  }
  for(let i=0;i<10;i++){
    const d=3.79+i*.611,end=d<malaTop?0:2.425
    box(k.grey,(end-7.35)/2,d,F+.002,end+7.35,.009,.004)
  }
  for(const h of [.13,.88,2.83]){
    box(walnut,-7.337,6.58,F+h,.049,6.015,.061)
    box(walnut,-3.73,9.536,F+h,7.22,.05,.061)
  }
  for(let i=0;i<30;i++){
    box(wood,-7.327,3.71+i*.195,F+.51,.034,.187,.709)
    box(wood,-7.213+i*.233,9.535,F+.51,.225,.04,.709)
  }
  for(const [i,x] of malaTables.entries()){
    box(walnut,x,9.491,F+1.84,1.33,.061,1.29)
    surface(x,9.45,F+1.84,1.27,1.216,c=>{
      k.gradient(c,1.27,1.216,'#322821','#171415')
      lettering(c,['마라탕','마라샹궈','꿔바로우'][i],.635,.175,.151,1.08,'#fff6e1')
      for(const [j,color] of ['#eee9cd','#a99b86','#ae391d'].entries()){
        c.fillStyle=color;c.beginPath();c.arc(.635,.716,.391-.034*j,0,Math.PI*2);c.fill()
      }
      for(let j=0;j<135;j++){
        const angle=2.4*j,r=.025*Math.sqrt(j)
        c.fillStyle=['#6e832b','#f5c68b','#9b351b','#eee4b1','#ca481d'][j%5]
        c.beginPath();c.ellipse(.635+Math.sin(angle)*r,.716+Math.cos(angle)*r,.046,.021,angle,0,2*Math.PI);c.fill()
      }
    },1,1,144)
  }
  // A continuous band of windows and low timber cladding faces the alley.
  box(walnut,-3.74,3.56,F+.44,7.48,.12,.88)
  box(plaster,-3.74,3.56,F+2.71,7.48,.12,.46)
  for(let j=0;j<6;j++){
    const x=-.62-j*1.246
    box(k.glass,x,3.55,F+1.68,1.226,.039,1.62)
    box(dark,x-.61,3.56,F+1.68,.05,.12,1.65)
    box(silver,x,3.57,F+1.26,1.22,.047,.033)
  }
  for(const u of malaTables){
    for(const d of malaRows){
      box(walnut,u,d,F+.385,.14,.14,.77)
      box(wood,u,d,F+.771,.87,.94,.077)
      box(dark,u,d,F+.032,.56,.57,.052)
      for(const side of [-1,1]){
        const v=u+side*.591
        box(enamel,v,d,F+.452,.35,.46,.074)
        box(walnut,u+side*.748,d,F+.687,.04,.46,.52)
        for(const offset of [-.17,.17])box(walnut,v,d+offset,F+.213,.055,.052,.426)
        round(ivory,u+.21*side,d,F+.844,.121,.065)
        for(let j=0;j<2;j++)box(walnut,u+.204*side,d+.17+j*.031,F+.819,.277,.012,.014)
      }
      box(walnut,u+.23,d-.33,F+.89,.188,.132,.145)
      box(ivory,u+.23,d-.33,F+.999,.115,.018,.089)
      round(dark,u,d-.32,F+.86,.082,.099)
      round(red,u,d-.32,F+.918,.064,.019)
      round(walnut,u,d,F+2.64,.018,.59)
      round(enamel,u,d,F+2.331,.211,.221)
      round(lamp,u,d,F+2.21,.178,.034)
    }
    box(lamp,u,6.6,F+2.88,1.21,.094,.036)
  }
  for(const d of [4.61,8.49]){
    box(walnut,-7.312,d,F+1.73,.063,.88,1.64)
    for(let a=0;a<7;a++)box(wood,-7.254,d-.348+a*.116,F+1.73,.074,.067,1.495)
  }
  box(walnut,-7.335,6.58,F+1.72,.054,2.57,.98)
  const board=surface(-7.292,6.58,F+1.72,2.49,.914,c=>{
    k.gradient(c,2.49,.914,'#a62326','#791218')
    lettering(c,'천라쿵푸',1.245,.354,.386,2.22,'#ffeadb')
    lettering(c,'마라탕   ·   마라샹궈',1.245,.718,.127,2.11,'#ffe398')
  })
  board.rotation.y=Math.PI/2
  box(walnut,-.65,4.55,F+.538,.92,1.76,1.076)
  box(slate,-.65,4.55,F+1.096,.97,1.82,.069)
  box(dark,-.62,4.79,F+1.324,.11,.48,.421)
  // Ingredient case behind the landing. Keep its footprint in malaFixtures.
  box(silver,.72,8.92,F+.428,3.09,1.26,.856)
  box(dark,.72,9.45,F+1.45,3.08,.13,1.14)
  box(silver,.72,8.92,F+2.06,3.09,1.22,.126)
  const ingredients=[k.green,k.leaf,ivory,wood,gold,red]
  for(let j=0;j<3;j++){
    const h=F+.876+j*.367
    box(lamp,.72,8.46,h+.319,2.97,.057,.029)
    for(let i=0;i<7;i++){
      const x=-.564+i*.424
      box(slate,x,8.85,h,.393,.93,.094)
      for(let a=0;a<8;a++)round(ingredients[(j*3+i)%6],x+.083*(a%2?1:-1),8.54+Math.floor(a/2)*.201,h+.082,.076,.099)
    }
  }
}
