import {CylinderGeometry,Mesh} from 'three'
import type {RowKit} from './ku-anam138'
import {teaWidth as w,teaDepth as d,teaBase as y,dragonFloor as F,nabiFloor as B,teaEnd,
  teaSteps,teaRiser,teaTread,teaFirst,dragonTables,cafeTables,dragonCounter,cafeCounter,nabiRooms,cafeDoor} from './ku-27-tea-layout'
import {teaSigns} from './ku-27-tea-signs'

// Three floors share one terrain cut. Only the stair on the right descends.
export function drawTea(k:RowKit){
  const {paint,box,slate,dark,grey,silver,glass,ivory,wood,lamp,leaf,round,random}=k
  const brick=paint('#974c38'),stone=paint('#c3b8ad'),walnut=paint('#49291e'),cream=paint('#eee4d3')
  const blue=paint('#3d5b6b'),jade=paint('#39604d')
  const h=12.89,top=y+h
  for(const u of [.085,w-.085])box(stone,u,d/2,(B+top)/2,.17,d,top-B)
  box(stone,w/2,d-.08,(B+top)/2,w,.16,top-B)
  box(slate,w/2,d/2,B-.095,w,d,.19)
  box(stone,w/2,.086,(y+B)/2,w,.17,y-B)
  box(cream,5.4,.24,y-.11,6.92,.5,.22)
  box(cream,1.03,.21,y-.12,2.06,.42,.24)
  box(walnut,1.03,6.4,y-.11,2.06,d-.3,.22)
  box(stone,3.01,(d+teaEnd)/2,y-.11,1.89,d-teaEnd,.22)
  box(walnut,6.37,d/2,y-.11,4.98,d,.22)
  box(wood,(w+1.93)/2,d/2,F-.115,w-1.93,d,.23)
  box(wood,.965,(d+teaEnd)/2,F-.115,1.93,d-teaEnd,.23)
  box(cream,2,teaEnd/2,y,.23,teaEnd,F-B+1.2)
  box(cream,3.88,d/2,(F+y)/2,.2,d,F-y)
  box(cream,3.88,teaEnd/2,(B+y)/2,.2,teaEnd,y-B)
  box(cream,2.94,teaEnd/2,F+1.49,2.06,teaEnd,2.98)
  box(stone,w/2,d/2,y+(h+6.19)/2,w,d,h-6.19)
  box(slate,w/2,d/2,top,w+.22,d+.22,.148)
  box(brick,2.09,d/2,top-.8,4.18,d+.05,1.6)
  box(grey,5.61,3.26,top+.56,5.6,5.92,1.12)
  for(let i=0;i<19;i++)box(silver,2.92+i*.298,.219,top+.54,.042,.085,1.05)
  box(stone,5.61,3.26,top+1.14,5.93,6.18,.16)
  for(let j=0;j<10;j++)box(grey,w/2,-.015,y+6.36+j*.7,w,.019,.018)
  for(let i=0;i<8;i++)box(grey,.55+1.08*i,-.015,y+9.41,.017,.02,6.23)
  box(stone,1.06,.127,y+4.78,2.1,.26,3.07)
  box(dark,2.93,-.089,y+7.51,.91,.16,8.28)
  for(let i=0;i<8;i++)box(blue,2.93,-.186,y+3.94+i*1.02,.819,.051,.98)
  for(const a of [y+8.37,y+11.28]){
    box(slate,6.25,-.074,a,4.3,.11,1.85)
    for(let j=0;j<4;j++)box(blue,4.69+j*1.04,-.146,a,.991,.06,1.72)
    box(ivory,6.25,-.163,a-.94,4.47,.31,.069)
    for(const u of [-.018,w+.018])for(const z of [2.65,6.11,9.57]){
      box(grey,u,z,a,.088,1.81,1.77)
      box(blue,u,z,a,.117,1.7,1.66)
      box(ivory,u,z,a-.88,.33,1.99,.074)
    }
  }
  // Restaurant picture window with a canvas roll, wire guard and narrow side reveals.
  box(glass,6.31,.04,F+1.46,4.65,.045,2.83)
  for(const x of [4,8.61])box(stone,x,.1,F+1.42,.19,.34,2.86)
  for(const a of [.15,.78,2.76])box(silver,6.31,.064,F+a,4.64,.13,.063)
  for(let i=0;i<12;i++)box(dark,4.17+i*.39,.125,F+.43,.023,.04,.75)
  box(ivory,6.31,-.206,F+2.71,4.91,.58,.134)
  for(const u of [4.49,8.28])box(dark,u,-.424,F+2.58,.034,.09,.32)
  for(const u of [.14,1.22,2.36,3.39])box(grey,u,-.02,y+4.77,.022,.08,2.65)
  // Recessed walnut door, transom, two unequal windows and the brick planter.
  const [left,right]=cafeDoor
  for(const [a,b] of [[3.91,left],[right,w]]){
    const x=(a+b)/2,size=b-a
    box(cream,x,.04,y+.32,size,.16,.64)
    for(const z of [a+.128,b-.128])box(cream,z,.04,y+1.33,.256,.19,2.66)
    for(const side of [-1,1])box(walnut,x+side*(size-.5)/2,.04,y+1.48,.087,.17,1.82)
    for(const h of [.621,2.332])box(walnut,x,.04,y+h,size-.43,.17,.109)
    box(glass,x,-.056,y+1.48,size-.57,.025,1.64)
    for(const z of [x-.27,x+.27])box(wood,z,-.083,y+1.48,.034,.036,1.65)
    for(const t of [1.11,1.69,2.03])box(wood,x,-.079,y+t,size-.56,.048,.04)
    box(cream,x,.07,y+2.44,size,.29,.28)
  }
  for(const x of [left-.045,right+.045])box(walnut,x,.08,y+1.26,.096,.31,2.52)
  box(walnut,6.27,.08,y+2.43,1.4,.28,.19)
  box(cream,6.34,-.105,y+2.84,5.05,.53,.74)
  box(cream,6.34,-.27,y+2.42,5.26,.68,.144)
  box(walnut,right-.017,.672,y+1.16,.063,1.24,2.32)
  box(silver,right-.093,1.15,y+1.21,.053,.05,.52)
  for(const x of [4.68,8.37]){
    round(walnut,x,-.19,y+2.26,.11,.057)
    round(lamp,x,-.19,y+2.133,.08,.19)
    round(walnut,x,-.19,y+2.026,.084,.035)
  }
  for(const [a,b] of [[4.01,5.52],[7.01,8.54]]){
    box(brick,(a+b)/2,-.438,y+.012,b-a,.76,.42)
    for(let j=0;j<4;j++)for(let i=0;i<7;i++)box(j%2?brick:walnut,a+(i+.5)*(b-a)/7,-.831,y-.15+j*.102,(b-a)/7-.011,.064,.094)
    for(let j=0;j<4;j++){
      const x=a+.16+j*.37
      round(walnut,x,-.37,y+.55,.023,.71)
      for(let b=0;b<17;b++)box(random()>.52?leaf:jade,x+random()*.33-.165,-.36+random()*.31-.15,y+.64+random()*.64,.12,.119,.16,random()-.5)
    }
  }
  box(brick,6.27,-.25,y-.105,1.44,.54,.21)
  box(brick,6.27,-.67,y-.188,1.32,.33,.119)
  for(const a of [4.49,4.79,5.09])box(wood,a,-1.1,y+.212,.291,.39,.072)
  for(const u of [4.43,5.14])box(slate,u,-1.1,y+.021,.071,.31,.35)
  teaSigns(k)
  teaStairs(k)
  teaRooms(k)
  drawNabi(k)
}

