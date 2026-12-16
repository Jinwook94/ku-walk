import { CylinderGeometry,InstancedMesh,Matrix4,Mesh,SphereGeometry,type Material } from 'three'
import type { RowKit } from './ku-anam138'
import { sealCounters,sealStair,sealTop,cafeFloor } from './ku-goryeodae-117-layout'

export function drawSealWorkshop(k:RowKit){
  const {box,paint,lettering,surface,dark,slate,silver,wood,glass,ivory,grey,lamp}=k
  const honey=paint('#b98940'),ochre=paint('#eabf35'),ink=paint('#291b19'),lacquer=paint('#7e2e25')
  const s=sealStair,b=s.bottom,t=sealTop,ceiling=t+2.82
  const plaster=paint('#e1daca'),walnut=paint('#57362a'),pale=paint('#dfbe83')
  // A glass leaf with a vertical decal stays to the left of the clear entrance.
  box(ochre,9.445,.05,b+1.31,.53,.15,2.62)
  box(ochre,10.54,.04,b+2.887,2.71,.18,.897)
  box(slate,9.72,.01,b+1.216,.075,.11,2.43)
  box(slate,10.525,.01,b+1.216,.074,.124,2.43)
  box(glass,10.13,.006,b+1.216,.79,.057,2.41)
  box(silver,10.737,0,b+2.38,2.1,.124,.123)
  box(silver,11.76,.016,b+1.217,.081,.131,2.434)
  box(glass,11.715,.559,b+1.14,.044,1.069,2.28)
  box(silver,11.713,1.08,b+1.15,.061,.061,2.31)
  box(dark,11.645,.99,b+1.1,.04,.056,.49)
  surface(10.141,-.041,b+1.254,.395,1.55,c=>{
    for(const [i,ch] of [...'도장열쇠'].entries()){
      const y=.2+i*.362+(i>1?.08:0)
      lettering(c,ch,.197,y,.342,.39,'white')
      lettering(c,ch,.197,y,.308,.337,i<2?'#ab1528':'#213b91')
    }
  },.999)
  surface(9.488,-.052,b+1.19,.3,1.06,c=>{
    c.fillStyle='#16295c';c.fillRect(0,0,.3,1.06)
    for(const [j,ch] of [...'고려인장'].entries())lettering(c,ch,.15,.138+j*.256,.226,.28,'white')
  })
  box(plaster,9.676,2.22,(b+ceiling)/2,1.068,4.44,ceiling-b)
  box(plaster,11.815,1.464,(b+ceiling)/2,.11,2.928,ceiling-b)
  box(plaster,14.91,4.38,(b+ceiling)/2,7.58,.12,ceiling-b)
  box(plaster,10.632,4.38,(b+ceiling)/2,1.067,.12,ceiling-b)
  box(plaster,18.635,2.22,t+1.409,.15,4.44,2.82)
  box(plaster,14.41,2.22,ceiling+.078,8.44,4.44,.156)
  box(walnut,15.158,2.21,t-.061,6.596,4.42,.122)
  box(wood,15.204,2.21,t-.022,6.697,4.29,.044)
  for(let i=0;i<s.count;i++){
    const y=b+(i+1)*s.rise,d=s.start+i*s.run
    const depth=i===s.count-1?4.32-d:s.run
    box(grey,10.986,d+depth/2,(b+y)/2-.176,1.56,depth,y-b+.352)
    box(slate,10.986,d+.009,y-.012,1.56,.028,.024)
    box(silver,10.986,d+.03,y-.006,1.56,.009,.012)
    if(i%4===1)box(lamp,11.749,d+.04,y+.23,.019,.11,.051)
  }
  box(dark,10.986,.01,b-.064,1.58,.049,.128)
  for(const d of [1.28,3.44])box(lamp,10.976,d,ceiling-.041,.24,.951,.068)
  for(const u of [13.08,15.2,17.32])box(lamp,u,2.012,ceiling-.051,1.15,.21,.075)
  box(walnut,11.881,2.973,t+1.16,.165,.087,2.32)
  box(walnut,11.881,3.649,t+2.318,.165,1.38,.087)
  box(glass,12.452,4.231,t+1.132,1.126,.036,2.261)
  box(walnut,13.013,4.231,t+1.132,.042,.069,2.261)
  const blanks=new Map<Material,Matrix4[]>()
  const blank=(material:Material,u:number,d:number,y:number,r:number,h:number)=>{
    const group=blanks.get(material)??[]
    group.push(new Matrix4().makeScale(r,h,r).setPosition(u,y,-d))
    blanks.set(material,group)
  }
  // Distinct glass cases, stamp blanks and a drawer wall, inferred from the shop category.
  for(const [i,{left,right,near,far}] of sealCounters.entries()){
    const u=(left+right)/2,d=(near+far)/2,w=right-left,l=far-near
    box(walnut,u,d,t+.378,w,l,.756)
    box(ink,u,d,t+.761,w+.02,l+.02,.041)
    box(glass,u,d,t+.912,w,l,.294)
    box(glass,u,d,t+1.065,w+.031,l+.031,.024)
    for(const z of [near,far])box(silver,u,z,t+1.065,w+.039,.028,.032)
    for(const x of [left,right])for(const z of [near,far])box(silver,x,z,t+.919,.024,.024,.307)
    const n=Math.floor(w/.113)
    for(let j=0;j<n;j++){
      const x=left+.058+j*w/n
      const h=.123+((j+3*i)%5)*.014
      blank([ink,pale,lacquer,honey][j%4],x,d,t+.784+h/2,.039,h)
      if(j%2===0)blank(honey,x,d,t+.817,.041,.016)
    }
    if(i===1){
      for(let j=0;j<8;j++)for(let r=0;r<3;r++){
        const x=left+(j+.5)*w/8,y=t+.152+r*.223
        box(wood,x,near-.012,y,w/8-.019,.026,.206)
        box(honey,x,near-.046,y,.09,.052,.025)
      }
      box(slate,u+.64,d,t+1.285,.558,.082,.376)
      box(dark,u+.64,d-.05,t+1.285,.514,.019,.319)
    }
  }
  const cylinder=new CylinderGeometry(1,1,1,10)
  k.resources.push(cylinder)
  for(const [material,items] of blanks){
    const mesh=new InstancedMesh(cylinder,material,items.length)
    items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
    k.g.add(mesh);k.resources.push(mesh)
  }
  for(let j=0;j<7;j++){
    const x=13.32+j*.46
    for(let i=0;i<5;i++){
      box(walnut,x,4.186,t+1.172+i*.236,.448,.254,.223)
      box(pale,x,4.055,t+1.172+i*.236,.154,.021,.064)
    }
  }
  surface(14.73,4.062,t+2.493,2.56,.411,c=>{
    c.fillStyle='#402423';c.fillRect(0,0,2.56,.411)
    lettering(c,'高 麗 印 章',1.28,.21,.312,2.29,'#edcb81')
  })
  // Window back, bottom wall and transom. Keep the centre clear for the view over the street.
  box(plaster,11.286,.051,t+1.405,2.18,.119,2.81)
  box(plaster,15.38,.051,t+.196,6.05,.119,.392)
  box(plaster,15.38,.051,t+2.436,6.05,.119,.772)
  box(plaster,18.487,.051,t+1.405,.177,.119,2.81)
  for(let i=0;i<=6;i++)box(slate,12.374+i*1.004,.055,t+1.238,.044,.112,1.705)
  for(const y of [.737,1.391,1.841])box(slate,15.394,.048,t+y,6.02,.11,.041)
  for(const [x,w] of [[14.95,2.43],[17.98,1.04]])box(ivory,x,.087,t+1.18,w,.041,x>17?1.65:1.01)
  // Aged oak strips, with a contact shadow around each cabinet.
  const floor=surface(15.204,2.208,t+.002,6.697,4.24,c=>{
    let seed=117
    const next=()=>((seed=seed*16807%2147483647)/2147483647)
    c.fillStyle='#503c2b';c.fillRect(0,0,6.697,4.24)
    for(let j=0;j<44;j++){
      const x=j*.153
      for(let z=-next()*1.2;z<4.24;z+=1.37){
        c.fillStyle=['#92705a','#927960','#98795e','#866951','#886752'][Math.floor(next()*5)]
        c.fillRect(x,z,.15,1.366)
        for(let i=0;i<62;i++){
          c.fillStyle=next()>.5?'#35150221':'#efb98724'
          c.fillRect(x+next()*.146,z+.84*next(),.002+next()*.003,.51*next())
        }
      }
    }
    for(const o of sealCounters){
      for(let i=0;i<19;i++){
        const blur=.013*i
        c.fillStyle='#170e090c'
        c.fillRect(o.left-11.8555-blur,4.328-o.far-blur,o.right-o.left+2*blur,o.far-o.near+2*blur)
      }
    }
  },1,1,136)
  floor.rotation.x=-Math.PI/2
  // Wall display and die boxes.
  box(walnut,18.417,2.517,t+1.812,.19,3.27,1.478)
  for(let j=0;j<5;j++){
    const y=t+1.134+j*.276
    box(wood,18.273,2.517,y,.302,3.316,.036)
    for(let i=0;i<21;i++){
      const d=1.025+i*.15
      box([ink,wood,lacquer,pale][(i+j)%4],18.228,d,y+.107,.168,.128,.174)
      box(ivory,18.14,d,y+.107,.008,.087,.032)
    }
  }
  for(const d of [.876,1.961,3.046,4.131])box(walnut,18.184,d,t+1.812,.151,.039,1.478)
  box(lamp,18.151,2.517,t+2.483,.026,3.29,.031)
  for(const u of [12.878,16.39])box(walnut,u,1.966,t+.422,.054,.642,.83)
  // Reflections and iron scrollwork behind the lettering on the south windows.
  surface(15.39,-.18,cafeFloor+4.45,5.99,1.68,c=>{
    const sky=c.createLinearGradient(0,0,0,1.68)
    sky.addColorStop(0,'#2d3541');sky.addColorStop(.38,'#89a09f');sky.addColorStop(1,'#454d52')
    c.fillStyle=sky;c.fillRect(0,0,5.99,1.68)
    for(let i=0;i<24;i++){
      const x=i*.263
      c.fillStyle='#101f275c';c.fillRect(x,1+.16*Math.sin(x*3),.245,.71)
      c.fillStyle='#dae5e75f';c.fillRect(x+.03,1.24,.158,.063)
    }
  },.39)
  surface(15.39,-.248,cafeFloor+4.45,5.99,1.68,c=>{
    c.lineWidth=.013
    for(let j=0;j<6;j++){
      const x=.495+j
      c.strokeStyle='#344344';c.strokeRect(x-.478,.025,.955,1.636)
      for(const sy of [-1,1])for(const sx of [-1,1]){
        c.save();c.translate(x,.84+sy*.82);c.scale(sx,-sy)
        c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.356,.392,.47,.04,.227,.049)
        c.bezierCurveTo(.108,.051,.184,.186,.243,.121)
        c.moveTo(.04,0);c.bezierCurveTo(.01,.322,.25,.4,.19,.251)
        c.strokeStyle='#d5d4c9';c.stroke();c.restore()
      }
    }
  },.96)
  drawBronze(k)
}

