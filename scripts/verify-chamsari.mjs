import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {readFileSync} from 'node:fs'

function routes50({floor50,point50,soupPoint,level50,soupLevel}){
  const first=[[10.11,-2.55],[10.11,6.926]]
  const second=[...first,[11.634,6.926],[11.634,.894]]
  return [
    [floor50(0),[[3.6,-2.34],[3.6,5.527],[3.6,2.953],[6.863,2.953]],point50,level50],
    [floor50(1),[...first,[6.78,6.926],[5.151,3.26]],point50,level50],
    [floor50(2),[...second,[6.78,.894],[5.151,3.26]],point50,level50],
    [floor50(3),[...second,[10.11,.894],[10.11,6.926],[6.78,6.926]],point50,level50],
    [25.25,[[9.52,-4.348],[9.52,12.017],[5.216,12.017],[5.216,6.343]],soupPoint,soupLevel],
  ]
}

function burgerPath({burgerPoint,burgerEntry,langPoint}){
  return [burgerPoint(burgerEntry,-3.591),burgerPoint(burgerEntry,1.615),langPoint(12.513,18.571)]
}

const kimchiPath=[[7.29,-2.314],[7.29,2.951],[4.756,2.951]]
const terracePath=[[0,-3.641],[0,1.412],[0,3.784],[-1.591,3.784]]

function routes81({floor81:floor,mid,florist,grill}){
  const routes=[
    [floor(0),[[-2.107,florist],[3.713,florist]]],
    [floor(0),[[grill,-2.918],[grill,5.186]]],
    [floor(-1),[[mid-.712,-2.91],[mid-.712,7.315],[12.871,7.315]]],
  ]
  const path=[[mid+.712,-2.91]]
  for(let n=1;n<=4;n++){
    const u=mid+(n%2?.712:-.712),d=n%2?7.315:.787
    path.push([u,d])
    routes.push([floor(n),[...path,[12.871,d]]])
    path.push([2*mid-u,d])
  }
  return routes
}

function routes83({floor83:floor,mid}){
  const routes=[[floor(0),[[-3.512,3.809],[4.922,3.809]]]]
  const path=[[mid,-2.314],[mid,.801],[mid+.606,.801]]
  for(let n=1;n<=5;n++){
    const u=mid+(n%2?.606:-.606),d=n%2?6.879:.801
    path.push([u,d])
    routes.push([floor(n),[...path,[2.948,d],[2.948,3.708]]])
    path.push([2*mid-u,d])
  }
  return routes
}

function routesButcher({butcherFloor:floor,mid}){
  const routes=[
    [floor(0),[[-1.43,-1.43],[2.24,2.24],[6.8,2.24]]],
    [floor(0),[[-3.176,12.835],[7.714,12.835]]],
    [floor(-1),[[mid-.843,-2.91],[mid-.843,7.315],[6.62,7.315]]],
  ]
  const path=[[mid+.843,-2.91]]
  for(let n=1;n<=4;n++){
    const u=mid+(n%2?.843:-.843),d=n%2?7.315:.787
    path.push([u,d])
    routes.push([floor(n),[...path,[6.62,d]]])
    path.push([2*mid-u,d])
  }
  return routes
}

const route85=[[5.04,-1.76],[5.04,1.51],[4.68,2.35],[4.68,9.92]]
const routes87=[[[5.941,-2.63],[5.941,4.887]],[[8.774,-2.77],[8.774,6.483],[12.2,6.483]]]
const kongRoute=[[3.468,-4.147],[3.468,7.452],[2.67,7.452]]
function routesSalmon({salmonFloor:floor}){
  return [
    [floor(0),[[3.792,-2.45],[3.792,5.83]]],
    [floor(0),[[9.617,-2.45],[9.617,5.83]]],
    [floor(-1),[[.76,-2.72],[.76,6.948],[3.817,6.948],[3.817,5.69]]],
    [floor(1),[[2.09,-2.72],[2.09,6.948],[3.817,6.948],[3.817,5.69]]],
    [floor(2),[[2.09,-2.72],[2.09,6.948],[.76,6.948],[.76,.71],[4.627,.71],[5,5]]],
  ]
}

function routes49({pub,grill,floor49,mid}){
  const stairs=[[mid,-2.89],[mid,1.812]]
  for(let n=0;n<7;n++){
    const x=mid+(n%2?-.764:.764)
    stairs.push([x,n%2?9.832:1.812],[x,n%2?1.812:9.832])
  }
  return [
    [pub,[[5.77,-3.26],[5.77,9.379],[2.566,9.379],[2.566,3.32]]],
    [grill,[[23.11,-2.88],[23.11,1.824],[24.593,1.824],[24.593,9.468]]],
    [grill,[[30.28,2.416],[26.294,2.416],[26.294,3.329],[21.61,3.329]]],
    [floor49(-1),[[mid,-2.89],[mid,1.812],[mid-.764,1.812],[mid-.764,9.832]]],
    [floor49(7),[...stairs,[mid,10.533]]],
  ]
}

function routesWoon({woonFloor}){
  const up=[[9.984,-3.11],[9.984,7.773]]
  const back=[...up,[8.571,7.773],[8.571,.84]]
  return [
    [woonFloor(0),[[-3.14,1.173],[.995,1.173],[.995,1.303],[5.018,1.303],[5.018,5.86],[3.29,5.612],[2.86,5.235],[2.86,2.33]]],
    [woonFloor(-1),[[8.571,-3.11],[8.571,7.233],[6.513,7.233],[6.513,2.268]]],
    [woonFloor(1),[...up,[6.89,7.773],[5.32,6.885],[4.217,5.977],[4.217,1.281]]],
    [woonFloor(2),[...back,[4.731,.84],[4.731,5.33]]],
    [woonFloor(3),[...back,[9.984,.84],[9.984,7.773],[6.89,7.773],[5.32,6.885],[4.217,5.977]]],
  ]
}

function routes39({floor39}){
  const second=[[2.147,-3.4],[2.147,7.668]]
  const third=[...second,[.797,7.668],[.797,.806]]
  const fourth=[...third,[2.147,.806],[2.147,7.668]]
  return [
    [floor39(0),[[10.34,-2.66],[5.89,1.79],[5.89,5.58]]],
    [floor39(0),[[13.85,5.02],[6.23,5.02],[6.23,2.17]]],
    [floor39(1),[...second,[2.652,7.668],[2.652,7.986],[6.22,7.986],[6.22,1.42]]],
    [floor39(2),[...third,[5.39,.806],[5.39,6.54]]],
    [floor39(3),[...fourth,[6.31,7.668],[6.31,1.66]]],
    [floor39(4),[...fourth,[.797,7.668],[.797,.806],[5.39,.806],[5.39,6.54]]],
  ]
}

function routesDoll({dollFloor}){
  const up=[[7.898,-3.29],[7.898,9.32]]
  return [
    [dollFloor(0),[[-2.47,-2.47],[3.3,3.3],[4.328,3.3],[4.328,7.92],[1.75,7.92],[1.75,3.69]]],
    [dollFloor(0),[[-3.49,10.719],[4.07,10.719]]],
    [dollFloor(1),[...up,[6.19,9.32],[6.19,11.63],[2.91,11.63],[2.91,2.37]]],
    [dollFloor(2),[...up,[6.526,9.32],[6.526,.947],[3.966,.947],[2.91,2.003],[2.91,11.68]]],
  ]
}

function routesOct({octFloor}){
  const up=[[4.49,-3.89],[4.49,8.65]]
  const back=[...up,[3.01,8.65],[3.01,.93]]
  return [
    [octFloor(0),[[-9,-4.25],[1.13,-4.25],[1.13,1],[1.49,1],[1.49,9]]],
    [octFloor(0),[[13.63,-2.79],[7.62,3.22],[7.62,8.88]]],
    [octFloor(-1),[[3.01,-4.36],[3.01,9.01],[8.04,9.01],[8.04,7.25]]],
    [octFloor(1),[...up,[8.04,8.65],[8.04,1.42]]],
    [octFloor(2),[...back,[6.7,.93],[6.7,6.49]]],
    [octFloor(3),[...back,[4.49,.93],[4.49,8.65],[6.7,8.65],[6.7,2.39]]],
  ]
}

function routesHot({hotFloor}){
  const up=[[8.24,-4.4],[8.24,9.19]]
  const back=[...up,[9.62,9.19],[9.62,.94]]
  return [
    [hotFloor(0),[[-18.61,-4.36],[3.42,-4.36],[3.42,7.54]]],
    [hotFloor(-1),[[9.62,-4.4],[9.62,9.19],[3.61,9.19],[3.61,1.99]]],
    [hotFloor(1),[...up,[3.62,9.19],[3.62,2.24]]],
    [hotFloor(2),[...back,[3.62,.94],[3.62,6.12]]],
    [hotFloor(3),[...back,[8.24,.94],[8.24,9.19],[3.62,9.19],[3.62,2.24]]],
  ]
}

function routesCurry({curryFloor}){
  const up=[[9.62,-3.84],[9.62,8.99]]
  const back=[...up,[8.21,8.99],[8.21,.96]]
  return [
    [curryFloor(0),[[30.99,-5.32],[4.11,-5.32],[4.11,7.93]]],
    [curryFloor(-1),[[8.21,-3.85],[8.21,9.02],[3.82,9.02],[3.82,3.16]]],
    [curryFloor(1),[...up,[3.82,8.99],[3.82,2.63]]],
    [curryFloor(2),[...back,[3.82,.96],[3.82,6.27]]],
    [curryFloor(3),[...back,[9.62,.96],[9.62,8.99],[3.82,8.99],[3.82,2.13]]],
  ]
}

