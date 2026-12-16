import {CylinderGeometry,Mesh} from 'three'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'

// Hill-side stonework, service courts and the two different grade levels
// under The Classic. Frontage coordinates follow the collision recesses.
export function northBend(k:RowKit,unit:Unit){
  const {label,w,depth:d,front,floors}=unit
  const classic=label==='THE CLASSIC',tower=label==='후천타워',waffle=label==='Waffle Alley'
  const pink=label==='BIYA 부대찌개'
  if(!classic&&!tower&&!waffle&&!pink)return false
  const {box,paint,glass,ivory,silver,slate,grey,dark,lamp,wood,red,round,surface,lettering,random}=k
  const frame=paint('#232730'),pane=paint('#425266'),sky=paint('#5e849e')
  const wall=paint(waffle?'#b2afa9':pink?'#c89884':tower?'#c2babb':'#f3f2ed')
  const y=front.base,m=w/2,top=waffle?12.76:3.57+(floors-1)*3.08
  const lintel=classic?3.33:waffle?2.79:2.74
  const color=waffle?'#bab7b3':pink?'#bc8b78':tower?'#c6c1be':'#eceae5'
  box(wall,m,d/2,y+(top+lintel)/2,w,d,top-lintel)
  box(grey,m,d/2,y+top,w+.12,d+.14,.156)
  box(wall,m,.058,y+top+.138,w,.16,.344)
  const stone=(length:number,side:number)=>{
    const h=top-lintel
    const skin=surface(side===0?m:side<0?-.008:w+.008,side===0?-.008:d/2,y+lintel+h/2,length,h,c=>{
      c.fillStyle='#867968';c.fillRect(0,0,length,h)
      const bw=pink?1.12:1.43,bh=pink?.56:.74
      for(let row=0;row*bh<h;row++)for(let col=0;col*bw<length;col++){
        const x=col*bw,v=row*bh
        c.fillStyle=color;c.fillRect(x,v,bw-.014,bh-.014)
        c.fillStyle='rgba(35,28,21,'+(.08+random()*.116)+')';c.fillRect(x,v,bw-.014,bh-.014)
        for(let j=0;j<36;j++)c.fillRect(x+random()*bw,v+random()*bh,.012,.019)
      }
    },1,1,48)
    if(side)skin.rotation.y=side*Math.PI/2
  }
  stone(w,0)
  for(const side of [-1,1])stone(d,side)
  const window=(x:number,a:number,width:number,h:number,bars=false)=>{
    box(frame,x,-.06,y+a,width+.118,.12,h+.14)
    box(pane,x,-.131,y+a,width,.028,h)
    if(width>1)box(dark,x,-.161,y+a,.05,.06,h)
    if(width>1&&random()>.33)box(grey,x-width*.275,-.155,y+a,.405*width,.015,h-.048)
    box(silver,x,-.087,y+a-h/2-.076,width+.23,.264,.067)
    if(bars){
      for(let u=-width/2;u<width/2;u+=.125)box(frame,x+u,-.25,y+a,.019,.02,h+.14)
      for(const b of [-.45,.45])box(frame,x,-.249,y+a+b*h,width+.15,.038,.028)
    }
  }
  const ac=(x:number,h:number)=>{
    box(ivory,x,-.313,y+h,.856,.481,.618)
    box(grey,x,-.334,y+h-.349,.955,.682,.069)
    for(let q=0;q<10;q++)box(slate,x-.053,-.564,y+h-.225+q*.05,.609,.028,.019)
    box(silver,x+.478,-.196,y+h+.3,.046,.047,1.08)
  }
  const doorway=(x:number,z:number,a:number,width:number)=>{
    for(const side of [-1,1]){
      box(glass,x+side*width/4,z,a+1.14,width/2,.066,2.28)
      box(silver,x+side*.11,z-.078,a+1.05,.031,.048,.572)
    }
    for(const u of [-.5,0,.5])box(frame,x+width*u,z,a+1.14,.05,.111,2.31)
    box(frame,x,z,a+2.31,width,.14,.061)
  }
  if(waffle){
    const navy=paint('#233868'),join=12.58
    // Full-width glass around the corner, with a clear aisle to the west
    // shop. Its lintel and floor bridge the cadastral setback at the seam.
    box(slate,m,d/2,y-.97,w,d,1.94)
    box(wood,join/2,d/2,y-.034,join,d,.072)
    box(ivory,join/2,d/2,y+2.755,join,d,.07)
    for(const [a,b] of [[.05,2.83],[4.05,join]]){
      box(k.wall,(a+b)/2,d-.07,y+1.38,b-a,.137,2.76)
    }
    box(wood,3.44,d+.08,y-.037,1.22,.42,.074)
    box(ivory,3.44,d+.08,y+2.75,1.22,.42,.072)
    box(wall,join,d/2,y+1.4,.16,d,2.81)
    const {doorLeft:l,doorRight:r}=front.plan
    for(const [a,b] of [[.05,l],[r,join-.08]]){
      box(glass,(a+b)/2,0,y+1.31,b-a,.045,2.56)
      const n=Math.ceil((b-a)/1.73)
      for(let j=0;j<=n;j++)box(frame,a+(b-a)*j/n,-.037,y+1.31,.054,.079,2.62)
    }
    box(glass,r-.05,.739,y+1.26,.043,1.47,2.52)
    box(silver,r-.11,1.202,y+1.16,.041,.04,.543)
    box(glass,0,d/2,y+1.32,.042,d,2.62)
    for(let j=0;j<=4;j++)box(frame,0,j*d/4,y+1.32,.071,.054,2.67)
    for(const h of [.082,2.57]){
      box(frame,.02,d/2,y+h,.061,d,.101)
      for(const [a,b] of [[.01,l],[r,join]])box(frame,(a+b)/2,-.03,y+h,b-a,.077,.101)
    }
    for(const x of [1.69,5.02])for(const t of [1.68,2.71]){
      box(wood,x,t,y+.753,.73,.64,.074)
      round(frame,x,t,y+.37,.055,.74)
      for(const s of [-1,1]){
        box(wood,x+s*.52,t,y+.447,.31,.44,.078)
        box(dark,x+s*.52,t,y+.21,.05,.05,.42)
        box(wood,x+s*.658,t,y+.636,.047,.45,.38)
      }
    }
    box(wood,10.47,2.67,y+.48,3.74,1.68,.96)
    box(ivory,10.47,2.67,y+.99,3.78,1.71,.088)
    box(glass,10.37,1.925,y+1.28,2.94,.047,.51)
    for(let i=0;i<7;i++){
      round(ivory,9.15+i*.409,2.26,y+1.078,.173,.077)
      round(i%2?wood:k.gold,9.15+i*.409,2.26,y+1.153,.132,.081)
    }
    for(let j=0;j<4;j++)box(lamp,1.56+3*j,d*.46,y+2.688,.111,4.29,.055)
    box(navy,join/2,-.24,y+2.97,join,.467,.78)
    box(navy,-.24,d/2,y+2.97,.48,d,.78)
    const fascia=(length:number,west:boolean)=>{
      const sign=surface(west?-.49:join/2,west?d/2:-.49,y+2.97,length,.751,c=>{
        k.gradient(c,length,.751,'#263466','#182344')
        c.fillStyle='#e6e2d7';c.font='italic .49px Georgia, serif';c.textAlign='center';c.textBaseline='middle'
        c.fillText('Waffle Alley',length*.47,.396)
        if(!west)lettering(c,'정경대점',length-.988,.452,.194,1.25,'#e0e4eb')
        c.strokeStyle='#d7dce7';c.lineWidth=.016
        c.translate(length*.47+1.74,.386);c.rotate(-.37)
        c.beginPath();c.arc(0,0,.271,0,Math.PI*2);c.stroke()
        for(const a of [-.12,0,.12]){c.strokeRect(a,-.209,.002,.418);c.strokeRect(-.209,a,.418,.002)}
      },1,1,138)
      if(west)sign.rotation.y=-Math.PI/2
    }
    fascia(join,false);fascia(d,true)
    box(navy,join/2,-.48,y+2.552,join,1.02,.091)
    box(silver,join/2,-.99,y+2.498,join,.06,.046)
    for(let j=0;j<8;j++)window(.82+j*1.552,4.62,1.436,2.32)
    for(const h of [3.6,3.85,4.1,4.35])box(frame,join/2,-.55,y+h,join,.055,.027)
    for(let j=0;j<9;j++)box(frame,.08+j*1.547,-.55,y+3.88,.033,.038,1.03)
    box(slate,join/2,-.24,y+5.98,join,.87,.32)
    for(let j=0;j<2;j++)for(let i=0;i<4;i++)window(1.6+i*3.56,7.55+j*3.01,2.14,1.56)
    const casa=(join+w)/2
    box(slate,casa,d/2,y+1.36,w-join,d,2.73)
    box(pane,casa,-.086,y+2.63,2.17,.135,5.21)
    doorway(casa,-.22,y,2.17)
    for(const x of [join+.11,w-.11])box(ivory,x,-.183,y+2.81,.22,.48,5.62)
    box(ivory,casa,-.17,y+5.31,w-join,.53,.61)
    surface(casa,-.448,y+5.34,2.66,.486,c=>lettering(c,'CASA 1517',1.33,.25,.351,2.48,'#28252a'),.999)
    for(let i=0;i<7;i++)box(silver,join+.433,-.406,y+.674+i*.121,.493,.251,.102)
    for(const x of [1.11,3.72,9.39,11.66]){
      box(silver,x,-.576,y+.241,.715,.059,.064)
      for(const a of [-.317,.317])round(silver,x+a,-.576,y+.117,.04,.234)
    }
    return true
  }
  if(pink){
    const granite=paint('#503c38')
    box(granite,m,d/2,y-.79,w,d,1.58)
    box(granite,m,d-.15,y+1.41,w,.3,2.82)
    const {doorLeft:l,doorRight:r,rightDoor}=front.plan
    const {near,far}=rightDoor!
    const bronze=paint('#463a36'),cream=paint('#dfd5bf')
    box(granite,3.39,d/2,y+1.4,.4,d,2.8)
    box(granite,.12,d/2,y+1.4,.24,d,2.8)
    box(cream,9.4,d/2,y+2.698,11.7,d,.085)
    box(slate,9.39,d/2,y-.025,11.64,d,.051)
    for(const [a,b] of [[3.58,8.79],[9.22,l],[r,w-.39]]){
      box(glass,(a+b)/2,-.018,y+1.27,b-a,.067,2.52)
      for(let i=0;i<3;i++)box(frame,a+i*(b-a)/2,-.063,y+1.38,.055,.105,2.76)
      for(const h of [.07,2.26])box(frame,(a+b)/2,-.049,y+h,b-a,.081,.083)
    }
    for(const [a,b] of [[.39,near],[far,8.91]]){
      box(glass,w-.061,(a+b)/2,y+1.287,.063,b-a,2.51)
      for(let i=0;i<3;i++)box(frame,w-.06,a+i*(b-a)/2,y+1.36,.109,.062,2.72)
      for(const h of [.08,2.27])box(frame,w-.058,(a+b)/2,y+h,.08,b-a,.073)
    }
    box(granite,w-.18,9.27,y+1.36,.36,.735,2.72)
    box(granite,w-.186,.181,y+1.39,.406,.417,2.78)
    box(granite,9.005,.079,y+1.39,.426,.489,2.78)
    box(granite,m,-.088,y+2.802,w,.324,.564)
    box(granite,w+.038,d/2,y+2.802,.374,d,.564)
    box(glass,r-.029,.714,y+1.15,.053,1.42,2.31)
    box(silver,r-.092,1.19,y+1.12,.043,.057,.664)
    box(glass,w-.714,far-.035,y+1.15,1.42,.037,2.31)
    box(silver,w-1.19,far-.091,y+1.12,.057,.043,.664)
    // Square blade at the junction, legible approaching along either street.
    box(dark,w+.769,.239,y+2.94,1.145,1.145,1.1)
    const blade=(x:number,z:number,angle:number)=>{
      const face=surface(x,z,y+2.94,1.126,1.075,c=>{
        k.gradient(c,1.126,1.075,'#332932','#211f23')
        lettering(c,'B I Y A',.563,.431,.416,1.022,'#efece4')
        lettering(c,'부대찌개 전문점',.563,.764,.133,1.035,'#efece4')
      },1,1,168)
      face.rotation.y=angle
    }
    blade(w+.769,-.344,0);blade(w+.769,.822,Math.PI)
    blade(w+1.352,.239,Math.PI/2)
    for(const x of [5.11,7.74,13.83])for(const z of [1.65,6.34]){
      box(wood,x,z,y+.782,.85,1.236,.084)
      box(bronze,x,z,y+.392,.17,.24,.784)
      round(slate,x,z,y+.855,.245,.071)
      round(granite,x,z,y+.911,.214,.084)
      round(red,x,z,y+.959,.187,.018)
      for(const side of [-1,1]){
        box(bronze,x+side*.611,z,y+.433,.374,1.19,.084)
        box(wood,x+side*.77,z,y+.694,.056,1.18,.512)
        for(const a of [-.46,.46]){
          box(frame,x+side*.611,z+a,y+.211,.052,.048,.423)
          round(ivory,x+side*.244,z+a,y+.849,.091,.068)
        }
      }
      box(lamp,x,z,y+2.615,.129,1.17,.051)
    }
    box(bronze,9.26,8.774,y+.475,11.22,1.31,.95)
    box(cream,9.26,8.774,y+.981,11.22,1.41,.062)
    box(wood,9.77,6.69,y+.521,1.15,2.24,1.042)
    box(frame,9.77,6.16,y+1.232,.48,.164,.364)
    surface(9.41,9.28,y+1.858,4.41,1.01,c=>{
      k.gradient(c,4.41,1.01,'#262528','#241c20')
      lettering(c,'BIYA   부대찌개',2.205,.51,.443,3.73,'#f1eee4')
    })
    doorway(1.69,1.16,y,2.48)
    box(granite,1.72,-.14,y+2.94,3.48,.94,.49)
    box(grey,1.72,-.14,y+3.24,3.66,.99,.092)
    for(let j=0;j<4;j++){
      for(const x of [6.36,12.38])window(x,4.27+j*3.061,2.24,1.46)
      const a=y+4.27+j*3.061
      box(frame,w+.067,4.81,a,.115,2.48,1.56)
      box(sky,w+.142,4.81,a,.034,2.34,1.41)
      box(silver,w+.176,4.81,a,.053,.044,1.42)
      window(1.76,4.69+j*3.028,1.72,2.89)
    }
    return true
  }
  const recesses=front.plan.recesses!
  const pier=(a:number,b:number)=>{
    box(wall,(a+b)/2,d/2,y+(lintel-2.16)/2,b-a,d,lintel+2.16)
  }
  let edge=0
  for(const [i,bay] of recesses.entries()){
    const {left:l,right:r,depth:t,floor}=bay
    const span=r-l,x=(l+r)/2,a=y+floor
    pier(edge,l);edge=r
    box(slate,x,t/2,a-1.1,span,t,2.2)
    box(k.wall,x,t/2,a-.034,span,t,.067)
    box(wall,x,(t+d)/2,y+.83,span,d-t,lintel*2-.83)
    for(let v=.42;v<t;v+=.46)box(grey,x,v,a+.002,span,.012,.005)
    for(let u=l+.38;u<r;u+=.574)box(grey,u,t/2,a+.002,.012,t,.005)
    const ceiling=y+Math.min(lintel,bay.height)
    box(wall,x,t/2,(ceiling+y+lintel)/2-.014,span,t,y+lintel-ceiling+.037)
    box(lamp,x,t*.47,ceiling-.057,.107,t*.52,.034)
    if(i===1){
      doorway(x,t-.131,a,span-.08)
      box(frame,x,t-.066,a+1.17,span,.06,2.33)
    }else if(tower){
      for(let j=0;j<19;j++)box(frame,l+.17+j*(span-.34)/18,t-.12,a+1.03,.045,.05,2.06)
      for(const h of [.15,1.18,2.02])box(dark,x,t-.13,a+h,span,.06,.057)
    }else{
      for(const u of [l+.412,r-.412]){
        box(ivory,u,t*.56,a+.019,.074,t*.81,.023)
        box(dark,u,t-.635,a+.073,.68,.19,.146)
        for(const side of [-1,1])box(k.gold,u+side*.18,t-.636,a+.148,.093,.2,.02)
      }
      box(grey,x,t-.063,a+.5,span,.08,.99)
    }
  }
  pier(edge,w)
  if(classic){
    const center=6.395
    for(let i=0;i<5;i++){
      box(frame,.71+i*.883,5.789,y+1.824,.058,.105,2.495)
      if(i<4)box(glass,1.152+i*.883,5.792,y+1.824,.842,.051,2.49)
    }
    for(const x of [5.199,7.595])box(wall,x,-.207,y+1.53,.457,.51,3.06)
    box(wall,center,-.202,y+3.052,3.98,.52,.965)
    surface(center,-.487,y+3.101,3.55,.55,c=>lettering(c,'THE CLASSIC',1.775,.29,.382,3.22,'#1b1c21'),.999)
    box(frame,center,-.472,y+2.864,3.15,.144,.056)
    for(let i=0;i<4;i++){
      const a=4.74+i*3.08
      for(const x of [2.36,9.88])window(x,a,2.17,1.345)
      for(const x of [4.947,7.69])window(x,a,.53,.52)
      box(frame,center,-.052,y+a,.641,.091,2.51)
      for(let j=0;j<12;j++)box(slate,center,-.127,y+a-1.12+.194*j,.615,.074,.021)
      for(let v=1.3;v<d;v+=2.58){
        box(frame,-.049,v,y+a,.105,1.702,.65)
        box(pane,-.114,v,y+a,.04,1.57,.56)
      }
    }
  }else{
    const center=7.725
    for(let i=0;i<4;i++){
      const a=1.68+i*3.063
      for(const x of [5.36,10.08])window(x,a,.922,.802,i<2)
      if(i)window(2.58,a,2.35,1.286,i===1)
      window(13.2,a,2.42,1.31,i<2)
      if(i>0)ac(14.09,a-.987)
      if(i===1)ac(13.14,a-.987)
    }
    const curve=(radius:number,height:number,a:number,mat:typeof sky)=>{
      const part=new Mesh(new CylinderGeometry(radius,radius,height,20,1,true,-1.36,2.72),mat)
      part.position.set(center,y+a,.437)
      k.g.add(part);k.resources.push(part.geometry)
    }
    box(slate,center,-.194,y+7.84,2.53,.49,8.88)
    for(let j=0;j<6;j++){
      const a=y+4.407+j*1.447
      box(sky,center,-.478,a,2.346,.102,1.38)
      for(const dir of [-1,1])box(silver,center+dir*.56,-.718,a,.059,.056,1.462)
      curve(.577,1.424,a,sky)
      curve(.59,.05,a+.71,silver)
    }
    curve(.665,.144,12.38,ivory)
    box(wall,center,-.255,y+3.287,3.04,.947,1.21)
    surface(center,-.743,y+3.282,2.88,.828,c=>lettering(c,'후 천 타 워',1.44,.417,.482,2.69,'#312831'),.999)
    const aqua=paint('#4f999e')
    for(let i=0;i<18;i++){
      const angle=(i+.5)*Math.PI/18
      const z=-.616+.62*Math.cos(angle),h=y+2.31+.364*Math.sin(angle)
      box(aqua,center,z,h,3.35,.124,.079)
      for(const u of [-1.59,-.513,.513,1.59])box(silver,center+u,z,h+.046,.041,.122,.049)
    }
    for(let j=0;j<3;j++){
      box(k.wall,center,-.165-j*.33,y-.091-j*.15,2.18,.333,.18)
      box(silver,center,-.307-j*.33,y-.006-j*.15,2.18,.05,.015)
    }
    for(const [a,b] of [[4.59,6.46],[9.04,w-.15]]){
      box(k.wall,(a+b)/2,-.25,y+.305,b-a,.489,.61)
      for(let j=0;j<7;j++)for(let u=a+.14+(j%2)*.119;u<b-.12;u+=.251)
        box(k.red,u,-.505,y+.045+j*.083,.237,.024,.072)
      box(silver,(a+b)/2,-.25,y+.63,b-a+.064,.55,.068)
    }
    box(wall,2.46,-.242,y+2.196,4.94,.564,.918)
    for(let j=0;j<5;j++)box(ivory,.535+j*.955,-.545,y+2.195,.909,.047,.682)
  }
  return true
}
