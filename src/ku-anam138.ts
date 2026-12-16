import {drawParkingRack} from './gaeunsa-parking'
import {laneBuildings,w5Rack} from './gaeunsa-lanes-layout'
import {drawLaneBuilding} from './gaeunsa-lanes'
import {shopPainter} from './ku-shop-sources'
import {ShopPanel} from './ku-shop-panels'
import {ShopFixtures,ShopLamp,ShopPaint} from './ku-shop-fixtures'
import {units27} from './ku-27-layout'
import {draw27} from './ku-27'
import {fence} from './gaeunsa-works-layout'
import {drawGaeunsaWorks} from './gaeunsa-works'
import {drawManbok} from './gaeunsa-manbok'
import {shabu} from './gaeunsa-manbok-layout'
import {drawSangun,drawIseDetails} from './gaeunsa-sangun'
import {sangun,ise} from './gaeunsa-sangun-layout'
import {daeheung,garden} from './gaeunsa-daeheung-layout'
import {hyein,hyeinSide} from './gaeunsa-hyein-layout'
import {suite,suiteSide} from './gaeunsa-wonyoung-layout'
import { addSealRow } from './ku-goryeodae-117'
import { sealFrame } from './ku-goryeodae-117-layout'
import { addClinic,addBlueAwning } from './ku-anam130'
import { bendFrame } from './ku-anam130-layout'
import { addAnam134 } from './ku-anam134'
import {Group,MeshBasicMaterial,PlaneGeometry,type Material} from 'three'
import {row138Frame,offices136,row138Units,row138Y,row138Posts} from './ku-anam138-layout'
import { drawTemple } from './anam-temple'
import { templeFrame } from './anam-temple-layout'
import {stationNorth} from './anam-station-north-layout'
import {drawDaeheung,drawGarden} from './gaeunsa-daeheung'
import {drawHyein} from './gaeunsa-hyein'
import {drawSuite} from './gaeunsa-wonyoung'
import {drawFishCorner,drawCoffeeCorner} from './gaeunsa-stop'
import {fishRow,coffeeRow} from './gaeunsa-stop-layout'
import {drawTower} from './gaeunsa-towers'
import {towers} from './gaeunsa-towers-layout'
import {drawWest} from './gaeunsa-west'
import {westFrame} from './gaeunsa-west-layout'
import {drawDiners} from './gaeunsa-diners'
import {dinersFrame} from './gaeunsa-diners-layout'
import {drawNorth} from './anam-station-north'
import { northUnits } from './gaeunsa-north-layout'
import { drawNorthUnit } from './gaeunsa-north'
import { draw56 } from './anam-56'
import { frame56 } from './anam-56-layout'
import { drawCu } from './anam-cu'
import { cuFrame } from './anam-cu-layout'
import { addJegiCorner } from './ku-jegi-corner'

export function createRowKit(world:Group,frame=row138Frame){
  const g=new Group(),f=new ShopFixtures()
  const {x,z,ax,az}=frame
  const resources:{dispose():void}[]=[f]
  g.name=frame===row138Frame?'안암로 138–130':'고대앞 교차로'
  g.position.set(x,0,z);g.rotation.y=-Math.atan2(az,ax)
  world.add(g)
  function paint(color:string,opacity=1){
    const m=new ShopPaint({color,opacity,transparent:opacity<1,depthWrite:opacity===1})
    m.color.multiplyScalar(.44)
    resources.push(m)
    return m
  }
  const dark=paint('#1b1d20'),slate=paint('#52565c'),grey=paint('#858688'),ivory=paint('#ddd2bb')
  const silver=paint('#afafa6'),green=paint('#263e34'),leaf=paint('#39734a'),glass=paint('#33444a',.49)
  const wood=paint('#985a34'),wall=paint('#bcb1a0'),tile=paint('#484647'),red=paint('#ac2221'),gold=paint('#daa54c')
  const lamp=new ShopLamp({color:'#ffecbf'})
  resources.push(lamp)
  const box=(m:Material,u:number,d:number,y:number,w:number,l:number,h:number,roll=0)=>f.box(m,u,y,-d,w,h,l,0,roll)
  // Total thickness includes the finish. Keep the walking plane at y and stop the
  // supporting box at the underside of the finish, even for partial shop floors.
  function finishedFloor(body:Material,finish:Material,u:number,d:number,y:number,w:number,l:number,
    thickness:number,skin:number,topU=u,topD=d,topW=w,topL=l){
    box(body,u,d,y-(thickness+skin)/2,w,l,thickness-skin)
    box(finish,topU,topD,y-skin/2,topW,topL,skin)
  }
  // Basement walls meet the underside of the ground floor.
  function underFloor(m:Material,u:number,d:number,w:number,l:number,bottom:number,y:number,slab:number){
    box(m,u,d,(bottom+y-slab)/2,w,l,y-slab-bottom)
  }
  function round(m:Material,u:number,d:number,y:number,r:number,h:number){
    f.round(g,m,u,y,-d,r,h)
  }
  const {random,paint:paintTexture}=shopPainter(world)
  function surface(u:number,d:number,y:number,w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void,opacity=1,cols=1,density=245){
    const map=paintTexture(w,h,density,draw)
    const mat=new MeshBasicMaterial({map,transparent:opacity<1,opacity,depthWrite:opacity===1})
    const mesh=new ShopPanel(new PlaneGeometry(w,h,cols,1),mat)
    g.add(mesh);mesh.position.set(u,y,-d)
    resources.push(map,mat,mesh.geometry)
    return mesh
  }
  function lettering(c:CanvasRenderingContext2D,s:string,x:number,y:number,h:number,max:number,color:string,italic=false){
    c.font=(italic?'italic ':'')+'900 '+h+'px sans-serif'
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=color
    c.shadowColor='#100b09bb';c.shadowBlur=4;c.shadowOffsetY=2
    c.fillText(s,x,y,max);c.shadowBlur=c.shadowOffsetY=0
  }
  function gradient(c:CanvasRenderingContext2D,w:number,h:number,top:string,bottom:string){
    const fill=c.createLinearGradient(0,0,0,h)
    fill.addColorStop(0,top);fill.addColorStop(1,bottom)
    c.fillStyle=fill;c.fillRect(0,0,w,h)
  }
  return {box,finishedFloor,underFloor,round,paint,random,surface,lettering,gradient,dark,slate,grey,ivory,silver,green,leaf,glass,wood,wall,tile,red,gold,lamp,g,f,resources}
}
export type RowKit=ReturnType<typeof createRowKit>

