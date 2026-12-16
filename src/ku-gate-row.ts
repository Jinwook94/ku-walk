import {infillSections} from './chamsari-infill'
import {PaintedTexture} from './ku-artwork'
import {partitionFloorBoxes} from './ku-floor-boxes'
import {addLaneFixtures} from './chamsari-paving-fixtures'
import {addPocha} from './chamsari-pocha'
import {addYeokjeon} from './chamsari-yeokjeon'
import {addInsaeng} from './chamsari-insaeng'
import {addMoirita} from './chamsari-moirita'
import {addIndiya} from './chamsari-indiya'
import {addPalos} from './chamsari-palos'
import {addBaguette} from './chamsari-baguette'
import {addTtoryeot} from './chamsari-ttoryeot'
import {addPolaris} from './chamsari-polaris'
import {addTea} from './chamsari-tea'
import {addCherry} from './chamsari-cherry'
import {addJipsin} from './chamsari-jipsin'
import {addTown} from './chamsari-town'
import {addHub} from './chamsari-hub'
import {addSquid} from './chamsari-squid'
import {addPhotoLab} from './chamsari-photolab'
import {addPreppers} from './chamsari-preppers'
import {addMattacco} from './chamsari-mattacco'
import {addBaskin} from './chamsari-baskin'
import {addEdiya} from './chamsari-ediya'
import {addFrank} from './chamsari-frank'
import {addIsaac} from './chamsari-isaac'
import {add45} from './chamsari-45'
import {add83} from './chamsari-83'
import {addTerrace} from './chamsari-terrace'
import {add86} from './chamsari-86'
import {add81} from './chamsari-81'
import {addButcher} from './chamsari-butcher'
import {add85} from './chamsari-85'
import {add87} from './chamsari-87'
import {addKong} from './chamsari-kong'
import {addSalmon} from './chamsari-26-55'
import {add50} from './chamsari-50'
import {add49} from './chamsari-49'
import {addWoon} from './chamsari-woon'
import {add39} from './chamsari-39'
import {addDoll} from './chamsari-doll'
import {addOct} from './chamsari-octopus'
import {addHot} from './chamsari-hoyeon'
import {addCurry} from './chamsari-curry'
import {add47} from './chamsari-47'
import {add51} from './chamsari-51'
import {addSeven} from './chamsari-seven'
import {addMonthliv} from './chamsari-monthliv'
import {addLang} from './chamsari-lang'
import {addSamsung} from './chamsari-samsung'
import {addCoffeeRow} from './chamsari-coffee'
import {addMouth} from './chamsari-mouth'
import {addCenter} from './chamsari-center'
import {addFiveRow} from './chamsari-five'
import {addBonCorner} from './chamsari-90'
import {addArtbox} from './chamsari-artbox'
import {addChamsariCorner} from './chamsari-corner'
import { addStationDirections } from './ku-anam-junction'
import { addAnamMast } from './ku-anam-mast'
import { addJegiRow } from './ku-jegi2'
import { addLensRow } from './ku-goryeodae-92'
import { addChickenRow } from './ku-anam122'
import { addJegiSigns } from './ku-jegi-island'
import { addBankRow } from './ku-goryeodae-114'
import type {Geography} from './geo'
import { stationSlab,stationRepeat } from './ku-station-finishes'
import { addIceRow } from './ku-goryeodae-104'
import { addTacoRow } from './ku-goryeodae-100'
import { addMk } from './ku-mk'
import { ranges } from './ku-anam-station-road-layout'
import { addStationShops } from './ku-station-shops'
import { addAnam138,anamFrontages } from './ku-anam138'
import { CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, type Material } from 'three'
import { addKeby } from './ku-keby'
import { MetroFixtures } from './metro-fixtures'
import { ax,az,width,bend,rowEnd,printLaneUnits,printSlope,printPosts,gatePosts,gateFloor,gateRowPoint,gateUnits } from './ku-gate-row-layout'

