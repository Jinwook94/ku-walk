import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {base51 as y,floor51,pitch51} from './chamsari-51-layout'
import {soupLevelAt,yardBoards} from './chamsari-50-layout'

function glassFloor(k:RowKit,l:number,r:number,n:number){
  const {surface,box,grey,dark}=k,w=r-l,b=floor51(n),h=pitch51
  const panes=Math.round(w/1.887)
  box(dark,(l+r)/2,.083,b+h/2,w,.173,h)
  surface((l+r)/2,-.017,b+h/2,w,h,c=>{
    k.gradient(c,w,h,n<3?'#6d8e9e':'#4d697b',n<3?'#a7c3c3':'#829ca5')
    for(let j=0;j<panes;j++){
      c.fillStyle=j%3===0?'#dbecfa1c':'#1424300c'
      c.fillRect(j*w/panes,0,w/panes,h)
      c.fillStyle='#344a5136'
      c.fillRect((j+.111)*w/panes,.63,w/panes*.78,1.44)
      c.fillStyle='#c5d8df32';c.fillRect((j+.345)*w/panes,1.137,.563,.057)
    }
    c.fillStyle='#38405461';c.fillRect(0,h-.7,w,.7)
  },1,1,78)
  for(let j=0;j<=panes;j++)box(grey,l+j*w/panes,-.052,b+h/2,.038,.089,h)
  for(const a of [0,.7])box(grey,(l+r)/2,-.058,b+a,w,.098,.047)
}
function banners(k:RowKit){
  const {box,surface,lettering,grey,dark}=k
  const pink='#decac7'
  const band=(l:number,r:number,color:string,title:string,ink:string,h:number,caption='')=>{
    const w=r-l
    box(grey,(l+r)/2,-.243,y+2.908,w,.561,1.138)
    surface((l+r)/2,-.537,y+2.908,w-.019,1.112,c=>{
      k.gradient(c,w,1.12,color,color)
      lettering(c,title,w/2,caption?.458:.547,h,w*.949,ink)
      if(caption)lettering(c,caption,w/2,.841,.176,w*.903,ink)
    })
  }
  band(5.44,14.25,pink,'태  능  감  자  탕','#25252a',.749)
  band(14.25,16.79,'#f2b53d','노래','#cb3028',.75,'10만원  코인')
  band(16.79,19.27,'#f6c541','벌툰','#363254',.524,'4F  만화카페')
  band(19.27,21.86,'#554188','OFF BEAUTY','#fff7ee',.327,'BEAUTY OUTLET')
  band(21.86,24.14,'#f3deae','보드게임','#83566c',.384,'OTT 시네마 B1')
  band(24.14,27.1,'#b94045','GYMBOXX','#fff5f1',.438,'짐박스피트니스 안암점  5F')
  box(dark,2.72,-.157,y+2.934,5.44,.367,.964)
  surface(2.72,-.356,y+2.944,5.436,.941,c=>{
    k.gradient(c,5.44,.948,'#e4ccc9','#ceb5a7')
    for(const x of [.384,1.219,2.054]){
      c.fillStyle='#30211e';c.beginPath();c.arc(x,.47,.462,0,7);c.fill()
      for(let i=0;i<87;i++){
        const a=i*2.41,t=.36*Math.sqrt(i/87)
        c.fillStyle=['#973b19','#bf6c2b','#68421d','#d69254','#923510','#663119','#95a249'][i%7]
        c.beginPath();c.arc(x+t*Math.cos(a),.47+t*Math.sin(a),.062,0,7);c.fill()
      }
    }
    lettering(c,'뼈찜도 뼈구이도',3.989,.333,.209,2.639,'#281c24')
    lettering(c,'태능이 먼저였습니다',3.989,.609,.193,2.622,'#281c24')
  })
  box(dark,.178,-.732,y+9.176,.198,1.556,14.42)
  for(const s of [-1,1])surface(.178+.112*s,-.732,y+9.176,1.522,14.4,c=>{
    const labels=['노래','감자탕','다이소','PC','벌툰','짐박스']
    for(let i=0;i<labels.length;i++){
      const z=14.4-(i+1)*2.4
      c.fillStyle=['#f7c328','#efdbcd','#f5f5f1','#c12c3a','#f4c64a','#a33746'][i]
      c.fillRect(0,z,1.522,2.39)
      for(const [j,v] of [...labels[i]].entries())lettering(c,v,.761,z+.451+j*.746,.667,1.391,i<3?'#aa302a':'#fff')
    }
  },1,1,115).rotation.y=s*Math.PI/2
}

