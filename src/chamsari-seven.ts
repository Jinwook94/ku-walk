import {stockShelves} from './chamsari-shelves'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {sevenFrame,sevenY,bowlY,coinY,flight,sevenStep,sevenShelves,soupTables,booths} from './chamsari-seven-layout'

function structure(k:RowKit){
  const {box,wall,slate,dark,silver,ivory,lamp,wood}=k
  const top=bowlY+3.62,mid=(top+coinY)/2
  box(slate,4.99,5.85,coinY-.1,9.98,11.7,.2)
  for(const u of [.08,9.9])box(wall,u,5.85,mid,.16,11.7,top-coinY)
  box(ivory,4.99,11.62,mid,9.98,.16,top-coinY)
  k.underFloor(dark,4.99,.08,9.98,.16,coinY,sevenY,.21)
  box(wall,6.94,3.755,mid,.16,7.51,top-coinY)
  box(wall,6.94,9.53,sevenY+1.78,.16,4.04,3.72)
  box(ivory,4.99,5.85,top,9.98,11.7,.17)
  box(ivory,3.47,5.85,sevenY-.105,6.94,11.7,.21)
  box(slate,8.46,.72,sevenY-.105,3.04,1.44,.21)
  box(wood,3.47,5.85,bowlY-.109,6.94,11.7,.218)
  box(wood,8.46,9.405,bowlY-.109,3.04,4.59,.218)
  box(ivory,9.205,4.275,bowlY-.109,1.55,5.67,.218)
  box(dark,8.43,4.23,mid,.112,6.48,top-coinY)
  for(let i=0;i<3;i++){
    box(k.grey,4.99,-.18-i*.36,sevenY-i*.16-.245,9.98,.36,.49)
    box(k.silver,4.99,-.335-i*.36,sevenY-i*.16+.007,9.98,.036,.014)
  }
  box(ivory,9.125,7.365,bowlY+1.81,1.412,.09,3.62)
  box(ivory,7.725,7.365,coinY+1.81,1.412,.09,3.62)
  const {start,count,run}=flight
  for(const down of [true,false]){
    const a=down?9.125:7.725
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,y=sevenStep(d,down)
      box(k.grey,a,d,y-.134,1.4,run,.268)
      box(silver,a,d-run/2+.018,y+.006,1.4,.036,.012)
      const u=down?9.735:7.123
      if(i%3===0)box(silver,u,d,y+.419,.037,.039,.838)
      box(silver,u,d,y+.849,.045,run,.05)
      if(i%5===0)box(lamp,u,d,y+.321,.054,.102,.093)
    }
  }
  frontage(k,.15,6.86,3.39,sevenY,28.07)
  // The two glazed leaves swing against the jambs of the shared stair hall.
  for(const u of [7.13,9.73]){
    box(silver,u,.043,26.59,.096,.159,2.33)
    box(k.glass,u,.578,26.57,.023,1.07,2.132)
    box(dark,u,1.106,26.57,.044,.041,2.132)
    box(silver,u,1.036,26.58,.099,.052,.44)
  }
  for(const u of [7.68,9.19])box(lamp,u,.746,28.328,.21,.672,.049)
  box(wall,8.46,.019,28.706,3.04,.248,1.943)
}