function drawBronze(k:RowKit){
  const {paint,g,resources}=k
  const patina=paint('#484639'),coat=paint('#4e4939'),glint=paint('#a48a60'),ball=paint('#ae7840')
  const sphere=new SphereGeometry(1,14,10)
  resources.push(sphere)
  const oval=(material:Material,x:number,y:number,d:number,w:number,h:number,l:number,tilt=0)=>{
    const mesh=new Mesh(sphere,material)
    mesh.position.set(18.212+x,cafeFloor+6.365+y,.479+d)
    mesh.scale.set(w,h,l);mesh.rotation.z=tilt;g.add(mesh)
  }
  oval(coat,0,.058,0,.209,.14,.152)
  oval(coat,-.051,.333,0,.166,.302,.135,.26)
  oval(patina,-.064,.581,0,.064,.114,.077)
  oval(glint,-.017,.702,0,.117,.146,.113,.16)
  oval(patina,-.037,.751,.007,.114,.105,.115)
  oval(glint,.092,.69,0,.038,.031,.032)
  oval(ball,.298,.257,0,.17,.17,.17)
  for(const side of [-1,1]){
    const z=side*.102,delta=side*.046
    oval(coat,.205,.042,z,.295,.091,.081,-.133)
    oval(patina,.593+delta,-.211,z,.073,.298,.063,.54+delta)
    oval(patina,.786+delta,-.459,z,.14,.058,.069,.218)
    oval(coat,.023,.398,z,.071,.168,.064,.642)
    oval(patina,.149,.24,z,.052,.147,.047,.804)
    oval(glint,.224,.167,z,.047,.061,.043,.313)
  }
}
