import type { RowKit } from './ku-anam138'
import { corner136,row138Y } from './ku-anam138-layout'

export function addJegiCorner(kit:RowKit){
  const {box,round,paint,random,surface,lettering,gradient,dark,slate,grey,ivory,silver,glass,wood,wall,red,gold,lamp}=kit
  const {f}=kit
  for(let j=0;j<16;j++){
    const a=(j+.5)*Math.PI/32,u=60.04+1.6*Math.sin(a),d=-4.18-1.6*Math.cos(a)
    f.box(grey,u,row138Y(u,d)-.09,-d,.154,.214,.145,a)
  }
  for(let j=0;j<7;j++){
    const d=-3.88+j*.595
    box(grey,61.64,d,row138Y(61.64,d)-.091,.132,.585,.218)
  }
  box(grey,59.76,-5.82,row138Y(59.76,-5.78)-.124,.556,.14,.286)
  const cobalt=paint('#243f85'),clay=paint('#784238'),paper='#f3f1e3',ink='#161a21'
  function brick(x:number,d:number,y:number,w:number,h:number,side=false){
    const face=surface(x,d,y,w,h,c=>{
      c.fillStyle='#9a8d82';c.fillRect(0,0,w,h)
      for(let j=0;j<h/.073;j++)for(let i=-1;i<w/.224;i++){
        c.fillStyle=['#72453b','#7a493a','#623d32','#915b4d','#713d35'][Math.floor(5*random())]
        c.fillRect(i*.224+j%2*.112,j*.073,.215,.066)
      }
      gradient(c,w,h,'#0b0d1044','#0605120a')
    })
    if(side)face.rotation.y=Math.PI/2
  }
  const center=54.965,width=10.77
  box(clay,center,2.9,26.39,width,5.8,1.64)
  box(silver,center,2.89,27.22,width+.05,5.96,.095)
  brick(center,-.02,26.4,width,1.61)
  brick(60.364,2.9,26.4,5.8,1.61,true)
  box(wall,center,-.18,25.53,width,.55,.18)
  box(wall,60.49,2.68,25.53,.52,6.24,.18)
  for(let j=0;j<72;j++)box(ivory,49.67+j*.149,-.465,25.54,.139,.034,.137)
  for(let j=0;j<42;j++)box(ivory,60.755,-.37+j*.149,25.54,.037,.137,.137)
  for(const [i,s] of corner136.entries()){
    const {left:a,right:b,base:y,door:p,obstacles}=s,m=(a+b)/2,w=b-a
    box(wall,m,2.9,y-.56,w,5.8,1.12)
    box(ivory,m,5.72,24,w,.16,3.24)
    box(ivory,m,2.9,25.47,w,5.8,.18)
    for(const x of [a+.064,b-.064])box(wall,x,2.9,24,.128,5.8,3.29)
    for(const v of [1.14,2.93,4.83])box(lamp,m,v,25.365,w*.61,.17,.035)
    box(silver,m,-.063,25.36,w,.158,.23)
    for(const t of [p-.656,p+.656])box(silver,t,-.015,y+1.19,.081,.133,2.38)
    box(glass,p-.648,.624,y+1.17,.052,1.235,2.34)
    box(silver,p-.648,1.231,y+1.17,.084,.048,2.34)
    box(silver,p-.58,1.067,y+1.11,.039,.037,.58)
    for(const z of [.035,2.32])box(silver,p-.65,.622,y+z,.071,1.26,.075)
    for(const [l,r] of [[i?a+.74:51.54,p-.69],[p+.69,b-.13]]){
      if(r<=l)continue
      box(glass,(l+r)/2,0,y+1.18,r-l,.05,2.36)
      surface((l+r)/2,-.035,y+1.18,r-l,2.36,c=>{
        gradient(c,r-l,2.36,'#617578','#223b3b')
        c.fillStyle='#b1bfba';c.fillRect(0,.61,r-l,.24)
        if(!i)for(let k=0;k<71;k++){
          c.fillStyle='#95c3c674';c.fillRect(0,k*.033,r-l,.023)
        }
      },i?.32:.67)
      for(let j=0;j<=2;j++)box(silver,l+j*(r-l)/2,-.056,y+1.18,.047,.061,2.36)
    }
    for(const item of obstacles){
      const {left,right,near,far}=item,u=(left+right)/2,d=(near+far)/2,bw=right-left,l=far-near
      if(i || near>4){
        box(slate,u,d,y+.448,bw,l,.896)
        box(wood,u,d,y+.934,bw+.04,l+.036,.076)
        if(near>4){
          box(dark,u,d,y+1.37,.65,.134,.39)
          box(grey,u,d,y+1.075,.086,.091,.214)
          box(i?dark:cobalt,u,5.602,y+1.985,bw,.05,.57)
          surface(u,5.57,y+1.985,bw,.55,c=>lettering(c,s.name,bw/2,.28,.29,bw-.1,paper),.99)
        }else{
          for(let j=-1;j<=1;j++){
            const t=u+.52*j
            box(dark,t,d,y+1.15,.341,.171,.154)
            box(dark,t+.106,d,y+1.277,.137,.171,.19,-.13)
            box(silver,t,d,y+1.001,.353,.031,.049)
            for(const k of [-1,1])box(grey,t+k*.105,d,y+1.049,.029,.026,.064)
          }
        }
      }else{
        box(slate,u,d,y+.076,bw,l,.152)
        box(u<52?red:ivory,u,d,y+.626,bw*.71,l*.75,.518)
        box(dark,u,d+.12,y+1.066,bw*.7,l*.59,.397)
        box(silver,u,d,y+1.306,bw*.76,l*.72,.116)
        for(const k of [-1,1])for(const n of [-1,1]){
          const x=u+k*bw*.356,z=d+n*l*.234
          box(dark,x,z,y+.335,.184,.379,.425)
          box(silver,x+k*.099,z,y+.335,.021,.218,.217)
        }
        box(lamp,u,d-l*.382,y+.54,bw*.53,.05,.11)
      }
    }
  }
  for(const [u,w] of [[49.72,.28],[52.24,.29],[55.83,.29],[60.206,.286]]){
    box(clay,u,-.057,24.076,w,.21,2.74)
    brick(u,-.167,24.076,w,2.74)
  }
  box(ivory,50.69,-.054,24,1.68,.137,2.81)
  box(dark,50.69,-.14,24.24,.99,.063,.79)
  box(glass,50.69,-.181,24.24,.895,.031,.697)
  box(silver,50.69,-.212,23.717,.42,.044,.143)
  box(grey,49.78,-.7,26.46,.21,1.31,1.31)
  for(const k of [-1,1]){
    const blade=surface(49.78+k*.111,-.7,26.46,1.29,1.3,c=>{
      gradient(c,1.29,1.3,'#c7e0eb','#e2e3cd')
      ;[...'전기자동차'].forEach((t,j)=>lettering(c,t,.65,.16+.239*j,.219,.62,'#a04265'))
    })
    blade.rotation.y=k*Math.PI/2
  }
  box(slate,55.33,-.188,26.481,10.05,.277,1.283)
  surface(53.025,-.33,26.48,5.44,1.24,c=>{
    gradient(c,5.44,1.24,'#94b7c7','#dbd5c9')
    lettering(c,'대풍전기자동차',2.36,.432,.479,3.16,'#902653')
    lettering(c,'EV',4.369,.432,.487,.71,'#b04f64')
    lettering(c,'하강모터스판매대리점',1.707,.964,.139,1.74,'#232226')
    lettering(c,'T.02)922–9828',3.47,.963,.167,1.64,'#903c53')
    for(const x of [.427,5.02]){
      c.save()
      c.translate(x,.602);c.rotate(-.09)
      c.fillStyle=x<1?'#a6a3a2':'#9f5b69'
      c.beginPath();c.roundRect(-.342,-.016,.682,.231,.066);c.fill()
      c.beginPath();c.roundRect(-.219,-.218,.428,.261,.091);c.fill()
      c.fillStyle='#596873';c.fillRect(-.18,-.165,.158,.128);c.fillRect(.013,-.165,.168,.128)
      c.fillStyle='#f1e0a3';c.fillRect(-.337,.059,.083,.047)
      c.restore()
      for(const k of [-1,1]){
        c.beginPath();c.arc(x+k*.204,.822,.082,0,2*Math.PI);c.fillStyle='#575253';c.fill()
      }
    }
  })
  surface(58.044,-.33,26.48,4.593,1.24,c=>{
    gradient(c,4.593,1.24,'#25252b','#15171c')
    lettering(c,'Hockey',1.74,.33,.519,2.24,paper)
    lettering(c,'Repair',2.629,.891,.512,1.867,paper)
    lettering(c,'#',3.64,.891,.544,.466,'#cfce82')
  })
  box(dark,56.145,-.076,24.09,.59,.076,2.32)
  surface(56.145,-.12,24.09,.582,2.31,c=>{
    c.fillStyle=ink;c.fillRect(0,0,.582,2.31)
    ;['스케이트','▶ 연마','▶ 수리','24시간','상담가능','Hockey','Repair #'].forEach((s,j)=>lettering(c,s,.291,.206+.306*j,j<5?.176:.108,.53,j===3?'#ea7175':paper))
  })
  for(const [i,lines] of [['2018평창올림픽','파라하키 장비매니저','▶ 선수출신','▶ 현 어린이클럽 감독'],['▶ 스케이트 연마','▶ 스케이트 수리','▶ 장비수선 문의','▶ 출장 문의']].entries()){
    surface(56.99+i*1.101,-.105,23.552,1.058,1.166,c=>{
      c.fillStyle='#cac8be';c.fillRect(0,0,1.058,1.166)
      c.fillStyle=ink;c.fillRect(.018,.018,1.022,1.13)
      lines.forEach((t,j)=>lettering(c,t,.525,.173+j*.225,.113,.979,paper))
      lettering(c,'Hockey Repair #',.529,1.031,.069,.87,paper)
    })
  }
  surface(60.207,-.174,24.992,.289,.218,c=>{
    c.fillStyle='#173357';c.fillRect(0,0,.289,.218)
    lettering(c,'136',.145,.112,.123,.264,paper)
  })
  // The shutter on Jegiro stays closed. Its sill follows the descending street.
  surface(60.369,1.63,23.944,2.617,2.583,c=>{
    for(let j=0;j<54;j++){
      c.fillStyle=[8,20,33,45].includes(j)?'#a48672':'#94918a'
      c.fillRect(0,j*.048,2.62,.048)
      c.fillStyle='#575551';c.fillRect(0,j*.048,2.62,.008)
    }
    gradient(c,2.62,2.58,'#080609a1','#23262b00')
  }).rotation.y=Math.PI/2
  box(grey,60.512,1.63,25.123,.368,2.86,.363)
  box(clay,60.279,.142,23.99,.22,.33,3.08)
  brick(60.393,.142,23.99,.33,3.08,true)
  box(grey,60.41,3.01,23.91,.154,.143,2.88)
  surface(60.06,-.182,24.011,.354,1.464,c=>{
    c.fillStyle=ink;c.fillRect(0,0,.354,1.464)
    lettering(c,'하',.177,.324,.304,.339,paper);lettering(c,'키',.177,.813,.304,.339,paper)
    c.fillStyle='#d6d4cd';c.beginPath();c.moveTo(0,.96);c.lineTo(.36,1.24);c.lineTo(.36,1.47);c.lineTo(0,1.47);c.fill()
  })
  for(const [u,d,r,h] of [[59.74,-4.94,.207,10.46],[60.24,-4.99,.075,5.49]]){
    const y=row138Y(u,d)
    round(u>60?dark:grey,u,d,y+h/2,r,h)
    for(let j=0;j<7;j++)round(j%2?dark:gold,u,d,y+.089+j*.12,r*1.058,.124)
    round(dark,u,d,y+1.185,r*1.061,.545)
  }
  box(silver,60.64,-4.94,27.529,2.02,.056,.076)
  surface(61.05,-4.99,27.136,1.94,.638,c=>{
    c.fillStyle=paper;c.fillRect(0,0,1.94,.638)
    c.fillStyle='#244483';c.fillRect(.026,.026,1.888,.586)
    lettering(c,'안암로',.97,.197,.186,.931,paper)
    lettering(c,'136    Anam-ro    132',.97,.438,.132,1.707,paper)
  })
  box(dark,60.24,-5.57,27.468,.083,1.248,.071)
  for(const k of [-1,1]){
    surface(60.24+.046*k,-5.649,27.101,1.231,.632,c=>{
      c.fillStyle='#254482';c.fillRect(0,0,1.231,.632)
      lettering(c,'제기로',.619,.208,.164,1,paper)
      lettering(c,'1   Jegi-ro   7',.619,.449,.121,1.093,paper)
    }).rotation.y=k*Math.PI/2
  }
  const y=row138Y(55.83,-.27)
  round(cobalt,55.83,-.27,y+.41,.157,.812)
  round(silver,55.83,-.27,y+.713,.165,.103)
  box(grey,52.12,-6.31,28.217,.067,2.54,.062)
  box(grey,52.12,-6.37,27.34,.067,2.21,1.67)
  for(const k of [-1,1])surface(52.12+k*.042,-6.37,27.34,2.22,1.664,c=>{
    c.fillStyle='#d7d7d3';c.fillRect(0,0,2.22,1.664)
    ;['내부순환로','10t 이상 화물차','진입금지'].forEach((t,j)=>lettering(c,t,1.11,.342+j*.491,.269,2.071,ink))
  }).rotation.y=k*Math.PI/2
  box(grey,54.36,-3.99,23.998,.08,.121,1.64)
  box(ivory,54.36,-3.99,24.293,.06,1.186,1.43)
  for(const k of [-1,1])surface(54.36+.038*k,-3.99,24.293,1.178,1.43,c=>{
    c.fillStyle='#e4e2db';c.fillRect(0,0,1.18,1.43)
    lettering(c,'전방 300m',.589,.202,.193,1.11,ink)
    lettering(c,'↑',.589,.829,.741,1.05,'#5a5398')
  }).rotation.y=k*Math.PI/2
}