function rooms(k:RowKit){
  const {box,ivory,dark,wood,lamp,silver,paint,surface,gradient,lettering}=k
  stockShelves(k,sevenShelves,sevenY)
  for(const u of [1.36,3.37,5.46])for(const d of [1.46,4.36,7.26,10.16]){
    box(lamp,u,d,bowlY-.274,.102,1.61,.048)
    box(lamp,u,d,bowlY+3.49,.534,.538,.066)
  }
  for(const {u,d} of soupTables){
    box(wood,u,d,bowlY+.756,1.59,.863,.082)
    for(const sign of [-1,1]){
      box(dark,u+sign*.62,d,bowlY+.366,.078,.68,.733)
      box(wood,u,d+sign*.694,bowlY+.214,1.53,.41,.428)
      box(k.red,u,d+sign*.891,bowlY+.653,1.53,.052,.451)
      k.round(dark,u+sign*.366,d,bowlY+.871,.156,.14)
      k.round(k.wall,u+sign*.366,d,bowlY+.944,.135,.01)
    }
  }
  const velvet=paint('#562334'),brass=paint('#be9554'),blue=paint('#223343')
  for(const u of [2.62,4.31])box(lamp,u,5.81,coinY+3.532,.042,11.17,.039)
  for(let i=0;i<15;i++)box(dark,3.46,.42+i*.76,coinY+.004,2.01,.016,.008)
  surface(3.46,.195,coinY+1.764,1.91,1.23,c=>{
    gradient(c,1.91,1.23,'#241d2c','#181724')
    for(let i=0;i<29;i++){
      c.fillStyle=i%2?'#ae6392':'#7f7ebf'
      c.fillRect(.113+i*.059,.99,.033,-(.1+.28*k.random()))
    }
    lettering(c,'고대 코인노래연습장',.955,.34,.218,1.77,'#f9e9bc')
  }).rotation.y=Math.PI
  for(const [i,{u,d}] of booths.entries()){
    const s=u<1?1:-1,back=u+(s===1?.047:2.273),door=u+(s===1?2.273:.047)
    for(const z of [d+.053,d+2.767])box(blue,u+1.16,z,coinY+1.78,2.32,.098,3.56)
    box(blue,back,d+1.41,coinY+1.78,.093,2.82,3.56)
    box(velvet,back+s*.26,d+1.41,coinY+.233,.51,2.41,.466)
    box(velvet,back+s*.109,d+1.41,coinY+.786,.19,2.41,.66)
    for(const z of [d+.441,d+2.379]){
      box(brass,door,z,coinY+1.78,.09,.763,3.56)
      box(dark,door-s*.074,z,coinY+1.316,.11,.713,.52)
      box(k.glass,door-s*.14,z,coinY+1.316,.024,.644,.476)
    }
    box(dark,door,d+1.41,coinY+2.87,.102,1.24,1.38)
    box(lamp,u+1.16,d+1.41,coinY+3.498,.62,.18,.058)
    const plaque=surface(door+s*.064,d+1.41,coinY+2.401,.62,.344,c=>{
      gradient(c,.62,.344,'#572a40','#28162b')
      lettering(c,'0'+(i+1),.31,.172,.216,.51,'#ffe7ab')
    })
    plaque.rotation.y=s*Math.PI/2
  }
}

function storefront(k:RowKit){
  const {box,dark,silver,surface,lettering,gradient}=k
  box(dark,3.47,-.155,28.613,6.94,.431,1.18)
  surface(3.47,-.382,28.613,6.9,1.16,c=>{
    gradient(c,6.9,1.16,'#434142','#242328')
    for(const x of [.286,5.483])for(const [i,tint] of ['#ee7932','#00896e','#d22f31'].entries()){
      c.fillStyle='#151414';c.fillRect(x,.32+.247*i,1.12,.168)
      c.fillStyle=tint;c.fillRect(x,.264+.247*i,1.12,.15)
    }
    lettering(c,'7-ELEVEN',3.432,.572,.771,3.548,'#f3f2f5')
  })
  for(const u of [.077,6.88])box(silver,u,.02,26.75,.159,.251,2.66)
  surface(3.39,-.033,27.857,1.58,.326,c=>{
    gradient(c,1.58,.33,'#d4cfc6','#f0ede8')
    lettering(c,'★ SAPPORO   LEGENDARY BIRU',.79,.16,.086,1.46,'#372e2b')
  })
  surface(5.753,-.025,26.727,2.143,2.416,c=>{
    gradient(c,2.15,2.42,'#97979c','#282834')
    c.strokeStyle='#dcd9d8';c.lineWidth=.022
    for(let i=0;i<3;i++){
      const x=.47+i*.56,y=.44-i*.17
      c.beginPath();c.moveTo(x,y);c.lineTo(x,1.9);c.stroke()
      for(let j=0;j<3;j++){
        const t=y+j*.384
        c.beginPath();c.moveTo(x-.29,t);c.quadraticCurveTo(x-.56,t+.21,x-.29,t+.362)
        c.lineTo(x+.36,t+.278);c.lineTo(x+.196,t-.065);c.fillStyle=j%2?'#b8b8bd':'#e0e0e1';c.fill()
      }
    }
    c.fillStyle='#272633';c.fillRect(.16,1.706,1.77,.331)
    lettering(c,'삿포로 프리미엄 맥주',1.07,2.194,.145,1.89,'#fff')
  })
  for(const [y,title,bg,ink] of [[29.314,'한끼  돼지국밥   2F','#eee9df','#211f1d'],[28.495,'코인노래','#262126','#ecbf66'],[27.855,'시골순대국밥  2층','#f1cf60','#a13e2b']] as const){
    const h=y<28?.41:.797
    box(silver,8.43,-.11,y,2.851,.372,h+.033)
    surface(8.43,-.308,y,2.814,h,c=>{
      gradient(c,2.814,h,bg,bg)
      if(y===28.495){
        c.fillStyle='#f2cc85';c.beginPath();c.arc(.365,.33,.264,0,7);c.fill()
        lettering(c,'♪',.364,.33,.397,.413,'#402d25')
        lettering(c,title,1.676,.308,.495,1.997,ink)
        lettering(c,'고대    gongdae coin singing practice    연습장  B1',1.41,.687,.122,2.673,'#fff')
      }else lettering(c,title,1.41,h/2,h*.613,2.613,ink)
    })
  }
}

