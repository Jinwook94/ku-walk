import {Mesh,MeshBasicMaterial,MeshStandardMaterial,type Group} from 'three'
import {metroSign,type MetroFixtures} from './metro-fixtures'
import {campusB1,campusCclEntry,cclBounds,cclDoor,cclFurniture,cclRooms,cclWalls} from './ku-campus-layout'

export function addCampusCcl(group:Group,fixtures:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  function standard(color:string,roughness=.72,metalness=0) {
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.11})
    resources.push(material)
    return material
  }

  const oak=standard('#a88155',.58)
  const walnut=standard('#634632')
  const white=standard('#d6d4c9')
  const glare=standard('#f2eee3',.39)
  const ash=standard('#6d6e69')
  const deck=standard('#3c3d3c')
  const green=standard('#16916a',.84)
  const frame=standard('#424842',.47,.42)
  const greyCloth=standard('#656665')
  const black=standard('#242428')
  const pink=standard('#a34d59')
  const amber=standard('#bc7e48')
  const moss=standard('#7e883b')
  const glass=new MeshStandardMaterial({color:'#afc5bd',transparent:true,opacity:.19,depthWrite:false,roughness:.2})
  const light=new MeshBasicMaterial({color:'#fffaed'})
  const screen=new MeshBasicMaterial({color:'#152233'})
  resources.push(glass,light,screen)

  const box=(material:MeshStandardMaterial|MeshBasicMaterial,u:number,v:number,y:number,w:number,h:number,d:number,angle=0,roll=0)=>
    fixtures.box(material,u,campusB1+y,-v,w,h,d,angle,roll)
  function sign(text:string,secondary:string,u:number,v:number,y:number,w:number,h:number,angle=0) {
    const label=metroSign(text,secondary,'#9b3753',w,h)
    const mesh=new Mesh(label.geometry,label.material)
    mesh.position.set(u,campusB1+y,-v)
    mesh.rotation.y=angle
    group.add(mesh)
    resources.push(label)
  }
  function glassBay(u:number,v:number,w:number,d:number) {
    box(glass,u,v,1.45,w,2.79,d)
    for(const h of [.065,2.85]) box(frame,u,v,h,Math.max(w,.065),.074,Math.max(d,.048))
  }
  function wall(along:'u'|'v',at:number,start:number,end:number) {
    const length=end-start,middle=(start+end)/2
    const y=1.63
    if(along==='u') {
      box(white,middle,at,y,length,3.26,.078)
      box(ash,middle,at,.087,length,.16,.092)
    } else {
      box(white,at,middle,y,.11,3.26,length)
      box(ash,at,middle,.087,.124,.16,length)
    }
  }

  const [left,front,right,back]=cclBounds
  const [portalLeft,portalRight]=campusCclEntry.opening
  for(const [l,r] of [[left,portalLeft],[portalRight,right]] as const) {
    const count=Math.ceil((r-l)/2.08)
    const bay=(r-l)/count
    for(let i=0;i<count;i++) {
      const u=l+(i+.5)*bay
      glassBay(u,front,bay-.055,.025)
      box(frame,u+bay/2,front,1.48,.065,2.96,.069)
    }
  }
  for(const u of [portalLeft,portalRight]) {
    glassBay(u,front+.525,.032,1.05)
    box(frame,u,front+1.048,1.45,.065,2.89,.044)
  }
  sign('CCL','CJ CREATOR LIBRARY',.4,front-.058,2.95,3.45,.50)

  box(deck,(left+right)/2,77.02,3.267,right-left,.078,back-front)
  box(white,-1.68,78.32,.012,25.1,.023,10.94)
  for(let u=-10.1;u<10.9;u+=.27) box(oak,u,76.12,3.129,.063,.16,10.53)
  for(const u of [-9.02,-5.87,-2.72,.43,3.58,6.73,9.88]) box(light,u,76.15,3.034,.048,.032,9.66)
  for(const u of [-22.69,-16.71,13.28,17.28]) {
    for(let v=71.12;v<83.6;v+=1.68) box(light,u,v,3.166,.76,.057,.19)
  }
  sign('EVENT HALL','CJ CREATOR LIBRARY',-1.8,83.74,2.62,4.0,.51)
  for(let u=-5.90;u<2.38;u+=.17) {
    box(oak,u,83.88,1.59,.103,3.16,.051)
  }
  box(glare,-1.80,83.76,1.68,4.71,1.15,.041)
  for(const [u,v,mat] of [[-7.12,74.61,moss],[-3.66,74.59,pink],[2.94,73.76,amber],[4.53,74.5,moss]] as const) {
    box(mat,u,v,.24,.73,.48,.40)
  }

  for(const segment of cclWalls) {
    const [along,at,start,end]=segment
    const isGlass=along==='v' && (at===12.15 || at===-14.1 && end<=74.05)
    if(isGlass) {
      glassBay(at,(start+end)/2,.03,end-start)
      for(const v of [start,end]) box(frame,at,v,1.44,.061,2.89,.043)
    } else wall(...segment)
  }

  for(const room of cclRooms) {
    const {theme,bounds:[l,f,r,b],door,side,name}=room
    const {at,half}=cclDoor(room)
    if(side==='front') {
      for(const u of [door-half,door+half]) box(frame,u,at,1.32,.084,2.64,.07)
      box(frame,door,at,2.65,half*2+.12,.09,.086)
      glassBay(door-half,at+.35,.048,.70)
      sign(name,'CCL',door,at-.061,2.91,Math.min(3,r-l-1.1),.34)
    } else {
      const direction=side==='left'?-1:1
      for(const v of [door-half,door+half]) box(frame,at,v,1.32,.11,2.64,.052)
      box(frame,at,door,2.65,.112,.09,half*2+.08)
      glassBay(at-direction*.51,door-half,1.02,.041)
      sign(name,'CCL',at+direction*.074,door,2.91,1.43,.34,direction*Math.PI/2)
    }
    const u=(l+r)/2,v=(f+b)/2
    const ground=theme==='chroma'?green:theme==='group'||theme==='edit'?oak:white
    box(ground,u,v,.026,r-l-.08,.040,b-f-.054)
    box(light,u,v,3.159,Math.min(2.1,r-l-.4),.054,.29)
    if(theme==='chroma') {
      box(green,u,b-.121,1.51,r-l-.26,3.02,.058)
      box(green,r-.109,v,1.51,.057,3.02,b-f-.29)
      for(let x=l+.38;x<u-.48;x+=.14) {
        box(black,x,b-.29,1.48,.153,2.91,.10+(Math.round(x*11)%2)*.03)
      }
    } else if(theme==='timber') {
      for(let x=l+.13;x<r-.06;x+=.17) {
        box(Math.round(x*15)%3?oak:walnut,x,b-.112,1.60,.162,3.18,.044)
      }
      for(let z=f+.09;z<b-.05;z+=.103) box(oak,l+.127,z,1.61,.064,3.20,.098)
    } else if(theme==='creator') {
      box(greyCloth,l+.110,v,1.51,.082,2.94,b-f-.24)
      box(greyCloth,u,b-.120,1.51,r-l-.34,2.94,.054)
    } else if(theme==='group') {
      box(glare,r-.50,v,1.65,.048,.97,b-f-.32)
    }
    if(theme==='open'||theme==='timber'||theme==='chroma') {
      box(frame,u,v,3.021,r-l-1.02,.070,.059)
      for(const x of [u-1.54,u,u+1.54]) {
        box(black,x,v,2.84,.39,.29,.20)
        box(light,x,v-.102,2.84,.318,.18,.017)
      }
    }
  }

  function chair(u:number,v:number,side:number,color:MeshStandardMaterial) {
    box(color,u,v,.468,.46,.068,.27)
    box(color,u,v+side*.121,.676,.454,.42,.043)
    for(const x of [-.177,.177]) for(const z of [-.083,.083]) box(frame,u+x,v+z,.21,.039,.42,.025)
  }
  for(const {kind,u,v,w,d} of cclFurniture) {
    if(kind==='column') {
      box(walnut,u,v,1.61,w,3.22,d)
      continue
    }
    if(kind==='desk') {
      box(glare,u,v,.55,w,1.10,d)
      box(white,u,v,1.11,w+.095,.056,d+.062)
      box(frame,u+.56,v+.095,1.283,.59,.343,.075)
      continue
    }
    if(kind==='stage') {
      box(oak,u,v,.157,w,.314,d)
      box(walnut,u,v-d*.39,.077,w+.15,.151,d*.32)
      continue
    }
    if(kind==='bench') {
      box(oak,u,v,.21,w,.42,d)
      box(walnut,u,v-.35,.496,w,.135,.098)
      continue
    }
    if(kind==='camera') {
      const camera=1.30
      box(black,u,v,camera,.294,.178,.160)
      box(frame,u+.208,v,camera,.17,.125,.115)
      box(frame,u,v,.775,.032,.905,.036)
      for(const side of [-1,1]) box(black,u+side*.136,v,.455,.035,.94,.030,0,side*.27)
      box(black,u,v+.147,.455,.032,.93,.035)
      continue
    }
    const tabletop=kind==='workstation'?glare:oak
    box(tabletop,u,v,.744,w,.051,d*.63)
    for(const x of [-w*.41,w*.41]) for(const z of [-d*.24,d*.24]) box(frame,u+x,v+z,.36,.047,.72,.039)
    if(kind==='table') {
      for(const x of [-.54,.54]) for(const side of [-1,1]) chair(u+x,v+side*d*.37,side,greyCloth)
    } else if(kind==='workstation') {
      box(frame,u,v+.125,1.113,.61,.382,.046)
      box(screen,u,v+.099,1.113,.546,.325,.010)
      box(frame,u,v+.124,.904,.055,.13,.044)
      chair(u,v-d*.37,-1,greyCloth)
    } else {
      box(frame,u+.23,v,1.332,.069,1.0,d*.63)
      box(light,u+.186,v,1.332,.018,.84,d*.54)
      chair(u-.30,v-.37,-1,greyCloth)
    }
  }
  return resources
}
