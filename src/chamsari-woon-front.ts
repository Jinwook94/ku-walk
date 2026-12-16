import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {width,span,core,barrels,woonFloor as floor} from './chamsari-woon-layout'

const y=floor(0)
function upper(k:RowKit,side:boolean){
  const {box,wall,silver,dark,surface,gradient,lettering,glass}=k
  const w=side?span:width,brick=k.paint('#8b5145'),mint=k.paint('#809da3')
  const windows=side?[[.688,3.496],[4.595,7.241]]:[[.991,3.294]]
  for(let n=1;n<=3;n++){
    const b=floor(n),low=n===1?.563:.948,high=n===1?2.392:2.446
    const slots=side?[...windows,[8.64,9.949]]:windows
    const h=high-low
    box(brick,w/2,.093,b+low/2,w,.186,low)
    box(brick,w/2,.093,b+(high+3.292)/2,w,.186,3.292-high)
    let a=0
    for(const [l,r] of [...slots,[w,w]]){
      box(brick,(a+l)/2,.093,b+(low+high)/2,l-a,.186,h)
      a=r
    }
    surface(w/2,-.009,b+1.646,w,3.292,c=>{
      c.fillStyle='#d2b3a5';c.fillRect(0,0,w,3.3)
      for(let j=0;j<42;j++)for(let i=-1;i<w/.226;i++){
        c.fillStyle=['#783f33','#9e5742','#8c5143','#985b4b','#a96751','#794338'][Math.abs(i*13+j*17+i*j)%6]
        c.fillRect(i*.226+j%2*.113,j*.081,.217,.073)
      }
      for(const [l,r] of slots)c.clearRect(l,3.292-high,r-l,h)
    },.997,1,159)
    for(const [l,r] of slots){
      const u=(l+r)/2,t=b+(low+high)/2,stair=l>8
      if(stair)box(dark,u,.009,b+1.646,r-l+.133,.05,3.292)
      box(n===1&&!stair?glass:mint,u,stair?-.053:.063,t,r-l,.031,h)
      const panes=stair?1:3
      for(let i=0;i<=panes;i++)box(stair?dark:silver,l+i*(r-l)/panes,-.038,t,.056,.124,h)
      for(const a of [low,high])box(stair?dark:silver,u,-.042,b+a,r-l+.108,.142,.064)
      if(n>1&&!stair)box(k.grey,u+.149,.019,b+high-.164,r-l-.36,.037,.291)
    }
    if(n===1&&!side){
      box(wall,w/2,-.069,b+1.548,w-.193,.123,2.775)
      box(dark,2.15,-.147,b+1.089,2.469,.108,1.557)
      box(mint,2.15,-.219,b+1.089,2.321,.055,1.459)
      for(const a of [1.008,1.481,2.809,3.278])box(k.ivory,a,-.274,b+1.089,.052,.069,1.484)
    }
    if(n===1)for(const [i,[l,r]] of windows.entries()){
      const m=(l+r)/2,len=r-l
      surface(m,side?-.108:-.322,b+(side?1.105:1.122),len,1.29,c=>{
        if(side)gradient(c,len,1.3,'#627d84','#abb8b6')
        if(side&&i===0){
          lettering(c,"WOON’S HAIR",len/2,.618,.291,len-.131,'#fff9ef')
          lettering(c,'HAIR DESIGN',len/2,.918,.112,len-.33,'#f7ecdb')
        }else{
          lettering(c,"운’s",len/2,.398,.326,len*.53,'#fff')
          lettering(c,'미장원',len/2,.899,.335,len*.544,'#fff')
        }
      },.934)
    }
  }
  if(!side)surface(width/2,-.145,y+5.648,width-.332,.874,c=>{
    gradient(c,width-.31,.885,'#ebe9e6','#c4c4c2')
    c.fillStyle='#202632';c.textAlign='center';c.font='bold .419px Georgia,serif'
    c.fillText("WOON’S HAIR",(width-.332)/2,.603,3.39)
    for(let i=-6;i<=6;i++){
      const x=(width-.332)/2
      c.beginPath();c.moveTo(x+i*.036,.311);c.lineTo(x+i*.084,.091+i*i*.004)
      c.lineWidth=.014;c.strokeStyle='#283239';c.stroke()
    }
  })
  box(k.slate,w/2,-.051,y+13.117,w+.153,.249,.192)
  box(k.grey,w/2,.051,y+13.423,w,.19,.383)
  for(const t of [5.786,5.882,9.179])box(dark,w/2,-.041,y+t,w,.05,.043)
}

