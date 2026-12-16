import {CylinderGeometry,ExtrudeGeometry,Mesh,Shape} from 'three'
import type {RowKit} from './ku-anam138'
import {base as y,north25 as left} from './chamsari-preppers-layout'

export function gap25(k:RowKit){
  const {box,surface,dark,slate,grey,silver,ivory,wood}=k
  const panel=new Shape()
  panel.moveTo(-1.202,0);panel.lineTo(.012,0);panel.lineTo(.012,3.131)
  panel.lineTo(-1.838,3.131);panel.closePath()
  const side=new Mesh(new ExtrudeGeometry(panel,{depth:.255,bevelEnabled:false}),k.paint('#3b9957'))
  side.position.set(0,y,-.146);k.g.add(side);k.resources.push(side.geometry)
  const disc=new Mesh(new CylinderGeometry(.381,.381,.133,40),ivory)
  disc.rotation.x=Math.PI/2;disc.position.set(-.632,y+2.719,.185);k.g.add(disc);k.resources.push(disc.geometry)
  // The recessed timber gate is closed in all three views.
  const right=-1.733,span=right-left,u=(right+left)/2
  box(grey,u,.239,y-.14,span,.731,.143)
  box(dark,u,.476,y+.858,span,.095,1.882)
  for(let i=0;i<9;i++){
    const a=left+(i+.5)*span/9
    box(i%3===0?k.wall:wood,a,.417,y+.842,span/9-.008,.074,1.677)
  }
  surface(u,.366,y+.851,span-.073,1.666,c=>{
    k.gradient(c,span,1.666,'#685138','#95744f')
    for(let i=0;i<193;i++){
      c.fillStyle=i%2?'#35251530':'#dfba9729'
      c.fillRect(k.random()*span,k.random()*1.36,.004+k.random()*.015,k.random()*.73)
    }
    for(let i=0;i<9;i++){
      c.fillStyle='#44392c';c.fillRect(i*(span-.073)/9,0,.008,1.666)
    }
    for(let i=0;i<22;i++){
      c.fillStyle=['#dfccaf','#f1eddf','#b89647','#dfd6cf'][i%4]
      c.fillRect(k.random()*(span-.172),k.random()*.547,.031+k.random()*.049,.017+k.random()*.059)
    }
  },1,1,235)
  for(const h of [.023,.868,1.723])box(slate,u,.327,y+h,span,.068,.058)
  for(const a of [left+.027,right-.028])box(slate,a,.339,y+.834,.054,.07,1.835)
  box(dark,right-.115,.266,y+.886,.069,.103,.107)
  box(ivory,-1.599,.884,y+1.077,.268,2.223,2.524)
  box(slate,-1.599,.884,y+2.353,.292,2.256,.049)
  box(k.wall,-.728,1.085,y+1.029,1.475,1.616,2.414)
  box(slate,-.728,1.085,y+2.256,1.485,1.732,.111)
  surface(-.728,.268,y+1.038,1.471,2.371,c=>{
    c.fillStyle='#857a69';c.fillRect(0,0,1.471,2.371)
    for(let j=0;j<29;j++)for(let i=0;i<8;i++){
      c.fillStyle=k.random()>.5?'#693427':'#814731'
      c.fillRect(i*.224-j%2*.112,j*.084,.215,.076)
    }
  })
  box(k.wall,left-.128,.545,y+1.728,.256,1.345,3.924)
  box(dark,left-.128,.545,y+3.71,.275,1.366,.043)
  surface(left-.128,-.137,y+1.725,.256,3.918,c=>{
    c.fillStyle='#806359';c.fillRect(0,0,.256,3.918)
    for(let j=0;j<47;j++)for(let i=0;i<2;i++){
      c.fillStyle=j%3?'#753c2b':'#854b36'
      c.fillRect(i*.224-j%2*.107,j*.084,.214,.076)
    }
  })
  for(const h of [2.152,2.591]){
    box(ivory,left+.091,.138,y+h,.181,.284,.341)
    box(silver,left+.091,-.013,y+h,.148,.033,.259)
    box(dark,left+.091,-.045,y+h+.033,.117,.043,.068)
  }
  for(const a of [left+.023,left+.154])box(slate,a,.187,y+2.511,.027,.033,2.144)
  for(const b of [.217,.269,.308])box(k.wood,.23,-.65,y+b,.036,1.219,.029)
}
