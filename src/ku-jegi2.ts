import type { Group } from 'three'
import { createRowKit } from './ku-anam138'
import { jegiUnits,jegiFrame,jegiGrade } from './ku-jegi2-layout'

export function addJegiRow(world:Group){
  const k=createRowKit(world,jegiFrame)
  k.g.name='제기로 2 · 고대멸치국수와 바다복권방'
  const {box,round,paint,surface,lettering,gradient,random,grey,silver,ivory,lamp,slate,dark,glass,wood,gold,red}=k
  const blue=paint('#253960'),paper=paint('#e8e5de'),chestnut=paint('#673935'),tile=paint('#989593')
  function label(u:number,d:number,y:number,w:number,h:number,bg:string,text:string,color:string,size=h*.71){
    return surface(u,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w*.5,h*.504,size,w*.945,color)
    })
  }
  for(const [i,{a,b,door,depth,y,fixtures}] of jegiUnits.entries()){
    const u=(a+b)/2,w=b-a
    k.finishedFloor(grey,i?wood:ivory,u,depth/2,y,w,depth,.866,.034)
    box(ivory,u,depth+.068,y+1.241,w,.139,2.482)
    for(const x of [a+.049,b-.049])box(paper,x,depth/2,y+1.309,.098,depth,2.618)
    box(paper,u,depth/2,26.111,w,depth,2.176)
    box(grey,u,depth/2,27.26,w+.056,depth+.173,.137)
    for(let j=0;j<9;j++)box(silver,u,-.018,25.078+j*.237,w,.047,.013)
    for(let j=0;j<3;j++)box(lamp,u,.84+j*1.39,24.995,1.51,.18,.054)
    for(const [l,r] of [[a+.092,door-.643],[door+.643,b-.092]]){
      box(glass,(l+r)/2,-.074,y+1.112,r-l,.037,2.224)
      const n=Math.ceil((r-l)/1.13)
      for(let j=0;j<=n;j++)box(i?dark:silver,l+j*(r-l)/n,-.116,y+1.14,.066,.08,2.28)
      for(const h of [.16,2.196])box(i?dark:silver,(l+r)/2,-.12,y+h,r-l,.08,.097)
    }
    for(const s of [-1,1]){
      const x=door+s*.646
      box(glass,x,.32,y+1.096,.028,.64,2.192)
      box(silver,x,.62,y+1.101,.068,.072,2.202)
      for(const h of [.077,2.14])box(silver,x,.32,y+h,.056,.64,.098)
      box(gold,x-s*.037,.49,y+1.081,.047,.047,.47)
    }
    for(const [l,r,near,far] of fixtures){
      const x=(l+r)/2,d=(near+far)/2
      if(i && near<3){
        for(const s of [-1,1]){
          const t=x+s*.699
          box(slate,t,d,y+.346,.211,.316,.691)
          box(wood,t,d,y+.72,.827,.839,.085)
          for(const f of [-1,1]){
            box(chestnut,t+f*.565,d,y+.221,.308,.581,.442)
            round(paper,t+f*.208,d,y+.828,.142,.136)
          }
        }
      }else{
        box(wood,x,d,y+.51,r-l,far-near,1.02)
        box(ivory,x,d,y+1.048,r-l+.03,far-near+.06,.074)
        for(let j=0;j<6;j++)box(i?silver:j%2?blue:red,l+.14+(r-l-.24)*j/5,d,y+1.18,.156,.202,.196)
      }
    }
    box(i?slate:chestnut,u,-.139,25.845,w,.29,1.19)
    box(blue,u,-.643,24.991,w,1.354,.206)
    for(let j=0;j<Math.floor(w/.14);j++)box(blue,a+.074+j*.14,-1.31,24.893,.137,.083,.14)
  }
  surface(7.232,-.297,25.87,6.327,1.152,c=>{
    gradient(c,6.327,1.152,'#4d625a','#364546')
    c.fillStyle='#e2e0dc';c.fillRect(.315,.153,5.697,.846)
    lettering(c,'고대',1.23,.586,.668,1.413,'#a1252c')
    lettering(c,'멸 치 국 수',3.983,.586,.677,3.647,'#101321')
  })
  label(7.221,-1.37,24.712,6.21,.346,'#d6d1ba','오 재 섭 의    간 단 한    멸 치 국 수','#517b92',.211)
  surface(9.471,-.176,23.922,1.615,1.123,c=>{
    gradient(c,1.615,1.123,'#d6d5c5','#e8e5d9')
    lettering(c,'코다리',.804,.296,.449,1.442,'#a72820')
    lettering(c,'회 냉면',.804,.834,.496,1.471,'#234073')
  })
  surface(10.282,-.171,23.921,.414,2.33,c=>{
    c.fillStyle='#e7e6de';c.fillRect(0,0,.414,2.33)
    Array.from('멸치국수').forEach((t,j)=>lettering(c,t,.207,.38+.519*j,.425,.377,'#1b1a18'))
  })
  label(7.26,4.143,24.26,4.92,.72,'#e9e0cf','멸치국수    비빔국수    회냉면','#952c22',.286)
  box(wood,8.71,-.392,23.002,2.59,.516,.56)
  for(let i=0;i<4;i++){
    box(i%2?k.green:ivory,7.751+i*.636,-.424,23.369,.599,.413,.161)
    for(let j=0;j<9;j++)box(k.leaf,7.572+i*.636+random()*.392,-.492+random()*.18,23.486,.089,.073,.104)
  }
  label(1.99,-.31,25.89,1.794,.592,'#edebe5','로또복권','#961d24')
  for(let i=0;i<3;i++){
    surface(2.102+i*.703,-.191,23.526,.654,1.707,c=>{
      gradient(c,.654,1.707,'#3079c5','#234c98')
      Array.from('복권방').forEach((t,j)=>lettering(c,t,.327,.384+j*.431,.368,.47,i===2?'#fa745e':'#f7d64a'))
    })
  }
  round(grey,4.016,-.393,25.696,.115,2.287)
  const y=jegiGrade(9.47,-3.21)
  round(grey,9.47,-3.21,y+5.15,.164,10.3)
  for(let j=0;j<7;j++)round(j%2?gold:dark,9.47,-3.21,y+.295+.119*j,.174,.119)
  for(let i=0;i<33;i++)for(let j=0;j<12;j++){
    const u=(i+.5)*10.46/33,d=-(j+.5)*3.8/12
    box(j===8 || j<8 && i===18?gold:i%4===1 && j===4?ivory:tile,u,d,jegiGrade(u,d)-.269,.315,.314,.538,.043*Math.min(1,-d/1.74))
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