function brand(k:RowKit,w:number,side:boolean){
  const {box,dark,surface,lettering,gradient}=k
  const green=k.paint('#126760'),charcoal=k.paint('#31343b')
  box(charcoal,w/2,-.144,y+3.121,w+.377,.435,1.114)
  for(const t of [2.584,3.679])box(dark,w/2,-.174,y+t,w+.401,.469,.052)
  const len=side?3.585:2.724
  surface(w/2,-.374,y+3.13,len,.827,c=>{
    gradient(c,len,.84,'#3a3c41','#33343b')
    for(let i=5;i>=0;i--)lettering(c,'7-ELEVEN',len/2+i*.009,.437+i*.011,.563,len-.158,i?'#141719':'#f5f6f3')
  })
  for(const s of [-1,1]){
    const a=(w-len)/2
    for(const [i,color] of ['#fa782d','#07906c','#d93537'].entries()){
      const u=w/2+s*(w-a)/2
      box(dark,u,-.397,y+3.287-i*.21,a-.129,.083,.161)
      box(k.paint(color),u,-.452,y+3.329-i*.21,a-.166,.06,.139)
    }
  }
  const n=side?2:1
  for(let i=0;i<n;i++){
    const l=w/n-.039,u=(i+.5)*w/n
    k.f.box(green,u,y+2.46,.778,1.471,.054,l,Math.PI/2,.213)
    box(green,u,-1.494,y+2.191,l,.049,.224)
    box(k.silver,u,-1.514,y+2.313,l,.061,.053)
    surface(u,-1.522,y+2.194,l,.206,c=>{
      gradient(c,l,.21,'#115853','#104542')
      lettering(c,'SINCE 1927   세계 1등 편의점',l*.732,.111,.104,l*.501,'#fff')
    })
  }
}

function entrance(k:RowKit){
  const {box,silver,grey,ivory,dark,surface,gradient,lettering}=k
  frontage(k,.153,width-.127,width-1.173,y,y+2.56)
  for(const x of [.119,width-.136])box(grey,x,-.034,y+1.292,.236,.29,2.584)
  for(const [i,x] of [.586,1.626].entries()){
    box(ivory,x,-.515,y+.377,1.024,.862,.897)
    box(silver,x,-.515,y+.845,1.028,.866,.046)
    for(let j=0;j<4;j++)box([k.gold,k.red,ivory,k.green][j],x-.367+j*.236,-.523,y+.875,.207,.478,.028)
    box(k.glass,x,-.513,y+.908,.983,.772,.017)
    const tint=i?'#75bddb':'#e682b0'
    surface(x,-.952,y+.423,.792,.431,c=>{
      gradient(c,.8,.44,tint,'#fff2e3')
      lettering(c,'아이스크림',.396,.076,.087,.718,'#fff')
      for(let j=0;j<7;j++){
        c.fillStyle=j%2?'#dd8891':'#eaaa41'
        c.fillRect(.062+j*.098,.169,.064,.16)
      }
    })
    box(grey,x,-.249,y+1.133,.701,.088,.434)
    surface(x,-.302,y+1.133,.697,.419,c=>{
      gradient(c,.7,.42,tint,'#eedcd8')
      lettering(c,'ICE CREAM',.348,.122,.088,.645,'#fff')
      c.fillStyle='#fffced';c.beginPath();c.arc(.351,.29,.101,0,7);c.fill()
    })
  }
  k.round(dark,-.374,-.632,y+.122,.366,.314)
  k.round(k.slate,-.374,-.632,y+.291,.377,.053)
  box(grey,1.095,-.591,y-.246,2.187,1.184,.256)
  for(let i=0;i<=7;i++)box(silver,i*.307,-.592,y-.115,.008,1.184,.007)
  box(k.wood,width-1.181,-.588,y-.21,1.553,1.176,.186)
  for(let i=0;i<9;i++)box(k.tile,width-1.181,-.066-i*.128,y-.114,1.552,.008,.009)
  surface(width-.167,-.192,y+1.67,.34,.694,c=>{
    gradient(c,.35,.7,'#eee','#bfd4e4')
    lettering(c,'담배',.17,.221,.112,.304,'#aa5233')
    lettering(c,'KTRA',.17,.506,.08,.306,'#15457e')
  })
}