export function yard(k:RowKit){
  const {box,silver,grey,dark,wall,ivory,wood,lamp,surface,lettering}=k
  const rose=k.paint('#e3ccc3'),stone=k.paint('#9f958d')
  const roof=floor51(6)
  box(grey,13.55,6.975,roof+.135,27.1,13.95,.27)
  for(const x of [.082,27.018])box(wall,x,6.975,(roof+y)/2-.349,.164,13.95,roof-y+.698)
  box(wall,23.94,.1,(roof+y)/2,6.32,.2,roof-y)
  for(let n=1;n<6;n++){
    const b=floor51(n)
    box(grey,13.55,6.975,b-.107,27.07,13.912,.214)
    glassFloor(k,0,20.829,n)
    for(const x of [21.343,24.165,25.394]){
      box(dark,x,-.038,b+1.668,.899,.164,1.292)
      box(k.green,x,-.134,b+1.668,.814,.036,1.197)
      box(grey,x,-.19,b+1.412,.897,.092,.062)
    }
    for(let j=0;j<4;j++)box(stone,23.952,-.018,b+j*pitch51/4,6.273,.038,.019)
    for(let j=0;j<6;j++)box(stone,21.01+j*1.167,-.018,b+pitch51/2,.017,.041,pitch51)
  }
  box(wall,14.223,6.975,y+1.692,.174,13.95,4.353)
  box(grey,7.099,6.975,y-.421,14.2,13.95,.842)
  box(wood,7.106,12.693,y+.541,14.038,.728,1.082)
  box(wall,7.106,13.723,y+1.924,14.038,.148,3.848)
  for(const [l,r,d] of [[.203,5.461,0],[5.714,14.006,9.52]])frontage(k,l,r,d,y,y+2.53)
  for(const u of [5.583,8.441,10.731,14.098])box(rose,u,-.111,y+1.224,.328,.326,2.448)
  for(const u of [7.134,12.318])surface(u,-.108,y+1.294,2.254,1.364,c=>{
    for(const [j,t] of (u<8?['泰   陵','뼈해장국  감자탕']:['태능감자탕','고대안암점','OPEN']).entries())
      lettering(c,t,1.127,.37+j*.348,u<8?.292:.231,2.014,'white')
  },.978)
  box(grey,9.54,-.514,y+2.256,2.154,1.041,.103)
  box(lamp,9.54,-.794,y+2.19,1.898,.181,.033)
  for(let i=0;i<4;i++){
    const d=i===0?-.9785:-1.957-(i-.5)*.311
    const top=soupLevelAt(d)
    box(i?stone:grey,7.105,d,top-.378,14.196,i?.311:1.957,.756)
    box(silver,7.105,i?d-.133:-1.93,top-.012,14.196,.038,.026)
  }
  for(const u of [5.147,6.837,8.451])box(ivory,u,-2.168,y+.236,.078,.086,1.043)
  for(let i=0;i<4;i++){
    box(ivory,6.802,-2.168,y+.071+i*.206,3.417,.072,.103)
    box(ivory,5.147,-1.126,y+.071+i*.206,.075,2.148,.103)
  }
  for(const u of [1.7,4.39,7.11,9.743,12.387])for(const d of [1.72,4.77,7.82,10.87])
    box(lamp,u,d,y+3.394,1.181,.113,.046)
  for(const [i,[u,d,w]] of yardBoards.entries()){
    if(i===2||i===3||i>=6)continue
    const b=d< -3?24.668:y
    box(dark,u,d,b+.647,w,.078,1.294)
    box(grey,u,d,b+.028,w,.536,.056)
    surface(u,d-.05,b+.647,w,1.29,c=>{
      k.gradient(c,w,1.294,i===5?'#ad3339':'#efe3d6',i===5?'#832633':'#af7653')
      lettering(c,i===5?'OPEN':'태능감자탕',w/2,.179,.117,w*.96,i===5?'white':'#281d14')
      for(const z of [.573,.994]){
        c.fillStyle='#2a201c';c.beginPath();c.arc(w/2,z,.202,0,7);c.fill()
        for(let j=0;j<47;j++){
          const t=Math.sqrt(j/47)*.146
          c.fillStyle=['#b24a20','#e09140','#8c4322','#748125'][j%4]
          c.beginPath();c.arc(w/2+t*Math.cos(j*2.4),z+t*Math.sin(j*2.4),.033,0,7);c.fill()
        }
      }
    })
  }
  box(grey,17.55,1.154,24.351,6.422,2.308,.35)
  box(dark,18.881,2.258,25.65,1.546,.128,2.261)
  for(const u of [18.541,19.231])box(silver,u,2.18,25.631,.631,.043,2.147)
  for(const u of [5.583,10.746,14.086])surface(u,-.324,y+1.324,.289,1.429,c=>{
    k.gradient(c,.29,1.43,'#ffefe3','#d7c2b6')
    const text=u<7?'무쇠뼈구이':u<12?'고대안암점':'감자탕'
    for(const [j,t] of [...text].entries())lettering(c,t,.145,.203+j*.255,.198,.24,'#803338')
  })
  k.round(ivory,6.057,-.549,y+.256,.294,.51)
  k.round(dark,6.057,-.549,y+.501,.271,.041)
  const pink=k.paint('#d591b7')
  for(let i=0;i<46;i++){
    const t=i*2.4,a=.13+k.random()*.155,b=y+.579+i*.021
    box(i%3===0?k.green:k.leaf,6.057+a*Math.cos(t),-.549+a*Math.sin(t),b,.294,.129,.078,Math.sin(t))
    if(i%3===0)box(pink,6.057+a*Math.cos(t),-.535+a*Math.sin(t),b+.069,.106,.104,.082,t)
  }
  k.round(k.green,6.057,-.549,y+1.019,.027,1.042)
  // Set back the service bay under the upper glazing.
  box(wall,20.695,2.381,y+1.182,12.657,.17,4.746)
  box(dark,20.681,1.19,y+2.788,12.733,2.392,.223)
  box(silver,23.854,-.711,y+.728,2.329,1.298,2.788)
  for(let j=0;j<=2;j++)box(grey,22.762+j*1.09,-1.377,y+.73,.034,.044,2.722)
  banners(k)
}
