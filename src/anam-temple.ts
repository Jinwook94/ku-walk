import type {RowKit} from './ku-anam138'
import {templeBase as base,templePosts} from './anam-temple-layout'

export function drawTemple(k:RowKit){
  const {paint,box,surface,round,lettering,gradient,grey,ivory,silver,dark,slate}=k
  const timber=paint('#7b3829'),jade=paint('#35665c'),teal=paint('#397f7c')
  const black=paint('#272b30'),stone=paint('#b1a291'),clay=paint('#696866')
  const swatches=['#162c2b','#ce9949','#27715d','#bd5240','#dfc69c','#357993']
  function rosette(c:CanvasRenderingContext2D,x:number,y:number,r:number){
    c.save();c.translate(x,y)
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4)
      c.fillStyle=swatches[i%2?3:5];c.strokeStyle='#dfd6ae';c.lineWidth=r*.062
      c.beginPath();c.ellipse(0,r*.54,r*.197,r*.45,0,0,Math.PI*2);c.fill();c.stroke()
    }
    c.fillStyle='#edbc62';c.beginPath();c.arc(0,0,r*.26,0,Math.PI*2);c.fill();c.restore()
  }
  function band(u:number,d:number,h:number,w:number,t:number,n:number){
    surface(u,d,base+h,w,t,c=>{
      gradient(c,w,t,'#214b45','#235049')
      for(let i=0;i<4;i++){
        c.fillStyle=swatches[i+1]
        for(const y of [i*.024,t-(i+1)*.024])c.fillRect(0,y,w,.021)
      }
      for(let i=0;i<n;i++)rosette(c,(i+.5)*w/n,t*.5,t*.35)
    })
  }
  for(const u of templePosts){
    box(stone,u,0,base-.1,1.54,1.5,.82)
    box(ivory,u,0,base+.36,1.59,1.55,.16)
    round(stone,u,0,base+.56,.675,.27)
    round(timber,u,0,base+2.59,.492,3.88)
    for(const y of [.74,1.21,3.69,4.27])round(jade,u,0,base+y,.54,.089)
    const wrap=surface(u,0,base+2.55,3.3,3.51,c=>{
      gradient(c,3.3,3.51,'#5a2d23','#963d30')
      for(let j=0;j<800;j++){
        c.fillStyle=j%2?'#e7ba8420':'#180b0927'
        c.fillRect(k.random()*3.3,k.random()*3.51,.004,.46)
      }
      for(let j=0;j<5;j++){
        c.beginPath()
        for(let i=0;i<=96;i++){
          const y=i/96*2.74+.39
          c.lineTo(1.65+Math.sin(y*4+j*.03)*.67+j*.075,y)
        }
        c.lineWidth=.091;c.strokeStyle=swatches[j];c.stroke()
      }
      for(let i=0;i<11;i++)rosette(c,i*.3,.22,.143)
      for(let i=0;i<15;i++)rosette(c,(i*.713)%3.3,.58+(i*.974)%2.54,.116)
    },1,48)
    const pos=wrap.geometry.attributes.position
    for(let i=0;i<pos.count;i++){
      const a=pos.getX(i)*Math.PI*2/3.3
      pos.setXYZ(i,.527*Math.sin(a),pos.getY(i),.527*Math.cos(a))
    }
    wrap.geometry.computeVertexNormals()
    for(let i=0;i<4;i++){
      box(i%2?teal:jade,u,0,base+4.37+i*.21,1.25+i*.48,1.28+i*.31,.22)
      band(u,-.651-i*.155,4.37+i*.21,1.25+i*.48,.22,7+i*2)
    }
    for(const sign of [-1,1]){
      for(let i=0;i<5;i++){
        box(i%2?timber:teal,u+sign*(.56+i*.19),0,base+4.52+i*.112,.21,1.92+i*.16,.16)
      }
    }
  }
  box(jade,0,0,base+4.37,7.42,.81,.54)
  band(0,-.411,4.37,7.42,.54,29)
  box(timber,0,0,base+5.02,10.06,2.98,.46)
  band(0,-1.51,5.02,10.06,.46,35)
  // Convex tile runs across a concave roof. Each eave and ridge lifts towards both gables.
  for(const s of [-1,1]){
    for(let i=0;i<51;i++){
      const u=(i-25)*.206,lift=.33*(u/5.15)**4
      for(let j=0;j<7;j++){
        const h=(t:number)=>base+5.35+1.26*(1-t/7)**1.58+lift
        const y=(h(j)+h(j+1))*.5,len=Math.hypot(.31,h(j+1)-h(j))
        const roll=Math.atan2(h(j+1)-h(j),.31)
        for(const [tint,dy,w] of [[clay,0,.212],[black,.068,.094]] as const){
          k.f.box(tint,u,y+dy,s*(j+.5)*.31,len+.029,.104,w,-s*Math.PI/2,roll)
        }
      }
      box(jade,u,s*1.74,base+5.22+lift,.176,.86,.16)
      box(stone,u,s*2.183,base+5.23+lift,.118,.046,.114)
      box(black,u,0,base+6.72+lift,.223,.36,.24)
    }
    for(let i=0;i<23;i++){
      const d=(i-11)*.184,h=.66+1.25*(1-Math.abs(d)/2.18)**1.58
      box(timber,s*5.07,d,base+4.81+h/2,.104,.185,h)
    }
  }
  box(timber,0,-1.61,base+4.76,3.09,.19,1.15)
  surface(0,-1.716,base+4.76,2.96,1.04,c=>{
    gradient(c,2.96,1.04,'#281714','#130f0d')
    c.fillStyle='#e2ab60';c.textAlign='center';c.textBaseline='middle'
    c.font='bold .78px serif';c.fillText('寺 運 開',1.48,.54,2.71)
  })
  surface(0,-.66,base+3.94,5.44,.67,c=>{
    gradient(c,5.44,.67,'#f2dd94','#edd598')
    lettering(c,'행복한 밥心',.77,.31,.21,1.37,'#32221c')
    lettering(c,'“대학생 무료 사찰 음식 제공”',3.4,.32,.24,3.73,'#843623')
  })
  const cobbles=['#91857c','#847d78','#79736d','#92887f','#716c66'].map(c=>paint(c))
  for(const s of [-1,1]){
    for(let i=0;i<(s>0?6:16);i++){
      const u=s*(4.25+i*.5)
      box(grey,u,0,base+.53,.503,.53,2.03)
      for(let j=0;j<5;j++)box(cobbles[Math.floor(k.random()*5)],u+(j%2?.07:0),-.267,base+.18+j*.278,.484,.08+.04*k.random(),.255)
      box(black,u,0,base+1.59,.51,.78,.17)
      for(let j=0;j<3;j++)box(clay,u+(j-1)*.165,0,base+1.71,.106,.82,.104)
    }
  }
  // Street blades on the approach side, mounted at different angles on one shaft.
  round(slate,-2.87,-6.43,base+2.33,.087,6.54)
  for(const [i,[name,latin]] of [
    ['개운사길','Gaeunsa-gil'],['고려대로27길','Goryeodae-ro 27-gil'],['개운사2길','Gaeunsa 2-gil'],
  ].entries()){
    const yaw=[1.23,.39,.18][i],y=base+3.02+i*.58
    const u=-2.87+.97*Math.cos(yaw),d=-6.43+.97*Math.sin(yaw)
    k.f.box(silver,u,y,-d,1.79,.449,.048,yaw)
    surface(u+.03*Math.sin(yaw),d-.03*Math.cos(yaw),y,1.77,.426,c=>{
      gradient(c,1.77,.426,'#254190','#14327f')
      lettering(c,name,.91,.145,.182,1.24,'white')
      lettering(c,latin,.91,.323,.094,1.28,'white')
      lettering(c,i===2?'◀':'▶',i===2?.131:1.64,.21,.14,.14,'#fff')
    }).rotation.y=yaw
  }
  for(const u of [4.01,4.87])round(silver,u,-1.05,base+.98,.041,2.42)
  box(dark,4.44,-1.05,base+1.76,1.16,.12,.9)
  surface(4.44,-1.119,base+1.76,1.12,.86,c=>{
    gradient(c,1.12,.86,'#e6dfd5','#c5c2bb')
    c.fillStyle='#402c42';c.fillRect(0,0,1.12,.23)
    lettering(c,'개운사 유료주차장',.56,.12,.113,1,'#fff')
    lettering(c,'주차 요금 안내',.56,.45,.115,1,'#3c333a')
  })
}