function teaStairs(k:RowKit){
  const {box,paint,silver,wood,slate,ivory,round,lamp}=k
  const rose=paint('#c39990'),brown=paint('#653526')
  const run=teaSteps*teaTread,rise=teaSteps*teaRiser
  const tube=new CylinderGeometry(.031,.031,Math.hypot(run,rise),10)
  k.resources.push(tube)
  for(const [u,dir] of [[1.06,1],[2.95,-1]]){
    for(let j=0;j<teaSteps;j++){
      const z=teaFirst+(j+.5)*teaTread,a=y+(j+1)*teaRiser*dir
      box(dir>0?brown:slate,u,z,a-.167,1.78,teaTread,.334)
      box(dir>0?wood:ivory,u,z-.083,a+.005,1.78,.04,.01)
      for(const side of [-1,1]){
        if(j%4===0)round(silver,u+side*.79,z,a+.437,.02,.874)
        if(j%5===0){
          box(dir>0?ivory:rose,u+side*.868,z,a+1.47,.049,.42,.17)
          box(lamp,u+side*.838,z,a+1.48,.02,.32,.055)
        }
      }
    }
    for(const x of [u-.79,u+.79]){
      const rail=new Mesh(tube,silver)
      rail.position.set(x,y+.87+dir*(rise+teaRiser)/2,-(teaFirst+run/2))
      rail.rotation.x=-dir*Math.atan2(run,rise)
      k.g.add(rail)
      round(silver,x,teaEnd-.08,y+dir*rise+.43,.023,.86)
    }
  }
  // Cover the frame at the stair turn and continue its light rail.
  box(ivory,1.055,8.86,F+1.53,1.64,.13,2.93)
  k.surface(1.055,8.778,F+1.51,1.54,.76,c=>{
    k.gradient(c,1.54,.76,'#921d32','#651722')
    k.lettering(c,'龍抄手',.77,.25,.352,1.08,'#ffe4cb')
    k.lettering(c,'용초수  →',.77,.582,.167,.95,'#ffe4cb')
  })
  box(rose,2.94,5.104,y+1.42,1.86,.09,3.12)
  for(const u of [2.16,3.72])box(wood,u,5,y-.009,.05,.16,.111)
  box(rose,2.94,.014,y+2.6,1.92,.2,.24)
  for(const x of [2.18,3.73])box(rose,x,.033,y+1.24,.146,.19,2.49)
  box(rose,1.037,teaEnd+.13,B+1.53,1.81,.18,3.06)
}