export function addAnam138(world:Group){
  const kit=createRowKit(world)
  const {box,round,paint,random,surface,lettering,gradient,dark,slate,grey,ivory,silver,green,leaf,glass,wood,wall,tile,red,gold,lamp,g,f,resources}=kit
  // Long brickwork under the weathered metal canopy. Draw the individual courses
  // as one surface so they do not each require a separate mesh.
  function brick(u:number,y:number,w:number,h:number){
    box(wall,u,0,y,w,.17,h)
    surface(u,-.092,y,w,h,c=>{
      c.fillStyle='#796d5e';c.fillRect(0,0,w,h)
      for(let j=0;j<h/.078;j++)for(let i=-1;i<w/.239;i++){
        const x=(i+.5*(j%2))*.239,t=j*.078
        c.fillStyle=['#946f5f','#79574a','#a87f68','#70584b','#b3a493','#897263','#9a8672'][Math.floor(random()*7)]
        c.fillRect(x,t,.232,.07)
        for(let k=0;k<9;k++){
          c.fillStyle=random()>.45?'#44322a33':'#f8f5dd33'
          c.fillRect(x+random()*.19,t+random()*.05,random()*.045,.012)
        }
      }
      gradient(c,w,h,'#130e0b58','#00000000')
    })
  }
  const roof=26.91
  box(slate,22.885,4,roof-.115,25.67,8.06,.23)
  box(slate,22.885,.06,roof-.86,25.67,.31,1.72)
  for(const h of [25.78,25.99])box(ivory,22.885,-.131,h,25.7,.134,.202)
  box(dark,22.885,-.075,roof,25.76,.32,.054)
  for(let u=10.4;u<35.5;u+=1.35)box(silver,u,-.103,26.71,.018,.024,.018)
  function windowPane(l:number,r:number,bottom:number,style:number){
    const w=r-l,h=25.02-bottom,y=bottom+h/2,mid=(l+r)/2
    box(glass,mid,0,y,w,.035,h)
    for(const p of [l,r])box(dark,p,-.03,y,.064,.124,h)
    for(const t of [bottom,25.02])box(dark,mid,-.016,t,w,.135,.077)
    surface(mid,-.043,y,w,h,c=>{
      const horizon=h*.51
      gradient(c,w,h,'#243036','#869499')
      for(let i=0;i<Math.ceil(w*58);i++){
        const x=random()*w
        c.fillStyle=['#4c5c47','#455344','#63704e','#263537'][i%4]
        c.beginPath();c.arc(x,random()*.65,.064+random()*.092,0,Math.PI*2);c.fill()
      }
      c.fillStyle='#b5ab92';c.fillRect(0,horizon-.11,w,.17)
      c.fillStyle='#51575d';c.fillRect(0,horizon+.06,w,.41)
      c.fillStyle='#b9b3a9';c.fillRect(0,horizon+.19,w,.025)
      if(w>1.3){
        const trunk=.26+w*.31
        c.fillStyle='#3b322c';c.fillRect(trunk,.16,.049,Math.max(.12,horizon-.22))
        for(let i=0;i<280;i++){
          c.fillStyle=['#364638','#2f4734','#596443','#83906a'][i%4]
          c.beginPath();c.ellipse(random()*w,random()*.58,.038,.017,random(),0,Math.PI*2);c.fill()
        }
        c.fillStyle='#e6e7df';c.fillRect(.07,horizon-.108,w*.71,.015)
        c.fillStyle='#4e5154';c.fillRect(w*.84,.11,.018,horizon-.07)
      }
      if(style===0){
        for(let j=0;j<25;j++){
          c.fillStyle=j<12?'#d8d9ce9e':'#c1b9a845';c.fillRect(0,j*.037,w,.022)
        }
      }else{
        gradient(c,w,h,'#11192500',style===1?'#9d4837':'#141619')
        if(style===2)for(let j=0;j<4;j++)for(let i=0;i<w/.217;i++){
          c.strokeStyle='#e8e9d9';c.lineWidth=.019;c.beginPath()
          c.arc((i+.54)*.217,h-.12-j*.194,.065,.3,5.3);c.stroke()
        }
      }
      const shade=c.createLinearGradient(0,0,0,.24)
      shade.addColorStop(0,'#171719aa');shade.addColorStop(1,'#17171900')
      c.fillStyle=shade;c.fillRect(0,0,w,.26)
    },style===0?.76:.56)
  }
  for(const [i,s] of row138Units.entries()){
    const {left:a,right:b,base,door,obstacles}=s,w=b-a,u=(a+b)/2
    box(slate,u,4,base-1,w,8,1.93)
    box(wall,u,4,base-.035,w,8,.07)
    box(wall,u,7.94,(roof+base)/2,w,.12,roof-base)
    box(wall,u,4,base+3.14,w,8,.15)
    for(const p of [a+.065,b-.065]){
      box(slate,p,4,(roof+base)/2,.13,8,roof-base)
      box(slate,p,-.041,(25.3+base)/2,.22,.17,25.3-base)
      box(ivory,p,-.143,24.68,.22,.06,.25)
    }
    box(slate,u,0,25.2,w,.18,.34)
    for(const v of [1.51,4.11,6.59])box(lamp,u,v,base+3.05,w*.65,.12,.023)
    const right=door+.67
    if(i===0){
      for(const [l,r] of [[12.04,13.06],[13.65,16.84],[18.35,21.51]]){
        brick((l+r)/2,base+.445,r-l,.89)
        windowPane(l,r,base+.898,i)
      }
      for(const [p,k] of [[11.08,1.9],[13.35,.55],[16.895,.115],[18.32,.072],[21.69,.31]])brick(p,23.52,k,3.04)
      for(const p of [10.39,13.33,16.83,21.71]){
        box(slate,p,-.117,23.51,.39,.19,3.03)
        box(ivory,p,-.216,24.61,.39,.033,.29)
      }
    }else if(i===1){
      windowPane(a+.12,door-.68,base+.058,i)
      windowPane(right,25.95,base+.058,i)
      box(ivory,27.62,.01,23.61,3.23,.17,2.84)
      surface(27.62,-.092,23.61,3.23,2.84,c=>{
        gradient(c,3.23,2.84,'#dfdcd5','#e9e1dd')
        for(let j=0;j<24;j++){
          c.fillStyle='rgba(188,63,24,'+(.025*j)+')';c.fillRect(0,2.23+j*.026,3.23,.024)
        }
        lettering(c,'Gcova',1.61,1.24,.45,1.65,'#ac4726',true)
        lettering(c,'CHICKEN',1.94,1.53,.097,.61,'#563e37')
      })
    }else{
      windowPane(29.46,door-.68,base+.03,i)
      windowPane(right,32.91,base+.043,i)
      windowPane(33.22,35.55,base+.043,i)
      box(slate,33.06,0,23.71,.29,.31,2.67)
      box(ivory,33.06,-.17,24.57,.29,.03,.23)
    }
    for(const v of [1.84,3.22,4.6]){
      const side=a+.154
      box(i===2?red:wood,side,v,base+1.86,.096,.82,.97)
      box(ivory,side+.059,v,base+1.86,.039,.74,.89)
    }
    const doorTop=base+2.41
    box(dark,door,0,doorTop,1.37,.113,.105)
    box(glass,door,0,(doorTop+25.03)/2,1.33,.047,25.03-doorTop)
    for(const p of [door-.65,door+.65])box(dark,p,-.01,base+1.24,.075,.15,2.48)
    // Folded panels in the centre shop, a single swung leaf in each neighbouring unit.
    for(const side of i===1?[-1,1]:[1]){
      const p=door+side*.68,l=i===1?.62:1.24
      box(glass,p,l/2,base+1.22,.042,l,2.38)
      if(i===0)box(green,p,l/2,base+.53,.057,l,1.03)
      for(const v of [0,l])box(dark,p,v,base+1.21,.055,.061,2.41)
      for(const y of [.04,2.37])box(dark,p,l/2,base+y,.063,l,.066)
      box(silver,p-side*.071,l-.13,base+1.14,.038,.032,.59)
    }
    for(const item of obstacles){
      const x=(item.left+item.right)/2,v=(item.near+item.far)/2,bw=item.right-item.left,depth=item.far-item.near
      if(v>6){
        box(wood,x,v,base+.52,bw,depth,1.04)
        box(ivory,x,v,base+1.07,bw+.04,depth+.06,.068)
        box(wood,x,7.851,base+1.46,bw,.05,2.87)
        for(let j=0;j<18;j++)box(green,item.left+.17+j*bw/18,7.813,base+1.4,.019,.025,2.78)
        box(dark,x,7.72,base+2.06,bw*.56,.11,.72)
        box(dark,x-bw*.35,v,base+1.19,.31,.23,.19)
        box(slate,x-bw*.35,v,base+1.42,.43,.086,.32)
        for(let j=0;j<4;j++)round(ivory,x+bw*.31+j*.178,v,base+1.24,.065,.24)
        surface(x,7.65,base+2.06,bw*.56,.72,c=>{
          gradient(c,bw*.56,.72,'#302724','#181415')
          c.strokeStyle='#c2a57b';c.lineWidth=.011
          c.strokeRect(.052,.052,bw*.56-.104,.616)
          lettering(c,['INNER GARDEN','지코바 치킨','동대문엽기떡볶이'][i],bw*.28,.35,.235,bw*.46,'#eee2c4')
        })
        continue
      }
      box(i===0?wood:ivory,x,v,base+.763,bw-.15,.81,.077)
      for(const side of [-1,1]){
        box(dark,x+side*bw*.32,v,base+.39,.088,.55,.78)
        box(i===2?red:green,x,v+side*.711,base+.41,bw-.18,.38,.154)
        box(wood,x,v+side*.867,base+.48,bw-.18,.087,.92)
      }
      box(dark,x,v,base+2.74,.026,.026,.7)
      box(gold,x,v,base+2.36,.47,.36,.134)
      box(lamp,x,v,base+2.284,.39,.31,.027)
      box(ivory,x,v,base+.882,.19,.24,.162)
    }
  }
  // Projecting fabric shade, charcoal folding canopy and raised fascia lettering.
  for(const [p,w,m] of [[16,12.31,grey],[32.55,6.37,dark]] as const){
    for(let j=0;j<15;j++)box(m,p,-.13-.075*j,25.18-.024*j,w,.085,.049)
    box(m===grey?green:dark,p,-1.22,24.77,w,.08,.139)
    for(let i=0;i<7;i++)box(slate,p+(i-3)*w/6,-.59,24.91,.025,1.12,.037)
  }
  box(green,11.29,-.162,23.74,1.14,.13,.226)
  surface(11.29,-.238,23.74,1.13,.22,c=>{
    c.fillStyle='#33392c';c.fillRect(0,0,1.13,.22)
    lettering(c,'INNER GARDEN',.565,.108,.117,1.024,'#ebe4ce')
  })
  box(gold,11.29,-.169,24.04,.176,.053,.249)
  surface(21.61,-.256,24.1,.38,.27,c=>{
    c.fillStyle='#253653';c.fillRect(0,0,.38,.27);lettering(c,'138',.19,.14,.16,.36,'#fff')
  })
  surface(25.57,-.197,25.35,4.92,.586,c=>{
    gradient(c,4.92,.586,'#2e2d2a','#1c1e20')
    lettering(c,'지코바 치킨',.781,.295,.235,1.43,'#f1e8dd')
    lettering(c,'Gcova',2.441,.283,.547,1.77,'#d27236',true)
    lettering(c,'고대점  953-9282',4.09,.315,.18,1.51,'#ecdfce')
  })
  surface(32.51,-.196,25.33,4.83,.623,c=>{
    gradient(c,4.83,.623,'#393737','#262726')
    c.fillStyle='#ad2525';c.fillRect(.15,.37,3.65,.14)
    lettering(c,'불닭발',.82,.32,.36,1.36,'#f3d9c2')
    c.fillStyle='#d8b999';c.beginPath();c.arc(1.78,.317,.285,0,Math.PI*2);c.fill()
    c.fillStyle='#c92d22';c.beginPath();c.ellipse(1.78,.31,.118,.228,-.44,0,Math.PI*2);c.fill()
    lettering(c,'동대문',2.46,.123,.13,.63,'#e6c6a3')
    lettering(c,'엽기떡볶이',2.99,.346,.308,1.82,'#fae0bf')
    lettering(c,'고려대점',4.32,.32,.146,.84,'#ebe3cc')
  })
  // The former roof polygon overlaps the front shops. Retain a low tiled volume
  // behind them along the descending alley, using its own collision outline.
  box(ivory,11.35,11.79,21.21,9.5,6.86,3.81)
  for(const side of [-1,1]){
    box(tile,11.35+side*2.5,11.79,23.65,5.22,7.43,.17,-side*.248)
    for(let j=0;j<39;j++)box(slate,11.35+side*2.5,8.18+j*.19,23.755,5.22,.063,.066,-side*.248)
  }
  for(const v of [9.25,11.84,14.25]){
    box(wood,6.56,v,21.84,.1,1.25,1.23)
    box(dark,6.494,v,21.84,.045,1.14,1.1)
    for(let j=-3;j<=3;j++)box(wood,6.45,v+j*.15,21.84,.048,.028,1.13)
  }
  function offices(){
    const teal=paint('#54777b'),bronze=paint('#af9e84'),smoke=paint('#354849'),blue='#153475'
    const frontGlass=paint('#375f67',.28)
    const top=34.06,mid=42.65,w=13.86
    box(wall,mid,4,30,w,7.98,8.12)
    // Off-white square tiles, weathered grout and projecting piers.
    surface(mid,-.014,30,w,8.12,c=>{
      c.fillStyle='#716e67';c.fillRect(0,0,w,8.12)
      for(let j=0;j<82;j++)for(let i=0;i<139;i++){
        const l=157+Math.floor(22*random())
        c.fillStyle='rgb('+l+','+(l-4)+','+(l-6)+')'
        c.fillRect(i*.1,j*.1,.091,.092)
      }
      for(const y of [.24,3.83])gradientBand(y)
      function gradientBand(y:number){
        c.save();c.translate(0,y);gradient(c,w,.61,'#16161c99','#16161c00');c.restore()
      }
    })
    for(const y of [top,30.25,29.94,26.14])box(grey,mid,.01,y,w+.12,.42,.14)
    for(let i=0;i<=10;i++){
      const x=35.8+1.37*i
      box(silver,x,-.085,30,.116,.18,8.1)
      for(let k=0;k<80;k++)box(grey,x,-.181,26.09+k*.1,.117,.009,.009)
      if(i===10)break
      for(const y of [26.88,30.83]){
        const h=y<30?2.28:2.42
        box(smoke,x+.685,-.056,y+h/2,1.25,.063,h)
        surface(x+.685,-.093,y+h/2,1.24,h,c=>{
          gradient(c,1.24,h,y<30?'#384652':'#536b8e',y<30?'#687263':'#77919b')
          for(let j=0;j<100;j++){
            c.fillStyle=random()>.46?'#d8e5ed0c':'#0924220c'
            c.fillRect(random()*1.25,random()*h,.22,.12)
          }
          c.fillStyle='#151f2766';c.fillRect(0,0,1.24,.119)
        })
        for(const t of [0,h-.59,h])box(bronze,x+.685,-.119,y+t,1.28,.09,.066)
        for(const t of [.084,1.286])box(bronze,x+t,-.119,y+h/2,.047,.086,h)
        box(bronze,x+(i%2?.78:.57),-.123,y+(h-.6)/2,.051,.096,h-.6)
        if(y<30 && [3,7].includes(i)){
          box(ivory,x+.39,-.165,y+h-.289,.46,.085,.46)
          for(let k=0;k<6;k++)box(slate,x+.39,-.22,y+h-.29,.026,.027,.381,k*.524)
        }
      }
    }
    const sign=(u:number,y:number,bw:number,h:number,bg:string,txt:string,col:string,size:number,d=-.26)=>{
      return surface(u,d,y,bw,h,c=>{
        if(bg){c.fillStyle=bg;c.fillRect(0,0,bw,h)}
        lettering(c,txt,bw/2,h/2,size,bw*.96,col)
      },bg?1:.995)
    }
    sign(42.28,29.36,1.86,.67,'','하나로','#238dd2',.59)
    sign(44.1,29.36,1.82,.67,'','현수막','#e9ac21',.59)
    sign(45.93,29.36,1.81,.39,blue,'www.hanarook.com','#f7f6f2',.18)
    // Stair lobby with a recessed dark door and blue-green cladding.
    box(teal,36.78,4,24.15,2.12,8,4.02)
    for(let i=0;i<5;i++)box(slate,36.78,-.008,22.51+i*.61,2.11,.015,.016)
    for(let i=0;i<7;i++)box(tile,36.78,-.078,24.95+i*.181,2.11,.163,.17)
    box(dark,36.49,-.055,23.71,.97,.115,2.44)
    box(smoke,36.49,-.121,23.75,.86,.025,2.19)
    box(silver,36.81,-.174,23.56,.03,.079,.48)
    sign(37.25,24.24,.49,.299,'#273451','136-1','#ffffff',.15)
    for(const [i,s] of offices136.entries()){
      const {left:a,right:b,base:y,door:p}=s,x=(a+b)/2,bw=b-a
      box(wall,x,4,y-.54,bw,8,1.08)
      box(ivory,x,7.91,y+1.71,bw,.18,3.46)
      box(ivory,x,4,25.86,bw,8,.18)
      for(const v of [1.31,3.6,6.06])box(lamp,x,v,25.75,bw*.65,.23,.045)
      for(const t of [a+.06,b-.06])box(wall,t,4,y+1.7,.12,8,3.4)
      box(i===0?teal:i===1?tile:silver,x,0,25.64,bw,.28,1.31)
      for(const [l,r] of [[a+.06,p-.65],[p+.65,b-.06]]){
        if(r<=l)continue
        box(frontGlass,(l+r)/2,0,y+1.18,r-l,.044,2.36)
        surface((l+r)/2,-.03,y+1.18,r-l,2.36,c=>{
          gradient(c,r-l,2.36,'#7eabc3','#202c30')
          c.fillStyle='#bacfbd'
          c.fillRect(0,.74,r-l,.28)
          for(let j=0;j<64;j++){
            c.fillStyle=random()>.5?'#3c513966':'#99af664b'
            c.fillRect(random()*(r-l),random()*.79,.18,.108)
          }
        },.29)
        if(i===0){
          sign((l+r)/2,y+.658,r-l,1.316,'#c6c8bf','','',.1,-.036)
          sign((l+r)/2,y+1.23,r-l,.237,'#8a263d',l<p?'소액투자   법원경매':'책임중개 · 주택 · 원룸 · 매매','#ffffef',.153,-.052)
        }
        const n=Math.ceil((r-l)/1.61)
        for(let j=0;j<=n;j++)box(bronze,l+(r-l)*j/n,0,y+1.18,.045,.115,2.36)
      }
      for(const t of [p-.65,p+.65])box(silver,t,0,y+1.18,.071,.13,2.36)
      box(silver,x,-.019,y+2.34,bw,.139,.09)
      box(glass,p+.66,.641,y+1.15,.044,1.26,2.3)
      for(const v of [.04,1.25])box(silver,p+.66,v,y+1.15,.055,.063,2.3)
      box(silver,p+.59,1.12,y+1.14,.049,.043,.48)
      if(!i){
        const strip=surface(p+.613,.61,y+.72,.64,1.4,c=>{
          c.fillStyle='#d9d5ca';c.fillRect(0,0,.64,1.4)
          ;[...'대운부동산'].forEach((t,j)=>lettering(c,t,.32,.15+j*.272,.234,.47,'#7e213c'))
        })
        strip.rotation.y=-Math.PI/2
      }
      // Flush wall displays leave the centre aisle clear.
      for(const side of [-1,1]){
        const edge=side<0?a+.14:b-.14
        box(tile,edge,4,y+.074,.035,7.85,.148)
        for(const v of [1.88,4.1,6.32]){
          box(i===1?wood:slate,edge,v,y+1.69,.052,1.39,.96)
          if(!i){
            for(let j=0;j<4;j++)for(let k=0;k<2;k++){
              const z=v+(j-1.5)*.321,h=y+1.49+k*.412
              box(ivory,edge-side*.033,z,h,.021,.284,.379)
              for(let m=-2;m<=2;m++)box(m===-2?red:grey,edge-side*.049,z,h-m*.052,.012,.221,.022)
            }
          }else{
            box(ivory,edge-side*.035,v,y+1.69,.025,1.29,.861)
            for(let k=-2;k<=2;k++)box([gold,teal,red,green,wood][k+2],edge-side*.06,v+k*.225,y+1.64,.034,.168,.49+.11*k)
          }
        }
      }
      for(let j=0;j<12;j++)box(grey,x,.356+j*.65,y+.002,bw-.24,.011,.004)
      for(let j=1;j<bw/.65;j++)box(grey,a+j*.65,4,y+.002,.012,7.78,.004)
      sign(x,y+1.94,bw-.39,.51,i===1?'#695b53':'#d6cfbc',s.name,i===1?'#eee9dc':blue,.244,7.79)
      for(const o of s.obstacles){
        const u=(o.left+o.right)/2,v=(o.near+o.far)/2,l=o.far-o.near,k=o.right-o.left
        box(i===1?ivory:i===2?silver:wood,u,v,y+.424,k,l,.848)
        if(o.near>5 || i===0){
          box(dark,u,v,y+1.23,.59,.116,.38)
          box(slate,u,v,y+.97,.093,.096,.25)
          box(ivory,u+.091,v-.23,y+.88,.41,.17,.037)
        }else if(i===1){
          for(let j=0;j<3;j++){
            round(j===1?teal:ivory,u,v-.29+j*.3,y+.964,.093,.23)
            round(ivory,u,v-.29+j*.3,y+1.107,.056,.112)
          }
        }else{
          box(dark,u,v,y+.88,k,.65,.09)
          box(ivory,u,v,y+1.03,k,.72,.21)
          for(let j=0;j<3;j++)box(slate,u,v-l/2,y+.19+j*.216,k*.61,.031,.044)
        }
      }
    }
    box(teal,40.73,-.21,25.78,5.41,.18,.99)
    surface(40.73,-.309,25.78,5.28,.89,c=>{
      gradient(c,5.28,.89,'#ddd7c6','#babaae')
      c.fillStyle=blue;c.fillRect(.13,.09,1.16,.442)
      lettering(c,'DAEWOON',.71,.29,.185,1.11,'white')
      lettering(c,'T.925-3700',.72,.699,.21,1.21,'#bc3421')
      lettering(c,'대운',1.93,.445,.51,1.09,blue)
      lettering(c,'공인중개사',3.61,.445,.502,2.33,'#b8331e')
      lettering(c,'사무소',4.985,.41,.134,.46,blue)
    })
    for(const k of [-1,1])box(teal,38.81+k*.322,-.331,26.28,.78,.106,.088,-k*.45)
    sign(44.77,25.73,2.26,1.02,'#635d5c','b e  c o o l','#312b2c',.207)
    box(teal,47.8,-.192,25.71,3.56,.16,.912)
    surface(47.8,-.286,25.71,3.46,.798,c=>{
      gradient(c,3.46,.798,'#d5d0ba','#c2beac')
      for(const [j,col] of ['#92ad64','#8b9ad1','#b96457'].entries()){
        c.save();c.translate(.26,.512-j*.086);c.rotate(-.18)
        c.fillStyle='#394053';c.fillRect(-.18,-.08,.36,.16)
        c.fillStyle=col;c.fillRect(-.16,-.07,.332,.121)
        c.restore()
      }
      lettering(c,'고대문화사',1.635,.402,.453,2.19,blue)
      lettering(c,'인쇄·복사·제본',3.063,.304,.115,.656,'#98282a')
      c.fillStyle=blue;c.fillRect(2.745,.405,.651,.15)
      lettering(c,'TEL. 923-2329',3.064,.482,.094,.598,'white')
    })
    for(const [x,a,b] of [[47.95,'인쇄 · 제본','복  사'],[48.98,'책자인쇄제본','COLOR COPY']] as const){
      surface(x,-.085,23.48,1.01,1.29,c=>{
        gradient(c,1.01,1.29,'#54747c','#465e61')
        for(let j=0;j<65;j++){
          c.fillStyle='#b7ced41f';c.fillRect(j*.016,0,.004,1.29)
        }
        c.strokeStyle='#d1d5d7';c.lineWidth=.027
        c.font='900 .204px sans-serif';c.textAlign='center';c.textBaseline='middle'
        for(const [j,t] of [a,b,...(x<48?['923-2329']:[])].entries()){
          c.strokeText(t,.505,.31+j*.331,.941)
          c.fillStyle=j===2?'#a63e44':'#1c4992';c.fillText(t,.505,.31+j*.331,.941)
        }
      },.88)
    }
    for(const x of [47.48,48.48,49.47])box(bronze,x,-.111,23.44,.055,.074,1.48)
    box(bronze,48.445,-.11,24.164,2.06,.072,.055)
    const copy=surface(47.39,.61,24.08,1.06,.528,c=>{
      lettering(c,'고대문화사',.53,.146,.182,.98,'#699de3')
      lettering(c,'PRINT·COPY',.53,.399,.15,.97,'#699de3')
    },.98)
    copy.rotation.y=-Math.PI/2
    box(ivory,49.46,-.65,28.57,.175,1.11,2.92)
    for(const k of [-1,1]){
      const panel=surface(49.46+k*.1,-.65,28.57,1.07,2.86,c=>{
        c.fillStyle='#d9d8ce';c.fillRect(0,0,1.07,2.86)
        ;[...'대운부동산'].forEach((t,j)=>lettering(c,t,.535,.33+j*.541,.46,.72,blue))
      })
      panel.rotation.y=k*Math.PI/2
    }
  }
  offices()
  addJegiCorner(kit)
  // Bend the paving to follow the changing grade while keeping the tactile path continuous.
  const paver=surface(0,0,0,61.56,5.78,c=>{
    c.fillStyle='#686767';c.fillRect(0,0,61.56,5.78)
    for(let j=0;j<29;j++)for(let i=-1;i<206;i++){
      c.fillStyle=(i%8===1 && j%6===4)?'#555457':['#99999c','#9a9996','#a5a3a1'][Math.floor(random()*3)]
      c.fillRect(i*.3+.15*(j%2),j*.2,.291,.19)
    }
    for(let i=0;i<206;i++){
      c.fillStyle='#c59d42';c.fillRect(i*.3,1.92,.293,.293)
      c.fillStyle='#dfbd6a'
      for(let j=0;j<4;j++)c.fillRect(i*.3+.015,1.951+.065*j,.261,.024)
    }
    for(let j=0;j<2;j++)for(let i=0;i<3;i++){
      c.fillStyle='#c59d42';c.fillRect(60.66+j*.3,1.62+i*.3,.29,.29)
      c.fillStyle='#efc268'
      for(let k=0;k<16;k++)c.fillRect(60.68+j*.3+k%4*.065,1.64+i*.3+Math.floor(k/4)*.065,.034,.034)
    }
    c.fillStyle='#595544';c.fillRect(56.52,4.15,1.37,1.34)
    for(let i=0;i<470;i++){
      c.fillStyle=['#6b663e','#475034','#858048','#594a35'][Math.floor(random()*4)]
      c.fillRect(56.52+random()*1.28,4.15+random()*1.25,.087,.085)
    }
    // Rounded kerb return. Keep asphalt under the arc over the terrain opening.
    for(let i=0;i<160;i++){
      const offset=i*.01,rise=1.6-Math.sqrt(2.56-offset*offset)
      c.fillStyle='#505052';c.fillRect(59.96+offset,5.78-rise,.014,rise)
    }
    const shade=c.createLinearGradient(0,0,0,1.61)
    shade.addColorStop(0,'#16172399');shade.addColorStop(1,'#16172300')
    c.fillStyle=shade;c.fillRect(10.05,0,50.3,1.61)
    for(const p of [4.5,12,19.43,28.1,35.66,42.74,48.4,55.2,60.12]){
      const shade=c.createRadialGradient(p,4.2,0,p,4.2,3.82)
      shade.addColorStop(0,'#17272d78');shade.addColorStop(1,'#17272d00')
      c.fillStyle=shade;c.fillRect(p-4,0,8,5.78)
    }
  },1,72)
  const pos=paver.geometry.attributes.position
  for(let j=0;j<pos.count;j++){
    const u=pos.getX(j)+30.86,v=pos.getY(j)-2.89
    pos.setXYZ(j,u,row138Y(u,v),-v)
  }
  paver.geometry.computeBoundingSphere()
  for(let j=0;j<60;j++){
    const u=.575+j*.99
    box(grey,u,-5.83,row138Y(u,-5.78)-.16,.982,.14,.32)
  }
  for(const {u,d,r} of row138Posts){
    const y=row138Y(u,d)
    if(u>=49.58 && r!==.115)continue // handled with the corner signs
    if(r===.207 || r===.092){
      const h=r===.207?10.9:6.79
      round(grey,u,d,y+h/2,r,h)
      for(let j=0;j<7;j++)round(j%2?dark:gold,u,d,y+.09+j*.151,r*1.07,.156)
      if(r===.207){
        for(const k of [-1,1]){
          round(silver,u+k*.456,d,y+8.66,.32,1.24)
          for(const dy of [8.13,8.42,9.17,9.29])round(slate,u+k*.456,d,y+dy,.349,.05)
          box(slate,u+k*.42,d,y+7.93,.86,.21,.115)
        }
        for(const dy of [4.65,5.02,5.39,7.56,9.97]){
          box(dark,u,d,y+dy,1.42,.09,.06)
          for(const k of [-1,1])box(silver,u+k*.61,d,y+dy+.087,.087,.09,.17)
        }
        box(slate,u+.26,d+.04,y+3.66,.34,.47,.83)
      }else{
        box(silver,u-.24,d,y+6.42,.61,.25,.18)
        box(dark,u-.52,d-.059,y+6.31,.124,.16,.09)
      }
    }else if(r===.115){
      box(slate,u,d,y+4.79,.158,.158,9.58)
      for(let j=0;j<6;j++)box(j%2?gold:dark,u,d,y+.09+j*.12,.17,.17,.12)
      box(slate,u,d-1.12,y+9.52,.07,2.37,.08)
      box(dark,u,d-2.09,y+9.46,.37,.84,.11)
    }else if(r===.145){
      box(red,u,d,y+.25,.16,.16,.5);box(gold,u,d,y+.399,.317,.14,.12);box(red,u,d,y+.53,.21,.21,.09)
    }else if(r===.41){
      box(ivory,u,d,y+.32,.78,.49,.64)
      for(let j=0;j<6;j++)box(slate,u,d-.25,y+.101+j*.082,.637,.023,.046)
      for(const k of [-1,1])box(grey,u+k*.29,d,y+.046,.071,.54,.079)
    }else if(r===.47){
      for(let i=0;i<3;i++)for(let j=0;j<(i===1?3:2);j++){
        box(green,u+(i-1)*.31,d,y+.146+j*.299,.294,.44,.286)
        box(dark,u+(i-1)*.31,d-.225,y+.191+j*.299,.15,.01,.047)
      }
    }else for(let j=0;j<4;j++){
      const p=u+(j-1.5)*.202,h=.16+random()*.24
      box(j%2?wood:ivory,p,d,y+.117,.175,.18,.234)
      for(let k=0;k<7;k++)box(k%2?leaf:green,p+.157*random()-.08,d+random()*.18-.09,y+.19+h/2,.076,.07,h,random()-.5)
    }
  }
  for(const y of [27.39,27.54,27.71,30.4])box(dark,29.91,-4.71,y+.11,59.66,.035,.037,.022)
  // Shallow metal drain covers and tactile rib edges stay flush with the paving.
  for(const u of [13.26,22.46,30.39,40.62,58.65]){
    const y=row138Y(u,-5.48)
    box(dark,u,-5.48,y+.009,.71,.31,.024)
    for(let j=0;j<13;j++)box(grey,u-.32+j*.054,-5.48,y+.023,.019,.291,.016)
  }
  addAnam134(kit)
  addClinic(kit)
  f.attach(g)
  return {dispose(){
    world.remove(g)
    for(const r of resources)r.dispose()
  }}
}

