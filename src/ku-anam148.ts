import type { RowKit } from './ku-anam138'
import type { stationUnits } from './ku-gate-row-layout'

type Unit = typeof stationUnits[number]

export function draw148Front(kit:RowKit,unit:Unit){
  const {a,b,name,door}=unit
  const {box,f,surface,lettering,gradient,paint,dark,slate,silver,ivory}=kit
  const rice=name==='다손김밥',print=name==='유성사 안암로'
  const width=b-a-.08,x=(a+b)/2
  const fabric=paint(rice?'#6a3445':print?'#182c5a':'#113534')
  const w=width-(print?1.16:.37),cx=print?x-.26:x
  box(dark,x,-.19,2.73,width,.24,.09)
  if(rice||print){
    box(print?fabric:ivory,cx,-.245,3.16,w-.36,.22,1.01)
    surface(cx,-.37,3.19,w,1.09,c=>{
      c.beginPath();c.moveTo(0,1.09);c.lineTo(0,.25);c.lineTo(.25,0)
      c.lineTo(w-.25,0);c.lineTo(w,.25);c.lineTo(w,1.09);c.closePath();c.clip()
      gradient(c,w,1.09,'#c7c4bd','#f6f4f1')
      c.strokeStyle=rice?'#aba9a5':'#14234b';c.lineWidth=.164;c.stroke()
      if(rice){
        c.strokeStyle='#333041';c.lineWidth=.019
        c.beginPath();c.ellipse(.57,.47,.29,.21,0,0,Math.PI*2);c.stroke()
        for(let i=0;i<3;i++){
          c.fillStyle='#332632';c.beginPath();c.arc(.425+i*.145,.507,.08,0,Math.PI*2);c.fill()
          c.fillStyle='#fff5e7';c.beginPath();c.arc(.425+i*.145,.476,.057,0,Math.PI*2);c.fill()
          c.fillStyle='#dd8444';c.fillRect(.408+i*.145,.453,.034,.039)
        }
        lettering(c,'928-7078',.57,.783,.127,.65,'#282448')
        Array.from('다손김밥').forEach((ch,i)=>lettering(c,ch,1.28+i*.49,.568,.457,.455,
          ['#81285c','#164081','#194939','#a4332f'][i]))
      }else{
        lettering(c,'유성사',1.12,.447,.55,1.48,'#284d1e')
        c.fillStyle='#28265c';c.fillRect(.45,.745,1.34,.204)
        lettering(c,'논문 · 인쇄 · 제본',1.12,.84,.119,1.28,'#fff')
        const services=['복사','출력','칼라','인쇄']
        services.forEach((word,i)=>{
          const u=1.92+i%2*.477,v=.27+Math.floor(i/2)*.255
          c.fillStyle=['#223d83','#a34a30','#734272','#245545'][i]
          c.fillRect(u,v,.459,.237)
          lettering(c,word,u+.23,v+.116,.164,.432,'#fff')
        })
        lettering(c,'T.923-4032',2.39,.877,.151,.931,'#222b59')
      }
    },.999)
  }else{
    box(dark,x,-.245,2.92,w,.22,.396)
    surface(x,-.364,2.92,w-.08,.301,c=>{
      gradient(c,w,.301,'#b2bee3','#e8eeff')
      lettering(c,name,(w-.08)/2,.157,.163,w-.42,'#202e46')
    })
  }
  // Rotate the long axis towards the street before pitching it down.
  const run=print?.86:1.12,drop=print?.201:.397
  const length=Math.hypot(run,drop),pitch=-Math.atan2(drop,run)
  f.box(fabric,x,2.62-drop/2,.29+run/2,length,.045,width,-Math.PI/2,pitch)
  for(const side of [-1,1])f.box(silver,x+side*(width/2-.038),2.58-drop/2,.29+run/2,length,.041,.044,-Math.PI/2,pitch)
  box(fabric,x,-.29-run,2.518-drop,width,.034,.211)
  box(silver,x,-.309-run,2.62-drop,width,.044,.028)
  if(rice){
    surface((door+.64+b-.16)/2,-.082,.542,b-.16-door-.64,.79,c=>{
      gradient(c,1.94,.79,'#e0e2e8','#c3c8d8')
      for(let i=0;i<6;i++){
        const u=.11+i%3*.202,v=.21+Math.floor(i/3)*.31
        c.fillStyle='#392a3f';c.beginPath();c.arc(u,v,.147,0,Math.PI*2);c.fill()
        c.fillStyle='#ece1ed';c.beginPath();c.arc(u,v,.124,0,Math.PI*2);c.fill()
        for(let j=0;j<4;j++){
          c.fillStyle=['#cd8162','#64885a','#ba8f4a','#61394d'][j]
          c.fillRect(u-.06+j%2*.06,v-.06+Math.floor(j/2)*.06,.059,.061)
        }
      }
    })
  }else if(print){
    // Separate steel door at the right edge of the blue awning.
    box(silver,b-.78,-.104,1.22,1.02,.129,2.44)
    box(slate,b-.78,-.187,1.19,.876,.068,2.38)
    for(const y of [.4,1.19,1.96])box(silver,b-.78,-.23,y,.79,.028,.019)
    box(silver,b-1.11,-.26,1.03,.076,.116,.141)
    const sash=door+.64
    surface(sash+.697,-.085,1.007,1.39,.156,c=>{
      c.fillStyle='#bfd2cf';c.fillRect(0,0,1.39,.156)
      lettering(c,'유 성 사     923-4032',.695,.084,.097,1.26,'#253947')
    },.76)
    surface(sash+.575,-.087,1.57,.82,.742,c=>{
      Array.from('복사출력인쇄제본').forEach((ch,i)=>lettering(c,ch,.21+Math.floor(i/4)*.403,.098+i%4*.181,.162,.19,i%2?'#852d32':'#273859'))
    },.94)
    box(ivory,b-.285,-.499,4.25,.28,.852,1.61)
    surface(b-.285,-.934,4.25,.272,1.605,c=>{
      gradient(c,.272,1.605,'#ced799','#bdb576')
      Array.from('유성사').forEach((ch,i)=>lettering(c,ch,.136,.31+i*.38,.196,.234,'#213d23'))
    })
  }
}

