import { BoxGeometry, Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three'
import { libraryEntryFloor, libraryEntryLocal, libraryEntryNormal, libraryEntryPoint } from './ku-library-entry-layout'
import { libraryPath, libraryLiftStopAt, type LiftPath, type LibraryLiftStop } from './ku-library-lift-motion'
import { libraryFourthRise, libraryGlassLift, librarySecondHeight } from './ku-library-second-layout'
import { lobbyFixtures, museumFloor, museumLocal, museumNormal, museumPoint, museumStops } from './ku-centennial-layout'

type LiftSite={
  name:string
  place:string
  ground:number
  path:LiftPath
  point:(u:number,d:number)=>[number,number]
  local:(x:number,z:number)=>readonly [number,number]
  normal:readonly [number,number,number]
  stopAt:(u:number,d:number,h:number)=>LibraryLiftStop|undefined
}

export function createMuseumLift(u:number) {
  const near=lobbyFixtures[0][2]
  const depth=(libraryGlassLift.near-libraryGlassLift.far)/2
  const path:LiftPath={stops:museumStops,center:[u,near+depth],landing:[u,near-.97]}
  return createPanoramicLift({
    name:'백주년기념삼성관',place:'백주년기념삼성관',path,ground:museumFloor,
    point:museumPoint,local:museumLocal,normal:museumNormal,
    stopAt(x,d,h){
      if(Math.abs(x-u)>.92 || d>near-.33 || d<near-1.79)return
      const stop=museumStops.findIndex(y=>Math.abs(y-h)<.30)
      if(stop>=0)return stop as LibraryLiftStop
    }
  })
}

export function createLibraryLift(terrain:(x:number,z:number)=>number) {
  return createPanoramicLift({name:'중앙도서관 신관',place:'중앙도서관',ground:libraryEntryFloor(terrain),path:libraryPath,
    point:libraryEntryPoint,local:libraryEntryLocal,normal:libraryEntryNormal,stopAt:libraryLiftStopAt})
}

function createPanoramicLift(site:LiftSite) {
  const {ground,normal,path}=site
  const group=new Group()
  group.name=site.name+' panoramic lift'
  const [x,z]=site.point(...path.center)
  group.position.set(x,ground,z)
  group.rotation.y=Math.atan2(normal[0],normal[2])
  const cabin=new Group()
  cabin.name='Library lift car'
  group.add(cabin)
  const tower=libraryGlassLift
  const half=(tower.right-tower.left)*.5, depth=(tower.near-tower.far)*.5
  const top=libraryFourthRise+librarySecondHeight-.07
  const steel=new MeshStandardMaterial({color:'#697572',metalness:.49,roughness:.37})
  const brass=new MeshStandardMaterial({color:'#ad9b73',metalness:.39,roughness:.36})
  const black=new MeshStandardMaterial({color:'#343634',roughness:.43})
  const roof=new MeshStandardMaterial({color:'#d6d5c9',roughness:.48})
  const glass=new MeshStandardMaterial({color:'#bbd5d2',roughness:.10,transparent:true,
    opacity:.135,depthWrite:false,metalness:.04})
  const glassDoor=new MeshStandardMaterial({color:'#9ab2b0',roughness:.13,transparent:true,
    opacity:.27,depthWrite:false,metalness:.08})
  const light=new MeshBasicMaterial({color:'#faf6df'})
  const off=new Color('#30433e')
  const on=new Color('#79ec99')
  const landingLed=new MeshBasicMaterial({color:off})
  const box=(parent:Group,x:number,y:number,z:number,w:number,h:number,d:number,material:MeshStandardMaterial|MeshBasicMaterial)=>{
    const mesh=new Mesh(new BoxGeometry(w,h,d),material)
    mesh.position.set(x,y,z)
    parent.add(mesh)
    return mesh
  }
  for(const u of [-half,half]) for(const d of [-depth,depth]) box(group,u,top*.5,d,.09,top,.088,steel)
  for (const u of [-half,half]) box(group,u,top*.50,0,.024,top-.16,depth*2,glass)
  box(group,0,top*.50,-depth,half*2-.10,top-.16,.024,glass)
  for (const u of [-.63,.63]) box(group,u,top*.5,-depth+.12,.044,top-.16,.050,black)

  function leaves(parent:Group,z:number,h:number) {
    return [-1,1].map(side=>{
      const leaf=new Group()
      leaf.position.set(side*.318,h,z)
      parent.add(leaf)
      box(leaf,0,1.104,0,.58,2.18,.036,glassDoor)
      for (const u of [-.296,.296]) box(leaf,u,1.103,0,.035,2.20,.052,steel)
      for (const y of [.027,2.18]) box(leaf,0,y,0,.594,.054,.052,steel)
      return leaf
    })
  }
  const frames=path.stops.map(y=>{
    for(const z of [-depth,depth]){
      box(group,0,y+.05,z,half*2,.10,.078,steel)
      box(group,0,y+2.25,z,half*2,.10,.078,steel)
    }
    for(const x of [-.61,.61]) {
      box(group,x,y+1.125,depth,.082,2.23,.086,steel)
      box(group,Math.sign(x)*(.5*half+.303),y+1.124,depth,half-.637,2.18,.027,glass)
    }
    box(group,0,y+2.365,depth,1.54,.158,.093,steel)
    box(group,half-.17,y+1.16,depth+.04,.137,.28,.049,black)
    const indicator=new MeshBasicMaterial({color:off})
    box(group,half-.17,y+1.219,depth+.069,.062,.060,.017,indicator)
    return {leaves:leaves(group,depth+.021,y+.012),indicator}
  })

  box(cabin,0,.008,0,1.91,.11,2.07,black)
  box(cabin,0,2.388,0,1.92,.19,2.06,steel)
  box(cabin,0,2.281,0,1.69,.037,1.84,roof)
  for(const u of [-.86,.86]) {
    box(cabin,u,1.19,0,.025,2.25,2.01,glass)
    box(cabin,u,.989,0,.063,.046,1.87,brass)
    box(cabin,u,2.218,0,.068,.041,1.92,steel)
    box(cabin,u,.10,0,.053,.068,1.95,steel)
  }
  box(cabin,0,1.18,-1.00,1.72,2.20,.027,glass)
  box(cabin,0,.99,-.975,1.72,.049,.055,brass)
  for(const u of [-.68,.68]) box(cabin,u,2.25,0,.062,.031,1.54,light)
  box(cabin,.699,1.081,.981,.162,.39,.047,black)
  for(let i=0;i<4;i++) box(cabin,.699,1.207-.077*i,.952,.055,.049,.018,landingLed)
  const cabinDoors=leaves(cabin,.972,.030)

  const shift=(panels:Group[],door:number)=>{
    panels[0].position.x=-.318-.54*door
    panels[1].position.x=.318+.54*door
  }
  function update(altitude:number,door:number,stop?:LibraryLiftStop){
    cabin.position.y=altitude
    shift(cabinDoors,door)
    landingLed.color.copy(stop===undefined ? off : on)
    frames.forEach((frame,index)=>{
      shift(frame.leaves,index===stop ? door : 0)
      frame.indicator.color.copy(index===stop ? on : off)
    })
  }
  function disposeMaterials() {
    for(const material of [steel,brass,black,roof,glass,glassDoor,light,landingLed,...frames.map(frame=>frame.indicator)])
      material.dispose()
  }
  update(0,0,0)
  return {group,site,ground,dock:0 as LibraryLiftStop,update,disposeMaterials}
}