const passages35=[[-.473,-2.55,9.34],[10.342,-2.576,9.426]]
function polarisRoutes({y,dining,studio,basement,up,down,door,landing}){
  const corridor=[[up,-2.529],[up,landing]]
  return [
    [y,[[door,-2.762],[door,1.525],[3.943,1.775],[3.943,7.662]]],
    [dining,[...corridor,[3.021,landing],[3.021,2.203]]],
    [studio,[...corridor,[down,landing],[down,.917],[2.863,.917],[2.863,4.738]]],
    [basement,[[down,-2.611],[down,landing],[3.154,landing],[3.154,1.424]]],
  ]
}
function soupRoutes({base,jeon,study,reading,w,flights,door,vape,frontFlight,head,tail}){
  const [a,b]=flights.map(f=>f.c)
  const climb=[[w+1.684,a],[w-tail,a]]
  return [[base,[[door,-1.611],[door,8.26]]],[base,[[vape,-1.477],[vape,7.735]]],
    [jeon,[[frontFlight.c,-1.75],[frontFlight.c,7.847],[4.067,7.847],[4.067,8.639],[8.842,8.639]]],
    [study,[...climb,[w-tail,9.966],[5.909,9.966],[5.909,1.212]]],
    [reading,[...climb,[w-tail,b],[w-head,b],[w-head,9.987],[15.76,9.987],[15.76,1.571]]]]
}
function moiritaRoutes({heights,head,tail,base,porch}){
  const visits=[[porch,[[-1.682,14.41],[2.749,14.41]]],[base,[[5.819,-1.793],[5.819,13.511]]],[base,[[15.284,-1.644],[15.284,8.661],[12.062,8.661],[12.062,14.064]]]]
  const climb=[[1.106,-1.77],[1.106,head]]
  for(let i=1;i<heights.length;i++){
    climb.push([.918,head],[.918,tail],[2.674,tail],[2.674,head])
    visits.push([heights[i],i===3?[...climb,[2.889,head]]:[...climb,[18.94,head]]])
  }
  return visits
}
function indiyaRoutes({flights,door,chicken,curry,gym,head,tail,levels}){
  const routes=[[chicken,[[door,-1.776],[door,11.946],[6.166,11.946]]]]
  const climb=[[flights[0].u,-1.856]]
  for(const [i,f] of flights.entries()){
    const d=i%2?head:tail
    climb.push([f.u,i%2?tail:head],[f.u,d])
    if(i===0)routes.push([curry,[...climb,[6.514,d],[6.514,1.366]]])
    else if(i===1)routes.push([gym,[...climb,[6.153,d],[6.153,7.289]]])
    else routes.push([levels[i+1],[...climb,[2.484,d]]])
  }
  return routes
}
function pubRoutes({up,back,door,beer,ice,dvd,landing,screens}){
  const rise=[[up,-2.228],[up,landing]]
  const halls=[...rise,[back,landing],[back,2.359],[6.043,2.359]]
  return [
    [beer,[[door,-2.394],[door,2.957],[6.019,2.957],[6.019,10.799]]],
    [ice,[...rise,[6.072,landing],[6.072,1.553]]],
    [dvd,[...halls,[6.043,12.107],[7.893,12.107]]],
    ...screens.slice(0,5).map(([a,b])=>[dvd,[...halls,[6.043,b],[a,b]]]),
  ]
}
function palosRoutes({y,upper,door,stairs,landing}){
  return [
    [y,[[door,-2.088],[door,2.324],[4.124,2.324],[4.124,10.759],[6.212,10.759]]],
    [upper,[[stairs,-2.573],[stairs,landing],[4.23,landing],[4.23,2.236]]],
  ]
}
function baguetteRoutes({y,dining,studio,basement,up,down,door,landing}){
  const corridor=[[up,-2.697],[up,landing]]
  return [
    [y,[[door,-2.639],[door,1.243],[1.31,1.415],[1.31,6.934],[3.434,6.934],[3.434,2.511]]],
    [dining,[...corridor,[2.423,landing],[2.423,1.156]]],
    [studio,[...corridor,[down,landing],[down,.917],[2.46,.917],[2.46,6.837]]],
    [basement,[[down,-2.641],[down,landing],[2.37,landing],[2.37,1.158]]],
  ]
}
function ttoryeotRoutes({y,dining,studio,basement,up,down,door,landing}){
  const corridor=[[up,-2.529],[up,landing]]
  return [
    [y,[[door,-2.762],[door,1.525],[3.468,1.775],[3.468,7.662]]],
    [dining,[...corridor,[3.021,landing],[3.021,2.203]]],
    [studio,[...corridor,[down,landing],[down,.917],[2.863,.917],[2.863,4.738]]],
    [basement,[[down,-2.611],[down,landing],[3.114,landing],[3.114,1.424]]],
  ]
}
function teaRoutes({y,upper,tea,gate,stairs}){
  return [
    [y,[[gate,-2.671],[gate,2.988]]],
    [y,[[tea,-2.742],[tea,6.241]]],
    [upper,[[tea,-2.742],[tea,1.911],[stairs,1.911],[stairs,8.817],[2.733,8.817],[2.733,.571]]],
  ]
}
function cherryRoutes({y,play,office,cafe,left,right,mid,entry,bevel}){
  const landing=[[mid,-2.126],[mid,.993]]
  const up=[...landing,[right,.993],[right,7.937],[left,7.937]]
  return [
    [y,[bevel(entry,-3.315),bevel(entry,2.573),[3.536,8.433]]],
    [play,[...landing,[left,.993],[left,7.937],[7.214,7.937],[7.214,4.175]]],
    [office,[...up,[3.488,7.937],[3.488,2.032]]],
    [cafe,[...up,[left,1.024],[6.784,1.024],[6.784,8.342]]],
  ]
}
const jipsinRoutes=[
  [[2.975,-5],[2.975,8.21]],
  [[2.975,-5],[2.975,3.023],[6.071,3.023],[6.071,7.28]],
]
function routes7({corner7,door}){
  const approach=[-3.574,1.362].map(n=>corner7(door,n))
  return [
    [...approach,[7.594,2.364],[4.032,2.364],[4.032,6.643]],
    [...approach,[8.611,3.176],[8.611,6.655]],
  ]
}
function routes8({base,upper,lower,up,down,officeDoor}){
  return [
    [base,[[5.702,-3.812],[5.702,-.999],[5.354,-.999],[5.354,3.07],[2.946,3.07]]],
    [base,[[-3.811,officeDoor],[2.068,officeDoor],[2.068,9.206]]],
    [upper,[[up,-3.855],[up,8.761],[6.039,8.761],[6.039,1.192]]],
    [lower,[[down,-3.824],[down,9.793],[3.059,9.793],[3.059,1.568]]]
  ]
}
function routes6({base,upper}){
  return [
    [base,[[6.274,-3.177],[6.274,2.989],[5.132,2.989],[5.132,7.087]]],
    [upper,[[1.254,-3.181],[1.254,7.538],[5.132,7.538],[5.132,1.062]]]
  ]
}
const pochaRoute=[[1.728,-2.59],[1.728,6.751],[6.397,6.751],[6.397,6.136],[9.151,6.136],[9.151,8.547]]
function routes23({base,upper,booths}){
  return [
    ...booths.map(u=>[base,[[-1.118,-1.118],[2.762,2.762],[2.762,5.151],[u,5.151],[u,7.287]]]),
    [base,[[7.325,-3.205],[7.325,2.898],[7.953,2.898],[7.953,5.942]]],
    [upper,[[10.314,-3.209],[10.314,7.31],[7.126,7.31],[7.126,5.849],[2.907,5.849],[2.907,1.411]]]
  ]
}
function routes25({level}){
  return [
    [level(0),[[.971,-3.027],[.971,2.037],[2.095,2.037],[2.095,6.986]]],
    [level(0),[[7.695,-3.026],[7.695,8.907]]],
    ...[3.26,6.765].map(u=>[level(1),[[10.981,-3.023],[10.981,7.553],[8.452,7.553],[8.452,6.659],[u,6.659],[u,.934]]]),
    ...[3.024,7.073].map(u=>[level(2),[[10.981,-3.023],[10.981,8.086],[12.305,8.086],[12.305,.987],[u,.987],[u,6.816]]])
  ]
}
function routes27({base,upper}){
  return [
    [upper,[[-.927,-2.963],[-.927,.663],[1.054,.663],[1.054,7.757],[4.926,7.757]]],
    [base,[[6.403,-2.873],[6.403,6.441],[3.102,6.441]]],
    [upper,[[1.055,-3.181],[1.055,7.883],[4.99,7.883],[4.99,1.04]]],
    [upper,[[1.055,-3.181],[1.055,7.636],[8.519,7.636]]]
  ]
}
function routes31({base,diner,attic,coin}){
  return [
    [base,[[3.92,-3.24],[3.92,4.8],[2.14,4.8]]],
    [diner,[[8.628,-3.24],[8.628,8.652],[3.114,8.652],[3.114,1.11]]],
    [attic,[[8.628,-3.24],[8.628,8.158],[7.126,8.158],[7.126,.946],[3.122,.946],[3.122,8.395]]],
    ...[1.11,3.35,5.59].map(d=>[coin,[[7.251,-3.24],[7.251,8.341],[5.398,8.341],[5.398,d],[3.345,d]]])
  ]
}
function routes35({base,mala,maker}){
  return [
    [base,[[3.469,-3.392],[3.469,5.136],[2.619,5.136]]],
    [mala,[[8.881,-3.374],[8.881,7.296],[2.565,7.296],[2.565,2.179],[4.963,2.179]]],
    ...[1.851,4.789].map(u=>[maker,[[7.634,-3.364],[7.634,7.314],[u,7.314],[u,1.181]]])
  ]
}
function routesFrank({burger,chicken,frog,songRooms}){
  return [
    [burger,[[3.875,-3.37],[3.875,6.06],[4.283,6.28]]],
    [chicken,[[7.192,-3.33],[7.192,7.716],[3.215,7.716],[3.215,.946]]],
    ...songRooms.map(u=>[frog,[[8.419,-3.42],[8.419,7.692],[u,7.692],[u,2.06]]])
  ]
}
function routesIsaac({base,upper,lower}){
  return [
    [base,[[6.995,-2.48],[6.995,4.32]]],
    [base,[[14.87,4.188],[10.06,4.188]]],
    [base,[[14.83,8.015],[10.086,8.015]]],
    [upper,[[3.846,-2.64],[3.846,6.94],[8.33,6.94],[8.33,3.287]]],
    [lower,[[1.867,-2.67],[1.867,7.47],[6.332,7.47],[6.332,3.286]]],
    [lower,[[14.682,10.596],[3.863,10.596],[3.863,3.286]]],
  ]
}
function routes45({ventiY,greekY,upper45,lower45}){
  return [
    [ventiY,[[1.272,-3.5],[1.272,3.91]]],
    [greekY,[[6.331,-3.5],[6.331,5.79]]],
    [upper45,[[14.53,-3.5],[14.53,8.21],[4.32,8.21]]],
    [lower45,[[13.02,-3.5],[13.02,10.08],[9.24,10.08],[9.24,3.453],[7.59,3.453]]],
    [lower45,[[-2.22,13.47],[8.06,13.47],[8.06,11.63],[3.31,11.63],[3.31,1.277],[1.59,1.277]]],
  ]
}

function routes47({duck47,salon47,drive47,gym47}){
  return [
    [duck47,[[3.68,-4.23],[3.68,8.05]]],
    [salon47,[[8.51,-2.65],[8.51,9.27],[3.68,9.27],[3.68,2.07]]],
    [drive47,[[10.17,-3.11],[10.17,8.49],[3.8,8.49],[3.8,6.97]]],
    [gym47,[[10.17,-3.11],[10.17,8.49],[8.51,8.49],[8.51,.898],[1.38,.898]]],
  ]
}

function routes51(){
  const all=[2.67,9.34,13.91].map(u=>[0,[[u,-3.09],[u,5.46]]])
  all.push([-1,[[17.02,-3.09],[17.02,7.53],[17.02,8.43],[10.31,8.43],[10.31,3.89]]])
  const path=[[-2.67,-2.54],[-2.67,.63],[-2.67,7.17]]
  for(let i=1;i<=5;i++){
    path.push([-3.52,7.17],[-3.52,12.02],[-1.19,12.02],[-1.19,7.17])
    all.push([i,[...path,[13.88,7.17]]])
  }
  return all
}