// Each kit has its own deterministic painter. Keep adjoining facades which
// share geometry together, and let the street scheduler place the others.
function frontage(frame:Parameters<typeof createRowKit>[1],draw:(kit:RowKit)=>void,name?:string){
  return (world:Group)=>{
    const kit=createRowKit(world,frame)
    if(name)kit.g.name=name
    draw(kit)
    return finishFrontage(kit)
  }
}
function finishFrontage(...kits:RowKit[]){
  for(const kit of kits)kit.f.attach(kit.g)
  return {dispose(){
    for(const kit of kits){
      kit.g.removeFromParent()
      for(const resource of kit.resources)resource.dispose()
    }
  }}
}

export const anamFrontages=[
  frontage(templeFrame,drawTemple,'개운사 일주문'),
  frontage(fence,drawGaeunsaWorks),
  frontage(shabu,drawManbok),
  frontage(sangun,drawSangun),
  frontage(ise,drawIseDetails),
  frontage(daeheung,drawDaeheung),
  frontage(garden,drawGarden),
  (world:Group)=>{
    const front=createRowKit(world,hyein),side=createRowKit(world,hyeinSide)
    drawHyein(front,side)
    return finishFrontage(front,side)
  },
  (world:Group)=>{
    const front=createRowKit(world,suite),side=createRowKit(world,suiteSide)
    drawSuite(front,side)
    return finishFrontage(front,side)
  },
  frontage(fishRow,drawFishCorner),
  frontage(coffeeRow,drawCoffeeCorner),
  ...towers.map(tower=>frontage(tower.shop,kit=>drawTower(kit,tower))),
  frontage(westFrame,drawWest),
  ...units27.map(unit=>frontage(unit.front,kit=>draw27(kit,unit),unit.front.name)),
  frontage(dinersFrame,drawDiners,'개운사길 12–14'),
  ...stationNorth.map(unit=>frontage(unit.shop,kit=>drawNorth(kit,unit))),
  frontage(w5Rack.frame,k=>drawParkingRack(k,w5Rack),w5Rack.building[4]),
  ...laneBuildings.map(b=>frontage(b.frame,k=>drawLaneBuilding(k,b),b.building[4])),
  ...northUnits.map(unit=>frontage(unit.frame,kit=>drawNorthUnit(kit,unit),unit.name)),
  frontage(frame56,draw56,'개운사길 56'),
  frontage(cuFrame,drawCu,'안암학사 관리동 CU'),
  frontage(sealFrame,addSealRow,'고려대로 115·117'),
  frontage(bendFrame,addBlueAwning),
]