function terrace(k:RowKit){
  const {box,round,silver,grey,wood,dark,glass,surface,lettering,gradient}=k
  box(glass,core/2,.059,y+1.286,core,.034,2.572)
  for(const x of [.093,1.585,3.963,6.329,7.838])box(grey,x,.018,y+1.28,.224,.267,2.56)
  box(wood,4.71,-.897,y-.217,6.029,1.794,.2)
  for(let j=0;j<16;j++)box(dark,4.71,-.061-j*.111,y-.114,6.011,.011,.008)
  const blue=k.paint('#203677'),green=k.paint('#185445'),seat=k.paint('#bcc042')
  box(blue,.986,-.419,y+.868,.937,.826,2.032)
  surface(.986,-.841,y+.943,.897,1.898,c=>{
    gradient(c,.9,1.91,'#112e83','#173666')
    c.fillStyle='#eeeef4';c.fillRect(0,0,.9,.273)
    lettering(c,'NICE ATM',.449,.132,.144,.848,'#122a79')
    c.fillStyle='#839baf';c.fillRect(.163,.503,.573,.519)
    c.fillStyle='#20252e';c.fillRect(.109,1.12,.667,.419)
  })
  for(let j=0;j<7;j++)box(green,.133,-.498,y+.046+j*.139,.489,.544,.129)
  for(const u of barrels){
    round(wood,u,-1.078,y+.331,.356,.913)
    for(const b of [-.035,.142,.63,.786])round(k.tile,u,-1.078,y+b,.369,.042)
    round(wood,u,-1.078,y+.822,.402,.051)
    for(const s of [-1,1]){
      const a=u+s*.662,d=-.799
      round(s===1?seat:dark,a,d,y+.389,.232,.069)
      for(const t of [-1,1])for(const v of [-1,1])box(dark,a+t*.136,d+v*.136,y+.126,.034,.033,.491)
      box(dark,a,d+.186,y+.587,.381,.044,.254)
    }
  }
  for(const t of [.153,.584])box(dark,4.762,-1.757,y+t,5.944,.068,.052)
  for(let i=0;i<6;i++)box(dark,1.79+i*1.188,-1.757,y+.242,.052,.052,.737)
  box(dark,7.695,-.938,y+.584,.051,1.628,.055)
  box(dark,7.695,-.131,y+.232,.054,.054,.759)
  surface(6.974,-.13,y+1.307,1.149,2.41,c=>{
    gradient(c,1.15,2.42,'#66b4c4','#f4fbfd')
    lettering(c,'행복충전',.584,.856,.223,1.054,'#298045')
  })
  for(const u of [7.956,10.621])box(grey,u,.028,y+1.336,.191,.266,2.672)
  box(grey,9.29,.017,y+2.892,2.86,.297,.8)
  box(silver,9.29,.137,y+1.237,.064,.062,2.474)
  for(const u of [8.082,10.486]){
    box(glass,u,.572,y+1.21,.029,1.024,2.42)
    box(silver,u,1.067,y+1.211,.045,.046,2.421)
  }
  box(silver,7.974,-.154,y+1.94,.363,.127,.354)
  surface(7.974,-.226,y+1.94,.36,.349,c=>{
    gradient(c,.37,.35,'#284a78','#1a2541')
    lettering(c,'고려대로26길',.18,.084,.052,.33,'#fff')
    lettering(c,'45-1',.18,.232,.127,.323,'#fff')
  })
}

export function drawWoon(k:RowKit,front:RowKit){
  k.round(k.silver,.021,-.17,y+7.058,.062,11.883)
  for(const t of [1.453,3.941,6.519,9.141,11.621])k.round(k.slate,.021,-.17,y+t,.073,.092)
  const flag=front.paint('#24292d')
  k.box(flag,.099,-.632,y+8.179,.152,1.108,1.411)
  for(const s of [-1,1])k.surface(.099+s*.082,-.632,y+8.179,1.065,1.373,c=>{
    k.gradient(c,1.07,1.38,'#fff','#ece6da')
    k.lettering(c,'7',.511,.636,1.165,.839,'#cf3423')
    c.fillStyle='#08765a';c.fillRect(.036,.589,.989,.228)
    k.lettering(c,'ELEVEN',.531,.701,.183,.859,'#fff')
  }).rotation.y=s*Math.PI/2
  upper(k,true)
  upper(front,false)
  brand(front,width,false)
  brand(k,core,true)
  entrance(front)
  terrace(k)
}
