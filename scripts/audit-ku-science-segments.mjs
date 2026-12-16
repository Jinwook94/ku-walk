// Run in ku-walk. --list prints the inventory without moving.
// A parallel line tests nearby space only, not a connection to the original ends.
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'
import {scienceBoundary as boundary} from './ku-audit/science-samples.mjs'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
try {
  const {Geography,ringContains}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {scienceRoad,detour}=await server.ssrLoadModule('/src/ku-sci-f-access.ts')
  const data=JSON.parse(readFileSync('public/world/korea-university.json'))
  const views=JSON.parse(readFileSync('docs/ku-science/views.json'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const roads=data.roads.map((r,i)=>({road:scienceRoad(r),source:data.roadSources[i]})).filter(r=>r.road)
  roads.push({road:detour})
  const users=new Map()
  for(const item of roads){
    const coords=item.road[6]
    item.points=[]
    for(let i=0;i<coords.length;i+=2){
      const p=coords.slice(i,i+2)
      item.points.push(p)
      users.set(String(p),(users.get(String(p))??0)+1)
    }
  }

  function probe(points){
    const [x,z]=points[0]
    let pos=motion.place(x,z,geo.rawHeight(x,z),0,'walk')
    if(!pos)return 'start'
    for(const [u,v] of points.slice(1)){
      const angle=Math.atan2(u-pos.x,v-pos.z),d=Math.hypot(u-pos.x,v-pos.z),n=Math.ceil(d/.25)
      for(let j=0;j<n;j++){
        pos=motion.move({...pos,angle},d/n,0,'walk')
        if(pos.blocked)return [pos.x,pos.z]
      }
      if(Math.hypot(u-pos.x,v-pos.z)>.1)return 'slip'
    }
    return 'ok'
  }

  for(const [i,{road,source,points}] of roads.entries()){
    let start=0
    for(let j=1;j<points.length;j++){
      if(j<points.length-1&&users.get(String(points[j]))===1)continue
      const seg=points.slice(start,j+1),id=i+'.'+start
      start=j
      if(!seg.some(([x,z])=>ringContains(boundary,x,z)))continue
      const [x,z]=seg[Math.floor(seg.length/2)],dist=v=>Math.hypot(x-v.camera[0],z-v.camera[1])
      const key=views.reduce((a,b)=>dist(a)<=dist(b)?a:b).key
      const row={id,key,kind:road[0],layer:road[3],name:road[5],osm:source?.[0],highway:source?.[1]?.highway,seg}
      if(!process.argv.includes('--list')){
        row.f=probe(seg)
        row.b=probe(seg.slice().reverse())
        if(row.f!=='ok'||row.b!=='ok'){
          const [u,v]=seg[0],[U,V]=seg.at(-1),a=Math.atan2(U-u,V-v)
          for(const d of [.75,-.75,1.5,-1.5,2.5,-2.5]){
            const path=seg.map(([x,z])=>[x+d*Math.cos(a),z-d*Math.sin(a)])
            if(probe(path)==='ok'&&probe(path.reverse())==='ok'){
              row.parallel=d
              break
            }
          }
        }
      }
      console.log(JSON.stringify(row))
    }
  }
} finally {
  await server.close()
}