function teaRooms(k:RowKit){
  const {box,round,wood,paint,dark,lamp,ivory,red,silver}=k
  const walnut=paint('#553026'),coffee=paint('#412720'),ceramic=paint('#dfd8bb')
  for(const [a,tables,counter] of [[y,cafeTables,cafeCounter],[F,dragonTables,dragonCounter]] as const){
    const cafe=a===y,ceiling=cafe?F-.25:y+6.16
    for(const [u,z] of tables){
      box(cafe?walnut:wood,u,z,a+.742,1.22,.79,.089)
      box(dark,u,z,a+.35,.089,.111,.71)
      box(dark,u,z,a+.033,.61,.41,.066)
      for(const side of [-1,1]){
        const t=z+side*.623
        box(cafe?wood:dark,u,t,a+.417,.543,.43,.061)
        box(cafe?wood:dark,u,t+.208*side,a+.71,.524,.044,.27)
        for(const b of [-1,1]){
          box(walnut,u+b*.235,t-side*.19,a+.21,.041,.046,.425)
          box(walnut,u+b*.235,t+side*.19,a+.39,.041,.046,.786)
        }
        round(ceramic,u,t-.382*side,a+.831,cafe?.092:.171,cafe?.093:.079)
        round(cafe?coffee:red,u,t-.382*side,a+.883,cafe?.078:.138,.024)
        if(!cafe)for(let j=0;j<8;j++){
          const angle=j*2.4
          box([wood,ivory,k.leaf][j%3],u+.086*Math.sin(angle),t-.382*side+.072*Math.cos(angle),a+.909,.057,.063,.034,angle)
        }
        if(!cafe)for(const x of [u+.21,u+.24])box(ivory,x,t-.381*side,a+.802,.013,.26,.015)
      }
      round(silver,u,z,ceiling-.246,.013,.48)
      round(cafe?walnut:dark,u,z,ceiling-.56,.161,.17)
      round(lamp,u,z,ceiling-.66,.143,.033)
    }
    const [l,r,b]=counter,x=(l+r)/2
    box(walnut,x,b+.44,a+.5,r-l,.88,1)
    box(ivory,x,b+.44,a+1.04,r-l+.09,.98,.08)
    for(const h of [1.26,1.78,2.3]){
      box(wood,x,12.019,a+h,r-l,.53,.059)
      for(let j=0;j<14;j++){
        const u=l+.27+j*.284
        box(j%3?ivory:dark,u,11.99,a+h+.15,.18,.17,.26)
        box(j%2?red:wood,u,11.88,a+h+.147,.134,.061,.086)
      }
    }
    box(dark,x,b+.23,a+1.267,.51,.23,.39)
    for(const u of [x-1,x+1])box(lamp,u,b+.47,ceiling,.09,2.28,.04)
    if(!cafe){
      for(const x of [1.06,2.95])box(lamp,x,6.52,ceiling,.15,2.03,.044)
      box(wood,1.44,8.38,F+.46,2.44,.65,.92)
      for(let j=0;j<8;j++)round(ceramic,.55+j*.24,8.38,F+1.01,.105,.177)
    }
  }
}