export type StreetSection=(world:Group)=>{dispose():void}
export function addGateRow(world:Group,geo:Geography,organize?:(sections:StreetSection[])=>{dispose():void}[]){
  const g=new Group(),f=new MetroFixtures(partitionFloorBoxes)
  const [x,z]=gateRowPoint(0)
  g.position.set(x,gateFloor,z)
  g.rotation.y=-Math.atan2(az,ax)
  world.add(g)
  const sections:StreetSection[]=[
    root=>addStationDirections(root,geo),
    root=>addAnamMast(root,geo),
    root=>addJegiRow(root),
    root=>addLensRow(root),
    root=>addChickenRow(root),
    root=>addJegiSigns(root,geo),
    root=>addBankRow(root),
    root=>addIceRow(root),
    root=>addTacoRow(root),
    root=>addMk(root),
    root=>addKeby(root),
    addAnam138,
    ...anamFrontages,
    root=>addStationShops(root,geo),
    root=>addLaneFixtures(root,geo),
    root=>add83(root),
    root=>add81(root),
    root=>add86(root,geo),
    root=>addTerrace(root),
    root=>addButcher(root),
    root=>addSalmon(root),
    root=>addKong(root),
    root=>add85(root),
    root=>add87(root),
    root=>add50(root),
    root=>add49(root),
    root=>addWoon(root),
    root=>add39(root),
    root=>addDoll(root),
    root=>addOct(root),
    root=>addHot(root),
    root=>addCurry(root),
    root=>addPocha(root),
    root=>addYeokjeon(root),
    root=>addInsaeng(root,geo),
    ...infillSections.map(build=>(root:Group)=>build(root,geo)),
    root=>addMoirita(root),
    root=>addIndiya(root),
    root=>addPalos(root),
    root=>addBaguette(root),
    root=>addTtoryeot(root),
    root=>addPolaris(root),
    root=>addTea(root),
    root=>addCherry(root),
    root=>addJipsin(root),
    root=>addTown(root),
    root=>addHub(root),
    root=>addSquid(root),
    root=>addPhotoLab(root),
    root=>addPreppers(root),
    root=>addMattacco(root),
    root=>addBaskin(root),
    root=>addEdiya(root),
    root=>addFrank(root),
    root=>addIsaac(root),
    root=>add45(root),
    root=>add47(root),
    root=>add51(root),
    root=>addSeven(root),
    root=>addMonthliv(root),
    root=>addLang(root),
    root=>addSamsung(root),
    root=>addCoffeeRow(root),
    root=>addMouth(root,geo),
    root=>addCenter(root,geo),
    root=>addFiveRow(root),
    root=>addChamsariCorner(root),
    root=>addArtbox(root),
    root=>addBonCorner(root)
  ]
  const resources:{dispose():void}[]=[f,...(organize?organize(sections):sections.map(build=>build(world)))]
  function paint(color:string,opacity=1){
    const m=new MeshStandardMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1})
    m.color.multiplyScalar(.48)
    resources.push(m)
    return m
  }
  const black=paint('#242328'),graphite=paint('#212128'),cream=paint('#ded2ae'),orange=paint('#ce874e')
  const white=paint('#cbc8c1'),grey=paint('#8b9294'),mint=paint('#69958e'),metal=paint('#bcbfbb')
  const glass=paint('#476875',.53),frost=paint('#bec8c9',.87),navy=paint('#313948'),red=paint('#b33036')
  const blue=paint('#538fac'),yellow=paint('#f1c241'),pink=paint('#efa2aa'),wood=paint('#855c42')
  const light=new MeshBasicMaterial({color:'#fff9e0'})
  resources.push(light)
  const box=(m:Material,u:number,d:number,y:number,w:number,l:number,h:number)=>f.box(m,u,y,-d,w,h,l)
  function panel(target:Group,u:number,y:number,w:number,h:number,text:string,bg:string,ink:string,d=-.132,raised=false){
    const width=Math.min(1536,Math.ceil(w*310))
    const tex=new PaintedTexture(width,Math.ceil(width*h/w),(ctx,c)=>{
      ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
      ctx.font='900 '+Math.round(c.height*.71)+'px sans-serif'
      ctx.textAlign='center';ctx.textBaseline='middle'
      if(raised){ctx.shadowBlur=5;ctx.shadowColor='#211713';ctx.shadowOffsetY=c.height*.075}
      ctx.fillStyle=ink;ctx.fillText(text,c.width/2,c.height*.5,c.width*.94)
    })
    tex.colorSpace=SRGBColorSpace
    const mesh=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:tex}))
    mesh.position.set(u,y,-d);target.add(mesh)
    resources.push(mesh.geometry,mesh.material,tex)
  }
  const sign=panel.bind(null,g)
  for(const {a,b,h,depth,door} of gateUnits){
    const u=(a+b)/2,w=b-a,back=Math.min(depth,8)
    const wall=a>=19?graphite:cream
    box(grey,u,depth/2,-.33,w,depth,.62)
    box(metal,u,depth/2,-.024,w,depth,.048)
    box(wall,u,depth/2,h-.1,w,depth,.2)
    for(const p of [a+.05,b-.05])box(wall,p,depth/2,h/2,.1,depth,h)
    box(wall,u,depth-.06,h/2,w,.12,h)
    box(white,u,back-.12,1.4,w-.2,.1,2.8)
    box(wall,u,0,(h+2.32)/2,w,.19,h-2.32)
    box(white,u,depth/2,2.69,w-.2,depth,.13)
    for(const d of [1.4,3.6,5.8])box(light,u,d,2.608,Math.min(w-1,3.4),.19,.044)
    if(a>=19)for(let p=a;p<b;p+=.46)box(black,p,-.104,3.2,.018,.028,1.77)
    const frame=a===10.2?black:a===19.2?white:metal
    function pane(l:number,r:number){
      if(l>=r)return
      box(door?glass:frost,(l+r)/2,.048,1.16,r-l,.03,2.32)
      for(const y of [.045,2.29])box(frame,(l+r)/2,0,y,r-l,.09,.085)
      for(let i=0,n=Math.ceil((r-l)/(a===19.2?.38:1.34));i<=n;i++)
        box(frame,l+(r-l)*i/n,0,1.16,.046,.078,2.32)
      if(a===19.2)for(let y=.4;y<2.3;y+=.39)box(white,(l+r)/2,0,y,r-l,.071,.03)
    }
    if(door){
      pane(a+.08,door-.67);pane(door+.67,b-.08)
      box(frame,door,0,2.29,1.4,.09,.085)
      if(a===19.2){
        for(const side of [-1,1]){
          const p=door+.68*side
          box(glass,p,.34,1.12,.028,.68,2.2)
          for(const y of [.05,2.21])box(metal,p,.34,y,.045,.68,.062)
          box(metal,p,.68,1.12,.043,.046,2.2)
          box(metal,p-side*.075,.53,1.05,.04,.045,.54)
        }
      }else{
        box(glass,door+1.32,-.054,1.15,1.28,.026,2.23)
        box(frame,door+.7,-.074,1.14,.046,.074,2.27)
        box(metal,door+.78,-.124,1.04,.034,.05,.48)
      }
    }else pane(a+.1,b-.1)
  }
  // Unlettered shuttered frontage and the two-storey print shop.
  box(orange,5.1,-.12,4.39,10.2,.24,.16)
  for(let i=0;i<5;i++)box(white,5.1,-.12,2.36+i*.076,10.2,.12,.048)
  for(const p of [1.53,5.11,8.64])box(white,p,-.04,1.2,.31,.23,2.4)
  box(mint,14.7,-.04,6.12,9.06,.27,.14)
  for(const p of [11.88,14.14,16.31]){
    box(white,p,-.11,3.96,.93,.12,.57)
    box(navy,p,-.18,3.96,.79,.035,.43)
    box(metal,p,-.212,3.96,.04,.045,.43)
  }
  for(const [p,y] of [[17.71,3.02],[18.64,3.24]]){
    box(white,p,-.34,y,.81,.47,.67)
    for(let i=0;i<12;i++)box(grey,p-.083,-.584,y-.24+i*.044,.52,.019,.023)
    box(grey,p,-.3,y-.38,.87,.59,.057)
  }
  box(orange,13.84,-.21,2.93,7.25,.3,.92)
  sign(13.84,3.03,6.8,.51,'제일문화사     인쇄·제본·출판','#332e2a','#f1ede8',-.37,true)
  box(orange,13.84,-.39,2.44,7.39,.8,.16)
  for(const p of [10.32,13.98,17.36])box(orange,p,-.083,1.18,.19,.31,2.35)
  sign(12.87,.6,2.01,.85,'인쇄 제본   출판 디자인','#c3bbb3','#221c1c',-.097)
  sign(15.66,.58,3.11,.87,'디자인 인쇄 전문    JEIL','#313448','#f6f6f6')
  sign(18.25,2.06,.52,.29,'146-1','#182940','#ffffff')
  box(grey,18.29,.07,1.18,1.72,.18,2.35)
  for(let j=0;j<16;j++)box(metal,18.29,-.032,.08+j*.11,1.69,.034,.018)
  box(wood,14.65,2.75,.49,4.59,.78,.98)
  box(white,14.65,2.75,1.01,4.74,.87,.08)
  for(const p of [10.96,13.67,15.98]){
    const d=p<12?4.85:5.97
    box(white,p,d,.65,1,1.05,1.3)
    for(const y of [.38,.67,.98,1.32])box(graphite,p,d-.54,y,.86,.05,.062)
    box(black,p,d,1.36,1,.99,.1)
  }
  // Shared charcoal cladding, separate illuminated sign boxes.
  box(white,21.45,-.22,3.01,2.55,.4,.71)
  sign(20.73,3.01,1.07,.68,'인형','#fcfcf6','#ebbc26',-.43,true)
  sign(22.0,3.01,1.47,.68,'뽑기샵','#fcfcf6','#bb2029',-.43,true)
  box(yellow,25.7,-.18,3.01,3.66,.23,.72)
  sign(25.7,3.01,3.59,.68,'아 르 떼 헤 어','#f0ce39','#191719',-.31)
  sign(27.43,2.17,.42,.24,'146','#182940','#ffffff')
  box(frost,26.38,-.092,.52,2.22,.024,.86)
  sign(26.38,.59,1.54,.34,'The Arte','#c3ccca','#616567',-.113)
  for(const side of [-1,1])for(let i=0;i<6;i++){
    const p=21.45+side*1.635,d=1.13+i*1.06
    box(white,p,d,.37,.98,1.02,.74)
    box(white,p,d,2.03,.98,1.02,.24)
    box(glass,p,d,1.33,.95,1,1.17)
    box(light,p,d,1.89,.84,.94,.04)
    for(const k of [-1,1])for(const l of [-1,1]){
      box(metal,p+k*.46,d+l*.48,1.32,.044,.048,1.21)
      box([pink,yellow,blue,red][(i+(k+1)+(l+1)/2)%4],p+k*.19,d+l*.19,.92,.31,.28,.31)
    }
    box(black,p,d,1.67,.028,.028,.43)
    for(const k of [-1,1])f.box(grey,p+k*.079,1.41,-d,.04,.22,.04,0,k*.66)
    box(blue,p-side*.49,d,.61,.07,.66,.14)
    box(red,p-side*.49,d,.71,.06,.08,.06)
  }
  for(const d of [1.8,3.68,5.53]){
    box(wood,27.47,d,1.42,.1,1.24,1.86)
    box(grey,27.4,d,1.42,.044,1.14,1.77)
    box(metal,26.64,d,.31,.14,.14,.62)
    box(black,26.64,d,.63,.71,.72,.19)
    box(black,26.31,d,.94,.13,.71,.62)
  }
  box(wood,24.66,5.2,.55,1.7,.76,1.1)
  // The pavement texture follows the shop coordinate frame, including the tactile strip.
  const w=width
  const canvas=document.createElement('canvas')
  canvas.width=3072;canvas.height=640
  const c=canvas.getContext('2d')!
  c.scale(3072/w,640/5.6)
  c.fillStyle='#727479';c.fillRect(0,0,w,5.6)
  for(let j=0;j<28;j++)for(let i=-1;i<94;i++){
    const p=.3*i+.15*(j%2)
    c.fillStyle=(i%8===2 && j%6===4)?'#55585d':['#a1a0a1','#98989d','#9a9997','#a1a1a4'][(i*17+j*11+i*j+33)&3]
    c.fillRect(p,j*.2,.292,.193)
  }
  for(let u=0;u<w;u+=.3){
    c.fillStyle='#c39d42';c.fillRect(u,1.82,.292,.29)
    c.fillStyle='#e1b555'
    for(let i=0;i<4;i++)c.fillRect(u+.01,1.845+i*.066,.27,.033)
  }
  for(const p of [4.9,15.8,23.3]){
    const shade=c.createRadialGradient(p,4,0,p,4,4)
    shade.addColorStop(0,'#16233168');shade.addColorStop(1,'#16233100')
    c.fillStyle=shade;c.fillRect(p-4,0,8,5.6)
  }
  const shade=c.createLinearGradient(0,0,0,1.16)
  shade.addColorStop(0,'#17172088');shade.addColorStop(1,'#17172000')
  c.fillStyle=shade;c.fillRect(0,0,w,1.16)
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace;map.anisotropy=8
  const pavement=new Mesh(new PlaneGeometry(w,Math.hypot(5.6,.1568)),new MeshBasicMaterial({map}))
  pavement.rotation.x=-Math.PI/2-Math.atan(.028)
  pavement.position.set(w/2,.0784,2.8)
  g.add(pavement)
  const northTiles=document.createElement('canvas')
  northTiles.width=Math.round(canvas.width*stationRepeat/w)
  northTiles.height=canvas.height
  northTiles.getContext('2d')!.drawImage(canvas,0,0)
  const northMap=new CanvasTexture(northTiles)
  northMap.wrapS=RepeatWrapping
  northMap.colorSpace=SRGBColorSpace
  northMap.anisotropy=8
  const northMaterial=new MeshBasicMaterial({map:northMap})
  resources.push(northMap,northMaterial)
  for(const [l,r] of [[0,40.6],...ranges]){
    const slab=stationSlab(l,r)
    resources.push(slab)
    const strip=new Mesh(slab,northMaterial)
    strip.rotation.copy(pavement.rotation)
    strip.position.set(-(r+l)/2,.0784,2.8)
    g.add(strip)
    const n=Math.ceil(r-l),step=(r-l)/n
    for(let j=0;j<n;j++)box(grey,-l-step*(j+.5),-5.65,.068,step-.009,.15,.18)
  }
  resources.push(map,pavement.geometry,pavement.material)
  for(let i=0;i<29;i++)box(grey,(i+.5)*w/29,-5.65,.068,w/29-.009,.15,.18)
  for(const {u,d,r,h} of gatePosts){
    const y=-.028*d
    if(h<1){
      box(red,u,d,y+.25,.16,.16,.5)
      box(yellow,u,d,y+.44,.37,.13,.13)
      box(red,u,d,y+.54,.22,.22,.105)
      continue
    }
    box(grey,u,d,y+h/2,r*1.6,r*1.6,h)
    for(let j=0;j<7;j++)box(j%2?yellow:black,u,d,y+.1+j*.142,r*1.64,r*1.64,.145)
    if(r>.15){
      for(const dy of [4.95,5.36,5.67,7.58]){
        box(graphite,u,d,dy,1.6,.12,.084)
        box(black,w/2,d,dy,w,.032,.031)
      }
      box(metal,u-.39,d,4.02,.52,.42,.92)
    }
  }
  const lane=new Group(),laneFixtures=new MetroFixtures(partitionFloorBoxes)
  lane.position.set(width*(1-Math.cos(bend)),0,width*Math.sin(bend))
  lane.rotation.y=bend
  g.add(lane)
  resources.push(laneFixtures)
  const laneSign=panel.bind(null,lane)
  function laneBox(m:Material,u:number,d:number,y:number,w:number,l:number,h:number,roll=0){
    laneFixtures.box(m,u,y,-d,w,h,l,0,roll)
  }
  const plaster=paint('#e0dad4'),brick=paint('#8b3733'),brickDark=paint('#80322d')
  const awning=paint('#326697'),coffee=paint('#382827'),frame=paint('#dad7c4')
  const windowGlass=paint('#263945'),reflection=paint('#415865'),sill=paint('#767577')
  for(const {a,b,depth,h,door} of printLaneUnits){
    const mid=(a+b)/2,w=b-a,print=a<37
    const wall=print?plaster:brick
    laneBox(grey,mid,depth/2,-.32,w,depth,.59)
    laneBox(print?metal:wood,mid,depth/2,-.026,w,depth,.052)
    for(const x of [a+.05,b-.05])laneBox(wall,x,depth/2,h*.5,.1,depth,h)
    laneBox(wall,mid,depth-.08,h/2,w,.16,h)
    laneBox(wall,mid,depth/2,h-.09,w,depth,.18)
    laneBox(wall,mid,.07,(h+2.36)/2,w,.16,h-2.36)
    laneBox(plaster,mid,7.91,1.33,w-.19,.17,2.66)
    laneBox(white,mid,depth/2,2.72,w,depth,.17)
    for(const d of [1.26,3.6,5.87])laneBox(light,mid,d,2.618,w*.68,.144,.04)
    for(const [l,r] of [[a+.11,door-.66],[door+.66,b-.11]]){
      laneBox(glass,(l+r)/2,.043,1.17,r-l,.043,2.34)
      const count=Math.ceil((r-l)/1.12)
      for(let j=0;j<=count;j++)laneBox(metal,l+(r-l)*j/count,.008,1.18,.055,.082,2.36)
      for(const y of [.05,2.12])laneBox(metal,(l+r)/2,0,y,r-l,.09,.063)
    }
    laneBox(glass,door+.68,.6,1.16,.036,1.2,2.27)
    for(const d of [.03,1.19])laneBox(metal,door+.68,d,1.16,.06,.06,2.29)
    for(const y of [.046,2.26])laneBox(metal,door+.68,.6,y,.068,1.18,.058)
    laneBox(metal,door+.59,.91,1.08,.037,.04,.62)
  }
  function upperWindow(u:number,y:number,w:number,h:number,n=2) {
    laneBox(sill,u,-.045,y,w+.17,.1,h+.18)
    laneBox(frame,u,-.104,y,w+.115,.045,h+.1)
    for(let i=0;i<n;i++){
      const x=u-w/2+(i+.5)*w/n
      laneBox(i%2?reflection:windowGlass,x,-.13,y,w/n-.037,.02,h)
      laneBox(glass,x,-.157,y,w/n-.041,.023,h-.035)
    }
    laneBox(metal,u,-.128,y-h/2-.094,w+.25,.22,.07)
  }
  // White gable and exposed battens. Run the pitched roof to the back of the lot.
  for(let j=0;j<48;j++){
    const h=1.13*(1-Math.abs((j+.5)/24-1))
    laneBox(plaster,30.1+(j+.5)*7.8/48,.076,5.96+h/2,.166,.15,h)
  }
  for(const side of [-1,1]){
    laneBox(metal,34+side*2,6.01,6.54,4.26,12.53,.174,-side*.28)
    laneBox(grey,34+side*2,-.29,6.49,4.26,.095,.095,-side*.28)
  }
  for(const u of [30.43,32.38,34,35.65,37.6]){
    const height=3.59-.28*Math.abs(34-u)
    laneBox(plaster,u,-.07,3.39+height/2,.129,.12,height)
  }
  for(const u of [31.45,33.22,34.98])upperWindow(u,4.78,1.02,1.39)
  upperWindow(36.81,5.06,.93,.4)
  for(const x of [30.54,37.68])laneBox(metal,x,-.22,2.97,.097,.105,5.94)
  laneBox(awning,34.25,-.16,3.42,6.11,.35,.88)
  laneSign(33.05,3.42,3.08,.79,'한울타리','#315782','#f2f3ee',-.35,true)
  for(const [i,line] of ['컬러·흑백복사','출력·제본·인쇄','학위논문'].entries())
    laneSign(36.1,3.67-i*.249,1.76,.21,line,'#d2dce7','#26457a',-.352)
  for(const [i,t] of ['한울타리','복사제본','학위논문'].entries()){
    laneSign(31.6+1.59*i,.76,1.48,.94,t,'#d6e0ec','#18467a',-.072)
    laneSign(31.6+1.59*i,1.37,1.48,.25,'출력   인쇄   복사','#2667a5','#faf9ff',-.072)
  }
  for(const [x,w,m] of [[34.25,6.78,awning],[41.54,6.31,red],[49.91,7.14,coffee]] as const){
    for(let j=0;j<12;j++)laneBox(m,x,-.15-j*.089,2.86-j*.033,w,.098,.08)
    laneBox(m,x,-1.17,2.395,w,.074,.24)
    for(const p of [x-w/2+.068,x+w/2-.068])laneBox(grey,p,-.61,2.35,.042,1.18,.044)
  }
  laneSign(34.25,2.395,6.76,.224,'한울타리     복사    인쇄    출력    제본    학위논문','#275284','#ebeff5',-1.218)
  laneBox(wood,32.78,2.65,.5,4.7,.77,1)
  for(const x of [31.78,33.32,34.8]){
    laneBox(white,x,5.83,.62,1.19,1.26,1.24)
    laneBox(black,x,5.83,1.31,1.16,1.27,.13)
    for(const y of [.3,.65,.94])laneBox(grey,x,5.186,y,.96,.04,.044)
  }
  // Red facade, recessed staircase between the restaurant and the coffee counter.
  laneBox(brick,45.85,6.7,6.52,1.23,13.4,8.3)
  laneBox(graphite,45.85,2.42,1.2,1.2,.2,2.4)
  for(let j=0;j<10;j++)laneBox(sill,45.85,.13+j*.24,j*.084,1.14,.248,.17+j*.168)
  for(const x of [37.99,45.18,46.58,53.34])laneBox(brickDark,x,-.08,6.64,.155,.153,7.91)
  for(let i=0;i<35;i++)laneBox(brickDark,45.66,-.014,3.58+i*.202,15.41,.012,.008)
  for(const x of [39.6,42.83]){
    upperWindow(x,4.41,1.51,1.06,3)
    upperWindow(x+1.29,4.48,.47,.37)
    laneBox(sill,x,-.32,5.19,1.98,.63,.094)
  }
  for(const [x,w] of [[46.94,.61],[48.36,1.24],[51.61,1.46]])upperWindow(x,4.32,w,1.12)
  for(const x of [38.76,40.15,41.34,42.54,43.89,47.12,48.49,50.24,52.15])upperWindow(x,7.37,.8,1.27)
  for(const x of [38.3,45.33,46.3,53.15])laneBox(grey,x,-.19,6.62,.089,.12,7.89)
  laneBox(brickDark,45.66,-.052,10.66,15.64,.25,.22)
  for(const x of [39.08,39.88,40.68]){
    laneBox(grey,x,.96,11.43,.068,.074,1.74)
    laneBox(metal,x,.89,11.93,.23,.12,.9)
  }
  laneBox(sill,41.54,-.2,3.37,6.29,.35,.89)
  laneSign(41.54,3.37,5.94,.843,'치  즈  밥  있슈?','#948d8b','#fff3d8',-.39,true)
  laneBox(coffee,49.91,-.15,3.21,7.15,.31,.76)
  laneSign(48.05,3.21,2.97,.69,'☕ ugly mug','#493832','#eeeae6',-.32,true)
  laneSign(51.51,3.21,3.64,.69,'일미리 금계찜닭','#392720','#ecb64a',-.32,true)
  for(const [x,w] of [[50.07,.79],[52.84,.98]])for(let j=0;j<15;j++)laneBox(frost,x,-.038,.23+j*.12,w,.022,.081)
  for(const x of [39.23,43.85])for(const d of [2.24,4.88]){
    laneBox(wood,x,d,.77,1.54,.77,.085)
    for(const j of [-1,1]){
      laneBox(black,x+.52*j,d,.38,.082,.66,.76)
      laneBox(red,x,d+.7*j,.39,1.57,.43,.74)
    }
  }
  laneBox(wood,41.58,6.86,.54,6.92,.94,1.08)
  // Two photographed menu windows use bowl imagery over a dark background.
  // The artwork below illustrates the dishes without importing panorama pixels.
  for(const [i,x] of [38.93,40.22].entries()){
    const art=document.createElement('canvas')
    art.width=384;art.height=336
    const ctx=art.getContext('2d')!
    ctx.fillStyle='#201411';ctx.fillRect(0,0,384,336)
    for(const [r,color] of [[177,'#100c0a'],[169,'#71513c'],[158,'#2b2021'],[147,i?'#aa441a':'#e2b667']] as const){
      ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(192,175,r,r*.79,0,0,2*Math.PI);ctx.fill()
    }
    for(let j=0;j<1100;j++){
      const r=140*Math.sqrt((j*71%1103)/1103),t=j*2.39996
      ctx.fillStyle=(i?['#cc4c15','#e8933d','#a53115','#da6221']:['#fbeaa4','#f4cc77','#eab15d','#fff4cd'])[j%4]
      if(j%7===0)ctx.fillStyle=['#487337','#3b2a13','#a23013'][j%3]
      ctx.beginPath();ctx.ellipse(192+r*Math.cos(t),175+.77*r*Math.sin(t),4+j%8,3,t,0,2*Math.PI);ctx.fill()
    }
    ctx.fillStyle='#bd241e';ctx.fillRect(0,0,384,43)
    ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff'
    ctx.fillText(i?'볶음밥':'치즈밥',192,32)
    const texture=new CanvasTexture(art)
    texture.colorSpace=SRGBColorSpace
    const menu=new Mesh(new PlaneGeometry(1.2,1.05),new MeshBasicMaterial({map:texture}))
    menu.position.set(x,.73,.073)
    lane.add(menu);resources.push(texture,menu.geometry,menu.material)
  }
  for(const [x,side] of [[42.81,-1],[44.23,1]]){
    laneBox(frame,x,-.13,1.03,.69,.09,1.92)
    for(let i=0;i<4;i++){
      laneSign(x,1.79-i*.43,.63,.19,['치즈밥','볶음밥','사이드','음료'][i],'#e2d9c8','#7e3021',-.182)
      for(let j=0;j<3;j++)laneBox(sill,x+side*.035,-.185,1.63-i*.43-.048*j,.42-j*.054,.014,.019)
    }
  }
  for(const x of [38.32,44.74]){
    laneBox(metal,x,-.17,1.1,.04,.04,2.1)
    laneBox(grey,x,-.06,.095,.31,.22,.19)
  }
  // Cafe espresso machine, grinder, shelves and backlit menu board.
  laneBox(metal,47.27,1.143,1.24,.87,.059,.29)
  for(const x of [47.06,47.48]){
    laneBox(black,x,1.079,1.28,.17,.092,.075)
    laneBox(white,x,1.087,1.13,.11,.11,.121)
  }
  laneBox(metal,47.22,2.15,1.24,.34,.36,.45)
  laneBox(coffee,47.22,2.15,1.63,.31,.32,.35)
  for(const j of [0,1]){
    laneBox(wood,48,5.64,1.45+j*.4,2.57,.38,.051)
    for(let i=0;i<12;i++)laneBox(i%3?frame:coffee,46.93+i*.19,5.65,1.58+j*.4,.12,.14,.23)
  }
  laneSign(48.04,2.28,2.41,.39,'COFFEE     LATTE     TEA','#211b18','#fff6e4',5.64)
  laneBox(black,47.18,-.03,.46,1.08,.13,.92)
  laneSign(47.21,.47,.94,.32,'ugly mug','#252321','#e5dcd6',-.11)
  laneBox(coffee,47.29,2.36,.51,1.28,3.93,1.02)
  laneBox(black,47.28,1.58,1.26,.9,.83,.53)
  for(const x of [47,47.44])laneBox(metal,x,1.58,1.58,.19,.19,.128)
  laneBox(wood,48.03,5.97,.52,2.77,.96,1.04)
  for(const x of [50.26,52.81])for(const d of [1.94,4.53]){
    laneBox(wood,x,d,.75,.8,1.16,.088)
    for(const side of [-1,1])laneBox(coffee,x,d+side*.81,.35,.78,.44,.7)
  }
  laneBox(wood,51.5,6.97,.5,3.4,.89,1)

  // Join the angled pavement to the first strip at the alley without a vertical gap.
  const strip=new PlaneGeometry(rowEnd-width,5.6,64,1)
  const vertices=strip.attributes.position
  for(let j=0;j<vertices.count;j++){
    const u=vertices.getX(j)+(rowEnd+width)/2
    const z=j<65?0:5.6
    vertices.setXYZ(j,u,z*printSlope(u),z)
  }
  strip.computeVertexNormals()
  lane.add(new Mesh(strip,pavement.material))
  resources.push(strip)
  const gap=new PlaneGeometry(1,1)
  const pos=gap.attributes.position
  pos.setXYZ(0,width,0,0);pos.setXYZ(1,width,0,0)
  pos.setXYZ(2,width,.1568,5.6);pos.setXYZ(3,width+5.6*Math.sin(bend),.1568,5.6*Math.cos(bend))
  gap.computeVertexNormals()
  g.add(new Mesh(gap,pavement.material))
  resources.push(gap)
  for(let j=0;j<26;j++){
    const u=width+(j+.5)*(rowEnd-width)/26
    laneBox(grey,u,-5.65,printSlope(u)*5.6-.11,(rowEnd-width)/26-.012,.15,.22)
  }
  for(const {u,d,h,r} of printPosts){
    const y=-printSlope(u)*d
    laneBox(h<1?red:grey,u,d,y+h/2,r*1.52,r*1.52,h)
    if(h<1){
      laneBox(yellow,u,d,y+.44,.33,.15,.14)
      continue
    }
    for(let j=0;j<6;j++)laneBox(j%2?yellow:black,u,d,y+.072+j*.141,r*1.59,r*1.59,.142)
    if(h<5)laneBox(metal,u,d,y+h,.89,.51,.098)
  }
  for(const y of [4.88,5.08,5.18,5.3,7.81])
    laneBox(black,(width+rowEnd)/2,-4.79,y,rowEnd-width,.043,.042)
  laneFixtures.attach(lane)
  f.attach(g)
  return {dispose(){world.remove(g);for(const r of resources)r.dispose()}}
}
