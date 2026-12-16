import {DataUtils} from 'three'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import {createServer} from 'vite'

test('KU student routes, roster and animated assets',async t=>{
  const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {createWalkLoops,onMainRoad}=await server.ssrLoadModule('/src/pedestrian-paths.ts')
  const {studentProportions,studentClearance,studentModels,studentDyes,assignStudents,eyelidClosure,curbPose,studentGaze}=await server.ssrLoadModule('/src/ku-students.ts')
  const {campusLocal}=await server.ssrLoadModule('/src/ku-campus-layout.ts')
  for(const [model,min,median,max] of [[0,1.654,1.772,1.915],[1,1.57,1.65,1.74]]){
    const at=(q,frame=.5)=>studentProportions(model,q,frame)
    for(const [q,y] of [[0,min],[.5,median],[1,max]])assert.ok(Math.abs(at(q).height-y)<1e-6)
    for(let j=1;j<=100;j++)assert.ok(at(j/100).height>=at((j-1)/100).height)
    assert.equal(at(.5,0).height,at(.5,1).height)
    assert.ok(at(.5,0).width<at(.5,1).width)
    assert.ok(at(.5,0).depth<at(.5,1).depth)
    assert.deepEqual(at(.75),studentProportions(model+4,.75,.5))
  }
  const geo=new Geography(JSON.parse(readFileSync('public/world/korea-university.json')))
  const loops=await createWalkLoops(geo)
  const science=loops.filter(loop=>loop.centerX< -630 && loop.centerZ>380)
  assert.equal(loops.length-science.length,16,loops.map(l=>l.name).join(','))
  assert.equal(science.length,13,science.map(l=>l.name).join(','))
  const {local:hanaLocal}=await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
  const hana=science.filter(loop=>loop.wander)
  assert.equal(hana.reduce((sum,loop)=>sum+loop.people,0),47,'preserve plaza population')
  const destinations=[[-52,-29],[9,9],[73,-39],[4,-54]]
  const routes=new Set()
  for(const [u,v] of destinations){
    const route=hana.find(({frames})=>frames.some((x,i)=> {
      if(i%4!==0)return false
      const [a,b]=hanaLocal(x,frames[i+2])
      return Math.hypot(a-u,b-v)<3
    }))
    assert.ok(route,'unserved plaza destination '+[u,v])
    routes.add(route)
  }
  assert.equal(routes.size,destinations.length,'different journeys to stairs, library, hill and north crossing')
  for(const {frames,name} of science){
    for(let i=0;i<frames.length;i+=4){
      const [x,y,z]=frames.subarray(i,i+3)
      assert.ok(!geo.hitsBuilding(x,z,y,.28,1.8),name+' blocked at '+[x,z])
    }
  }
  const {groveLift,grovePoint,groveRails,booth,groveLamps}=await server.ssrLoadModule('/src/ku-gate-inner-layout.ts')
  const {campusWorld}=await server.ssrLoadModule('/src/ku-campus-layout.ts')
  const east=loops.find(loop=>loop.name==='호랑이길 동편')
  assert.ok(east)
  let highSteps=0
  for(let i=0;i<east.frames.length;i+=4){
    const [x,y,z]=east.frames.subarray(i,i+3)
    const [u,v]=campusLocal(x,z)
    const lift=groveLift(u,v)
    assert.ok(lift!==undefined && Math.abs(y-geo.meshHeight(x,z)-lift-.012)<.015,'off path at '+[u,v])
    assert.ok(!geo.hitsBuilding(x,z,y,.23,1.8),'blocked at '+[u,v])
    if(lift>1)highSteps++
  }
  assert.ok(highSteps>20,'students must use both sides of the elevated walk')
  for(const p of [booth,...groveLamps,groveRails[1][1],grovePoint(12,1.53)]){
    const [x,z]=campusWorld(...p)
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z)+.33,.22,1.8),'missing fixture at '+p)
  }
  const {createStudentFlow,studentRoster,walkerOffset,pathDistance}=await server.ssrLoadModule('/src/ku-student-flow.ts')
  const paths=loops.map((loop,seed)=>({loop,walkers:Array.from({length:loop.people},(_,i)=>({
    offset:walkerOffset(loop,seed,i),loop,x:0,y:0,z:0,last:0,
  }))}))
  const flow=createStudentFlow(paths),walkers=paths.flatMap(p=>p.walkers)
  const visits=studentRoster(paths,()=>.25)
  assert.equal(new Set(visits).size,walkers.length)
  assert.ok(visits.some((person,i)=>person.loop!==walkers[i].loop),'plaza destinations must vary')
  for(const [i,person] of visits.entries()){
    if(!person.loop.wander)assert.equal(person,walkers[i])
  }
  // Five minutes of traffic on the actual sampled pavements. Compare with
  // uninterrupted walking at the same start positions and timestamps.
  const friends=new Set(),glances=new Set()
  const libraryLanes=new Set(),plazaWalkers=new Set()
  function closest(time,adjusted){
    let min=1
    for(let i=0;i<walkers.length;i++){
      const w=walkers[i],{loop}=w,data=loop.frames
      const d=adjusted?flow.distance(w):pathDistance(time,w.offset)
      if(adjusted){
        if(time>0 && (d<=w.last || d-w.last>.22))throw Error('Invalid speed on '+loop.name)
        w.last=d
      }
      const f=d%loop.length/loop.spacing,a=4*Math.floor(f),b=(a+4)%data.length,u=f%1
      w.x=data[a]+u*(data[b]-data[a])
      w.y=data[a+1]+u*(data[b+1]-data[a+1])
      w.z=data[a+2]+u*(data[b+2]-data[a+2])
      if(adjusted){
        const {side,look}=flow.state(w)
        if(loop.wander && Math.abs(side)>.18)plazaWalkers.add(w)
        if(Math.abs(look)>.95)glances.add(w)
        if(side){
          const turn=data[b+3]-data[a+3]
          const yaw=data[a+3]+u*Math.atan2(Math.sin(turn),Math.cos(turn))
          const ground=geo.meshHeight(w.x,w.z)
          w.x+=Math.cos(yaw)*side
          w.z-=Math.sin(yaw)*side
          w.y+=geo.meshHeight(w.x,w.z)-ground
          if(side>.85)friends.add(w)
          assert.ok(studentClearance(w.x,w.z) && !onMainRoad(geo,w.x,w.z) && geo.walkable(w.x,w.z),loop.name+' '+w.x+','+w.z)
        }
      }
      if(adjusted && loop.wander){
        const [u,v]=hanaLocal(w.x,w.z)
        if(Math.abs(u-30)<.15 && v> -20 && v< -9)libraryLanes.add(Math.floor(v/2))
      }
      for(let j=0;j<i;j++){
        const q=walkers[j],dx=q.x-w.x
        if(Math.abs(dx)>1 || Math.abs(q.y-w.y)>.55)continue
        const dz=q.z-w.z
        min=Math.min(min,dx*dx+dz*dz)
      }
    }
    return Math.sqrt(min)
  }
  const {politicalGatePoint}=await server.ssrLoadModule('/src/ku-political-gate-layout.ts')
  const [gx,gz]=politicalGatePoint(0,0)
  const rear=walkers.filter(w=>w.loop.name.startsWith('정경대 후문'))
  const {tigerCenter}=await server.ssrLoadModule('/src/ku-tiger-layout.ts')
  const {libraryEntryDoorView}=await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const {haesongCourtView}=await server.ssrLoadModule('/src/ku-haesong-layout.ts')
  const areas=[
    ['호상',tigerCenter],['중앙도서관',libraryEntryDoorView],
    ['해송법학도서관',haesongCourtView],['경영본관',[-77.4,-54.2]],['민주광장',[-295,261]],
    ['참살이길 북단',[-546,407]],['참살이길 상점가',[-542,506]],['안암오거리 진입부',[-534,727]],
    ['옆살이길',[-495,447]],['춘자',[-473,600]],['고려대로24길',[-523,497]],
    ['자연계 정문',[-719,399]],['하나스퀘어',[-846,504]],['과학도서관',[-810,549]],
    ['미래융합기술관',[-695,560]],['공학관',[-855,605]],['학생회관',[-661,690]],
  ].map(([name,[x,z]])=>({name,x,z,min:Infinity,total:0}))
  for(const loop of loops)assert.ok(loop.length>=120,loop.name)
  // Track one student from the gate, using the same distance and sampled
  // geometry as the renderer. Check the landmarks in walking order.
  const student=rear[0],stops=[[gx,gz],tigerCenter,libraryEntryDoorView,haesongCourtView]
  let reached=0
  const uphill=walkers.filter(w=>w.loop.name.startsWith('안암역'))
  const hillside=[
    ['안암역',-548,350],['개운사길',-557,190],['안암학사',-553,-80],
    ['기숙사 숲길',-630,-150],['화정체육관',-861,-256],
  ].map(([name,x,z])=>({name,x,z,min:Infinity,total:0}))
  function nearStop(w,x,z,radius){
    const {frames,spacing,length}=w.loop
    const i=4*Math.floor(flow.distance(w)%length/spacing)
    return Math.hypot(frames[i]-x,frames[i+2]-z)<radius
  }
  let uphillStop=0
  const gates=walkers.filter(w=>w.loop.name.startsWith('정문'))
  const passages=new Set()
  let minRear=Infinity,sumRear=0
  let before=1,after=1
  for(let tick=0;tick<7200;tick++){
    const time=tick/10
    flow.update(time,.1)
    if(reached<stops.length && nearStop(student,stops[reached][0],stops[reached][1],10))reached++
    const stop=hillside[uphillStop]
    if(stop && nearStop(uphill[0],stop.x,stop.z,20))uphillStop++
    if(tick>=3000)continue
    before=Math.min(before,closest(time,false))
    after=Math.min(after,closest(time,true))
    if(tick%10===0)for(const area of areas){
      const count=walkers.filter(w=>Math.hypot(w.x-area.x,w.z-area.z)<22).length
      area.min=Math.min(area.min,count)
      area.total+=count
    }
    if(tick%10===0)for(const area of hillside){
      const count=uphill.filter(w=>Math.hypot(w.x-area.x,w.z-area.z)<35).length
      area.min=Math.min(area.min,count)
      area.total+=count
    }
    const nearby=rear.filter(w=>Math.hypot(w.x-gx,w.z-gz)<14).length
    minRear=Math.min(minRear,nearby)
    sumRear+=nearby
    for(const w of gates){
      const [u,v]=campusLocal(w.x,w.z)
      if(Math.abs(v)<1){
        assert.ok(Math.abs(u)>6.3 && Math.abs(u)<8.4,'outside side opening '+[u,v])
        const prev=w.previousV
        if(prev!==undefined && prev*v<0)passages.add(Math.sign(u)+','+Math.sign(v))
      }
      w.previousV=v
    }
  }
  t.diagnostic('Rear gate within 14m '+JSON.stringify({minRear,mean:sumRear/3000}))
  assert.equal(uphillStop,hillside.length,'station → dormitory → gym')
  for(const {name,min,total} of hillside){
    t.diagnostic(name+' within 35m '+JSON.stringify({min,mean:total/300}))
    assert.ok(min>=1 && total/300>=2,name)
  }
  assert.equal(reached,stops.length,'rear gate → statue → library → law library')
  for(const {name,min,total} of areas){
    t.diagnostic(name+' within 22m '+JSON.stringify({min,mean:total/300}))
    assert.ok(min>=2 && total/300>=3,name)
  }
  assert.ok(minRear>=3 && sumRear/3000>=4)
  assert.equal(passages.size,4,'both directions through each side opening')
  t.diagnostic('Closest path walkers in metres '+JSON.stringify({before,after,pairs:friends.size,glances:glances.size}))
  t.diagnostic('Plaza walkers using lateral space '+plazaWalkers.size+', library crossing bands '+libraryLanes.size)
  assert.ok(plazaWalkers.size>=38 && libraryLanes.size>=4,'library traffic collapsed into a queue')
  assert.ok(friends.size>=6)
  assert.equal(glances.size,2*friends.size)
  assert.ok(after>=.6,'Overlapping students '+after)
  const people=loops.reduce((n,l)=>n+l.people,0)
  for(const {name,frames} of loops){
    for(let i=0;i<frames.length;i+=4){
      const [u,v]=campusLocal(frames[i],frames[i+2])
      assert.ok(Math.hypot(u+.6,v-43.2)>9.4,name+' fountain')
      for(const urn of [-3.75,-1.25,1.25,3.75])assert.ok(Math.hypot(u-urn,v-5.1)>.84,name+' planter')
    }
    assert.ok(frames.every(Number.isFinite),name)
    for(let i=1;i<frames.length;i+=4)assert.ok(Math.abs(frames[i]-frames[(i+4)%frames.length])<.24,name)
  }
  for(const total of [people,people+2,people+12,200,240]){
    const cast=Array.from({length:total},()=>({model:-1}))
    const snapshot=assignStudents(cast)
    const copy=Array.from({length:total},()=>({model:-1}))
    assignStudents(copy)
    assert.deepEqual(copy,cast)
    assert.equal(new Set(cast.map(p=>[p.model,...p.outfit].join(','))).size,total)
    assert.equal(new Set(cast.map(p=>p.traits.slice(0,2).join(','))).size,total)
    for(const p of cast)assert.ok(p.traits.every(n=>Math.abs(n)<=1))
    assert.equal(snapshot.backpacks,cast.filter(p=>p.outfit[3]).length)
    assert.ok(Math.abs(snapshot.backpacks-(total-snapshot.crimson-snapshot.black)/2)<=1)
    for(const {model,outfit} of cast){
      assert.ok(outfit.every(i=>studentDyes[i]))
      assert.equal(outfit[0]===0,model>=4)
      if(model>=4)assert.equal(outfit[3],0)
    }
    const wearers=cast.filter(p=>p.glasses)
    assert.ok(Math.abs(wearers.length-total/4)<=4)
    for(const style of [1,2]){
      const group=wearers.filter(p=>p.glasses===style)
      for(const gender of [0,1])assert.ok(group.some(p=>p.model%2===gender))
      for(const bag of [true,false])assert.ok(group.some(p=>p.model<4 && !!p.outfit[3]===bag))
    }
    if(total===240)t.diagnostic('Glasses by style '+[1,2].map(style=>wearers.filter(p=>p.glasses===style).length))
    const names=cast.map(p=>studentModels[p.model])
    assert.equal(new Set(names).size,studentModels.length)
    assert.equal(cast.filter(p=>p.model%2===0).length,snapshot.male)
    assert.equal(names.filter(n=>n.includes('crimson')).length,snapshot.crimson)
    assert.equal(names.filter(n=>n.includes('black')).length,snapshot.black)
    assert.equal(snapshot.crimson+snapshot.black,Math.round(.3*total))
    assert.equal(snapshot.crimson,Math.round(.7*Math.round(.3*total)))
  }
  assert.equal(eyelidClosure(0,0),0)
  assert.equal(eyelidClosure(.08,0),1)
  assert.equal(eyelidClosure(.26,0),0)
  assert.equal(eyelidClosure(.08,.37),0)
  assert.ok(eyelidClosure(.04,0)>0 && eyelidClosure(.04,0)<1)
  for(const side of [-1,1]){
    const gaze=studentGaze(.1,0,0,false,side)
    assert.ok(gaze.head*side>.5 && gaze.eyes*side>.2)
  }
  assert.ok(studentGaze(.1,0,0,false).eyes>.1)
  assert.ok(studentGaze(.1,0,0,false).head<.02)
  assert.ok(studentGaze(.6,0,0,false).head>.2)
  assert.ok(studentGaze(2,0,-1,false).head<-.2)
  const {seatMotion}=await server.ssrLoadModule('/src/ku-jayu-students.ts')
  for(const name of studentModels){
    const stem='public/pedestrians/'+name
    const data=readFileSync(stem+'.bin')
    const meta=JSON.parse(data.toString('utf8',4,4+data.readUInt32LE()))
    assert.ok(meta.frames>=32 && meta.near>meta.far && meta.far>0 && meta.joints>0,name)
    const varsity=name.includes('crimson') || name.includes('black')
    assert.equal(Number.isInteger(meta.jacketTile),varsity,name)
    const align=n=>Math.ceil(n/4)*4
    const offset=4+align(data.readUInt32LE())+align(meta.verts*6)+align(meta.verts*3)+meta.verts*8
    const tiles=data.subarray(offset,offset+meta.verts)
    assert.ok(Number.isInteger(meta.faceTile) && meta.faceTile>0 && meta.faceTile<18,name)
    assert.ok(!tiles.includes(meta.faceTile),name+' portrait must replace the skin overlay')
    assert.ok(meta.blinkCount>0 && meta.visibility,name)
    if(varsity)assert.equal(meta.apparel[meta.jacketTile],0)
    let index=offset+align(meta.verts)+8*meta.verts
    for(const count of [meta.near,meta.far]){
      const layers=new Set()
      for(let j=0;j<count;j++)layers.add(meta.apparel[tiles[data.readUInt16LE(index+j*2)]])
      for(const layer of varsity?[0,2,3]:[0,1,2,3,4])assert.ok(layers.has(layer),name+' layer '+layer)
      assert.ok(!layers.has(undefined))
      index+=align(count*2)
    }
    const {neck,eyeTile,head,eye,restCycle,restFrames}=meta.attention
    assert.ok(neck>0 && neck+5<meta.joints && tiles.includes(eyeTile))
    assert.ok(eye[0]>0 && eye[2]>head[2] && head[1]<meta.height)
    const rows=meta.frames+restFrames+2
    const animation={image:{width:meta.joints*3,data:new Uint16Array(data.buffer,data.byteOffset+index,rows*meta.joints*12)}}
    const motion=seatMotion({...meta,animation},name==='ku-blouse'?'nap':name==='ku-shirt'?'study':'speak',1.7)
    const baked=motion.animation.image.data
    assert.ok(baked.every(v=>(v&0x7c00)!==0x7c00),name+' finite seated transforms')
    const stride=meta.joints*12
    assert.notDeepEqual(baked.slice(0,stride),baked.slice(8*stride,9*stride),name+' animated seat')
    const hip=meta.attention.legs[0].start*12
    assert.deepEqual(baked.slice(hip,hip+36),baked.slice(8*stride+hip,8*stride+hip+36),name+' stationary legs')
    motion.animation.dispose()
    const step=seatMotion({...meta,animation},'chat',1.7,.16)
    for(const {start,points} of meta.attention.legs){
      const foot=step.animation.image.data.subarray((start+2)*12,(start+3)*12)
      const soleY=DataUtils.fromHalfFloat(foot[4])*points[2][0]+DataUtils.fromHalfFloat(foot[6])*points[2][2]+DataUtils.fromHalfFloat(foot[7])
      assert.ok(Math.abs((soleY-step.pelvis.y)*1.7/meta.height+.108+.16)<.025,name+' step foot height')
    }
    step.animation.dispose()
    const row=n=>data.subarray(index+meta.joints*n*24,index+meta.joints*(n+1)*24)
    assert.ok(row(0).equals(row(meta.frames)),name+' walk seam')
    assert.ok(row(meta.frames+1).equals(row(rows-1)),name+' idle seam')
    assert.ok(!row(meta.frames+1).equals(row(meta.frames+5)),name+' breathing')
    const wait=t=>curbPose(t,23,.45,meta.frames,restFrames,restCycle)
    assert.deepEqual(wait(0),{frame:meta.frames,turn:0})
    assert.deepEqual(wait(23),{frame:meta.frames,turn:1})
    assert.ok(wait(1).turn>0 && wait(1).turn<1)
    for(let n=0;n<=2300;n++){
      const {frame}=wait(n/100)
      assert.ok(frame>=meta.frames && frame<rows)
    }
    const lids=index+meta.joints*rows*24
    const visibility=lids+meta.blinkCount*8
    const traits=visibility+align(meta.verts)
    assert.equal(data.length,traits+align(meta.traitCount*14),name)
    assert.equal(meta.hairTile,varsity?16:22)
    assert.match(meta.hairTint,/^#[0-9a-f]{6}$/i)
    for(const offset of [1,8,9])assert.ok(!tiles.includes(meta.hairTile+offset),name+' overlapping hair texture')
    assert.ok(meta.traitCount>0 && tiles.includes(meta.hairTile))
    const axes=[0,0]
    for(let k=0;k<meta.traitCount;k++){
      const at=traits+14*k
      const v=data.readUInt16LE(at)
      assert.ok(v<meta.verts && !meta.apparel[tiles[v]] && tiles[v]!==meta.jacketTile)
      if(tiles[v]!==0)continue
      for(const axis of [0,1]){
        const start=at+2+axis*6
        if([1,3,5].some(j=>data[start+j]!==128))axes[axis]++
      }
    }
    assert.ok(axes.every(n=>n>200),name+' morphs')
    const sides=new Set()
    for(let i=lids;i<visibility;i+=8){
      const vertex=data.readUInt16LE(i)
      assert.equal(tiles[vertex],0,name+' eyelid offset must belong to skin')
      const x=data.readInt16LE(4+align(data.readUInt32LE())+vertex*6)
      if(Math.abs(data.readInt16LE(i+4))>100)sides.add(Math.sign(x))
    }
    assert.ok(sides.has(1) && sides.has(-1),name+' both eyelids must move')
    const ao=data.subarray(visibility,visibility+meta.verts)
    assert.ok(ao.some(v=>v<180) && ao.some(v=>v>245),name+' baked shading')
    if(varsity){
      if(name.includes('black')){
        const positions=4+align(data.readUInt32LE())
        let outer=0
        for(let i=0;i<meta.verts;i++){
          if(tiles[i]!==meta.jacketTile)continue
          const at=offset-meta.verts*8+i*8
          const u=data.readFloatLE(at),v=data.readFloatLE(at+4)
          if(u<.816 || u>.866 || v<.19 || v>.395)continue
          assert.ok(data.readInt16LE(positions+i*6)>0,name+' mirrored inner sleeve patch')
          outer++
        }
        assert.ok(outer>10,name+' outer sleeve shield')
      }
      // First two rows plus the first two cells of row three hold ordinary materials.
      assert.ok(tiles.includes(meta.jacketTile),name)
      assert.ok(tiles.every(i=>i<18),name+' panel must not overwrite a material')
    }
    assert.equal(readFileSync(stem+'.webp').toString('ascii',8,12),'WEBP')
  }
})