export function furnish148(kit:RowKit,unit:Unit){
  const {box,round,paint,wood,dark,silver,ivory,lamp,slate,gold,surface,lettering,gradient}=kit
  const rice=unit.name==='다손김밥'
  const [side,back,windowSeat]=unit.obstacles
  const x=(side.left+side.right)/2,mid=(back.left+back.right)/2,w=back.right-back.left
  const end=back.near
  const oak=paint('#bf9669'),cream=paint('#e7ddce')
  // Keep the stool legs and window ledge within the walk collision footprint.
  const {left,right,near,far}=windowSeat
  box(oak,(left+right)/2,near+.214,.874,right-left,.429,.058)
  for(const u of [left+.053,right-.053])box(slate,u,near+.214,.435,.055,.382,.864)
  for(const u of [left+.384,right-.384]){
    round(wood,u,far-.218,.602,.205,.064)
    for(const i of [-1,1])for(const j of [-1,1]){
      box(dark,u+i*.112,far-.218+j*.112,.291,.034,.034,.582)
    }
    box(silver,u,far-.328,.242,.25,.033,.028)
  }
  // The menu hangs from the ceiling, above the tiled food preparation area.
  box(dark,mid,end+.393,2.292,w-.092,.132,.884)
  for(const s of [-1,1]){
    box(slate,mid+s*w*.37,end+.393,2.933,.036,.042,.451)
    const u=mid+s*((unit.b-unit.a)/2-.143)
    box(rice?ivory:wood,u,3.48,.484,.042,6.88,.968)
    box(oak,u,3.48,.981,.064,6.88,.057)
    box(slate,u,3.48,.073,.065,6.88,.145)
  }
  surface(mid,unit.depth-.133,1.865,w,1.852,c=>{
    c.fillStyle='#9c968b';c.fillRect(0,0,w,1.852)
    for(let j=0;j<13;j++)for(let i=-1;i<w/.307;i++){
      c.fillStyle=rice?'#ece2cc':'#657975'
      c.fillRect((i+(j%2)*.5)*.307,j*.151,.3,.144)
    }
  })
  for(const o of [side,back]){
    const cx=(o.left+o.right)/2,cz=(o.near+o.far)/2
    box(wood,cx,cz,.435,o.right-o.left,o.far-o.near,.87)
    box(cream,cx,cz,.906,o.right-o.left+.025,o.far-o.near+.025,.072)
    for(let u=o.left+.045;u<o.right;u+=.084)box(oak,u,o.near-.009,.451,.054,.026,.808)
  }
  const menu=rice?['다손김밥','소고기김밥','참치김밥','라면']:['ESPRESSO','AMERICANO','CAFFÈ LATTE','CAPPUCCINO']
  surface(mid,end+.32,2.292,w-.15,.824,c=>{
    gradient(c,w,.824,rice?'#f8edd6':'#292b2b',rice?'#dfc59b':'#141819')
    lettering(c,unit.name,(w-.15)/2,.173,.166,w-.45,rice?'#842c33':'#f6dec3')
    menu.forEach((s,i)=>lettering(c,s,(w-.15)*(.25+i%2*.5),.437+Math.floor(i/2)*.212,.121,w*.42,rice?'#402617':'#fff4df'))
  })
  for(let i=0;i<3;i++){
    const u=mid+(i-1)*.87
    round(dark,u,end-.23,2.995,.011,.298)
    round(rice?ivory:dark,u,end-.23,2.767,.123,.164)
    round(lamp,u,end-.23,2.681,.11,.026)
  }
  if(rice){
    for(let j=0;j<5;j++){
      const d=side.near+.27+j*.46
      box(silver,x,d,.988,.73,.391,.079)
      box([gold,kit.green,wood,ivory,kit.red][j],x,d,1.037,.655,.316,.028)
    }
    for(let j=0;j<3;j++){
      const u=mid-.93+j*.92
      round(silver,u,end+.52,1.102,.241,.323)
      round(dark,u,end+.52,1.272,.25,.043)
      round(slate,u,end+.52,1.329,.055,.075)
    }
    box(silver,mid,end+.953,1.731,w-.23,.77,.193)
  }else{
    box(slate,mid,end+.544,1.266,1.345,.675,.625)
    box(dark,mid,end+.178,1.268,1.226,.111,.389)
    box(silver,mid,end+.139,1.004,1.304,.29,.055)
    for(let j=-1;j<=1;j++){
      const u=mid+j*.392
      round(silver,u,end+.084,1.363,.087,.107)
      round(cream,u,end+.081,1.112,.075,.142)
      for(let k=0;k<3;k++)round(cream,u,end+.414,1.63+k*.079,.087,.083)
    }
    for(const d of [2.32,2.98,3.64]){
      box(dark,x,d,1.167,.326,.373,.434)
      round(silver,x,d,1.426,.151,.112)
      round(wood,x,d,1.614,.157,.266)
      round(dark,x,d,1.771,.169,.048)
    }
    box(dark,x,1.779,1.148,.457,.134,.399)
  }
}