test('Chamsari corner – branch entrance, shelves, basement and return to street',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {cornerPoint:p,pub,seven,steps,rise,oldCorner}=await server.ssrLoadModule('/src/chamsari-corner-layout.ts')
  const {artPoint:a,artbox,oldArtbox}=await server.ssrLoadModule('/src/chamsari-artbox-layout.ts')
  const {bonPoint, opticalPoint, dining90, lens90}=await server.ssrLoadModule('/src/chamsari-90-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const motion=new StreetMotion(geo,streetLamps(geo))
  assert.ok(!geo.data.buildings.some(oldCorner))
  function walk(points,level){
    const [x,z]=points[0]
    let pose={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const [tx,tz] of [...points.slice(1),...points.slice(0,-1).reverse()]){
      const angle=Math.atan2(tx-pose.x,tz-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(tx-pose.x,tz-pose.z),0,'walk')
      assert.ok(!pose.blocked && Math.hypot(tx-pose.x,tz-pose.z)<.03,JSON.stringify({tx,tz,pose}))
      if(tx===points.at(-1)[0] && tz===points.at(-1)[1])assert.ok(Math.abs(pose.y-level)<.04,String(pose.y))
    }
  }
  assert.ok(!geo.data.buildings.some(oldArtbox))
  const {infillLots,oldInfill}=await server.ssrLoadModule('/src/chamsari-infill-layout.ts')
  assert.ok(!geo.data.buildings.some(oldInfill))
  // The staggered back wall of No. 9 extends east beyond its shop window.
  const ninth=geo.data.buildings.find(b=>b[4]==='고려대로26길 9')
  const neighbor=infillLots.find(l=>l.name.endsWith('26길 지선 북면'))
  assert.ok(neighbor.frame.x>Math.max(...ninth[5][0].filter((_,i)=>i%2===0))+.3)
  for(const {name,door,point,base,frame,shop} of infillLots){
    assert.equal(geo.data.buildings.filter(b=>b[4]===name).length,1,name)
    const solid=door>frame.width/2?.52:frame.width-.52
    assert.ok(geo.hitsBuilding(...point(solid,.05),base,.24,1.8),name)
    if(!shop)continue
    walk([point(door,-1.6),point(door,2.7)],base)
    assert.ok(geo.hitsBuilding(...point(door,shop.plan.depth),base,.24,1.8),name)
  }
  const {fivePoint:q,diningLevel,bays,printShop}=await server.ssrLoadModule('/src/chamsari-five-layout.ts')
  const {centerPoint:c,center}=await server.ssrLoadModule('/src/chamsari-center-layout.ts')
  const {coffeePoint:f,espressoPoint:e,espresso,kimchi,kimchiPoint,kimchiFixtures,redCups,solid,salonY,oldCoffee}=await server.ssrLoadModule('/src/chamsari-coffee-layout.ts')
  assert.ok(!geo.data.buildings.some(oldCoffee))
  walk([e(2.19,-3),e(2.19,2.52)],espresso.base)
  walk(kimchiPath.map(([u,d])=>kimchiPoint(u,d)),kimchi.base)
  for(const {u,d} of kimchiFixtures)assert.ok(geo.hitsBuilding(...kimchiPoint(u,d),kimchi.base,.22,1.8))
  walk([f(-2,9.87),f(3.48,9.87)],kimchi.base)
  walk([f(10.71,-3),f(10.71,4.08)],redCups.base)
  walk([f(16.7,-3),f(16.7,2.89)],solid.base)
  walk([f(18.85,-3),f(18.85,4.21)],solid.base-.17)
  walk([f(22.7,-3),f(22.7,7.72),f(15.6,7.72),f(15.6,2.86)],salonY)
  assert.ok(geo.hitsBuilding(...f(14.55,4.4),salonY,.25,1.8))
  assert.ok(geo.hitsBuilding(...f(20.45,.47),solid.base-.17,.25,1.8))
  const {samsungPoint:s,chickenY,pubY,singerY}=await server.ssrLoadModule('/src/chamsari-samsung-layout.ts')
  walk([s(11.28,-3),s(11.28,2.76),s(16.6,2.76)],chickenY)
  walk([s(11.28,-3),s(11.28,10.08),s(6.2,10.08)],pubY)
  walk([s(8.92,-3),s(8.92,8.04),s(13.48,8.04),s(13.48,12.48),s(23.3,12.48)],geo.meshHeight(...s(23.3,12.48)))
  walk([s(23.3,12.48),s(13.48,12.48),s(13.48,8.04),s(8.92,8.04)],singerY)
  assert.ok(geo.hitsBuilding(...s(4.37,1.59),pubY,.23,1.8))
  assert.ok(geo.hitsBuilding(...s(16.35,4.83),chickenY,.23,1.8))
  const {langPoint:l,langDoor,langBays,langBase,langSecond,langThird}=await server.ssrLoadModule('/src/chamsari-lang-layout.ts')
  const burger=await server.ssrLoadModule('/src/chamsari-lang-layout.ts')
  walk(burgerPath(burger),langBase)
  for(const [x,z] of burger.burgerCones)assert.ok(geo.hitsBuilding(x,z,langBase,.22,1.8))
  for(const [a,b,n,f] of burger.burgerFurniture)assert.ok(geo.hitsBuilding(...l((a+b)/2,(n+f)/2),langBase,.22,1.8))
  for(const b of langBays)walk([l(b.door,-3),l(b.door,2.16)],langBase)
  walk([l(21.83,13.55),l(12.91,13.55)],langBase)
  const first=[langDoor(2.28,-3),langDoor(2.28,.89),l(16.14,4.48),l(7.19,4.48)]
  walk([...first,l(7.19,7.96)],langSecond)
  walk([...first,l(7.19,6.42),l(16.06,6.42),l(16.06,7.91)],langThird)
  assert.ok(geo.hitsBuilding(...l(11.62,9.29),langThird,.21,1.8))
  assert.ok(geo.hitsBuilding(...l(15.31,11.14),langBase,.21,1.8))
  const polaris=await server.ssrLoadModule('/src/chamsari-polaris-layout.ts')
  const soup24=await server.ssrLoadModule('/src/chamsari-insaeng-layout.ts')
  const moirita=await server.ssrLoadModule('/src/chamsari-moirita-layout.ts')
  const indiya=await server.ssrLoadModule('/src/chamsari-indiya-layout.ts')
  const beer14=await server.ssrLoadModule('/src/chamsari-yeokjeon-layout.ts')
  const pals=await server.ssrLoadModule('/src/chamsari-palos-layout.ts')
  const baguette=await server.ssrLoadModule('/src/chamsari-baguette-layout.ts')
  const ttoryeot=await server.ssrLoadModule('/src/chamsari-ttoryeot-layout.ts')
  const tea17=await server.ssrLoadModule('/src/chamsari-tea-layout.ts')
  const cherry=await server.ssrLoadModule('/src/chamsari-cherry-layout.ts')
  const jipsin=await server.ssrLoadModule('/src/chamsari-jipsin-layout.ts')
  const town7=await server.ssrLoadModule('/src/chamsari-town-layout.ts')
  const hub8=await server.ssrLoadModule('/src/chamsari-hub-layout.ts')
  const squid6=await server.ssrLoadModule('/src/chamsari-squid-layout.ts')
  const pub23=await server.ssrLoadModule('/src/chamsari-pocha-layout.ts')
  const photo23=await server.ssrLoadModule('/src/chamsari-photolab-layout.ts')
  const prep25=await server.ssrLoadModule('/src/chamsari-preppers-layout.ts')
  const pub27=await server.ssrLoadModule('/src/chamsari-mattacco-layout.ts')
  const baskin=await server.ssrLoadModule('/src/chamsari-baskin-layout.ts')
  const ediya=await server.ssrLoadModule('/src/chamsari-ediya-layout.ts')
  const frank=await server.ssrLoadModule('/src/chamsari-frank-layout.ts')
  const isaac=await server.ssrLoadModule('/src/chamsari-isaac-layout.ts')
  const row45=await server.ssrLoadModule('/src/chamsari-45-layout.ts')
  const {gateRowBuildings}=await server.ssrLoadModule('/src/ku-gate-row-layout.ts')
  assert.ok(gateRowBuildings.every(b=>b[4]),'Unnamed gate rows suppress unrelated building meshes')
  const gate25=prep25.point25(-2.272,-.145)
  walk([prep25.point25(-2.272,-3.057),gate25],geo.meshHeight(...gate25))
  assert.ok(!geo.data.buildings.some(polaris.old15))
  assert.equal(geo.data.buildings.filter(b=>b[4]===polaris.shop15.name).length,1)
  for(const [h,route] of polarisRoutes(polaris))walk(route.map(([u,d])=>polaris.point15(u,d)),h)
  for(const [h,items] of [[polaris.y,[...polaris.cases,...polaris.street,[polaris.door-.569,.657]]],
    [polaris.basement,polaris.dance],[polaris.dining,[...polaris.tables,...polaris.counter]],[polaris.studio,polaris.photo]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...polaris.point15(u,d),h,.22,1.8),'정암빌딩 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(ttoryeot.old11))
  assert.equal(geo.data.buildings.filter(b=>b[4]===ttoryeot.shop11.name).length,1)
  for(const [h,route] of ttoryeotRoutes(ttoryeot))walk(route.map(([u,d])=>ttoryeot.point11(u,d)),h)
  for(const [h,items] of [[ttoryeot.y,[...ttoryeot.cases,...ttoryeot.street,[ttoryeot.door-.569,.657]]],
    [ttoryeot.basement,ttoryeot.dance],[ttoryeot.dining,[...ttoryeot.tables,...ttoryeot.counter]],[ttoryeot.studio,ttoryeot.photo]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...ttoryeot.point11(u,d),h,.22,1.8),'개운사입구 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(soup24.old24))
  assert.equal(geo.data.buildings.filter(b=>b[4]===soup24.shop24.name).length,1)
  for(const [h,route] of soupRoutes(soup24))walk(route.map(([u,d])=>soup24.point24(u,d)),h)
  for(const [h,items] of [[soup24.base,[...soup24.soupTables,...soup24.stalls,...soup24.outside,soup24.counter]],
    [soup24.jeon,soup24.tavern],[soup24.study,soup24.desks],[soup24.reading,soup24.desks]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...soup24.point24(u,d),h,.22,1.8),'인생설렁탕 '+[h,u,d])
  assert.equal(geo.data.buildings.filter(b=>b[4]===moirita.shop20.name).length,1)
  for(const [h,route] of moiritaRoutes(moirita))walk(route.map(([u,d])=>moirita.point20(u,d)),h)
  for(const [h,items] of [[moirita.base,[...moirita.sandwich,...moirita.seating,...moirita.cafe,...moirita.bread,...moirita.court]],
    [moirita.pasta,[...moirita.dining,moirita.service]],[moirita.office,moirita.desks]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...moirita.point20(u,d),h,.22,1.8),'모이리타 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(indiya.oldIndiya))
  assert.equal(geo.data.buildings.filter(b=>b[4]===indiya.indiyaShop.name).length,1)
  for(const [h,route] of indiyaRoutes(indiya))walk(route.map(([u,d])=>indiya.indiyaPoint(u,d)),h)
  for(const [h,items] of [[indiya.chicken,[...indiya.tables,...indiya.service]],[indiya.curry,[...indiya.dining,...indiya.service]],
    [indiya.patio,[...indiya.racks,...indiya.street]],[indiya.gym,indiya.fitness]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...indiya.indiyaPoint(u,d),h,.22,1.8),'인디야 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(beer14.oldPub))
  assert.equal(geo.data.buildings.filter(b=>b[4]===beer14.yeokjeon.name).length,1)
  for(const [h,route] of pubRoutes(beer14))walk(route.map(([u,d])=>beer14.pubPoint(u,d)),h)
  for(const [h,items] of [[beer14.beer,[...beer14.booths,...beer14.service,...beer14.street,[7.469,2.019]]],[beer14.ice,[...beer14.cafe,...beer14.service]],
    [beer14.dvd,beer14.screens.map(([a,b])=>[a,b+1.228])]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...beer14.pubPoint(u,d),h,.22,1.8),'역전할머니맥주 '+[h,u,d])
  assert.equal(geo.data.buildings.filter(b=>b[4]===pals.palos.name).length,1)
  for(const [h,route] of palosRoutes(pals))walk(route.map(([u,d])=>pals.palosPoint(u,d)),h)
  for(const [h,items] of [[pals.y,[...pals.seating,...pals.street]],[pals.upper,[...pals.chairs,...pals.reception]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...pals.palosPoint(u,d),h,.22,1.8),'팔로스 '+[h,u,d])
  const drive=pals.palosPoint(-3.379,14.481)
  walk([pals.palosPoint(-2.087,-2.111),pals.palosPoint(-2.087,7.593),pals.palosPoint(-3.379,9.042),drive],geo.meshHeight(...drive))
  assert.ok(!geo.data.buildings.some(baguette.old9))
  assert.equal(geo.data.buildings.filter(b=>b[4]===baguette.shop9.name).length,1)
  const [treeX,treeZ]=baguette.point9(...baguette.pit9)
  assert.equal(geo.data.points.filter(([kind,x,z])=>kind===4&&x===treeX&&z===treeZ).length,1)
  const bakeryAlley=[[-6.427,-4.55],[-6.427,4.587],[-6.427,6.372],[-6.427,11.082]].map(([u,d])=>baguette.point9(u,d))
  walk(bakeryAlley,geo.meshHeight(...bakeryAlley.at(-1)))
  for(const [h,route] of baguetteRoutes(baguette))walk(route.map(([u,d])=>baguette.point9(u,d)),h)
  for(const [h,items] of [[baguette.y,[...baguette.cases,...baguette.street,[baguette.door-.569,.657]]],
    [baguette.basement,baguette.dance],[baguette.dining,[...baguette.tables,...baguette.counter]],[baguette.studio,baguette.photo]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...baguette.point9(u,d),h,.22,1.8),'JS 꼬마빌딩 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(tea17.old17))
  assert.equal(geo.data.buildings.filter(b=>b[4]===tea17.shop17.name).length,1)
  for(const [h,route] of teaRoutes(tea17))walk(route.map(([u,d])=>tea17.point17(u,d)),h)
  for(const [h,items] of [[tea17.y,[...tea17.counters,...tea17.street,...tea17.kiosks,[tea17.split,1.542],[tea17.tea-.554,.921],[tea17.gate-.554,.921]]],[tea17.upper,tea17.tables]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...tea17.point17(u,d),h,.22,1.8),'고려대로24길 17 '+[h,u,d])
  assert.equal(geo.data.buildings.filter(b=>b[4]===cherry.shop1.name).length,1)
  for(const [h,route] of cherryRoutes(cherry))walk(route.map(([a,b])=>cherry.point1(a,b)),h)
  for(const [h,items] of [[cherry.y,[...cherry.street,...cherry.tables]],[cherry.play,cherry.lounge],[cherry.office,cherry.desks],[cherry.cafe,cherry.seats]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...cherry.point1(u,d),h,.22,1.8),'체리온 '+[h,u,d])
  assert.ok(!geo.data.buildings.some(jipsin.old5))
  assert.equal(geo.data.buildings.filter(b=>b[4]===jipsin.shop5.name).length,1)
  for(const route of jipsinRoutes)walk(route.map(([a,b])=>jipsin.point5(a,b)),jipsin.y)
  for(const [u,d] of [...jipsin.street,...jipsin.tables,[jipsin.door+.575,.875],[.3,.061],[5.344,9.227]])
    assert.ok(geo.hitsBuilding(...jipsin.point5(u,d),jipsin.y,.22,1.8),'짚신 '+[u,d])
  assert.ok(!geo.data.buildings.some(town7.old7))
  assert.equal(geo.data.buildings.filter(b=>b[4]===town7.shop7.name).length,1)
  for(const route of routes7(town7))walk(route.map(([a,b])=>town7.point7(a,b)),town7.base)
  const racks7=town7.racks.map(([a,b,d,f])=>[(a+b)/2,(d+f)/2])
  const cold7=town7.fridges.map(([a,d])=>town7.corner7(a,d))
  for(const [u,d] of [...town7.street,...racks7,...cold7,town7.till,[1.331,.166],[7.313,.051]])
    assert.ok(geo.hitsBuilding(...town7.point7(u,d),town7.base,.22,1.8),'GS25 고대타운점 '+[u,d])
  assert.ok(!geo.data.buildings.some(hub8.old8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===hub8.shop8.name).length,1)
  for(const [y,route] of routes8(hub8))walk(route.map(([u,d])=>hub8.point8(u,d)),y)
  for(const [y,items] of [[hub8.base,[...hub8.fixtures8,...hub8.meat,...hub8.grillPrep,...hub8.desks,[.081,4.376],[3.91,7.257]]],
    [hub8.upper,[...hub8.beer,...hub8.fridges]],[hub8.lower,[...hub8.bar,...hub8.lounge]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...hub8.point8(u,d),y,.22,1.8),'고려대로24가길 8 '+[u,d,y])
  assert.ok(!geo.data.buildings.some(squid6.old6))
  assert.equal(geo.data.buildings.filter(b=>b[4]===squid6.shop6.name).length,1)
  for(const [y,route] of routes6(squid6))walk(route.map(([u,d])=>squid6.point6(u,d)),y)
  for(const [y,items] of [[squid6.base,[...squid6.outside,...squid6.squidSeats,...squid6.prep,[4,.073],[7.79,2.94]]],
    [squid6.upper,[...squid6.noodleSeats,...squid6.till,[5.24,.075]]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...squid6.point6(u,d),y,.22,1.8),'고려대로24가길 6 '+[u,d,y])
  walk(pochaRoute.map(([u,d])=>pub23.pochaPoint(u,d)),pub23.lower)
  for(const [u,d] of [...pub23.seats,pub23.kitchen])assert.ok(geo.hitsBuilding(...pub23.pochaPoint(u,d),pub23.lower,.22,1.8))
  for(const [u,d] of [pub23.air,[-1.174,2.219],[.408,.201],[2.289,2.01]])assert.ok(geo.hitsBuilding(...pub23.pochaPoint(u,d),photo23.base,.22,1.8))
  assert.ok(!geo.data.buildings.some(photo23.old23))
  assert.equal(geo.data.buildings.filter(b=>b[4]===photo23.shop23.name).length,1)
  for(const [y,route] of routes23(photo23))walk(route.map(([u,d])=>photo23.point23(u,d)),y)
  for(const [y,items] of [[photo23.base,[...photo23.street23,...photo23.props,...photo23.bar,...photo23.rice,[3.72,6.36],[4,.09],[.121,5.527]]],
    [photo23.upper,[...photo23.tables,...photo23.counter,[1.204,1.213]]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...photo23.point23(u,d),y,.22,1.8),'고려대로24길 23 '+[u,d,y])
  const [tx25,tz25]=prep25.point25(...prep25.pit25)
  assert.equal(geo.data.points.filter(([kind,x,z])=>kind===4&&x===tx25&&z===tz25).length,1)
  assert.ok(!geo.data.buildings.some(prep25.old25))
  assert.equal(geo.data.buildings.filter(b=>b[4]===prep25.shop25.name).length,1)
  for(const [y,route] of routes25(prep25))walk(route.map(([u,d])=>prep25.point25(u,d)),y)
  for(const [n,items] of [[0,[...prep25.salad,...prep25.machines.map(m=>[m.u,m.d]),...prep25.fixtures25,[4,.09],[6,.09]]],
    [1,[...prep25.nabeTables,...prep25.bar]],[2,[...prep25.styling,...prep25.desk]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...prep25.point25(u,d),prep25.level(n),.22,1.8),'고려대로24길 25 '+[u,d,n])
  const [tx27,tz27]=pub27.point27(...pub27.pit27)
  assert.equal(geo.data.points.filter(([kind,x,z])=>kind===4&&x===tx27&&z===tz27).length,1)
  assert.ok(!geo.data.buildings.some(pub27.old27))
  assert.equal(geo.data.buildings.filter(b=>b[4]===pub27.shop27.name).length,1)
  for(const [y,route] of routes27(pub27))walk(route.map(([u,d])=>pub27.point27(u,d)),y)
  for(const [y,items] of [[pub27.base,[...pub27.kitchen,...pub27.pubTables,...pub27.fixtures27,...pub27.porch27,[3.89,.08]]],
    [pub27.upper,[...pub27.curryTables,...pub27.buffet,[5.07,.09]]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...pub27.point27(u,d),y,.22,1.8),'고려대로24길 27 '+[u,d,y])
  const north31=baskin.point31(-3.127,8.753)
  walk([baskin.point31(-3.127,-2.76),north31],geo.meshHeight(...north31))
  assert.ok(geo.hitsBuilding(baskin.suv31.x,baskin.suv31.z,baskin.base,.22,1.8))
  for(const [u,d] of baskin.utilities31)assert.ok(geo.hitsBuilding(...baskin.point31(u,d),baskin.base,.22,1.8))
  assert.ok(!geo.data.buildings.some(baskin.old31))
  assert.equal(geo.data.buildings.filter(b=>b[4]===baskin.shop31.name).length,1)
  for(const [y,route] of routes31(baskin))walk(route.map(([u,d])=>baskin.point31(u,d)),y)
  for(const [y,items] of [[baskin.base,[...baskin.freezer,baskin.board,[1,.05]]],[baskin.diner,baskin.tables],
    [baskin.attic,baskin.lounge],[baskin.coin,[[2,1],[2,4]]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...baskin.point31(u,d),y,.22,1.8),'고려대로24길 31 '+[u,d,y])
  assert.ok(!geo.data.buildings.some(ediya.old35))
  assert.equal(geo.data.buildings.filter(b=>b[4]===ediya.shop35.name).length,1)
  for(const [y,route] of routes35(ediya))walk(route.map(([u,d])=>ediya.point35(u,d)),y)
  for(const [y,items] of [[ediya.base,[...ediya.fixtures35,...ediya.counters,...ediya.coffeeTables,[1,.07],[8.255,1.22]]],
    [ediya.mala,[...ediya.pots,...ediya.foodBar,[3,.03]]],[ediya.maker,[...ediya.workbenches,...ediya.printers]]])
    for(const [u,d] of items)assert.ok(geo.hitsBuilding(...ediya.point35(u,d),y,.22,1.8),'고려대로24길 35 '+[u,d,y])
  for(const [u,a,b] of passages35){
    const finish=ediya.point35(u,b)
    walk([ediya.point35(u,a),finish],geo.meshHeight(...finish))
  }
  assert.ok(geo.hitsBuilding(ediya.parked35.x,ediya.parked35.z,ediya.base,.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===frank.shop37.name).length,1)
  for(const [y,route] of routesFrank(frank))walk(route.map(([u,d])=>frank.point37(u,d)),y)
  for(const [u,d] of [...frank.fixtures37,...frank.bar37,...frank.burgerSeats,[1,.06],[7.81,1.37],[9.66,.21]])
    assert.ok(geo.hitsBuilding(...frank.point37(u,d),frank.burger,.22,1.8),'고려대로24길 37 '+[u,d])
  for(const [u,d] of frank.chickenSeats)assert.ok(geo.hitsBuilding(...frank.point37(u,d),frank.chicken,.22,1.8))
  assert.ok(geo.hitsBuilding(...frank.pole37,frank.burger,.22,1.8))
  assert.ok(geo.hitsBuilding(frank.car37.x,frank.car37.z,frank.burger,.22,1.8))
  assert.ok(!geo.data.buildings.some(isaac.oldIsaac))
  assert.equal(geo.data.buildings.filter(b=>b[4]===isaac.isaacShop.name).length,1)
  for(const [y,route] of routesIsaac(isaac))walk(route.map(([u,d])=>isaac.isaacPoint(u,d)),y)
  for(const [u,d] of [...isaac.outsideItems,...isaac.counterItems,[10.48,1.29],[5.85,.1],[11.81,5.1]])
    assert.ok(geo.hitsBuilding(...isaac.isaacPoint(u,d),isaac.base,.22,1.8),'고려대로24길 39 '+[u,d])
  for(const [u,d] of isaac.tables)assert.ok(geo.hitsBuilding(...isaac.isaacPoint(u,d),isaac.upper,.22,1.8))
  assert.ok(!geo.data.buildings.some(row45.old45))
  for(const [y,route] of routes45(row45))walk(route.map(([u,d])=>row45.point45(u,d)),y)
  assert.equal(row45.booths45.length,18)
  for(const {u,d,face} of row45.booths45){
    const aisle=u<6?3.31:9.24
    const x=d+1.088
    const [a,b]=row45.point45(aisle,x)
    const into=motion.move({x:a,z:b,y:row45.lower45,angle:face>0?Math.PI:0},1.82,0,'walk')
    assert.ok(!into.blocked,JSON.stringify({u,d,into}))
    assert.ok(geo.hitsBuilding(...row45.point45(u+(face>0?.31:1.98),x),row45.lower45,.23,1.8))
  }
  assert.ok(geo.hitsBuilding(...row45.point45(10,.07),row45.ricoY,.22,1.8))
  const building50=await server.ssrLoadModule('/src/chamsari-50-layout.ts')
  const terrace=await server.ssrLoadModule('/src/chamsari-terrace-layout.ts')
  const building81=await server.ssrLoadModule('/src/chamsari-81-layout.ts')
  assert.equal(geo.data.buildings.filter(b=>b[4]===terrace.terraceShop.name).length,1)
  const {truck86,point86,mast86,yard86}=await server.ssrLoadModule('/src/chamsari-86-layout.ts')
  assert.equal(geo.data.buildings.filter(b=>b[4]===yard86[4]).length,1)
  assert.ok(geo.hitsBuilding(truck86.x,truck86.z,25.13,.22,1.8))
  for(const u of mast86)assert.ok(geo.hitsBuilding(...point86(u,-.331),25.1,.22,1.8))
  for(const u of [1.05,4.74,7.07,11.176])assert.ok(geo.hitsBuilding(...point86(u,.18),25.1,.22,1.8))
  walk([point86(-.51,-3.394),point86(11.428,-3.394)],geo.meshHeight(...point86(11.428,-3.394)))
  const northWall=geo.data.buildings.find(b=>b[4]===kimchi.name)[5][0]
  const xs=ring=>ring.filter((_,i)=>i%2===0)
  assert.ok(Math.max(...xs(northWall))<Math.min(...xs(terrace.terraceBlock[5][0])))
  walk(terracePath.map(([u,d])=>terrace.terracePoint(u,d)),terrace.floor)
  for(const [a,b] of [...terrace.tables,...terrace.boards]){
    const [x,z]=terrace.terracePoint(a,b)
    assert.ok(geo.hitsBuilding(x,z,terrace.floor,.22,1.8))
  }
  assert.equal(geo.data.buildings.filter(b=>b[4]===building81.shop81.name).length,1)
  for(const [y,route] of routes81(building81))walk(route.map(([u,d])=>building81.point81(u,d)),y)
  const building83=await server.ssrLoadModule('/src/chamsari-83-layout.ts')
  const butcher=await server.ssrLoadModule('/src/chamsari-butcher-layout.ts')
  const skewers=await server.ssrLoadModule('/src/chamsari-85-layout.ts')
  const jade=await server.ssrLoadModule('/src/chamsari-87-layout.ts')
  const kong=await server.ssrLoadModule('/src/chamsari-kong-layout.ts')
  const salmon=await server.ssrLoadModule('/src/chamsari-26-55-layout.ts')
  const building49=await server.ssrLoadModule('/src/chamsari-49-layout.ts')
  const woon=await server.ssrLoadModule('/src/chamsari-woon-layout.ts')
  const row39=await server.ssrLoadModule('/src/chamsari-39-layout.ts')
  const doll=await server.ssrLoadModule('/src/chamsari-doll-layout.ts')
  const oct=await server.ssrLoadModule('/src/chamsari-octopus-layout.ts')
  const hot=await server.ssrLoadModule('/src/chamsari-hoyeon-layout.ts')
  const curry=await server.ssrLoadModule('/src/chamsari-curry-layout.ts')
  const row47=await server.ssrLoadModule('/src/chamsari-47-layout.ts')
  // The front-left seat and treatment bed must clear the chamfered wall.
  for(const {u,d} of doll.sushi)assert.ok(u+d-.917-.946>3.1)
  for(const {u,d} of doll.beds)assert.ok(u+d-.795-1.225>3.1)
  assert.ok(!geo.data.buildings.some(building50.old50))
  for(const b of building50.blocks50)assert.equal(geo.data.buildings.filter(item=>item[4]===b[4]).length,1)
  for(const [y,route,point] of routes50(building50))walk(route.map(([u,d])=>point(u,d)),y)
  for(const {x,z} of building50.yardCars)assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  for(const [u,d] of [...building50.apron50,...building50.grill50,[1.16,.08]])
    assert.ok(geo.hitsBuilding(...building50.point50(u,d),building50.floor50(0),.22,1.8))
  for(const [u,d] of [...building50.yardBoards,...building50.soupTables,[2.074,.08]])
    assert.ok(geo.hitsBuilding(...building50.soupPoint(u,d),25.25,.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===building83.shop83.name).length,1)
  for(const [y,route] of routes83(building83))walk(route.map(([u,d])=>building83.point83(u,d)),y)
  assert.ok(geo.hitsBuilding(building83.curb83.x,building83.curb83.z,25.1,.22,1.8))
  for(const {x,z} of building83.garageCars){
    assert.ok(geo.hitsBuilding(x,z,building83.floor83(0),.22,1.8))
    assert.ok(!geo.hitsBuilding(x,z,building83.floor83(2),.22,1.8))
  }
  assert.equal(geo.data.buildings.filter(b=>b[4]===butcher.butcherShop.name).length,1)
  for(const [y,route] of routesButcher(butcher))walk(route.map(([u,d])=>butcher.butcherPoint(u,d)),y)
  for(const [u,d] of [...butcher.fixtures,...butcher.dining,[4,.08],[.08,5]])
    assert.ok(geo.hitsBuilding(...butcher.butcherPoint(u,d),butcher.butcherFloor(0),.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===jade.shop87.name).length,1)
  assert.equal(geo.data.buildings.filter(b=>b[4]===skewers.shop85.name).length,1)
  walk(route85.map(([u,d])=>skewers.point85(u,d)),skewers.base)
  for(const [u,d] of [[3,.1],[5.55,.8],[3,4.31],[6.24,3],[7,-.46],[2,-2.95]])
    assert.ok(geo.hitsBuilding(...skewers.point85(u,d),skewers.base,.22,1.8),'안암로 85 '+[u,d])
  for(const route of routes87)walk(route.map(([u,d])=>jade.point87(u,d)),jade.base)
  for(const [u,d] of [[1,.07],[4.22,.07],[10.585,.3],[15.87,.07],[4,3.5],[13.94,3.5]])
    assert.ok(geo.hitsBuilding(...jade.point87(u,d),jade.base,.22,1.8),'안암로 87 '+[u,d])
  for(const {x,z} of [jade.sedan87,jade.side87])assert.ok(geo.hitsBuilding(x,z,jade.base,.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===kong.kongShop.name).length,1)
  walk(kongRoute.map(([u,d])=>kong.kongPoint(u,d)),kong.y)
  for(const [u,d] of [...kong.props,...kong.tables,[8,.08],[2,.08]])
    assert.ok(geo.hitsBuilding(...kong.kongPoint(u,d),kong.y,.22,1.8),'고품콩 '+[u,d])
  assert.ok(!geo.data.buildings.some(salmon.oldSalmon))
  assert.equal(geo.data.buildings.filter(b=>b[4]===salmon.salmonShop.name).length,1)
  for(const [y,route] of routesSalmon(salmon))walk(route.map(([u,d])=>salmon.salmonPoint(u,d)),y)
  for(const [u,d] of [...salmon.streetFixtures,...salmon.tables[1],[5,.08],[7,.08]])
    assert.ok(geo.hitsBuilding(...salmon.salmonPoint(u,d),salmon.salmonFloor(0),.22,1.8))
  assert.ok(!geo.data.buildings.some(building49.old49))
  assert.equal(geo.data.buildings.filter(b=>b[4]===building49.shop49.name).length,1)
  for(const [u,d,du,dd] of [[0,-2.02,27.6,0],[-2,0,0,14.48],[29,0,0,14.48],[0,15.46,27.6,0]]){
    for(let i=0;i<=160;i++){
      const [x,z]=building49.point49(u+du*i/160,d+dd*i/160)
      assert.equal(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8),false,'고려대로26길 49 perimeter '+[x,z])
    }
  }
  for(const [y,route] of routes49(building49))walk(route.map(([u,d])=>building49.point49(u,d)),y)
  for(const [u,d] of [...building49.fixtures49,...building49.tables49,[2.16,.08],[20,.08]])
    assert.ok(geo.hitsBuilding(...building49.point49(u,d),u<11.6?building49.pub:building49.grill,.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===woon.woonShop.name).length,1)
  for(const [y,route] of routesWoon(woon))walk(route.map(([u,d])=>woon.woonPoint(u,d)),y)
  for(const [u,d] of [...woon.streetWoon,[1.9,2.77],[4.71,.09]])
    assert.ok(geo.hitsBuilding(...woon.woonPoint(u,d),woon.woonFloor(0),.22,1.8))
  assert.equal(geo.data.buildings.filter(b=>b[4]===row39.shop39.name).length,1)
  for(const [y,route] of routes39(row39))walk(route.map(([u,d])=>row39.point39(u,d)),y)
  for(const [u,d] of [...row39.signs39,...row39.tables39,[4,.03],[9.5,6.34]])
    assert.ok(geo.hitsBuilding(...row39.point39(u,d),row39.floor39(0),.22,1.8))
  assert.ok(!geo.data.buildings.some(doll.oldDoll))
  for(const [y,route] of routesDoll(doll))walk(route.map(([u,d])=>doll.dollPoint(u,d)),y)
  for(const [u,d] of [...doll.posts,...doll.cabinets.map(p=>[p.u,p.d]),[.03,4.07],[4.91,.02]])
    assert.ok(geo.hitsBuilding(...doll.dollPoint(u,d),doll.dollFloor(0),.22,1.8))
  assert.ok(!geo.data.buildings.some(oct.oldOct))
  for(const [y,route] of routesOct(oct))walk(route.map(([u,d])=>oct.octPoint(u,d)),y)
  for(const [u,d] of [...oct.exterior,[.43,3.82],[7.51,.02],[10.38,2]])
    assert.ok(geo.hitsBuilding(...oct.octPoint(u,d),oct.octFloor(0),.22,1.8))
  assert.ok(!geo.data.buildings.some(hot.oldHot))
  for(const [y,route] of routesHot(hot))walk(route.map(([u,d])=>hot.hotPoint(u,d)),y)
  for(const [u,d] of [...hot.terrace,...hot.booths.map(p=>[p.u,p.d]),[1.61,.02]])
    assert.ok(geo.hitsBuilding(...hot.hotPoint(u,d),hot.hotFloor(0),.22,1.8))
  walk([hot.hotPoint(-2.4,-4),hot.hotPoint(-2.4,10)],geo.meshHeight(...hot.hotPoint(-2.4,10)))
  assert.ok(!geo.data.buildings.some(curry.oldCurry))
  for(const [y,route] of routesCurry(curry))walk(route.map(([u,d])=>curry.curryPoint(u,d)),y)
  for(const [u,d] of [...curry.patio,[1.38,2.44],[5.82,.02]])
    assert.ok(geo.hitsBuilding(...curry.curryPoint(u,d),curry.curryY,.22,1.8))
  const {point47:p47,duck47,gym47}=row47
  assert.equal(geo.data.buildings.filter(b=>b[4]===row47.shop47.name).length,1)
  for(const [y,route] of routes47(row47))walk(route.map(([u,d])=>p47(u,d)),y)
  for(const [u,d] of [[6.267,-.881],[1.29,4.72],[2.22,.09],[-1.1,1.77],[9.35,3.55]])
    assert.ok(geo.hitsBuilding(...p47(u,d),duck47,.22,1.8))
  assert.ok(geo.hitsBuilding(...p47(6.18,6.03),gym47,.22,1.8))
  const {point51:p51,floor51,old51}=await server.ssrLoadModule('/src/chamsari-51-layout.ts')
  assert.ok(!geo.data.buildings.some(old51))
  for(const [i,route] of routes51())walk(route.map(([u,d])=>p51(u,d)),floor51(i))
  assert.ok(geo.hitsBuilding(...p51(-1.23,.72),floor51(0)-.5,.22,1.8))
  assert.ok(geo.hitsBuilding(...p51(11.08,-.86),floor51(0),.22,1.8))
  assert.ok(geo.hitsBuilding(...p51(7.44,4.54),floor51(2),.22,1.8))
  const {sevenPoint:v,sevenY,bowlY,coinY,oldSeven}=await server.ssrLoadModule('/src/chamsari-seven-layout.ts')
  assert.ok(!geo.data.buildings.some(oldSeven))
  walk([v(3.39,-2.63),v(3.39,9.31)],sevenY)
  walk([v(7.72,-2.64),v(7.72,8.68),v(3.39,8.68),v(3.39,2.43)],bowlY)
  walk([v(9.12,-2.64),v(9.12,9.8),v(3.39,9.8),v(3.39,4.39),v(1.48,4.39)],coinY)
  assert.ok(geo.hitsBuilding(...v(.5,4.39),coinY,.24,1.8))
  assert.ok(geo.hitsBuilding(...v(5.49,7.27),bowlY,.24,1.8))
  assert.ok(geo.hitsBuilding(...v(4.64,5.89),sevenY,.24,1.8))
  const {monthPoint:m,cuPoint,storeY,riceY,cafeY,pingY}=await server.ssrLoadModule('/src/chamsari-monthliv-layout.ts')
  walk([cuPoint(2.91,-3),cuPoint(2.91,2.11),m(3.54,8.85)],storeY)
  walk([m(10.06,-3),m(10.06,8.66)],riceY)
  walk([m(-3,12.91),m(2.87,12.91)],cafeY)
  walk([m(-3,17.15),m(7.11,17.15),m(7.11,2.51)],pingY)
  assert.ok(geo.hitsBuilding(...m(3.19,8.89),pingY,.25,1.8))
  assert.ok(geo.hitsBuilding(...m(4.63,-.46),storeY,.25,1.8))
  walk([c(7.1,-4),c(7.1,4.62)],center.base)
  const halfway=geo.walkHeight(...c(7.1,-1.81),center.base)
  assert.ok(Math.abs(halfway-(center.base+geo.meshHeight(...c(7.1,-3.62)))/2)<.01)
  for(const [u,d] of [[5.81,-1.5],[8.39,-2],[4,0],[4,4.33],[14.6,6]])assert.ok(geo.hitsBuilding(...c(u,d),center.base,.25,1.8))
  walk([q(8.34,-4),q(8.34,7.67),q(3.55,7.67)],diningLevel)
  walk([q(-1.1,-4),q(-1.1,4)],printShop.base)
  for(const b of bays){
    const approach=d=>b.south?q(17.5-d,b.door):q(b.door,d)
    walk([approach(-3),approach(3)],b.base)
    const [l,h,n,f]=b.fixtures[0]
    const pt=b.south?q(17.5-(n+f)/2,(l+h)/2):q((l+h)/2,(n+f)/2)
    assert.ok(geo.hitsBuilding(...pt,b.base,.25,1.8))
  }
  assert.ok(geo.hitsBuilding(...q(3.6,4.87),diningLevel,.25,1.8))
  walk([bonPoint(-3,1.15),bonPoint(7.15,1.15),bonPoint(7.15,3.38),bonPoint(4.73,3.38)],dining90)
  walk([opticalPoint(4.89,-3),opticalPoint(4.89,2.25)],lens90.base)
  assert.ok(geo.hitsBuilding(...opticalPoint(3,.03),lens90.base,.25,1.8))
  walk([a(10,-4),a(10,9.94),a(5,9.94)],artbox.base)
  walk([a(2,-3),a(2,2.84)],artbox.base)
  for(const [u,d] of [[6,0],[7,3],[13,6],[2,4.2]])assert.ok(geo.hitsBuilding(...a(u,d),artbox.base,.25,1.8))
  walk([p(-4,-5),p(-4,1.55),p(3.76,1.55),p(3.76,7)],seven.base)
  walk([p(8.35,-4.5),p(8.35,.4),p(8.35,9.5)],pub.base-steps*rise)
  for(const [u,d] of [[2.65,5],[3,0],[0,5]])assert.ok(geo.hitsBuilding(...p(u,d),seven.base,.25,1.8))
})

test('Chamsari road paint follows existing side crossings and the northbound lane',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {chamsariBranch,chamsariDash,chamsariSouthPaint}=await server.ssrLoadModule('/src/anam-streets.ts')
  const {markings}=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url)))
  assert.equal(markings.crossings.filter(([,,[ring]])=>chamsariBranch(...ring)).length,7)
  assert.equal(markings.lines.filter(([ink,pattern,r])=>ink===1 && pattern===1 && chamsariDash(...r)).length,4)
  const labels=new Set()
  const tile=()=>({tri(a,b,c,_,normal,kind,index){
    labels.add(index)
    assert.equal(kind,37)
    assert.ok(b[0]>a[0] && c[2]<a[2])
    assert.ok([a,b,c].every(([x,y,z])=>Number.isFinite(y)&&z>610&&z<725&&x>-541&&x<-531))
  }})
  chamsariSouthPaint({meshHeight:()=>22},tile,(_,ring)=>{
    assert.ok(ring.flat().every(Number.isFinite))
  },[10,11,12,13])
  assert.deepEqual([...labels],[10,11,12,13])
})

test('Yeopsari speed and alley lettering face the approaching camera above the paving',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {yeopsariStreet}=await server.ssrLoadModule('/src/anam-yeopsari-frontages.ts')
  const {anamSign}=await server.ssrLoadModule('/src/anam-signs.ts')
  const seen=new Set()
  const batch={quad(){},tri(a,b,c,_,normal,kind,index){
    if(kind!==37)return
    const dx=b[0]-a[0],dz=b[2]-a[2]
    assert.ok(a[1]>.201 && dz*(c[0]-a[0])-dx*(c[2]-a[2])>0)
    if(index===anamSign('yeopsariNoEntry',0))assert.ok(dz<0)
    else assert.ok(dx<0)
    seen.add(index)
  }}
  yeopsariStreet(batch,{meshHeight:()=>0},()=>{},0)
  for(const name of ['yeopsariSpeed','yeopsariNoEntry','yeopsariOneWay'])assert.ok(seen.has(anamSign(name,0)))
})

test('Chamsari – continuous street, side walks, cross lanes and service entrances in both directions',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {infillLots}=await server.ssrLoadModule('/src/chamsari-infill-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const motion=new StreetMotion(geo,streetLamps(geo))
  // The original west-side inventory duplicated the three grates at No. 24.
  const {point24}=await server.ssrLoadModule('/src/chamsari-insaeng-layout.ts')
  const westRow=geo.data.points.filter(([kind,x,z])=>kind===4&&x> -549&&x< -542&&z>498&&z<516)
  assert.equal(westRow.length,3)
  for(const u of [1.019,7.584,15.716]){
    const [x,z]=point24(u,-2.021)
    assert.ok(westRow.some(([,tx,tz])=>Math.hypot(x-tx,z-tz)<.01))
  }
  const {isChamsariMain}=await server.ssrLoadModule('/src/anam-streets.ts')
  for(const [kind,x,z] of geo.data.points){
    if(kind!==4)continue
    const hit=geo.nearest(x,z,false)
    if(hit&&isChamsariMain(hit.segment))
      assert.ok(hit.distance>hit.segment.road[1]/2+.16,'Tree intrudes into Chamsari at '+[x,z])
  }
  // The imported rear centreline runs into the pub stair. Walk east of
  // the parked sedan, then return to the alley between the back walls.
  const routes={
    main:[[-546.7,379],[-545.6,407],[-542.9,493],[-539.4,597],[-536.7,678],[-535,727],[-534.2,741]],
    yeop:[[-498,379],[-497.4,405],[-495,448],[-493,494],[-490,595],[-489,624],[-492,637],[-506.7,677.8],[-474,700.5]],
    north:[[-593.8,403],[-551,403.7],[-545.6,407],[-497.4,405]],
    hill:[[-589.67,496],[-547.1,495.36],[-542.9,493],[-494,495],[-465,494],[-418,497]],
    mid:[[-588.4,598.6],[-539.4,597.2],[-489.8,595.4],[-475,599]],
    cu:[[-587.5,673.7],[-561,677],[-536.7,677.6],[-506.7,677.8]],
    east:[[-495,447.4],[-468.6,448.4],[-451,438],[-435,429]],
    rearN:[[-526.2,407.4],[-524.4,488],[-524.1,492.8]],
    rearS:[[-524.1,492.8],[-518.03,496.5],[-518.03,505],[-519.9,517],[-518.2,577],[-517.4,596.3]],
    westConnector:[[-593.8,403],[-589.67,496],[-588.6,545],[-590,558],[-590,586],[-588.4,598.6],[-587.5,673.7]],
    spur:[[-491.9,637.1],[-486.3,639.1],[-458.6,659.2]],
    carPark:[[-414.6,510.2],[-409.7,512],[-394.7,512]],
    anamFootpath:[[-428.2,532.1],[-411.4,574.5],[-404.7,582.8],[-406,589.1],[-398.3,594]],
    eastBranch:[[-462.2,518.5],[-426.5,523.5],[-423.2,524.8]],
    outer:[[-416.3,497.2],[-412.6,504.3],[-414.6,510.2],[-423.2,524.8],[-428.2,532.1],[-455.8,572.6],[-473.9,599.7],[-486.7,617.7]],
    eastern:[[-468.6,448.4],[-466.4,490.5],[-465.1,493.9],[-462.8,499],[-462.2,518.5],[-460.8,569.2],[-455.8,572.6]],
    mainWest:[[-549,396],[-549.3,407],[-547.9,455],[-545.6,470],[-545.6,488],[-546.4,493],[-545.8,519],[-542.9,597],[-540.4,677],[-537.6,733]],
    mainEast:[[-543.054,407],[-540.354,493],[-536.854,597],[-534.154,678],[-532.454,727]],
    yeopsariWest:[[-499.8,390],[-499.2,405],[-496.8,448],[-494.8,494],[-491.5,577],[-490.9,588],[-490.9,595]],
    yeopsariEast:[[-496.2,379],[-495.6,405],[-493.2,448],[-491.2,494],[-488.2,595],[-487.2,624]],
  }
  for(const [name,points] of Object.entries(routes)){
    const [x,z]=points[0]
    let pose={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const [tx,tz] of [...points.slice(1),...points.slice(0,-1).reverse()]){
      pose=motion.move({...pose,angle:Math.atan2(tx-pose.x,tz-pose.z)},Math.hypot(tx-pose.x,tz-pose.z),0,'walk')
      assert.ok(!pose.blocked&&Math.hypot(tx-pose.x,tz-pose.z)<.04,JSON.stringify({name,tx,tz,pose}))
    }
  }
  const {forkCars}=await server.ssrLoadModule('/src/chamsari-infill-layout.ts')
  for(const {x,z} of forkCars){
    const pose=motion.move({x,z:512,y:geo.meshHeight(x,512),angle:z<512?Math.PI:0},6,0,'walk')
    assert.ok(pose.blocked&&Math.abs(pose.z-z)>2.3,JSON.stringify(pose))
  }
  for(const {name,frame,point,door} of infillLots){
    const u=door>frame.width/2?.65:frame.width-.65
    const [x,z]=point(u,-.94)
    const pose=motion.move({x,z,y:geo.meshHeight(x,z),angle:Math.atan2(frame.az,-frame.ax)},2,0,'walk')
    assert.ok(pose.blocked&&Math.hypot(pose.x-x,pose.z-z)<1,name)
  }
})

test('Anam Five-way – crossing, poles and both walking routes remain aligned',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {createWalkLoops}=await server.ssrLoadModule('/src/pedestrian-paths.ts')
  const {exitPosts,exitSupports,exitPaving,exitAxis,exitCrossing}=await server.ssrLoadModule('/src/chamsari-mouth-layout.ts')
  const {kuRoadPaint}=await server.ssrLoadModule('/src/ku-street-materials.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url)))
  assert.equal(data.markings.crossings.filter(([,,[ring]])=>exitCrossing(ring)).length,1)
  const stripes=[]
  exitPaving((points,lift,_,kind)=>{
    assert.ok(points.flat().every(Number.isFinite))
    if(kind===kuRoadPaint && lift>.22)stripes.push(points)
  })
  assert.equal(stripes.length,5)
  assert.ok(Math.abs((stripes[0][0][0]+stripes[4][1][0])/2-exitAxis(734.6))<.001)
  const geo=new Geography(data)
  for(const [x,z] of [...exitPosts,...exitSupports])assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.21,1.8))
  const loops=await createWalkLoops(geo)
  const ramp=loops.find(loop=>loop.name.startsWith('참살이길 오르막'))
  assert.ok(ramp&&ramp.length>120)
  for(let i=0;i<ramp.frames.length;i+=4){
    const [x,y,z]=ramp.frames.subarray(i,i+3)
    assert.ok(!geo.hitsBuilding(x,z,y,.22,1.8),'오르막 보행 '+[x,y,z])
  }
  for(const route of ['참살이길 서측','참살이길 동측','고려대로24길','옆살이길']){
    assert.ok(loops.some(({name})=>name.startsWith(route)),route)
  }
})

test('Chamsari crossroads and multi-storey shops – rendered stairs and slabs leave walking clearance',async t=>{
  const {Box3,DoubleSide,Group,Raycaster,Vector3}=await import('three')
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {addSamsung}=await server.ssrLoadModule('/src/chamsari-samsung.ts')
  const {samsungPoint,samsungLevel,streetY,descent}=await server.ssrLoadModule('/src/chamsari-samsung-layout.ts')
  const {addLang}=await server.ssrLoadModule('/src/chamsari-lang.ts')
  const {langPoint,langLevel,langBase,langBays}=await server.ssrLoadModule('/src/chamsari-lang-layout.ts')
  const {addMonthliv}=await server.ssrLoadModule('/src/chamsari-monthliv.ts')
  const {monthPoint,monthLevel,cafeY,storeY,riceY}=await server.ssrLoadModule('/src/chamsari-monthliv-layout.ts')
  const {addSeven}=await server.ssrLoadModule('/src/chamsari-seven.ts')
  const {sevenPoint,sevenLevel,sevenY}=await server.ssrLoadModule('/src/chamsari-seven-layout.ts')
  const {add51}=await server.ssrLoadModule('/src/chamsari-51.ts')
  const {point51,level51,base51}=await server.ssrLoadModule('/src/chamsari-51-layout.ts')
  const {add50}=await server.ssrLoadModule('/src/chamsari-50.ts')
  const {addCoffeeRow}=await server.ssrLoadModule('/src/chamsari-coffee.ts')
  const {kimchiPoint,kimchi}=await server.ssrLoadModule('/src/chamsari-coffee-layout.ts')
  const {addTerrace}=await server.ssrLoadModule('/src/chamsari-terrace.ts')
  const {add81}=await server.ssrLoadModule('/src/chamsari-81.ts')
  const {add83}=await server.ssrLoadModule('/src/chamsari-83.ts')
  const {addButcher}=await server.ssrLoadModule('/src/chamsari-butcher.ts')
  const {lot49}=await server.ssrLoadModule('/src/chamsari-lot49.ts')
  const ramp=await server.ssrLoadModule('/src/chamsari-ramp49-layout.ts')
  const {add85}=await server.ssrLoadModule('/src/chamsari-85.ts')
  const {add87}=await server.ssrLoadModule('/src/chamsari-87.ts')
  const {addKong}=await server.ssrLoadModule('/src/chamsari-kong.ts')
  const {addSalmon}=await server.ssrLoadModule('/src/chamsari-26-55.ts')
  const {add49}=await server.ssrLoadModule('/src/chamsari-49.ts')
  const {addWoon}=await server.ssrLoadModule('/src/chamsari-woon.ts')
  const {add39}=await server.ssrLoadModule('/src/chamsari-39.ts')
  const {addDoll}=await server.ssrLoadModule('/src/chamsari-doll.ts')
  const {addOct}=await server.ssrLoadModule('/src/chamsari-octopus.ts')
  const {addHot}=await server.ssrLoadModule('/src/chamsari-hoyeon.ts')
  const {addCurry}=await server.ssrLoadModule('/src/chamsari-curry.ts')
  const {add47}=await server.ssrLoadModule('/src/chamsari-47.ts')
  const building50=await server.ssrLoadModule('/src/chamsari-50-layout.ts')
  const terrace=await server.ssrLoadModule('/src/chamsari-terrace-layout.ts')
  const building81=await server.ssrLoadModule('/src/chamsari-81-layout.ts')
  const building83=await server.ssrLoadModule('/src/chamsari-83-layout.ts')
  const butcher=await server.ssrLoadModule('/src/chamsari-butcher-layout.ts')
  const skewers=await server.ssrLoadModule('/src/chamsari-85-layout.ts')
  const jade=await server.ssrLoadModule('/src/chamsari-87-layout.ts')
  const kong=await server.ssrLoadModule('/src/chamsari-kong-layout.ts')
  const salmon=await server.ssrLoadModule('/src/chamsari-26-55-layout.ts')
  const building49=await server.ssrLoadModule('/src/chamsari-49-layout.ts')
  const woon=await server.ssrLoadModule('/src/chamsari-woon-layout.ts')
  const row39=await server.ssrLoadModule('/src/chamsari-39-layout.ts')
  const doll=await server.ssrLoadModule('/src/chamsari-doll-layout.ts')
  const oct=await server.ssrLoadModule('/src/chamsari-octopus-layout.ts')
  const hot=await server.ssrLoadModule('/src/chamsari-hoyeon-layout.ts')
  const curry=await server.ssrLoadModule('/src/chamsari-curry-layout.ts')
  const row47=await server.ssrLoadModule('/src/chamsari-47-layout.ts')
  const {addPolaris}=await server.ssrLoadModule('/src/chamsari-polaris.ts')
  const {addInsaeng}=await server.ssrLoadModule('/src/chamsari-insaeng.ts')
  const {addMoirita}=await server.ssrLoadModule('/src/chamsari-moirita.ts')
  const {addIndiya}=await server.ssrLoadModule('/src/chamsari-indiya.ts')
  const {addYeokjeon}=await server.ssrLoadModule('/src/chamsari-yeokjeon.ts')
  const {addPalos}=await server.ssrLoadModule('/src/chamsari-palos.ts')
  const {addBaguette}=await server.ssrLoadModule('/src/chamsari-baguette.ts')
  const {addTtoryeot}=await server.ssrLoadModule('/src/chamsari-ttoryeot.ts')
  const {addTea}=await server.ssrLoadModule('/src/chamsari-tea.ts')
  const {addCherry}=await server.ssrLoadModule('/src/chamsari-cherry.ts')
  const {addJipsin}=await server.ssrLoadModule('/src/chamsari-jipsin.ts')
  const {addTown}=await server.ssrLoadModule('/src/chamsari-town.ts')
  const {addHub}=await server.ssrLoadModule('/src/chamsari-hub.ts')
  const {addSquid}=await server.ssrLoadModule('/src/chamsari-squid.ts')
  const {addPocha}=await server.ssrLoadModule('/src/chamsari-pocha.ts')
  const {addPhotoLab}=await server.ssrLoadModule('/src/chamsari-photolab.ts')
  const {addPreppers}=await server.ssrLoadModule('/src/chamsari-preppers.ts')
  const {addMattacco}=await server.ssrLoadModule('/src/chamsari-mattacco.ts')
  const {addBaskin}=await server.ssrLoadModule('/src/chamsari-baskin.ts')
  const {addEdiya}=await server.ssrLoadModule('/src/chamsari-ediya.ts')
  const {addFrank}=await server.ssrLoadModule('/src/chamsari-frank.ts')
  const {addIsaac}=await server.ssrLoadModule('/src/chamsari-isaac.ts')
  const {add45}=await server.ssrLoadModule('/src/chamsari-45.ts')
  const polaris=await server.ssrLoadModule('/src/chamsari-polaris-layout.ts')
  const soup24=await server.ssrLoadModule('/src/chamsari-insaeng-layout.ts')
  const moirita=await server.ssrLoadModule('/src/chamsari-moirita-layout.ts')
  const indiya=await server.ssrLoadModule('/src/chamsari-indiya-layout.ts')
  const beer14=await server.ssrLoadModule('/src/chamsari-yeokjeon-layout.ts')
  const pals=await server.ssrLoadModule('/src/chamsari-palos-layout.ts')
  const baguette=await server.ssrLoadModule('/src/chamsari-baguette-layout.ts')
  const ttoryeot=await server.ssrLoadModule('/src/chamsari-ttoryeot-layout.ts')
  const tea17=await server.ssrLoadModule('/src/chamsari-tea-layout.ts')
  const cherry=await server.ssrLoadModule('/src/chamsari-cherry-layout.ts')
  const jipsin=await server.ssrLoadModule('/src/chamsari-jipsin-layout.ts')
  const town7=await server.ssrLoadModule('/src/chamsari-town-layout.ts')
  const hub8=await server.ssrLoadModule('/src/chamsari-hub-layout.ts')
  const squid6=await server.ssrLoadModule('/src/chamsari-squid-layout.ts')
  const pub23=await server.ssrLoadModule('/src/chamsari-pocha-layout.ts')
  const photo23=await server.ssrLoadModule('/src/chamsari-photolab-layout.ts')
  const prep25=await server.ssrLoadModule('/src/chamsari-preppers-layout.ts')
  const pub27=await server.ssrLoadModule('/src/chamsari-mattacco-layout.ts')
  const baskin=await server.ssrLoadModule('/src/chamsari-baskin-layout.ts')
  const ediya=await server.ssrLoadModule('/src/chamsari-ediya-layout.ts')
  const frank=await server.ssrLoadModule('/src/chamsari-frank-layout.ts')
  const isaac=await server.ssrLoadModule('/src/chamsari-isaac-layout.ts')
  const row45=await server.ssrLoadModule('/src/chamsari-45-layout.ts')
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {infillSections}=await server.ssrLoadModule('/src/chamsari-infill.ts')
  const {infillLots}=await server.ssrLoadModule('/src/chamsari-infill-layout.ts')
  const laneGeo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const world=new Group()
  // Canvas lettering has no effect on the vertices of a sign.
  const context=new Proxy({},{get:()=>()=>context})
  const original=globalThis.document
  try{
    globalThis.document={createElement:()=>({getContext:()=>context})}
    for(const build of infillSections){
      const resource=build(world,laneGeo)
      t.after(()=>resource.dispose())
    }
    const rampKit=lot49(world,{meshHeight:()=>24.54})
    rampKit.f.attach(rampKit.g)
    t.after(()=>{for(const resource of rampKit.resources)resource.dispose()})
    for(const build of [addSamsung,addLang,addMonthliv,addSeven,add51,add47,world=>addInsaeng(world,laneGeo),addMoirita,addIndiya,addYeokjeon,addPalos,addBaguette,addTtoryeot,addPolaris,addTea,addCherry,addJipsin,addTown,addHub,addSquid,addPocha,addPhotoLab,addPreppers,addMattacco,addBaskin,addEdiya,addFrank,addIsaac,add45,addCurry,addHot,addOct,addDoll,add39,addWoon,add49,add50,add85,add87,addKong,addSalmon,addButcher,add83,add81,addTerrace,addCoffeeRow]){
      const resource=build(world)
      t.after(()=>resource.dispose())
    }
  }finally{
    if(original===undefined)delete globalThis.document
    else globalThis.document=original
  }
  world.updateMatrixWorld(true)
  world.traverse(o=>{if(o.material)o.material.side=DoubleSide})
  // Reject distant buildings before testing individual instances. All layers
  // sharing a boundary remain candidates, including overhangs and street props.
  const groups=world.children.map(object=>{
    const box=new Box3().setFromObject(object).expandByScalar(.001)
    assert.ok([...box.min.toArray(),...box.max.toArray()].every(Number.isFinite),object.name)
    return {object,box}
  })
  const segment=new Box3(),tip=new Vector3()
  function trace(y,points,position=samsungPoint,level=samsungLevel){
    let previous
    for(let j=1;j<points.length;j++){
      const [a,b]=points[j-1],[c,d]=points[j],steps=Math.ceil(Math.hypot(a-c,b-d)/.08)
      for(let i=0;i<=steps;i++){
        const [x,z]=position(a+(c-a)*i/steps,b+(d-b)*i/steps)
        y=level(x,z,y)??y
        const point=new Vector3(x,y,z)
        const clear=ray=>{
          segment.makeEmpty().expandByPoint(ray.ray.origin).expandByPoint(ray.ray.at(ray.far,tip))
          const candidates=groups.filter(({box})=>segment.intersectsBox(box)).map(({object})=>object)
          const hit=ray.intersectObjects(candidates,true)[0]
          assert.ok(!hit,'blocked near '+point.toArray()+' at '+hit?.point.toArray())
        }
        clear(new Raycaster(new Vector3(x,y+.23,z),new Vector3(0,1,0),0,1.58))
        if(previous)for(const h of [.38,1.31,1.76]){
          const from=previous.clone()
          from.y+=h
          const delta=new Vector3(x,y+h,z).sub(from),length=delta.length()
          if(length>.001)clear(new Raycaster(from,delta.normalize(),0,length))
        }
        previous=point
      }
    }
  }
  for(const {door,point,base,name} of infillLots){
    if(!door)continue
    trace(base,[[door,-.46],[door,2.7]],point,()=>base)
    const [x,z]=point(door,1.5)
    const ray=new Raycaster(new Vector3(x,base+.11,z),new Vector3(0,-1,0),0,.16)
    const floor=ray.intersectObject(world.getObjectByName(name),true)[0]
    assert.ok(floor&&Math.abs(floor.point.y-base)<.012,name)
  }
  const floorMesh=world.getObjectByName('안암로 · 지하 경사로')
  for(let s=.025;s<ramp.stop-.22;s+=.147){
    for(const w of [-.96,0,.96]){
      const [x,z]=ramp.rampPoint(s,w),y=ramp.rampY(s)
      const ray=new Raycaster(new Vector3(x,y+.15,z),new Vector3(0,-1,0),0,.35)
      const floor=ray.intersectObject(floorMesh)[0]
      assert.ok(floor&&Math.abs(floor.point.y-y)<.016,'ramp support '+[s,w])
      const up=new Raycaster(new Vector3(x,y+.09,z),new Vector3(0,1,0),0,1.71)
      assert.equal(up.intersectObject(floorMesh.parent,true).length,0,'ramp ceiling '+[s,w])
    }
  }
  trace(ramp.rampY(0),[[0,0],[ramp.stop-.4,0]],ramp.rampPoint,ramp.ramp49Height)
  for(const [u,a,b] of passages35)trace(ediya.base,[[u,a],[u,b]],ediya.point35,ediya.level35)
  trace(baskin.base,[[-3.127,-2.76],[-3.127,8.753]],baskin.point31,baskin.level31)
  const window27=world.getObjectByName(pub27.shop27.name)
  for(const u of [3.572,4.414]){
    const [x,z]=pub27.point27(u,-1.612)
    const sight=new Raycaster(new Vector3(x,pub27.base+1.71,z),new Vector3(1,0,0),0,2)
    const panels=sight.intersectObject(window27,true)
    assert.ok(panels.length&&panels.every(hit=>hit.object.material.transparent),'맛닭꼬 포장 창구 '+u)
  }
  trace(prep25.base,[[-2.272,-3.057],[-2.272,-.145]],prep25.point25,prep25.level25)
  const polarisMesh=world.getObjectByName(polaris.shop15.name)
  for(const [flight,u] of [polaris.down,polaris.up,polaris.down].entries())for(let j=0;j<polaris.steps;j++){
    const d=polaris.start+(j+.5)*polaris.run,[x,z]=polaris.point15(u,d),h=polaris.stair(d,flight)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(polarisMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'정암빌딩 발판 '+[flight,j])
  }
  for(const [,route] of polarisRoutes(polaris))trace(polaris.y,route,polaris.point15,polaris.level15)
  const ttoryeotMesh=world.getObjectByName(ttoryeot.shop11.name)
  for(const [flight,u] of [ttoryeot.down,ttoryeot.up,ttoryeot.down].entries())for(let j=0;j<ttoryeot.steps;j++){
    const d=ttoryeot.start+(j+.5)*ttoryeot.run,[x,z]=ttoryeot.point11(u,d),h=ttoryeot.stair(d,flight)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(ttoryeotMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'개운사입구 발판 '+[flight,j])
  }
  for(const [,route] of ttoryeotRoutes(ttoryeot))trace(ttoryeot.y,route,ttoryeot.point11,ttoryeot.level11)
  const moiritaMesh=world.getObjectByName(moirita.shop20.name)
  for(const f of moirita.flights)for(let j=0;j<f.n;j++){
    const d=moirita.low+(j+.5)*f.run,[x,z]=moirita.point20(f.u,d),h=moirita.tread(f,d)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(moiritaMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'고려대로24길 20 발판 '+[f.a,j])
  }
  const yard=await server.ssrLoadModule('/src/chamsari-yard24-layout.ts')
  const {wheelPositions,vehicleSpecs}=await server.ssrLoadModule('/src/vehicle-catalog.ts')
  const slab=world.getObjectByName('고려대로24길 24 후면 주차면')
  const height=(x,z)=>laneGeo.meshHeight(x,z)
  assert.ok(slab)
  assert.ok(!laneGeo.data.buildings.some(yard.yardNeighbour))
  for(const car of yard.parked24){
    assert.ok(laneGeo.hitsBuilding(car.x,car.z,height(car.x,car.z),.22,1.8))
    const slope=(height(car.x,car.z+1.4)-height(car.x,car.z-1.4))/2.8
    const {width,length}=vehicleSpecs[car.model]
    for(const side of [-1,1]){
      const x=car.x+side*width/2,z=car.z-length/2
      const bumper=height(car.x,car.z)+.217-length/2*slope+.12
      const ray=new Raycaster(new Vector3(x,bumper+.2,z),new Vector3(0,-1,0),0,1)
      const hit=ray.intersectObject(slab)[0]
      assert.ok(hit&&hit.point.y<bumper-.05,'주차장 앞 범퍼 여유 '+[x,z,bumper,hit?.point.y])
    }
    for(const wheel of wheelPositions(car.model)){
      const x=car.x-wheel.x,z=car.z-wheel.z
      const contact=height(car.x,car.z)+.217-wheel.z*slope
      const ray=new Raycaster(new Vector3(x,contact+.167,z),new Vector3(0,-1,0),0,.3)
      const hit=ray.intersectObject(slab)[0]
      assert.ok(hit&&Math.abs(hit.point.y-contact)<.006,'주차면 접지 '+[x,z,contact,hit?.point.y])
    }
  }
  for(const [u,v] of [[2.728,1.22],[2.728,4.21],[3.542,7.7],[3.282,10.823]]){
    const x=yard.east-u,z=yard.north+v
    assert.ok(!laneGeo.hitsBuilding(x,z,height(x,z),.22,1.8),'후면 주차장 통로 '+[x,z])
  }
  for(const [x,z] of [yard.pairPole,[yard.east-3,yard.north+yard.depth],[yard.west,502]])
    assert.ok(laneGeo.hitsBuilding(x,z,height(x,z),.22,1.8))
  const soupMesh=world.getObjectByName(soup24.shop24.name)
  for(const f of [...soup24.flights,soup24.frontFlight])for(let i=0;i<f.n;i++){
    const d=f.a+(i+.5)*(f.b-f.a)/f.n,h=soup24.tread(f,d)
    const [x,z]=f===soup24.frontFlight?soup24.point24(f.c,d):soup24.point24(soup24.w-d,f.c)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(soupMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'고려대로24길 24 계단 '+[f.from,i])
  }
  for(const [,route] of soupRoutes(soup24)){
    const start=laneGeo.meshHeight(...soup24.point24(...route[0]))
    trace(start,route,soup24.point24,(x,z,y)=>soup24.level24(x,z,y)??laneGeo.meshHeight(x,z))
  }
  for(const [,route] of moiritaRoutes(moirita)){
    const [startU,startD]=route[0]
    const start=laneGeo.meshHeight(...moirita.point20(startU,startD))
    trace(start,route,moirita.point20,(x,z,y)=>moirita.level20(x,z,y)??laneGeo.meshHeight(x,z))
  }
  const indiyaMesh=world.getObjectByName(indiya.indiyaShop.name)
  for(const f of [...indiya.flights,indiya.entrance])for(let j=0;j<f.n;j++){
    const d=f.a+(j+.5)*f.run,[x,z]=indiya.indiyaPoint(f.u,d),h=indiya.tread(f,d)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(indiyaMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'고려대로24길 16 발판 '+[f.from,j])
  }
  for(const [,route] of indiyaRoutes(indiya))trace(indiya.lobby,route,indiya.indiyaPoint,indiya.indiyaLevel)
  const pubMesh=world.getObjectByName(beer14.yeokjeon.name)
  for(const [i,{u,a,run,n}] of beer14.flights.entries())for(let j=0;j<n;j++){
    const d=a+(j+.5)*run,[x,z]=beer14.pubPoint(u,d),h=beer14.tread(i,d)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(pubMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'고려대로24길 14 발판 '+[i,j])
  }
  for(const [,route] of pubRoutes(beer14))trace(beer14.lobby,route,beer14.pubPoint,beer14.pubLevel)
  const palosMesh=world.getObjectByName(pals.palos.name)
  for(let j=0;j<pals.steps;j++){
    const d=pals.start+(j+.5)*pals.run,[x,z]=pals.palosPoint(pals.stairs,d),h=pals.tread(d)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(palosMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'더퍼스트헤어 발판 '+j)
  }
  for(const [,route] of palosRoutes(pals))trace(pals.y,route,pals.palosPoint,pals.palosLevel)
  const baguetteMesh=world.getObjectByName(baguette.shop9.name)
  for(const [flight,u] of [baguette.down,baguette.up,baguette.down].entries())for(let j=0;j<baguette.steps;j++){
    const d=baguette.start+(j+.5)*baguette.run,[x,z]=baguette.point9(u,d),h=baguette.stair(d,flight)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(baguetteMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'JS 꼬마빌딩 발판 '+[flight,j])
  }
  for(const [,route] of baguetteRoutes(baguette))trace(baguette.y,route,baguette.point9,baguette.level9)
  const teaMesh=world.getObjectByName(tea17.shop17.name)
  for(let i=0;i<tea17.steps;i++){
    const d=tea17.start+(i+.5)*tea17.run,[x,z]=tea17.point17(tea17.stairs,d),h=tea17.levelAt(d)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const face=ray.intersectObject(teaMesh,true)[0]
    assert.ok(face&&Math.abs(face.point.y-h)<.006,'공차 디딤판 '+i)
  }
  for(const [,route] of teaRoutes(tea17))trace(tea17.y,route,tea17.point17,tea17.level17)
  const cherryMesh=world.getObjectByName(cherry.shop1.name)
  for(const [flight,u] of [cherry.left,cherry.right,cherry.left].entries())for(let j=0;j<cherry.steps;j++){
    const d=cherry.start+(j+.5)*cherry.run,[x,z]=cherry.point1(u,d),h=cherry.rise(d,flight)
    const ray=new Raycaster(new Vector3(x,h+.11,z),new Vector3(0,-1,0),0,.172)
    const tread=ray.intersectObject(cherryMesh,true)[0]
    assert.ok(tread&&Math.abs(tread.point.y-h)<.006,'체리온 계단 '+[flight,j])
  }
  for(const [,route] of cherryRoutes(cherry))trace(cherry.y,route,cherry.point1,cherry.level1)
  for(const route of jipsinRoutes)trace(jipsin.y-.38,route,jipsin.point5,jipsin.level5)
  const townMesh=world.getObjectByName(town7.shop7.name)
  for(const n of [-1.354,-1.036,-.623,-.182]){
    const [x,z]=town7.point7(...town7.corner7(town7.door,n)),y=town7.level7(x,z)
    const ray=new Raycaster(new Vector3(x,y+.111,z),new Vector3(0,-1,0),0,.172)
    const floor=ray.intersectObject(townMesh,true)[0]
    assert.ok(floor&&Math.abs(floor.point.y-y)<.005,'고대타운점 디딤판 '+n)
  }
  for(const route of routes7(town7))trace(town7.base-.62,route,town7.point7,town7.level7)
  const hubMesh=world.getObjectByName(hub8.shop8.name)
  for(const u of [hub8.up,hub8.down])for(let i=0;i<hub8.count;i++){
    const d=hub8.start+(i+.5)*hub8.run,[x,z]=hub8.point8(u,d),y=hub8.stair(d,u===hub8.down)
    const ray=new Raycaster(new Vector3(x,y+.116,z),new Vector3(0,-1,0),0,.19)
    const support=ray.intersectObject(hubMesh,true)[0]
    assert.ok(support&&Math.abs(support.point.y-y)<.005,'고려대로24가길 8 계단 '+[u,i])
  }
  for(const [,route] of routes8(hub8))trace(hub8.base,route,hub8.point8,hub8.level8)
  for(const [,route] of routes6(squid6))trace(squid6.base,route,squid6.point6,squid6.level6)
  // Both directions of the shared alley pass under the awning next to the parked car.
  for(const x of [-518.19,-518.43]){
    trace(squid6.base,[[x,498.2],[x,504]],(x,z)=>[x,z],()=>squid6.base)
  }
  const stairMesh=world.getObjectByName(pub23.pocha.name)
  for(let i=0;i<pub23.count;i++){
    const d=pub23.start+(i+.5)*pub23.run,[x,z]=pub23.pochaPoint(pub23.door,d),y=pub23.stair(d)
    const ray=new Raycaster(new Vector3(x,y+.124,z),new Vector3(0,-1,0),0,.18)
    const support=ray.intersectObject(stairMesh,true)[0]
    assert.ok(support&&Math.abs(support.point.y-y)<.005,'고연전포차 계단 '+i)
  }
  trace(photo23.base,pochaRoute,pub23.pochaPoint,pub23.pochaLevel)
  for(const [,route] of routes23(photo23))trace(photo23.base,route,photo23.point23,photo23.level23)
  for(const [,route] of routes25(prep25))trace(prep25.base,route,prep25.point25,prep25.level25)
  for(const [,route] of routes27(pub27))trace(pub27.base,route,pub27.point27,pub27.level27)
  for(const [,route] of routes31(baskin))trace(baskin.base,route,baskin.point31,baskin.level31)
  for(const [,route] of routes35(ediya))trace(ediya.base,route,ediya.point35,ediya.level35)
  for(const [,route] of routesFrank(frank))trace(frank.burger,route,frank.point37,frank.level37)
  for(const [,route] of routesIsaac(isaac))trace(isaac.base,route,isaac.isaacPoint,isaac.isaacLevel)
  for(const [,route] of routes45(row45))trace(route[0][0]<0?row45.ventiY:row45.ricoY,route,row45.point45,row45.level45)
  for(const {u,d} of row45.booths45){
    trace(row45.lower45,[[u<6?3.31:9.24,d+1.088],[u+1.15,d+1.088]],row45.point45,row45.level45)
  }
  for(const [y,route,point,level] of routes50(building50))trace(point===building50.point50?building50.floor50(0):y,route,point,level)
  trace(kimchi.base,kimchiPath,kimchiPoint,()=>kimchi.base)
  trace(terrace.floor,terracePath,terrace.terracePoint,terrace.terraceLevel)
  for(const [,route] of routes81(building81))trace(building81.floor81(0),route,building81.point81,building81.level81)
  for(const [,route] of routes83(building83))trace(building83.floor83(0),route,building83.point83,building83.level83)
  for(const [,route] of routesButcher(butcher))trace(butcher.butcherFloor(0),route,butcher.butcherPoint,butcher.butcherLevel)
  trace(skewers.base,route85,skewers.point85,skewers.level85)
  for(const route of routes87)trace(jade.base,route,jade.point87,jade.level87)
  trace(kong.y,kongRoute,kong.kongPoint,kong.kongLevel)
  for(const [,route] of routesSalmon(salmon))trace(salmon.salmonFloor(0),route,salmon.salmonPoint,salmon.salmonLevel)
  for(const [,route] of routes49(building49))trace(building49.floor49(0),route,building49.point49,building49.level49)
  for(const [,route] of routesWoon(woon))trace(woon.woonFloor(0),route,woon.woonPoint,woon.woonLevel)
  for(const [,route] of routes39(row39))trace(row39.floor39(0),route,row39.point39,row39.level39)
  for(const [,route] of routesDoll(doll))trace(doll.dollFloor(0),route,doll.dollPoint,doll.dollLevel)
  for(const [,route] of routesOct(oct))trace(oct.octFloor(0),route,oct.octPoint,oct.octLevel)
  for(const [,route] of routesHot(hot))trace(hot.hotFloor(0),route,hot.hotPoint,hot.hotLevel)
  for(const [,route] of routesCurry(curry))trace(curry.curryY,route,curry.curryPoint,curry.curryLevel)
  for(const [,route] of routes47(row47))trace(row47.duck47,route,row47.point47,row47.level47)
  for(const [,route] of routes51())trace(base51,route,point51,level51)
  trace(sevenY,[[3.39,-1.29],[3.39,9.31]],sevenPoint,sevenLevel)
  trace(sevenY,[[7.72,-1.29],[7.72,8.68],[3.39,8.68],[3.39,2.43]],sevenPoint,sevenLevel)
  trace(sevenY,[[9.12,-1.29],[9.12,9.8],[3.39,9.8],[3.39,4.39],[1.48,4.39]],sevenPoint,sevenLevel)
  trace(cafeY,[[-.32,17.15],[7.11,17.15],[7.11,2.51]],monthPoint,monthLevel)
  trace(cafeY,[[-.32,12.91],[2.87,12.91]],monthPoint,monthLevel)
  trace(riceY,[[10.06,-.4],[10.06,8.66]],monthPoint,monthLevel)
  trace(storeY,[[1.775,1.119],[3.55,2.894],[3.54,8.85]],monthPoint,monthLevel)
  const burger=await server.ssrLoadModule('/src/chamsari-lang-layout.ts')
  trace(langBase,burgerPath(burger),(x,z)=>[x,z],langLevel)
  for(const b of langBays)trace(langBase,[[b.door,-.4],[b.door,2.16]],langPoint,langLevel)
  trace(langBase,[[18.61,13.55],[12.91,13.55]],langPoint,langLevel)
  trace(langBase,[[17.01,1.31],[16.09,2.24],[16.14,4.48],[7.19,4.48],[7.19,6.42],[16.06,6.42],[16.06,7.91]],langPoint,langLevel)
  trace(streetY,[[11.28,-.4],[11.28,2.76],[16.6,2.76]])
  trace(streetY,[[11.28,-.4],[11.28,10.08],[6.2,10.08]])
  trace(descent.base,[[8.92,-.4],[8.92,8.04],[13.48,8.04],[13.48,12.48],[21.17,12.48]])
})

test('Yeopsari – Anam-ro 81-4 inward traffic, walking approaches and opposing signs',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {makeTrafficNetwork,lanePoint}=await server.ssrLoadModule('/src/traffic-network.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {fromAnam,fromNorth,fromWest,toFork,forkLength,toGrill,toSpur,serviceLane,lot49Cars,lot49Stops,grillBoard,lanePosts,posts,rails,railU,pavingBlocks}=await server.ssrLoadModule('/src/chamsari-paving-layout.ts')
  const {yeopsariPaving}=await server.ssrLoadModule('/src/chamsari-paving.ts')
  const {anamSign}=await server.ssrLoadModule('/src/anam-signs.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url)))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const road=geo.data.roads.find(r=>r[5]==='안암로'&&r[6][0]===-474&&r[6].at(-2)===-506.7)
  assert.equal(road[4],1)
  const {hillPoint,hillCars,poles,hillStripeCorner}=await server.ssrLoadModule('/src/chamsari-hill.ts')
  // Verify the temple bend and the northern lane corrections separately.
  const temple=data.roads.findIndex(r=>r[5]==='고려대로27길'&&r[6][0]===-514.2&&r[6].at(-2)===-561)
  assert.ok(temple>=0)
  assert.deepEqual(geo.data.roads[temple].slice(0,6),data.roads[temple].slice(0,6))
  assert.deepEqual(geo.data.roads[temple][6],[
    -514.2,158.1,-515.2,129.3,-521.7,108,-525,103.8,-527.3,99.8,-530.3,96,
    -534.4,92.9,-538.3,90.3,-542.1,87.2,-544.3,83.6,-544.4,74.9,-549,72.3,-554.7,72.4,-561,76.8,
  ])
  // Keep the original junction inventory exact. Also pin each new northern
  // correction to its source road, dimensions, travel mode and every bend.
  const north=new Map([
    [68,[4,2.6,2,0,0,'개운사길',[-567.9,-.1,-531.8,-6.8,-494.7,-12.7,-488.4,12.2,-520.7,31.6,-534.9,46.8,-546,59.6,-550,60.2,-555,61.8,-562.6,66.6]]],
    [72,[4,3.3,2,0,0,'고려대로27길',[-510.4,257.5,-496,255.9,-491.5,248.5,-489.6,250.4,-481,250.4]]],
    [74,[6,1.7,1,0,0,'고려대로27길',[-509,205,-497,205,-491,203,-477,196,-476,191,-477,185]]],
    [75,[4,2.85,1,0,0,'고려대로27길',[-509,178.5,-497,178,-492,173,-480,163,-475,157]]],
    [76,[6,2,1,0,0,'개운사길',[-557.9,174.7,-548.3,174.8]]],
    [77,[6,1.6,1,0,0,'고려대로27길',[-514.2,158.1,-510,156,-503,154,-497,149,-493,146]]],
    [1128,[6,1.5,1,0,0,'',[-581.1,109.6,-579,106,-564,106,-560.4,94.8]]],
  ])
  for(const [i,expected] of north){
    assert.notStrictEqual(geo.data.roads[i],data.roads[i])
    assert.deepEqual(geo.data.roads[i],expected)
  }
  const changed=data.roads.filter((r,i)=>!north.has(i)&&geo.data.roads[i]!==r)
  assert.deepEqual(changed.map(r=>[r[0],r[5]]).sort(),[[4,''],[4,'고려대로22길'],[4,'고려대로27길'],[4,'안암로'],[6,'']].sort())
  for(const [s,count] of [[0,2],[42.57,2]]){
    const [x,z]=hillPoint(s)
    assert.equal(geo.data.roads.filter(r=>r[6].some((u,j,p)=>!(j%2)&&Math.hypot(u-x,p[j+1]-z)<.001)).length,count)
  }
  const crossing=geo.data.markings.crossings.find(([,,[r]])=>r[0]===hillStripeCorner[0]&&r[1]===hillStripeCorner[1])
  assert.equal(crossing[4].stripes,5)
  for(const [x,z] of [...poles,...hillCars.map(c=>[c.x,c.z]),[-594.222,497.2]])
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  for(const mode of ['walk','drive'])for(const t of mode==='walk'?[-1.76,1.76]:[0]){
    for(const [a,b] of [[-3.54,42.57],[42.57,-3.54]]){
      const [x,z]=hillPoint(a,t),[tx,tz]=hillPoint(b,t),angle=Math.atan2(tx-x,tz-z)
      const end=motion.move({x,z,angle,y:geo.meshHeight(x,z)},Math.hypot(tx-x,tz-z),0,mode)
      assert.ok(!end.blocked&&Math.hypot(end.x-tx,end.z-tz)<.025&&end.softDistance===0,JSON.stringify({mode,end}))
    }
  }
  const {edges}=makeTrafficNetwork(geo)
  const {truck86}=await server.ssrLoadModule('/src/chamsari-86-layout.ts')
  const {side87,mast87,speed87,pits87}=await server.ssrLoadModule('/src/chamsari-87-layout.ts')
  for(const [x,z] of [mast87,speed87])assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  for(const u of pits87){
    const [x,z]=serviceLane(u,35.621)
    assert.ok(geo.data.points.some(([kind,a,b])=>kind===4&&Math.hypot(x-a,z-b)<.01))
  }
  for(const [u,end] of [[-21.93,-5.06],[-5.06,-21.93]]){
    const [x,z]=serviceLane(u,34.642),[tx,tz]=serviceLane(end,34.642)
    const pose=motion.move({x,z,y:geo.meshHeight(x,z),angle:Math.atan2(tx-x,tz-z)},Math.abs(end-u),0,'walk')
    assert.ok(!pose.blocked&&Math.hypot(pose.x-tx,pose.z-tz)<.034,JSON.stringify(pose))
  }
  const pass87=new Set()
  for(const edge of edges.filter(e=>e.segment.road[5]==='안암로')){
    if(Math.hypot(edge.x-side87.x,edge.z-side87.z)>edge.length+7)continue
    for(let station=0;station<=edge.length;station+=.08){
      const [x,z]=lanePoint(edge,0,station)
      if(edge.segment.road[1]===19.2)for(let j=0;j<edge.lanes.length;j++){
        const [px,pz]=lanePoint(edge,j,station)
        for(const u of pits87){
          const [a,b]=serviceLane(u,35.621)
          assert.ok(Math.hypot(px-a,pz-b)>1.36,'안암로 87 ginkgo '+[a,b])
        }
      }
      const dx=x-side87.x,dz=z-side87.z,co=Math.cos(side87.angle),si=Math.sin(side87.angle)
      const clearance=Math.hypot(Math.max(0,Math.abs(dx*co-dz*si)-.938),Math.max(0,Math.abs(dx*si+dz*co)-2.355))
      if(clearance<5)pass87.add(edge.reverse)
      assert.ok(clearance>1.155,'안암로 87 side car '+[x,z,clearance])
    }
  }
  assert.equal(pass87.size,2)
  const passing=new Set()
  for(const edge of edges.filter(e=>e.segment.road[5]==='고려대로26길')){
    for(let station=0;station<=edge.length;station+=.12){
      const [x,z]=lanePoint(edge,0,station)
      const dx=x-truck86.x,dz=z-truck86.z,co=Math.cos(truck86.angle),si=Math.sin(truck86.angle)
      if(Math.abs(dx*si+dz*co)>2.553||Math.abs(dx*co-dz*si)>6)continue
      passing.add(edge.reverse)
      assert.ok(Math.abs(dx*co-dz*si)>.87+1.16,'lane overlaps parked truck at '+[x,z])
    }
  }
  assert.equal(passing.size,2)
  const inbound=edges.filter(e=>e.segment.road===road)
  assert.ok(inbound.length>2)
  for(const e of inbound){
    assert.ok(e.fx<0&&e.fz<0&&!e.reverse)
    assert.deepEqual(e.lanes,[0])
    assert.ok(e.moves.length>0)
  }
  for(const [at,d] of [[fromAnam,27.96],[fromNorth,21.79],[fromWest,21.16]]){
    const [x,z]=at(0,d),[tx,tz]=at(0,0)
    const pose=motion.move({x,z,y:geo.meshHeight(x,z),angle:Math.atan2(tx-x,tz-z)},d,0,'walk')
    assert.ok(!pose.blocked&&Math.hypot(pose.x-tx,pose.z-tz)<.035,JSON.stringify(pose))
  }
  for(const [at,length] of [[toFork,forkLength],[toGrill,15.402],[toSpur,Math.hypot(5.6,2)],[serviceLane,34.21]]){
    for(const direction of [-1,1]){
      const [x,z]=at(0,direction===1?0:length),[tx,tz]=at(0,direction===1?length:0)
      const pose=motion.move({x,z,y:geo.meshHeight(x,z),angle:Math.atan2(tx-x,tz-z)},length,0,'walk')
      assert.ok(!pose.blocked&&Math.hypot(pose.x-tx,pose.z-tz)<.035,JSON.stringify({x,z,tx,tz,pose}))
    }
  }
  const {rampPoint,rampY,stop,arcEnd,half,rampVan,cones}=await server.ssrLoadModule('/src/chamsari-ramp49-layout.ts')
  for(const [x,z] of [[rampVan.x,rampVan.z],...cones.map(d=>serviceLane(3.686,d))])
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  for(let u=0;u<21;u+=.3){
    const [x,z]=serviceLane(u,33.12)
    assert.ok(!geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8),'blocked sidewalk '+u)
  }
  for(const mode of ['walk','drive']){
    const end=mode==='walk'?stop-.49:stop-2.92
    const stations=[-2,...Array.from({length:Math.ceil(end/.5)},(_,i)=>i*.5),end]
    const [x,z]=rampPoint(-2)
    let at={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const s of [...stations.slice(1),...stations.slice(0,-1).reverse()]){
      const [tx,tz]=rampPoint(s)
      const angle=Math.atan2(tx-at.x,tz-at.z)
      at=motion.move({...at,angle},Math.hypot(tx-at.x,tz-at.z),0,mode)
      assert.ok(!at.blocked&&Math.hypot(tx-at.x,tz-at.z)<.035,JSON.stringify({mode,s,at,tx,tz}))
      if(s>=0)assert.ok(Math.abs(at.y-rampY(s))<.02,JSON.stringify({mode,s,at}))
    }
  }
  for(const s of [.5,6,11,14,arcEnd,stop-1])for(const sign of [-1,1]){
    const [x,z]=rampPoint(s,sign*(half-.18))
    assert.ok(geo.hitsBuilding(x,z,rampY(s),.22,1.8),'ramp curb '+[s,sign])
  }
  const [upperX,upperZ]=rampPoint(arcEnd)
  assert.ok(geo.surfaceHeight(upperX,upperZ,24.4)>24)
  assert.ok(geo.hitsBuilding(...rampPoint(stop-.1),rampY(stop),.22,1.8))
  for(const {u,d,x,z} of lot49Cars){
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
    assert.ok(pavingBlocks(...serviceLane(u+.89,d+2.34),.04))
  }
  for(const u of lot49Stops)assert.ok(pavingBlocks(...serviceLane(u,25.226),.21))
  for(const [u,d] of [[3.515,17.34],[21.49,16],[11,26.08]])assert.ok(pavingBlocks(...serviceLane(u,d),.21))
  for(let u=4.3;u<21;u+=.17){
    const [x,z]=serviceLane(u,17.42)
    assert.ok(!geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  }
  for(const p of [grillBoard,...lanePosts]){
    assert.ok(geo.hitsBuilding(...p,geo.meshHeight(...p),.21,1.8))
    for(const edge of edges){
      if(Math.hypot(edge.x-p[0],edge.z-p[1])>edge.length+3)continue
      for(let d=0;d<=edge.length;d+=.1){
        const [x,z]=lanePoint(edge,0,d)
        assert.ok(Math.hypot(x-p[0],z-p[1])>(p===grillBoard?1.52:1.234),JSON.stringify({p,x,z}))
      }
    }
  }
  // The two poles stand on opposite sides of the restaurant.
  const {kimchi,kimchiEdge,kimchiPoint}=await server.ssrLoadModule('/src/chamsari-coffee-layout.ts')
  assert.ok(posts[0][0]>kimchiPoint(kimchiEdge,0)[0])
  assert.ok(posts[1][0]<kimchiPoint(kimchi.plan.right,0)[0])
  for(const p of [...posts,...rails.map(d=>fromAnam(railU,d))]){
    assert.ok(pavingBlocks(...p,.21))
    assert.ok(geo.hitsBuilding(...p,geo.meshHeight(...p),.21,1.8))
  }
  for(const d of rails)assert.ok(!pavingBlocks(...fromAnam(-2.967,d),.22))
  const seen=new Set(),kinds=new Set()
  const tile=()=>({tri(a,b,c,_,normal,kind,index){
    assert.equal(kind,37)
    const dx=b[0]-a[0],dz=b[2]-a[2]
    assert.ok(dz*(c[0]-a[0])-dx*(c[2]-a[2])>0)
    if(index===anamSign('anamInward',0))assert.ok(dx>0&&dz<0)
    if(index===anamSign('yeopsariNoEntry',0))assert.ok(dx<0&&dz>0)
    if(index===anamSign('youthRoadOneWay',0)||index===anamSign('youthRoadDirection',0))assert.ok(dx<0)
    seen.add(index)
  }})
  yeopsariPaving(geo,tile,(ring,y,_,kind)=>{
    assert.ok(ring.flat().every(Number.isFinite)&&y>.175&&y<.238)
    kinds.add(kind)
  },0)
  for(const kind of [47,47.21,49.06,49.12,49.18,58,59])assert.ok(kinds.has(kind))
  for(const label of ['anamInward','yeopsariNoEntry','anamSenior','sungryeSlowZone','anamStart','anamEnd','yeopsariSpeed','youthRoadOneWay','youthRoadDirection'])
    assert.ok(seen.has(anamSign(label,0)))
})
