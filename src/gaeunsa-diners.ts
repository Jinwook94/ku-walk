import {MeshStandardMaterial} from 'three'
import type {RowKit} from './ku-anam138'
import {kimbap,noodles} from './gaeunsa-diners-layout'

export function drawDiners(k:RowKit){
  const {box,paint,ivory,slate,grey,silver,red,dark,wood,lamp,glass,round,surface,lettering,gradient,random}=k
  const cream=paint('#e1d8c9'),brick=paint('#72493d'),navy=paint('#223662')
  const pane=new MeshStandardMaterial({color:0x2d3943,roughness:.22,metalness:.62})
  k.resources.push(pane)
  const y=kimbap.base
  function board(u:number,d:number,h:number,w:number,height:number,label:string,bg:string,ink:string,sub=''){
    box(dark,u,d+.08,y+h,w,.14,height)
    surface(u,d,y+h,w,height,c=>{
      gradient(c,w,height,bg,bg)
      lettering(c,label,w/2,height*(sub?.37:.51),height*(sub?.54:.69),w*.93,ink)
      if(sub)lettering(c,sub,w/2,height*.795,height*.195,w*.89,'#eee6de')
    },1,1,152)
  }
  for(const shop of [kimbap,noodles]){
    const blue=shop===kimbap
    const {left,right,doorLeft,doorRight,obstacles}=shop.plan
    const lo=left-.15,hi=right+.15,w=hi-lo,u=(lo+hi)/2
    const h=blue?10.61:14.54,wall=blue?cream:brick
    box(wall,u,5.56,y+1.33+h/2,w,10.88,h-2.66)
    box(wall,u,10.88,y+1.3,w,.24,2.72)
    box(blue?grey:slate,u,5.53,y+h,w+.16,11.22,.18)
    box(ivory,u,5.5,y-.19,w,11,.38)
    for(const x of [lo+.075,hi-.075])box(wall,x,5.5,y+1.33,.15,11,2.66)
    for(const [a,b] of [[lo,doorLeft],[doorRight,hi]]){
      box(glass,(a+b)/2,.05,y+1.32,b-a,.045,2.64)
      for(let x=a;x<b-.1;x+=1.26)box(slate,x,0,y+1.32,.063,.125,2.64)
      box(silver,(a+b)/2,0,y+1.18,b-a,.09,.036)
      box(slate,(a+b)/2,0,y+.06,b-a,.15,.12)
    }
    for(const x of [doorLeft,doorRight]){
      box(slate,x,0,y+1.32,.061,.11,2.64)
      box(glass,x,.39,y+1.2,.04,.78,2.4)
      box(silver,x,.74,y+1.18,.065,.054,.52)
    }
    const door=(doorRight+doorLeft)/2
    box(grey,door,-.27,y-.15,2.14,.54,.3)
    box(slate,door,.61,y+.008,1.8,1.18,.016)
    for(const {left:a,right:b,near,far} of obstacles.slice(1)){
      const x=(a+b)/2,d=(near+far)/2
      box(dark,x,d,y+.37,.16,.14,.74)
      box(blue?wood:ivory,x,d,y+.75,1.24,.77,.068)
      for(const dx of [-.32,.32])for(const dz of [-.66,.66]){
        round(dark,x+dx,d+dz,y+.21,.105,.42)
        round(blue?brick:slate,x+dx,d+dz,y+.44,.215,.09)
      }
      round(silver,x,d,y+.89,.09,.22)
    }
    box(blue?silver:wood,u,8.06,y+.5,w-.32,1.02,1)
    box(dark,u,8.06,y+1.04,w-.24,1.05,.08)
    for(let j=0;j<6;j++){
      const x=u-2.7+j*1.08
      box(blue?ivory:red,x,7.92,y+1.17,.95,.36,.18)
      round(silver,x,7.88,y+1.32,.14,.16)
    }
    board(u,10.66,1.95,w-.65,.88,blue?'김밥     참치김밥     라볶이     떡볶이':'간짜장     짬뽕     탕수육',blue?'#f3e4ce':'#362522',blue?'#632825':'#fff6e6')
    for(const d of [1.5,4.4,7.1])for(let x=lo+1.2;x<hi;x+=2.4){
      if(!blue){
        round(dark,x,d,y+2.51,.014,.29)
        round(red,x,d,y+2.32,.17,.14)
      }
      box(lamp,x,d,y+(blue?2.61:2.24),blue?.92:.24,.18,.05)
    }
  }
  // 개운사길 14. Cream tile joints and pairs of four-light sliding windows.
  for(let i=0;i<12;i++)box(silver,5.9,.085,y+3.9+i*.58,11.8,.04,.019)
  for(let i=0;i<12;i++)box(silver,.53+i*.96,.085,y+7.14,.019,.04,6.91)
  for(const level of [5.37,8.36])for(const x of [3.19,8.71]){
    box(cream,x,.04,y+level,4.05,.2,1.93)
    box(pane,x,-.07,y+level,3.79,.04,1.69)
    for(let j=-2;j<=2;j++)box(ivory,x+j*.944,-.122,y+level,.074,.08,1.71)
    box(silver,x,-.15,y+level-.88,4.07,.23,.085)
  }
  box(cream,5.9,-.022,y+3.29,11.8,.24,1.27)
  surface(5.9,-.17,y+3.29,4.51,1.21,c=>{
    c.fillStyle='#fff7ef';c.fillRect(0,0,4.51,1.21)
    for(let i=0;i<5;i++){
      c.fillStyle=['#eacb34','#568744','#345697','#bd2526','#e8bc25'][i]
      for(const a of [0,1.1])c.fillRect(.902*i,a,.902,.11)
    }
    lettering(c,'고른햇살',2.25,.62,.78,4.13,'#c4382d')
  })
  for(let j=0;j<4;j++)box(navy,5.9,-.25-j*.32,y+2.7-j*.066,11.76,.34,.088)
  box(navy,5.9,-1.41,y+2.42,11.76,.065,.18)
  // 개운사길 12. Continue the brickwork across the basement stair tower.
  box(brick,26.6,5.56,y+8.6,3.6,10.88,11.88)
  box(slate,26.6,5.5,y+14.54,3.6,11.22,.18)
  for(const x of [24.94,28.26])box(grey,x,5.5,y+1.29,.28,11,2.76)
  box(dark,26.6,2.15,y+1.3,3.6,.22,2.8)
  for(let j=0;j<6;j++)box(slate,26.6,.19+j*.32,y-.14-j*.13,3.28,.32,.24)
  surface(21.75,.092,y+8.98,13.3,11.01,c=>{
    c.fillStyle='#584745';c.fillRect(0,0,13.3,11.01)
    for(let i=0;i<101;i++)for(let x=-(i%2)*.132;x<13.3;x+=.264){
      c.fillStyle=['#69413a','#6e483f','#64443b','#523c35','#72463a'][Math.floor(random()*5)]
      c.fillRect(x,i*.11,.249,.098)
    }
  },1,1,92)
  box(slate,21.75,-.015,y+13.96,13.5,.26,1.12)
  for(const level of [5.18,8.54,11.88]){
    for(const [x,width] of [[16.35,1.03],[20.83,4.27]]){
      box(dark,x,.052,y+level,width+.18,.13,1.94)
      box(pane,x,-.05,y+level,width,.09,1.78)
      for(let i=1;i<4;i++)box(slate,x+width*(i/4-.5),-.125,y+level,.063,.061,1.78)
      box(slate,x,-.087,y+level-.94,width+.28,.27,.09)
    }
  }
  box(silver,26.59,0,y+8.51,2.01,.22,10.33)
  box(pane,26.59,-.121,y+8.51,1.84,.04,10.19)
  for(const h of [6.64,10.01])box(silver,26.59,-.148,y+h,1.99,.06,.104)
  board(20.2,-.24,6.77,9.44,.65,'아동청소년 심리상담센터 아이','#422f2b','#a6cd92')
  board(20.3,-.29,3.39,10.4,1.46,'간짜장전문점','#25232b','#fff2ef','韓 式 炸 醬 麵 專 門 店')
  board(26.6,-.32,3.14,3.61,1.03,'TIPSY','#9fd2cb','#bb241d')
  box(ivory,15.29,-.75,y+7.84,.24,1.4,6.84)
  for(const s of [-1,1]){
    surface(15.29+s*.13,-.75,y+7.84,1.4,6.84,c=>{
      c.fillStyle='#ebe7e7';c.fillRect(0,0,1.4,6.84)
      for(const [j,ch] of [...'TIPSY'].entries())lettering(c,ch,.7,.68+j*1.07,.83,1.1,'#17161b')
      c.fillStyle='#1a1823';c.fillRect(0,5.67,1.4,1.17)
      lettering(c,'B1',.7,6.25,.47,1.08,'#fff')
    },1,1,90).rotation.y=s*Math.PI/2
  }
  box(grey,13.6,5.5,y+1.77,3,11,3.94)
  for(let j=0;j<26;j++)box(ivory,12.16+j*.114,-.055,y+1.28,.094,.12,2.56)
  board(13.6,-.23,3.14,3,1.2,'세아중식당','#242330','#f8eff0')
}
