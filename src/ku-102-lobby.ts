import type { RowKit } from './ku-anam138'
import { coffeeLobby } from './ku-goryeodae-100-layout'

export function drawCoffeeLobby(k:RowKit){
  const {box,round,paint,slate,dark,glass,silver,lamp,green,ivory,surface,lettering,gradient}=k
  const {base:y,plan:{left,right,depth}}=coffeeLobby
  const width=right-left,mid=(left+right)/2
  const pearl=paint('#acabb0'),graphite=paint('#373638'),granite=paint('#837d7d'),clay=paint('#735b52')
  const gray=paint('#636268'),berry=paint('#821f32')
  box(graphite,9.015,7.49,y+1.354,2.75,9.02,3.077)
  box(dark,mid,depth/2,y-.22,width,depth,.369)
  for(let i=0;i<6;i++)for(let j=0;j<9;j++){
    box((i+j)%2?pearl:gray,left+width*(i+.5)/6,depth*(j+.5)/9,y-.023,width/6-.006,depth/9-.006,.046)
  }
  box(silver,mid,-.041,y-.038,width,.097,.076)
  for(const [a,b] of [[7.64,left],[right,10.39]]){
    const u=(a+b)/2
    box(clay,u,depth/2,y+1.455,b-a,depth,2.915)
    for(let j=0;j<8;j++){
      box(granite,u,-.057,y+.19+j*.379,b-a,.131,.367)
      for(let i=0;i<5;i++){
        const side=u<mid?b:a
        box((j+i)%3?pearl:granite,side,(i+.5)*depth/5,y+.188+j*.379,.041,depth/5-.009,.37)
      }
    }
    box(graphite,u,-.063,y+.05,b-a,.142,.104)
  }
  box(slate,mid,depth/2,y+2.784,width,depth,.265)
  box(granite,mid,-.069,y+2.756,width,.199,.221)
  for(const d of [.45,1.56,2.63])round(lamp,mid,d,y+2.648,.092,.023)
  box(glass,mid,depth,y+1.265,width,.09,2.53)
  surface(mid,depth-.052,y+1.265,width,2.53,c=>{
    gradient(c,width,2.53,'#233c38','#4a504c')
    c.fillStyle='#132e26';c.fillRect(.06,.194,width-.12,.482)
    c.fillStyle='#c0c5a94a';c.fillRect(.089,.222,.545,2.096)
    for(let i=0;i<8;i++){
      c.fillStyle='#c1bfaf75';c.fillRect(.273,1.71+i*.095,width-.546,.019)
    }
    c.fillStyle='#a0b095';c.fillRect(.106,1.261,width-.212,.041)
  })
  for(const x of [left+.04,mid,right-.04])box(silver,x,depth-.079,y+1.283,.05,.073,2.569)
  for(const x of [mid-.091,mid+.091])box(silver,x,depth-.141,y+1.086,.037,.044,.572)
  for(const [j,d] of [.574,1.126,1.689].entries()){
    const u=right-.252,h=.293+.097*j
    round(ivory,u,d,y+h/2,.142,h)
    round(graphite,u,d,y+h,.151,.058)
    for(let i=0;i<13;i++){
      const a=2.4*i
      box(green,u+.082*Math.sin(a),d+.081*Math.cos(a),y+h+.081,.087,.086,.193,Math.sin(a))
      box(berry,u+.113*Math.sin(a),d+.114*Math.cos(a),y+h+.169+.048*Math.sin(a*3),.101,.098,.092,a)
    }
  }
  for(const [u,num] of [[10.151,'102-2'],[11.034,'102-1']] as const){
    box(pearl,u,-.128,y+1.927,.456,.037,.34)
    surface(u,-.15,y+1.927,.435,.314,c=>{
      c.fillStyle='#1b2f60';c.fillRect(0,0,.435,.314)
      lettering(c,'고려대로',.219,.068,.058,.34,'white')
      lettering(c,num,.219,.205,.153,.404,'white')
    })
  }
}
