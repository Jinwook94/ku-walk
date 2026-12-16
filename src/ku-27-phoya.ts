import {CylinderGeometry,Mesh} from 'three'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {first,tread,riser,steps,landing,phoyaFloor,tables,counter} from './ku-27-phoya-layout'

// The open shop and the adjoining stair have separate collision footprints.
// Draw them together so the dining room can open directly onto the landing.
export function drawBridge(k:RowKit,unit:Unit){
  const {paint,box,round,surface,ivory,grey,dark,slate,glass,wood,leaf,silver,lamp,gold,random}=k
  const y=unit.front.base,F=phoyaFloor,h=unit.building[0],w=unit.w
  const stone=paint('#c1b4aa'),cream=paint('#ede6d4'),turf=paint('#355634'),pane=paint('#304657')
  const walnut=paint('#664029'),frame=paint('#242225'),tile=paint('#a39888')
  box(stone,5.4,3.8,y-.66,10.8,7.6,1.32)
  box(stone,5.4,3.8,y+(6.18+h)/2,10.8,7.6,h-6.18)
  box(grey,5.4,3.8,y+h,10.99,7.8,.18)
  box(stone,5.4,7.52,y+3.1,10.8,.16,6.2)
  box(stone,.08,3.8,y+3.1,.16,7.6,6.2)
  box(stone,5.98,3.8,y+1.7,.4,7.6,3.4)
  box(cream,5.98,2.66,F+1.4,.4,5.32,2.8)
  box(stone,9.69,3.8,y+3.1,2.22,7.6,6.2)
  box(tile,2.95,3.81,F-.13,5.9,7.62,.26)
  box(tile,7.24,(landing+7.5)/2,F-.13,2.68,7.5-landing,.26)
  box(turf,2.94,3.3,y+.017,4.94,7.62,.033)
  for(const x of [.3,5.58]){
    box(stone,x,.29,y+1.64,.4,.66,3.28)
    for(let i=0;i<13;i++)box(silver,x-.08+i*.014,.03,y+1.2,.008,.19,2.4)
    for(let j=0;j<4;j++)box(frame,x+(x<1?1:-1)*j*.064,.13,F+1.75,.056,1.18,2.05)
  }
  // Stone panel seams continue around the narrow windows and the glazed bay.
  surface(5.4,-.012,y+6.18+(h-6.18)/2,10.8,h-6.18,c=>{
    c.fillStyle='#776f6b';c.fillRect(0,0,10.8,h-6.18)
    for(let j=0;j<9;j++)for(let i=0;i<10;i++){
      const v=169+random()*18
      c.fillStyle='rgb('+v+','+(v-8)+','+(v-14)+')'
      c.fillRect(i*1.08,j*.822,1.068,.811)
      for(let n=0;n<70;n++){
        c.fillStyle=n%2?'#59433923':'#ffffff20'
        c.fillRect((i+random())*1.08,(j+random())*.822,.035,.019)
      }
    }
  },1,1,65)
  for(const a of [8.51,11.74]){
    for(const [x,b,t,n] of [[2.84,4.73,1.69,5],[7.13,.97,.87,2]]){
      box(frame,x,-.041,y+a,b+.12,.07,t+.13)
      for(let j=0;j<n;j++)box(j%3?pane:slate,x+b*((j+.5)/n-.5),-.098,y+a,b/n-.045,.065,t)
      box(silver,x,-.115,y+a-t/2-.09,b+.22,.26,.077)
    }
    for(const x of [0,10.8])for(const d of [2.23,5.42]){
      box(frame,x,d,y+a,.13,1.45,1.55)
      box(pane,x,d,y+a,.15,1.31,1.44)
      box(silver,x,d,y+a-.81,.32,1.52,.08)
    }
  }
  box(frame,9.59,-.115,y+8.17,2.36,.43,10.21)
  for(let i=0;i<8;i++){
    box(pane,9.59,-.347,y+3.83+i*1.25,2.24,.05,1.17)
    box(silver,9.59,-.383,y+4.45+i*1.25,2.33,.046,.042)
  }
  for(const x of [8.48,9.59,10.7])box(grey,x,-.401,y+10.01,.052,.061,6.74)
  box(silver,9.59,-.21,y+13.55,2.35,.73,.16)
  box(grey,9.76,-.036,y+1.34,1.98,.08,2.68)
  for(let j=0;j<23;j++)box(slate,9.76,-.092,y+.08+j*.113,1.97,.035,.025)

  const run=landing-first,rise=F-y
  for(let i=0;i<steps;i++){
    const d=first+tread*(i+.5),a=(i+1)*riser
    box(slate,7.38,d,y+a/2,2.4,tread,a)
    box(silver,7.38,d-.096,y+a+.004,2.4,.036,.008)
    if(i%4===0)for(const x of [6.28,8.47])round(silver,x,d,y+a+.43,.022,.86)
  }
  const tube=new CylinderGeometry(.032,.032,Math.hypot(run,rise),10)
  k.resources.push(tube)
  for(const x of [6.28,8.47]){
    const rail=new Mesh(tube,silver)
    rail.position.set(x,y+.86+(rise+riser)/2,-(first+run/2))
    rail.rotation.x=-Math.atan2(run,rise)
    k.g.add(rail)
    round(silver,x,landing-.1,F+.43,.023,.86)
  }
  box(frame,7.38,.11,y+4.82,2.41,.18,2.79)
  for(let j=0;j<3;j++)box(pane,7.38,-.013,y+3.95+j*.86,2.24,.1,.79)
  for(let i=0;i<4;i++)box(lamp,7.38,1.98+i*1.44,y+6.151,1.16,.076,.029)

  // The front seats, planters and ceiling strip are visible through the open
  // folding window. Furniture and service space beyond are estimated.
  box(wood,2.95,.09,F+.39,5.67,.25,.78)
  box(walnut,2.95,.1,F+.8,5.72,.38,.072)
  for(const x of [.88,1.43,4.36,4.99]){
    round(cream,x,.1,F+.94,.119,.21)
    for(let j=0;j<6;j++)box(leaf,x+random()*.24-.12,.04+random()*.12,F+1.12,.069,.071,.26+random()*.17,random()*1.8-.9)
  }
  for(const a of [y,F]){
    for(const [u,d] of tables){
      round(a===y?ivory:wood,u,d,a+.76,.45,.065)
      round(frame,u,d,a+.38,.042,.76)
      round(slate,u,d,a+.036,.24,.054)
      for(const s of [-1,1]){
        const z=d+s*.62
        box(a===y?cream:walnut,u,z,a+.448,.47,.4,.05)
        box(a===y?cream:wood,u,z+s*.19,a+.693,.48,.041,.236)
        for(const side of [-1,1]){
          box(silver,u+side*.18,z+s*.19,a+.407,.027,.034,.806)
          box(silver,u+side*.18,z-s*.18,a+.23,.027,.034,.46)
        }
      }
      round(cream,u,d,a+.853,.059,.12)
    }
    const [l,r,b]=counter
    box(walnut,(l+r)/2,b+.38,a+.47,r-l,.76,.94)
    box(ivory,(l+r)/2,b+.38,a+.98,r-l+.06,.85,.08)
    box(dark,3.61,b+.21,a+1.23,.52,.16,.4)
    for(let j=0;j<9;j++)round(j%2?gold:cream,.42+j*.2,b+.31,a+1.13,.063,.217)
    for(let j=0;j<3;j++){
      box(wood,2.36,7.19,a+.78+j*.55,4.15,.44,.064)
      for(let i=0;i<14;i++)box([cream,gold,leaf,walnut][(j+i)%4],.56+i*.27,7.15,a+.958+j*.55,.138,.16,.28)
    }
    const ceiling=a===y?F-.28:F+2.76
    for(const u of [1.04,4.86])box(lamp,u,3.31,ceiling,.042,5.69,.038)
    for(const d of [.48,6.14])box(lamp,2.95,d,ceiling,3.86,.04,.038)
    for(const u of [2.27,2.94,3.61]){
      round(dark,u,5.56,ceiling-.31,.019,.61)
      round(walnut,u,5.56,ceiling-.71,.192,.23)
      round(lamp,u,5.56,ceiling-.834,.174,.025)
    }
  }
  box(glass,2.94,.06,F+.92,4.7,.019,.2)
  // The landing faces a wall. Give the player a cue to turn into the room.
  box(walnut,7.38,7.4,F+1.56,1.71,.06,.58)
  surface(7.38,7.355,F+1.56,1.65,.52,c=>{
    k.gradient(c,1.65,.52,'#fff0ce','#eac999')
    k.lettering(c,'← Phoya Phoya',.825,.263,.181,1.51,'#302323')
  },1,1,159)
  for(const x of [.17,5.76]){
    for(const a of [y,F]){
      box(walnut,x,3.22,a+.36,.04,5.64,.72)
      box(wood,x,3.22,a+.74,.081,5.64,.048)
      for(const d of [1.29,2.87,4.45]){
        box(walnut,x,d,a+1.7,.084,.91,1.13)
        box(cream,x,d,a+1.7,.097,.83,1.06)
        box(a===y?turf:gold,x,d,a+1.78,.11,.58,.59)
        box(walnut,x,d,a+1.335,.113,.47,.043)
      }
    }
  }
  bridgeSigns(k,y)
}

