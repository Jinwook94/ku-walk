import { ConeGeometry,InstancedMesh,Mesh,Object3D,SphereGeometry } from 'three'
import type { RowKit } from './ku-anam138'
import { goraeFixtures } from './ku-gorae-layout'

export function drawGorae(kit:RowKit,a:number,b:number,depth:number){
  const {box,round,paint,slate,dark,wood,silver,ivory,lamp,green,leaf,random,resources,surface,gradient,lettering,g,f}=kit
  const {tables,fridge,cash,bench,tree,columns}=goraeFixtures(a)
  const center=({left,right,near,far}:typeof bench)=>[(left+right)/2,(near+far)/2]
  const oak=paint('#c38c54'),honey=paint('#d0a36b'),brown=paint('#492e26'),cream=paint('#eadac1')
  const tiles=['#80624d','#745644','#80604a','#88654b'].map(c=>paint(c))
  const w=b-a,x=(b+a)/2
  box(brown,x,depth/2,.002,w-.224,depth-.053,.006)
  for(let i=0;i<12;i++)for(let j=0;j<25;j++){
    box(tiles[Math.floor(random()*4)],a+.125+(i+.5)*.516,.28+j*.51,.005,.509,.502,.008)
  }
  for(const u of [a+.132,b-.132])box(brown,u,depth/2,.087,.04,depth,.177)
  for(const d of [2.79,5.144,7.54,10.08,12.21]){
    box(cream,x,d,3.045,w,.272,.346)
    for(const u of [a+1.1,a+3.17,b-.922])box(lamp,u,d,2.864,.171,.17,.023)
  }
  for(const o of columns){
    const [u,d]=center(o)
    box(cream,u,d,1.46,.452,.457,2.914)
    for(let j=0;j<32;j++){
      const y=.045+.09*j
      for(let k=0;k<2;k++){
        box([wood,oak,brown][Math.floor(random()*3)],u+.233*(k-.5),d-.231,y,.225,.032,.083)
        box(random()>.45?wood:oak,u+(u<x?.231:-.231),d+.233*(k-.5),y,.034,.225,.083)
      }
    }
  }
  const shade=new ConeGeometry(.191,.227,20)
  resources.push(shade)
  for(const o of tables){
    const [u,d]=center(o)
    for(let j=0;j<7;j++)box([oak,wood,honey][j%3],u,d+.101*(j-3),.751,1.246,.101,.06)
    for(const s of [-1,1]){
      box(dark,u+.41*s,d,.363,.058,.064,.714)
      box(dark,u+.41*s,d,.029,.086,.582,.053)
      for(const k of [-1,1]){
        const seat=u+.313*k,z=d+s*.578
        box(dark,seat,z,.46,.425,.417,.068)
        box(honey,seat,z+s*.194,.774,.437,.038,.164)
        for(const side of [-1,1]){
          box(oak,seat+.17*side,z+s*.175,.403,.038,.041,.794)
          box(oak,seat+.17*side,z-s*.175,.214,.038,.04,.426)
        }
      }
    }
    box(dark,u-.45,d,.847,.196,.149,.133)
    box(cream,u-.45,d,.927,.117,.021,.064)
    box(brown,u+.456,d,.868,.122,.11,.177)
    for(let i=0;i<5;i++)box(silver,u+.416+i*.021,d,.984,.011,.016,.193,(i-2)*.074)
    box(dark,u,d,2.875,.015,.015,.694)
    const pendant=new Mesh(shade,dark)
    pendant.position.set(u,2.456,-d);g.add(pendant)
    round(lamp,u,d,2.341,.154,.013)
  }
  const [fx,fd]=center(fridge)
  box(silver,fx,fd,1.064,.876,1.05,2.128)
  const cold=paint('#a3cee8')
  box(cold,fx,fd-.532,1.054,.728,.035,1.796)
  for(let i=0;i<5;i++){
    const y=.25+i*.329
    box(cream,fx,fd-.589,y,.721,.149,.026)
    for(let j=0;j<4;j++)box([cold,green,kit.red,ivory][(i+j)%4],fx-.26+j*.164,fd-.612,y+.133,.112,.095,.235)
  }
  box(kit.glass,fx,fd-.677,1.05,.757,.027,1.791)
  box(silver,fx+.329,fd-.706,1.114,.033,.049,.643)
  const [cx,cd]=center(cash)
  box(cream,cx,cd,.507,.942,2.16,1.014)
  box(oak,cx,cd,1.026,.967,2.185,.06)
  box(dark,cx,cd-.711,1.09,.454,.343,.065)
  box(slate,cx,cd-.711,1.224,.064,.081,.278)
  box(ivory,cx,cd-.708,1.414,.563,.105,.337)
  const [bx,bd]=center(bench)
  box(brown,bx,bd,.243,3.58,.733,.481)
  for(let i=0;i<4;i++)box(brown,bx,bd+.288,.571+i*.182,3.58,.197,.17)
  box(cream,a+1.31,depth-.215,1.128,1.165,.083,2.256)
  for(const u of [a+.713,a+1.907])box(slate,u,depth-.26,1.137,.052,.066,2.274)
  box(silver,a+1.732,depth-.308,1.056,.119,.061,.044)
  surface(a+2.486,depth-.19,1.754,.854,1.081,c=>{
    gradient(c,.854,1.081,'#fff9e9','#e6dbc8')
    lettering(c,'고래돈까스',.427,.158,.124,.76,'#1d272e')
    lettering(c,'돈까스와 국수',.427,.39,.078,.75,'#332a26')
    lettering(c,'물은 셀프입니다',.427,.61,.068,.73,'#322a22')
    lettering(c,'원산지 표시',.427,.892,.073,.74,'#322b24')
  })
  // Branches and leaves above the seats, with an unobstructed east aisle.
  const [tx,td]=center(tree)
  round(brown,tx,td,.212,.182,.424)
  round(honey,tx,td,1.415,.067,2.41)
  const leaves=new InstancedMesh(new SphereGeometry(1,7,4),leaf,18*36)
  const pivot=new Object3D()
  for(let j=0;j<18;j++){
    const t=j*2.4,r=.317+.741*random(),start=1.72+random()*.69
    const rise=2.658+random()*.254-start
    f.box(wood,tx+.5*r*Math.cos(t),start+.5*rise,-td-.5*r*Math.sin(t),Math.hypot(r,rise),.025,.026,t,Math.atan2(rise,r))
    for(let i=0;i<36;i++){
      const angle=t+(random()-.5)*.946,l=r*(.717+random()*.503)
      pivot.position.set(tx+l*Math.cos(angle),start+rise+(random()-.5)*.426,-td-l*Math.sin(angle))
      pivot.rotation.set(random()*1.86,random()*6.28,random()*2.79)
      pivot.scale.set(.052+.064*random(),.009,.032+.021*random())
      pivot.updateMatrix()
      leaves.setMatrixAt(j*36+i,pivot.matrix)
      leaves.setColorAt(j*36+i,(i%4?leaf:green).color.clone().multiplyScalar(1.76+random()*2.6))
    }
  }
  g.add(leaves)
  resources.push(leaves.geometry,leaves)
}