function upper(k:RowKit){
  const {box,surface,gradient,lettering,paint,dark,grey}=k
  const stone=paint('#d3c9c3')
  box(stone,4.99,5.88,37.113,9.98,11.64,8.99)
  box(stone,4.99,.11,31.071,9.98,.228,3.79)
  surface(4.99,-.013,35.39,9.98,12.414,c=>{
    gradient(c,9.98,12.42,'#c1bdc2','#a8a19c')
    c.strokeStyle='#706c70';c.lineWidth=.018
    for(let i=0;i<=10;i++)c.strokeRect(i*.998,0,.998,12.42)
    for(let i=0;i<17;i++)c.strokeRect(0,i*.776,9.98,.776)
  },1,1,88)
  // The upper blue glazing is inset one extra tile at each of the two highest courses.
  for(const [l,r,y,h,n] of [[.92,6.95,29.92,1.36,7],[1.96,7.949,35.858,8.175,6],[2.959,6.951,40.333,.776,4],[3.957,5.953,41.109,.776,2]]){
    const w=r-l
    surface((l+r)/2,-.041,y,w,h,c=>{
      gradient(c,w,h,y<31?'#193541':'#638fac','#162b37')
      for(let j=0;j<n;j++){
        c.fillStyle=j%3===2?'#abcbd41e':'#08172e22';c.fillRect(j*w/n,0,w/n,h)
        c.fillStyle='#14202c66';c.fillRect(j*w/n+.068,h*.61,w/n-.135,h*.21)
      }
      if(h>4){
        for(let i=0;i<5;i++){
          c.fillStyle='#d5d4ce77';c.fillRect(i+.521,1.54,.971,1.71)
          for(const a of [0,1]){
            c.fillStyle=a?'#b7b5bc66':i%2?'#af4450':'#28615c'
            c.beginPath();c.arc(i+1.01,2.36+1.45*a,.416,0,7);c.fill()
            c.fillStyle='#ffffff76';c.beginPath();c.ellipse(i+.872,2.19+1.45*a,.107,.053,-.56,0,7);c.fill()
          }
        }
        for(let j=0;j<5;j++){
          c.strokeStyle='#13142188';c.lineWidth=.029
          c.beginPath();c.moveTo(0,5.38+j*.09);c.quadraticCurveTo(2,5.96+j*.085,w,5.17+j*.13);c.stroke()
        }
      }
    },1,1,116)
    for(let i=0;i<=n;i++)box(dark,l+i*w/n,-.074,y,.046,.097,h)
    const rows=h>4?6:h>1?2:1
    for(let j=0;j<=rows;j++)box(dark,(l+r)/2,-.082,y-h/2+h*j/rows,w,.093,.048)
  }
  box(grey,4.99,5.85,41.629,10.11,11.84,.145)
  box(dark,.141,-.673,35.14,.247,1.416,5.89)
  for(const s of [-1,1]){
    const panel=surface(.141+s*.137,-.673,35.14,1.402,5.868,c=>{
      gradient(c,1.41,5.87,'#23212b','#413942')
      for(const [i,t] of [...'돼지국밥'].entries())lettering(c,t,.702,.823+i*1.12,.958,1.103,'#f6eee1')
      lettering(c,'2F',.69,5.287,.592,1.08,'#f4c96c')
    })
    panel.rotation.y=s*Math.PI/2
  }
}

export function addSeven(world:Group){
  const k=createRowKit(world,sevenFrame)
  structure(k)
  rooms(k)
  storefront(k)
  upper(k)
  k.g.name='참살이길 · 세븐일레븐과 고대 코인노래연습장'
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