function bridgeSigns(k:RowKit,y:number){
  const {box,surface,gradient,lettering,ivory,dark,silver,gold,random}=k
  // Rebuild the food illustrations without using panorama textures.
  for(const [x,d,b,rot] of [[5.87,-.12,.57,0],[8.99,-.18,.65,0],[6.205,.92,1.73,Math.PI/2]]){
    const board=surface(x,d,y+1.24,b,2.39,c=>{
      gradient(c,b,2.39,'#fffbed','#eee2d2')
      c.fillStyle='#3b2520';c.fillRect(0,0,b,.245)
      lettering(c,'Phoya Phoya',b/2,.124,.128,b*.91,'#fff2e5')
      const rows=rot?2:5
      for(let row=0;row<rows;row++)for(let col=0;col<2;col++){
        const cx=(col+.5)*b/2,cy=.22+(row+.46)*2.1/rows,r=b*.186
        c.fillStyle='#766256';c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);c.fill()
        c.fillStyle='#ffefc2';c.beginPath();c.arc(cx,cy,r*.86,0,2*Math.PI);c.fill()
        for(let i=0;i<33;i++){
          const a=i*2.4,t=r*random()*.68
          c.fillStyle=['#804421','#a55630','#507643','#e0a03a'][(i+row)%4]
          c.fillRect(cx+t*Math.cos(a)-r*.1,cy+t*Math.sin(a)-r*.1,r*.26,r*.18)
        }
        c.fillStyle='#70544e';c.fillRect(cx-r,cy+r+.035,2*r,.016)
      }
    },1,1,171)
    board.rotation.y=rot
  }
  box(dark,8.66,-.09,y+1.23,.23,.2,2.46)
  surface(8.66,-.2,y+1.23,.22,2.42,c=>{
    gradient(c,.22,2.42,'#262021','#161824')
    lettering(c,'FUN',.11,.95,.08,.2,'#9bc9db')
    c.strokeStyle='#bed787';c.lineWidth=.029
    c.beginPath();c.arc(.11,1.88,.073,0,2*Math.PI);c.stroke()
  },1,1,200)
  box(ivory,2.95,-.22,y+3.34,5.9,.37,1.39)
  surface(2.95,-.414,y+3.34,5.9,1.38,c=>{
    gradient(c,5.9,1.38,'#cec4c0','#eee8da')
    for(const side of [0,4.72])for(let i=0;i<12;i++){
      c.save();c.translate(side+.14+random()*.84,.12+random()*1.12);c.rotate(random()*3)
      c.fillStyle=['#128786','#ba362e','#e9aa28','#4d96bc'][i%4]
      c.fillRect(-.118,-.036,.236,.072);c.restore()
    }
    const name='BE:BRIDGE'
    for(let i=0;i<name.length;i++){
      const a=(i-4)*.092
      c.save();c.translate(2.95+3.92*Math.sin(a),.36+3.92*(1-Math.cos(a)));c.rotate(a)
      lettering(c,name[i],0,0,.45,.368,'#ac2130');c.restore()
    }
    lettering(c,'WORLD BEVERAGE CAFE',2.95,.91,.197,3.02,'#754819')
    lettering(c,'세계음료전문점 비브릿지',2.95,1.187,.155,2.71,'#895b23')
  },1,1,185)
  box(gold,2.95,-.18,y+6.77,4.31,.33,1.01)
  surface(2.95,-.353,y+6.77,4.23,.93,c=>{
    gradient(c,4.23,.93,'#d0cac7','#f7f2ea')
    c.fillStyle='#dfa237'
    c.beginPath();c.ellipse(.66,.5,.46,.25,.3,0,Math.PI*2);c.fill()
    c.fillStyle='#ffe9ae';c.beginPath();c.ellipse(.68,.44,.46,.21,.3,0,Math.PI*2);c.fill()
    lettering(c,'Phoya Phoya',2.54,.5,.4,2.72,'#26232b')
    lettering(c,'고려대점',3.93,.807,.094,.46,'#383333')
  },1,1,183)
  box(dark,7.36,-.28,y+3.19,3,.56,1.38)
  surface(7.36,-.573,y+3.19,3,1.38,c=>{
    gradient(c,3,1.38,'#623c44','#123561')
    for(let i=0;i<87;i++){
      c.fillStyle='#dedcdc21';c.fillRect(random()*3,0,.024,random()*.34)
      c.beginPath();c.arc(random()*3,1.39,.21*random(),0,Math.PI*2);c.fill()
    }
    for(let i=0;i<8;i++)lettering(c,'퍼니펀플스방',1.59-i*.003,.686-i*.009,.565,2.72,i===7?'#f9cb29':'#61451c')
  },1,1,182)
  for(const [x,d,a,b,h] of [[5.91,-.95,3.19,.59,1.36],[8.41,-.94,5.57,1.32,2.8]]){
    const cafe=x>7
    if(!cafe)for(const lift of [-.48,.48])box(silver,x,-.49,y+a+lift,.093,.4,.075)
    box(silver,x,d,y+a,.17,b,h)
    for(const dir of [-1,1]){
      const blade=surface(x+dir*.092,d,y+a,b,h,c=>{
        gradient(c,b,h,'#dcd5cd','#fff9ef')
        if(cafe){
          c.save();c.translate(b/2,h/2);c.rotate(Math.PI/2)
          lettering(c,'BE:BRIDGE',0,0,.414,2.47,'#ae302e');c.restore()
        }else{
          lettering(c,'퍼니펀',b/2,.4,.232,b*.94,'#ae302e')
          lettering(c,'플스방',b/2,.94,.232,b*.94,'#ae302e')
        }
      },1,1,156)
      blade.rotation.y=dir*Math.PI/2
    }
  }
}
