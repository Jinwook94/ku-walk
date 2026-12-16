import type { Group } from 'three'
import { createRowKit } from './ku-anam138'
import { cornerChicken,lensBollards,lensFrame,lensGrade,lensUnits } from './ku-goryeodae-92-layout'

export function addLensRow(world:Group){
  const k=createRowKit(world,lensFrame)
  const {box,round,paint,surface,gradient,lettering,random,grey,silver,lamp,ivory,glass,slate,dark,gold,wood}=k
  k.g.name='안암역 3번 출구 · 고려대로 92-1'
  const snow=paint('#f1efe7'),teal=paint('#526d6b'),smoke=paint('#344b52'),red=paint('#96393b')
  const steel=paint('#b5b8ba'),tile=paint('#c6b6aa'),blue=paint('#394c7f'),pale=paint('#ddd7ce')
  function plaque(u:number,d:number,y:number,w:number,h:number,bg:string,text:string,ink:string,size=h*.66){
    return surface(u,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w*.5,h*.522,size,w*.917,ink)
    })
  }
  function bay(l:number,r:number,d:number,y:number,h:number,n:number,opaque=false){
    const w=r-l,u=(r+l)*.5
    if(opaque)box(smoke,u,d+.041,y,w,.11,h)
    box(glass,u,d-.059,y,w,.04,h)
    surface(u,d-.094,y,w,h,c=>{
      gradient(c,w,h,'#98b9d4','#59645f')
      for(let j=0;j<17;j++){
        const x=random()*w,t=h*(.41+random()*.37)
        c.fillStyle='#e0dace62';c.fillRect(x,t,.713,h-t)
        c.fillStyle='#22374266'
        for(let v=t+.08;v<h;v+=.232)c.fillRect(x+.049,v,.58,.123)
      }
      for(let i=0;i<96;i++){
        c.fillStyle='#29382546';c.beginPath()
        c.arc(random()*w,h*.75+random()*.25*h,random()*.31,0,2*Math.PI);c.fill()
      }
    },opaque?.76:.23)
    for(let j=0;j<=n;j++)box(steel,l+j*w/n,d-.115,y,.057,.081,h+.11)
    for(const dir of [-1,1])box(steel,u,d-.123,y+h*.5*dir,w+.058,.13,.064)
  }
  for(const [index,{a,b,y,depth,door,fixtures}] of lensUnits.entries()){
    const u=(a+b)/2,w=b-a
    k.finishedFloor(tile,index?wood:pale,u,depth/2,y,w,depth,1.076,.036)
    for(const x of [a+.056,b-.056])box(snow,x,depth/2,y+1.533,.112,depth,3.066)
    box(ivory,u,depth+.09,y+1.53,w,.18,3.06)
    box(snow,u,depth/2,y+2.872,w,depth,.18)
    for(const x of [u-1.43,u+1.43])for(let j=0;j<4;j++)box(lamp,x,1.18+j*2.15,y+2.772,1.484,.23,.071)
    for(const [l,r] of [[a+.116,door-.718],[door+.718,b-.113]]){
      bay(l,r,-.033,y+1.347,2.621,Math.ceil((r-l)/1.309))
      box(index?teal:snow,(l+r)/2,-.15,y+.104,r-l,.147,.208)
    }
    for(const s of [-1,1]){
      const x=door+s*.714
      box(glass,x,.35,y+1.301,.042,.7,2.602)
      for(const h of [.078,2.57])box(steel,x,.35,y+h,.076,.698,.096)
      box(steel,x,.675,y+1.321,.063,.059,2.641)
      box(index?gold:silver,x-.06*s,.555,y+1.28,.047,.039,.702)
    }
    for(const [l,r,near,far] of fixtures){
      const x=(l+r)/2,d=(near+far)/2,tall=far-near>3
      box(index?wood:snow,x,d,y+.465,r-l,far-near,.93)
      box(index?ivory:steel,x,d,y+.945,r-l+.017,far-near+.021,.062)
      if(tall){
        for(let j=0;j<4;j++){
          box(snow,x,d,y+1.024+j*.339,r-l,far-near,.045)
          for(let p=near+.139;p<far;p+=.271)box([teal,pale,red,blue][Math.floor(random()*4)],x,p,y+1.151+j*.339,.168,.158,.212)
        }
      }else if(index){
        for(let j=0;j<5;j++)for(let n=0;n<3;n++){
          box([teal,pale,red,blue][(j+n)%4],l+.21+.219*j,d+(n-1)*.21,y+1.042,.166,.147,.124)
        }
      }else for(let j=0;j<4;j++){
        const x1=l+.21+.34*j
        box(silver,x1,d,y+1.036,.104,.131,.123)
        box(dark,x1,d-.036,y+1.135,.119,.021,.202)
        box(j%2?blue:red,x1,d-.052,y+1.135,.106,.018,.172)
      }
    }
    plaque(u,depth-.02,y+1.886,w*.64,.82,index?'#536869':'#ece9ea',index?'EYEDENTITY LENS':'T world',index?'#e8d4ab':'#354687')
  }
  box(snow,4.255,-.113,30.69,8.51,.416,1.059)
  surface(4.255,-.331,30.69,8.43,.978,c=>{
    gradient(c,8.43,.978,'#eeeeee','#dddce2')
    lettering(c,'T',4.21,.49,.872,1.17,'#423ca0')
    lettering(c,'T WORLD',7.31,.721,.104,1.277,'#302f32')
  })
  plaque(.526,-.237,29.33,.483,.316,'#345685','92-1','#fff')
  for(let i=0;i<3;i++)plaque(1.533+i*.731,-.212,28.91,.691,.933,i%2?'#4a5891':'#efebe6',i===1?'5G':'T world',i===1?'#fff':'#48468f',.217)
  box(snow,9.925,4.81,29.013,2.83,9.62,4.33)
  bay(8.79,11.04,-.092,28.749,2.59,2,true)
  plaque(9.925,-.232,30.553,2.78,1.254,'#ddd7d0','FUSION','#2b2120',.398)
  plaque(10.429,-.244,30.283,.69,.316,'#ddd7d0','Bar','#7b4e3c')
  const mosaic=(u:number,y:number,w:number,h:number)=>{
    surface(u,-.261,y,w,h,c=>{
      gradient(c,w,h,'#476263','#586f6e')
      c.fillStyle='#a6b6a86a'
      for(let j=0;j<w;j+=.116)c.fillRect(j,0,.007,h)
      for(let j=0;j<h;j+=.116)c.fillRect(0,j,w,.007)
      if(w>2){
        lettering(c,'LENS',w*.49,h*.391,.42,2.34,'#ebd6aa')
        lettering(c,'EYEDENTITY LENS',w*.49,h*.739,.126,2.16,'#e6d7b6')
      }
    })
  }
  box(teal,14.595,-.083,30.522,6.51,.347,1.28)
  mosaic(14.595,30.522,6.51,1.28)
  for(const x of [11.55,17.64]){
    box(teal,x,-.128,28.575,.416,.262,2.619)
    mosaic(x,28.575,.417,2.62)
  }
  box(red,13.69,-.506,27.343,1.472,.743,.048)
  for(const x of [12.13,15.24])plaque(x,-.221,28.892,.891,.491,'#e9e6df','1 + 1','#2b3333',.198)
  // Three-storey glazed street wall with an irregular lattice in front of the panes.
  box(pale,8.925,4.775,33.309,17.85,9.55,4.48)
  box(tile,4.255,5.86,36.974,8.51,7.39,2.986)
  bay(.277,8.235,2.091,36.82,1.498,6,true)
  box(silver,4.255,5.86,38.532,8.71,7.55,.148)
  bay(.124,17.704,-.116,33.33,4.13,11,true)
  box(snow,8.925,-.25,33.222,17.91,.227,.191)
  for(const u of [.07,3.19,6.54,10.86,14.62,17.78])box(snow,u,-.347,33.353,.099,.102,4.251)
  const brace=(a:number,b:number,c:number,d:number)=>box(snow,(a+c)/2,-.42,(b+d)/2,Math.hypot(a-c,b-d),.144,.122,Math.atan2(d-b,c-a))
  for(const [a,b,c,d] of [[.1,34.1,4.43,31.2],[.16,32.1,7.63,35.43],[2.58,31.21,5.1,35.43],
    [6.21,35.43,10.82,31.19],[7.1,31.21,13.14,35.43],[9.81,35.43,14.57,31.16],
    [13.9,31.18,17.73,35.43],[12.77,35.43,17.82,32.16]])brace(a,b,c,d)
  box(steel,8.925,-.16,35.52,18.23,.903,.17)
  box(red,8.925,-.629,35.551,18.24,.046,.068)
  // Street-facing return of the lens shop beneath the open gable.
  const side=(d:number,y:number,w:number,h:number,bg:string,text:string,ink:string,size:number)=>{
    plaque(17.985,d,y,w,h,bg,text,ink,size).rotation.y=Math.PI/2
  }
  side(2.61,30.521,5.17,1.247,'#496263','LENS','#e9d5af',.423)
  side(2.61,28.659,4.71,2.295,'#d6dfe9','EYEDENTITY  LENS','#293957',.263)
  for(const y of [32.01,34.14]){
    box(smoke,17.914,2.679,y,.089,4.885,1.606)
    for(let i=0;i<=3;i++)box(snow,17.979,.238+i*1.629,y,.114,.09,1.744)
  }
  const cafe=22.845,base=cornerChicken.base
  box(tile,cafe,7.43,33.468,9.47,7.06,8.034)
  k.finishedFloor(tile,wood,cafe,7.43,base,9.47,7.06,.88,.024)
  for(const x of [18.165,27.525])box(ivory,x,7.43,28.31,.11,7.06,2.48)
  box(ivory,cafe,10.854,28.31,9.47,.212,2.48)
  for(const [a,b] of [[18.24,23.84],[25.22,27.45]])bay(a,b,3.81,28.294,2.284,Math.ceil((b-a)/1.26))
  for(const x of [23.81,25.25]){
    box(glass,x,4.258,28.277,.053,.714,2.352)
    box(steel,x,4.608,28.277,.081,.056,2.352)
  }
  box(red,24.53,3.47,27.133,1.38,.72,.057)
  for(const {left,right,near,far} of cornerChicken.plan.obstacles){
    const x=(left+right)/2,d=(near+far)/2+3.9
    box(red,x,d,base+.303,right-left,far-near,.606)
    box(wood,x,d,base+.703,right-left,far-near,.194)
    if(right<23)for(let j=0;j<6;j++)round(ivory,left+.384+j*.617,d,base+.831,.116,.048)
  }
  for(let j=0;j<3;j++)box(lamp,cafe,5.16+j*1.86,29.426,3.14,.264,.058)

  for(let j=0;j<11;j++)box(silver,18.16+j*.934,3.881,32.45,.026,.046,10.04)
  for(let j=0;j<17;j++)box(grey,cafe,3.874,32.37+j*.306,9.47,.052,.015)
  for(const [h,w] of [[31.57,1.431],[36.02,1.09]])bay(18.26,27.39,3.822,h,w,6,true)
  box(blue,cafe,3.699,33.61,9.54,.49,1.321)
  plaque(cafe,3.438,33.61,9.48,1.27,'#254480','서울의원   내과 · 이비인후과','#f6dc78',.645)
  plaque(cafe,3.432,29.89,9.51,1.025,'#ac4928','삼 성 치 킨','#f7e9bf',.625)
  box(red,cafe,3.7,29.89,9.47,.502,1.077)
  for(const [j,text] of ['생맥주','단체석완비','포장','순살치킨'].entries())
    plaque(18.88+j*1.08,3.582,28.52,.981,1.33,j%2?'#f4bb47':'#e6e2d7',text,'#82362c',.306)
  for(const y of [28.21,31.56,36.02]){
    box(smoke,27.599,7.35,y,.08,6.48,y<30?2.29:1.11)
    for(let j=0;j<6;j++)box(silver,27.69,4.19+j*1.285,y,.104,.063,y<30?2.29:1.11)
  }
  for(const [y,bg,text] of [[33.61,'#254480','서울의원'],[29.89,'#ac4928','삼성치킨']] as const)
    plaque(27.68,7.39,y,6.777,1.11,bg,text,'#fff').rotation.y=Math.PI/2
  box(silver,cafe,7.46,37.615,9.73,7.34,.291)
  const colors=[pale,steel,grey,tile]
  for(let i=0;i<88;i++){
    const u=(i+.5)*27.58/88
    const start=i>=46 || i<=4?-18:-8,end=i>=57?12:0
    for(let j=start;j<end;j++){
      const d=(j+.5)*.323
      const tactile=j===-5 || (i===49 && j< -5) || (i===62 && j< -5)
      box(tactile?gold:colors[Math.floor(4*random())],u,d,lensGrade(u,d)-.229,.311,.321,.458,-.0159)
    }
  }
  for(const u of lensBollards){
    const y=lensGrade(u,-4.92)
    round(slate,u,-4.92,y+.403,.082,.806)
    for(const t of [.625,.72])round(steel,u,-4.92,y+t,.089,.042)
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
