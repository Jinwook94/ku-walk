import type {RowKit} from './ku-anam138'
import {bollards56,store56,laundry56} from './anam-56-layout'

export function draw56(k:RowKit){
  const {paint,box,surface,lettering,gradient,round,slate,silver,dark,glass,ivory,wood,grey,lamp,random}=k
  const blue=paint('#074699'),aqua=paint('#42adb9'),tile=paint('#855949'),porcelain=paint('#efefeb')
  const rose=paint('#75483c'),metal=paint('#404043'),white=paint('#dce1dd')
  const top=37.94
  box(tile,7.205,3.565,top+4.55,14.41,7.13,9.1)
  box(slate,7.205,3.54,top+9.13,14.52,7.29,.14)
  surface(7.205,-.008,top+4.5,14.41,9,c=>{
    c.fillStyle='#a78874';c.fillRect(0,0,14.41,9)
    const palette=['#80584a','#61453f','#73483c','#936a53','#704f44','#6d5049']
    for(let i=0;i<161;i++)for(let j=0;j<44;j++){
      c.fillStyle=palette[Math.floor(random()*palette.length)]
      c.fillRect(i*.09,j*.209,.084,.201)
    }
    gradient(c,14.41,9,'#0e040040','#0d070024')
  })
  for(let j=0;j<3;j++){
    const y=top+1.26+j*3.01
    for(const u of [1.39,4.51,7.61,10.73,13.18]){
      const w=u>12?.77:1.64,sash=j===0?dark:white
      box(sash,u,-.048,y,w+.094,.1,1.42)
      box(blue,u,-.105,y,w,.023,1.31)
      surface(u,-.124,y,w,1.31,c=>{
        gradient(c,w,1.31,j?'#456363':'#235a90','#1a2328')
        const curtain=random()>.4
        if(curtain)for(let i=0;i<13;i++){
          c.fillStyle=i%2?'#aaa29499':'#85796f88'
          c.fillRect(i*.041,0,.038,1.28)
        }
        if(j===1){
          c.fillStyle='#c4cdbd9a'
          for(let i=0;i<3;i++)c.fillRect(w*(.6+i*.13),0,.013,1.31)
          for(let i=0;i<6;i++)c.fillRect(w/2,.18+i*.19,w/2,.013)
        }
      })
      box(sash,u,-.131,y,.051,.055,1.32)
      box(sash,u,-.105,y-.716,w+.19,.23,.066)
    }
  }
  box(metal,7.21,1.66,top+9.69,13.96,2.38,1.09)
  for(let i=0;i<14;i++)box(blue,.82+.982*i,.45,top+9.7,.947,.061,.94)
  box(silver,7.21,1.65,top+10.27,14.11,2.59,.093)
  function ac(u:number,d:number,y:number){
    box(white,u,d,y,.92,.43,.59)
    surface(u,d-.22,y,.89,.58,c=>{
      c.fillStyle='#dadbd6';c.fillRect(0,0,.89,.58)
      for(let i=0;i<13;i++){
        c.fillStyle=i%2?'#53565a':'#282829'
        c.beginPath();c.arc(.32,.29,.252-i*.018,0,2*Math.PI);c.fill()
      }
      lettering(c,'Carrier',.715,.14,.065,.25,'#475ba2')
    })
    for(const a of [-.31,.31])box(slate,u+a,d,y-.33,.059,.53,.06)
  }
  ac(4.5,-.4,top+6.49)
  ac(7.58,-.28,store56.base+2.08)
  for(const shop of [store56,laundry56]){
    const {left:l,right:r,doorLeft:a,doorRight:b,obstacles}=shop.plan
    const y=shop.base,gs=shop===store56,mid=(l+r)/2
    box(porcelain,mid,3.49,y-.55,r-l+.2,7.24,1.1)
    box(ivory,mid,6.91,y+1.4,r-l,.41,2.8)
    box(ivory,mid,3.56,y+2.65,r-l,7.12,.2)
    box(tile,mid,3.56,(top+y+2.73)/2,r-l+.22,7.12,top-y-2.73)
    for(const u of [l-.055,r+.055])box(ivory,u,3.52,(y+top)/2,.11,7.14,top-y+.02)
    for(const d of [.61,2.55,4.23,5.84])box(lamp,mid,d,y+2.526,r-l-.6,.125,.044)
    for(const [lo,hi] of [[l,a],[b,r]]){
      box(glass,(lo+hi)/2,.014,y+1.25,hi-lo,.04,2.5)
      for(const v of [.086,2.23,2.5])box(silver,(lo+hi)/2,-.027,y+v,hi-lo,.078,.061)
      for(const u of [lo,hi])box(silver,u,-.014,y+1.26,.057,.092,2.53)
    }
    box(glass,a,.58,y+1.09,.039,1.17,2.18)
    box(silver,a,1.14,y+1.09,.057,.064,2.18)
    box(metal,a+.077,.95,y+1,.033,.04,.46)
    for(const {left,right,near,far} of obstacles){
      const w=right-left,depth=far-near,u=(left+right)/2,d=(near+far)/2
      if(gs){
        const levels=far>5?6:4
        const products=[aqua,blue,white,k.red,k.gold,wood,k.leaf]
        for(let i=0;i<levels;i++){
          const h=y+.109+i*.33
          box(white,u,d,h,w,depth,.044)
          for(let j=0;j<Math.max(w,depth)-.13;j+=.164){
            const color=products[Math.floor(random()*products.length)]
            box(color,w>depth?left+.083+j:u,w>depth?near+.11:near+.09+j,h+.148,w>depth?.156:w-.04,depth>w?.154:.21,.245)
          }
        }
      }else{
        box(white,u,d,y+.948,w,depth,1.89)
        for(let j=0;j<Math.floor(Math.max(w,depth)/.88);j++){
          const appliance=surface(w>depth?left+.51+j*.88:left-.008,w>depth?near-.009:near+.51+j*.88,y+.96,.857,1.84,c=>{
            gradient(c,.857,1.84,'#b7b9b5','#e8ebe9')
            for(const h of [.49,1.39]){
              for(const [index,col] of ['#4a4b48','#dddedd','#212b34','#394653'].entries()){
                c.fillStyle=col;c.beginPath();c.arc(.428,h,.32-index*.032,0,2*Math.PI);c.fill()
              }
              c.fillStyle='#313c43';c.fillRect(.12,h-.411,.61,.084)
              c.fillStyle='#90ceb8';c.fillRect(.18,h-.39,.17,.044)
            }
          })
          if(depth>w)appliance.rotation.y=-Math.PI/2
        }
      }
    }
  }
  box(blue,4.19,-.18,37.395,8.44,.36,.95)
  surface(4.19,-.37,37.395,8.44,.93,c=>{
    gradient(c,8.44,.93,'#124ca5','#062965')
    for(const x of [.18,4.96]){
      c.fillStyle='#56c6d6';c.fillRect(x,.34,3.31,.19)
      c.fillStyle='white';c.fillRect(x,.54,3.31,.054)
    }
    lettering(c,'GS',3.91,.48,.54,.71,'#fff',true)
    lettering(c,'25',4.56,.48,.54,.72,'#69d2ef',true)
    lettering(c,'고대개운점',7.77,.44,.096,.71,'#163567')
  })
  box(aqua,3,-.76,36.87,6.03,1.54,.124)
  box(blue,.12,-.87,38.83,.14,1.31,1.89)
  for(const side of [-1,1])surface(.12+side*.09,-.87,38.83,1.3,1.88,c=>{
    gradient(c,1.3,1.88,'#1c58b6','#003474')
    lettering(c,'GS',.65,.4,.59,1.03,'#fff')
    lettering(c,'25',.65,.98,.64,1.03,'#6ad3ed')
    c.fillStyle='#7ed9ed';c.fillRect(0,1.34,1.3,.54)
    lettering(c,'편의점',.65,1.59,.22,1.04,'#14396d')
  }).rotation.y=side*Math.PI/2
  box(wood,10.25,-.15,36.99,3.59,.3,1.05)
  surface(10.25,-.311,36.99,3.59,1.05,c=>{
    gradient(c,3.59,1.05,'#38271e','#684535')
    for(let i=0;i<64;i++){
      c.fillStyle=i%2?'#d3a46f23':'#1e0a0724';c.fillRect(random(),random(),random()*3,.013)
    }
    lettering(c,'LAUNDRY EXPRESS',1.79,.394,.37,3.39,'#f9ead1',true)
    lettering(c,'24시간  셀프  카드빨래방  고대후문점',2.04,.78,.112,2.73,'#eee4d5')
  })
  box(rose,13.25,3.565,35.92,2.3,7.13,4.02)
  box(slate,13.25,-.076,35.29,1.85,.17,2.76)
  for(const u of [12.81,13.69]){
    box(dark,u,-.18,35.3,.82,.06,2.37)
    box(glass,u,-.23,35.3,.78,.05,2.33)
    box(silver,u,-.28,35.12,.82,.084,.069)
    box(silver,u+(u<13?.33:-.33),-.31,35.11,.045,.08,.44)
  }
  surface(12.17,-.19,35.98,.34,.24,c=>{
    gradient(c,.34,.24,'#233868','#263863')
    lettering(c,'56',.17,.123,.13,.25,'white')
  })
  for(const [l,r,y] of [[0,8.39,store56.base],[8.39,14.41,laundry56.base]]){
    const mid=(l+r)/2
    box(l>0?rose:grey,mid,-.66,y-.91,r-l,1.36,1.82)
    const slope=Math.atan2(.572,1.8)
    k.f.box(grey,mid,y-.315,2.24,Math.hypot(.572,1.8),.061,r-l,-Math.PI/2,-slope)
    box(slate,mid,-2.24,y-1.18,r-l,1.8,1.19)
    for(let j=0;j<13;j++)box(l>0?wood:silver,mid,-.07-j*.1,y+.001,r-l,.01,.005)
  }
  // Outdoor freezer, cartons, promo panel and the perforated laundry privacy film.
  const y=store56.base
  box(white,6.27,-.581,y+.491,2.81,.98,.97)
  box(slate,6.27,-.581,y+.996,2.87,1.01,.069)
  for(const u of [5.61,6.92])box(glass,u,-.581,y+1.04,1.19,.87,.041)
  for(let i=0;i<4;i++)for(let j=0;j<(i===2?3:2);j++){
    const u=5.15+i*.527,h=y+1.193+.278*j
    box(i===2?blue:white,u,-.53,h,.504,.74,.267)
    surface(u,-.907,h,.5,.253,c=>{
      gradient(c,.5,.253,i===2?'#254298':'#f1ece5',i===2?'#20356f':'#cbccc7')
      c.fillStyle=i===2?'#c4f065':'#579cad';c.fillRect(.025,.03,.45,.049)
      lettering(c,i===2?'24':'생수',.25,.16,.087,.43,i===2?'white':'#2e5664')
    })
  }
  box(slate,7.97,-.98,y+.88,.61,.32,1.76)
  surface(7.97,-1.15,y+.88,.61,1.75,c=>{
    gradient(c,.61,1.75,'#fff1e2','#de7566')
    lettering(c,'바삭한 즐거움',.305,.275,.092,.59,'#a22f2b')
    c.fillStyle='#ede0ac';c.beginPath();c.arc(.29,.83,.248,0,2*Math.PI);c.fill()
    lettering(c,'GS25',.305,1.36,.097,.46,'white')
  })
  surface(11.04,-.067,laundry56.base+1.05,1.72,2.03,c=>{
    gradient(c,1.72,2.03,'#68796e','#485843')
    for(let i=0;i<90;i++){
      c.fillStyle='#ccdfcf59';c.fillRect(0,i*.023,1.72,.007)
    }
  },.7)
  for(const u of [10.08,10.97,11.91])box(silver,u,-.081,laundry56.base+1.14,.063,.091,2.21)
  for(const u of bollards56){
    const y=(u<8.39?store56.base:laundry56.base)-.572
    round(slate,u,-2.96,y+.39,.067,.78)
    round(k.gold,u,-2.96,y+.69,.071,.054)
  }
}