// The operator confirms ten private rooms. Partitions, dimensions and
// furniture placement behind the stair landing are reconstructed.
function drawNabi(k:RowKit){
  const {box,paint,dark,wood,lamp,surface,lettering,gradient}=k
  const blush=paint('#c79d92'),oak=paint('#8e694d'),linen=paint('#e4d5bf'),leather=paint('#514340')
  box(linen,.99,6.2,B+1.46,1.96,.14,2.92)
  for(const [i,{l,r,near,far,dir}] of nabiRooms.entries()){
    const u=(l+r)/2,entry=dir===1?far:near,z=entry-dir*1.57
    const shell=i%2?linen:blush
    for(const side of [-1,1]){
      box(oak,u+side*((r-l)/2-.021),(near+far)/2,B+1.51,.042,far-near,3.02)
      box(wood,u+side*((r-l)/4+.253),entry,B+1.14,(r-l)/2-.506,.085,2.28)
      box(leather,u+side*.38,z,B+.56,.164,.99,.51)
      box(shell,u+side*.357,z-.31*dir,B+.96,.181,.58,.66)
      box(dark,u+side*.237,z+.426*dir,B+.283,.326,.391,.48)
    }
    box(linen,u,entry-dir*(far-near-.036),B+1.51,r-l,.072,3.02)
    box(oak,u,entry,B+2.64,r-l,.124,.75)
    box(dark,u,z,B+.266,.94,1.25,.51)
    box(leather,u,z,B+.5,.682,.764,.223)
    box(leather,u,z-.398*dir,B+1.01,.746,.437,1.16)
    box(shell,u,z-.27*dir,B+1.39,.567,.248,.4)
    box(lamp,u,z,B+3.09,.67,.12,.036)
    const num=surface(u,entry+dir*.074,B+2.55,.63,.316,c=>{
      gradient(c,.63,.316,'#ffe4cc','#dfbfab')
      lettering(c,String(i+1).padStart(2,'0'),.315,.158,.218,.55,'#472f29')
    },1,1,134)
    if(dir>0)num.rotation.y=Math.PI
  }
  const logo=surface(8.675,9.23,B+1.53,1.31,1.63,c=>{
    gradient(c,1.31,1.63,'#d2b1a1','#f2e4d5')
    lettering(c,'☾',.655,.49,.51,.63,'#704540')
    lettering(c,'나비잠',.655,.98,.263,1.12,'#6a433a')
    lettering(c,'안마의자 카페',.655,1.26,.124,1.11,'#563733')
  })
  logo.rotation.y=-Math.PI/2
  for(const z of [8.51,9.99]){
    box(wood,4.42,z,B+2.92,8.49,.074,.08)
  }
  box(lamp,4.43,9.21,B+3.099,7.97,.093,.032)
  box(lamp,3.07,7.01,B+3.099,.086,3.98,.038)
}
