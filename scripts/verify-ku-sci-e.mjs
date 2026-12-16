import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
const {world,local,deck,replaces,forecourt}=await server.ssrLoadModule('/src/ku-sci-e-layout.ts')
const seams=JSON.parse(readFileSync(new URL('../docs/ku-science/seams.json',import.meta.url)))
const seam=id=>{const {x,z}=seams.find(s=>s.id===id);return local(x,z)}
function walk(points,y){
  const [x,z]=world(...points[0])
  let pos=motion.place(x,z,y??geo.rawHeight(x,z),0,'walk')
  assert.ok(pos,'start '+points[0])
  for(const p of points.slice(1)){
    const [a,b]=world(...p),angle=Math.atan2(a-pos.x,b-pos.z)
    const d=Math.hypot(a-pos.x,b-pos.z),steps=Math.ceil(d/.28)
    for(let i=0;i<steps;i++){
      const next=motion.move({...pos,angle},d/steps,0,'walk')
      assert.ok(!next.blocked&&Math.abs(next.y-pos.y)<.36,
        'at '+local(pos.x,pos.z).map(v=>v.toFixed(2))+' to '+p+' height '+pos.y+' -> '+next.y)
      pos=next
    }
    assert.ok(Math.hypot(a-pos.x,b-pos.z)<.001)
  }
}
function both(name,points,y){
  test(name,()=>walk(points,y))
  test(name+' reverse',()=>walk([...points].reverse(),y))
}
const front=[[30,-169],[24,-130],[20,-105],[20,-46],[22,-34],[21,-8],[21,33]]
both('BE to Engineering, Creative, New Engineering and Robotics',
  [seam('BE'),[-39,-215],[-46,-211],[-52,-201],[-52,-139],[14,-139],[14,-168],
    ...front,[16,39],[-9,40],[-21,46]])
both('CE through forecourt',[seam('CE'),[48,-195],[-8,-176],[3,-169],...front])
both('EF corner and drop-off',[[10,-4],[20,-4],[28,32],seam('EF')])
both('Rear path and lab',[[-52,-139],[-25,-139],[-20,-137],[-20,-115],[-20,-47],[-28,-39],[-28,-12],[-25,-12]])
both('E01 upper enclosed link',[[-48,-214],[-34,-214]],deck)
both('Creative entry ramp',[[21,-98],[15,-98]])
test('substitution and collision',()=>{
  assert.deepEqual(data.buildings.filter(replaces).map(b=>b[4]),['공학관','창의관','신공학관','로봇융합관'])
  for(const uv of [[-24,-190],[-27,-150],[0,-60],[-5,2],[-38,54],[-40,-114]]){
    const [x,z]=world(...uv)
    assert.equal(motion.place(x,z,geo.rawHeight(x,z),0,'walk'),undefined,uv.join())
  }
})
both('Creative step treads',[[17,-97],[14.4,-97]])
both('Creative side ramp',[[18,-92],[14.3,-92]])
both('Robotics front door',[[-9,40],[-17,44],[-23,46],[-24.8,47]])
test('third-floor landing, canopy clearance and closed walls',()=>{
  const y=(u,v)=>geo.surfaceHeight(...world(u,v),33)
  assert.ok(Math.abs(y(-25,-12)-y(10,-12)-8.6)<.2)
  assert.ok(Math.abs(y(14.6,-97)-25.36)<.01)
  for(const [u,v] of [[-40,-214],[-52,-151]]){
    const [x,z]=world(u,v)
    assert.equal(geo.hitsBuilding(x,z,y(u,v),.22,1.8),false)
    assert.equal(geo.hitsBuilding(x,z,y(u,v),.22,6),true)
  }
})
test('visible floors follow motion heights along terrace, stairs and forecourt',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const faces=[]
  const batch={
    tri(a,b,c,t,n){
      assert.ok([...a,...b,...c].every(Number.isFinite))
      if(n[1]>.85)faces.push([a,b,c])
    },
    quad(a,b,c,d,t,n){this.tri(a,b,c,t,n);this.tri(a,c,d,t,n)}
  }
  draw({geo,tile:()=>batch,pave(){}})
  for(const point of [[-20.46,-114.5],[-20.46,-112],[-20,-105],[-20,-99],[-20,-86],[-52.3,-149.8],[-40.2,-214.1],[-20.1,-69.4],[-27.9,-16.1],
    [14.51,-97.1],[15.17,-97.1],[15.6,-97.1],[16.4,-92.1],[-21.3,46.8],
    [-23.5,-143.2],[-20,-142.45],[-21.7,-140.8],[-22.2,-139.3],[29.4,-86.7],[19.1,-5.9],[15.4,37.6],[2,-187]]){
    const [x,z]=world(...point),y=geo.surfaceHeight(x,z,geo.rawHeight(x,z))
    const surfaces=[]
    for(const [[u,h,v],[a,b,c],[d,e,f]] of faces){
      const det=(a-u)*(f-v)-(c-v)*(d-u)
      if(Math.abs(det)<1e-7)continue
      const s=((x-u)*(f-v)-(z-v)*(d-u))/det,t=((z-v)*(a-u)-(x-u)*(c-v))/det
      if(s>=0&&t>=0&&s+t<=1)surfaces.push(h+s*(b-h)+t*(e-h))
    }
    assert.ok(surfaces.some(h=>Math.abs(h-y)<.07),point+' floor '+y+' mesh '+surfaces)
  }
})
both('E01 underpass to CE via building north side',
  [seam('BE'),[-41,-215],[-25,-215],[-6,-215],[34,-218],seam('CE')])
both('E03 courtyard and E05 tunnel',[[-45.2,-185.8],[-52.5,-180],[-52.5,-140],[-45,-143.5],[-25,-142.8]])
both('E07 to E09 road edge',[[32.7,-32],[32.8,-12.8],[33.5,35.4],seam('EF')])
both('New Engineering west and south corner',[[-27,-11],[-27,27],[-23,34],[-11,34],[-9,40]])
test('December traffic stays on the east frontage in both directions',()=>{
  for(const [a,b] of [[-32,33],[33,-32]]){
    const [x,z]=world(28,a),angle=Math.PI/6+(a>b?Math.PI:0)
    const p=motion.place(x,z,geo.rawHeight(x,z),angle,'drive')
    assert.ok(p)
    const end=motion.move({...p,angle},Math.abs(a-b),0,'drive')
    assert.ok(!end.blocked&&Math.abs(local(end.x,end.z)[1]-b)<.05)
  }
})

// Start at the surveyed Industry Hall approach, cross both seam lines
// and visit each public entrance without resetting the walking pose.
const industry=[[-971.4,565.73],[-969,575],[-966,585],[-956.61,602.2],[-946.91,619.33]].map(p=>local(...p))
const entranceRoute=[
  ...industry,seam('BE'),[-39,-215],[-46,-211],[-52,-201],[-52,-139],
  [-25,-139],[-22,-142],[14,-139],[14,-168],[-8,-176],[4,-169],[30,-169],
  [24,-130],[20,-105],[14.5,-98],[20,-98],[20,-46],[22,-34],[21,-8],
  [10,-4],[21,-4],[21,33],[16,39],[-9,40],[-17,44],[-23,46],[-24.8,47]
]
both('Industry Hall to Robotics via all three entrance aprons',entranceRoute)
test('One uninterrupted round trip with rear terrace and Songhyeon side trips',()=>{
  const returnAlong=points=>[...points,...points.slice(0,-1).reverse()]
  const detours=new Map([
    ['-39,-215',returnAlong([[-39,-215],local(-941.42,632.66),[-43.25,-216]])],
    ['-52,-201',returnAlong([[-52,-201],[-53,-194],local(-932.11,661.67)])],
    ['-52,-139',returnAlong([[-52,-139],[-52.5,-140],[-45,-143.5],[-42.3,-139],[-41.8,-131.4],[-46.7,-131.4]])],
    ['-25,-139',returnAlong([[-25,-139],[-20,-137],[-20,-115],[-20,-47],[-28,-39],[-28,-12],[-25,-12]])],
    ['20,-46',returnAlong([[20,-46],[19,-38.5],[7,-38.5],[-10,-38.5],[-18,-38.5],[-28,-39]])],
    ['21,33',returnAlong([[21,33],[30.22,31.04],local(-753.3,813.88)])],
    ['10,-4',returnAlong([[10,-4],[20,-4],[28,32],seam('EF')])]
  ])
  const outward=entranceRoute.flatMap(point=>detours.get(point.join())??[point])
  walk([...outward,...entranceRoute.slice(0,-1).reverse()])
})

test('Court vent, bicycle stands, canopy posts and shelter block at walking height',()=>{
  for(const point of [[-55.6,-196],[10.5,8.8],[14.5,-90],[-17,-140.1],[-28,36],[-47.45,-211.45]]){
    const [x,z]=world(...point)
    assert.equal(geo.hitsBuilding(x,z,geo.rawHeight(x,z),.22,1.8),true,point.join())
  }
})
const views=JSON.parse(readFileSync(new URL('../docs/ku-science/views.json',import.meta.url)))
for(const [id,u,v] of [['E01',-47.3,-216.5],['E03',-52,-189],['E04',-27,-139],['E10',4,31]]){
  const [x,z]=views.find(view=>view.key===id).camera
  both(id+' to adjusted walking viewpoint',[local(x,z),[u,v]])
}

test('Engineering facade keeps twelve bays across and five storeys up in window UVs',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  let found=false
  const batch={tri(){},quad(a,b,c,d,tint,n,kind,style,u,v){
    if(kind!==1||u!==12||v!==5)return
    assert.equal(style,1,"Use separated windows with opaque spandrels")
    assert.equal(a[1],b[1])
    assert.ok(Math.abs(c[1]-b[1]-17.9)<.001)
    assert.ok(Math.abs(Math.hypot(a[0]-b[0],a[2]-b[2])-47)<.001)
    found=true
  }}
  draw({geo,tile:()=>batch,pave(){}})
  assert.ok(found)
})

both('E09 to the inside edge of the Songhyeon turn',[local(-753.3,813.88),[31.6,31.4]])
both('E01 oblique through the underside of the bridge',[local(-941.42,632.66),[-47.8,-216.3]])
both('E04 south porch to the cross canopy',[local(-893.03,688.85),[-27,-142.4]])
both('E10 lattice walk to the edge of the court',[local(-787.77,839.63),[6.9,31]])

test('New Engineering has 22 folded fins with both leaves spanning four upper levels',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const leaves=[],halves=[]
  const batch={quad(){},tri(a,b,c,t,n,kind,style,uv){
    if(kind!==21||style!==0||Math.abs(a[1]-39.07)>.001||b[1]<53)return
    assert.ok(Math.abs(b[1]-a[1]-4*3.6)<.001)
    assert.ok(uv[1][0]>0&&uv[1][1]>0)
    halves.push({a,b,c,uv})
  }}
  draw({geo,tile:()=>batch,pave(){}})
  assert.equal(halves.length,88)
  for(let i=0;i<halves.length;i+=2){
    const left=halves[i],right=halves[i+1]
    assert.deepEqual(left.a,right.a)
    assert.deepEqual(left.c,right.b)
    assert.deepEqual(left.uv[2],right.uv[1])
    assert.ok(right.uv[2][0]>0&&right.uv[2][1]<0)
    const width=Math.hypot(right.c[0]-left.a[0],right.c[2]-left.a[2])
    assert.ok(Math.abs(left.uv[1][0]/14.4-right.uv[2][0]/width)<1e-6)
    leaves.push([local(left.a[0],left.a[2]),local(right.c[0],right.c[2])])
  }
  for(let i=0;i<22;i++){
    const [[u,v],tip]=leaves[2*i]
    const [returnTip,back]=leaves[2*i+1]
    assert.deepEqual(tip,returnTip)
    assert.ok(Math.abs(tip[0]-u-1.31)<.001&&Math.abs(tip[1]-v-1.71)<.001)
    assert.ok(back[0]<u&&back[1]>tip[1])
    assert.ok(Math.abs(tip[1]-(-32.05+i*2.7))<.001)
  }
})

both('E07 along the east pavement to the F hoarding',[local(-787.71,755.92),[34,-11]])
both('Bicycle canopy frontage between the planting and mirror',[[18.2,5],[18.2,27],[18.2,31]])
test('Frontage mirror, hydrant and lamp retain solid bases',()=>{
  for(const point of [[15.65,27.35],[15.7,17.9],[19.7,8.5]]){
    const [x,z]=world(...point)
    assert.equal(geo.hitsBuilding(x,z,geo.rawHeight(x,z),.22,1.8),true,point.join())
  }
})
both('E10 public court between the hedge and lattice',[local(-787.77,839.63),[-3,33]])

both('Bridge centre line through the former obstruction',[[-48,-213.35],[-34,-213.35]],deck)
both('Bridge parallel to the centre line',[[-48,-213],[-33,-213]],deck)
test('Bridge piers obstruct only the lower storey',()=>{
  for(const [u,v] of [[-40.8,-211.1],[-47.45,-211.45]]){
    const [x,z]=world(u,v)
    assert.equal(geo.hitsBuilding(x,z,geo.rawHeight(x,z),.23,1.8),true)
    assert.equal(geo.hitsBuilding(x,z,deck,.23,1.8),false)
  }
})
test('Bridge slab ends exactly on the two facade lines',async()=>{
  const {bridge}=await server.ssrLoadModule('/src/ku-sci-e-layout.ts')
  const signed=([u,v])=>{
    const [x,z]=world(u,v)
    return (x+947.5)*65.1-(z-641.6)*40.3
  }
  assert.ok(bridge.every(p=>signed(p)>=-1e-7&&p[1]<=-210))
  assert.equal(bridge.filter(p=>Math.abs(signed(p))<1e-7).length,2)
  for(const [u,v] of [[-42,-216.9],[-32.1,-213],[-42,-210.24],[-47,-211.8]]){
    const solid=geo.hitsBuilding(...world(u,v),deck,.23,1.8)
    assert.equal(solid,u!==-47,[u,v].join())
  }
})

both('Creative to New Engineering below the connecting bay',[[19,-38.5],[7,-38.5],[-10,-38.5],[-18,-38.5],[-28,-39]])
test('The low edge below the connecting bay clears a walking head',()=>{
  for(let u=-10;u<=5;u+=.25){
    const [x,z]=world(u,-38.5)
    const floor=geo.walkHeight(x,z,geo.rawHeight(x,z))
    assert.ok(floor+1.8<33.5,String(u))
    assert.equal(geo.hitsBuilding(x,z,33.5-1.75,.23,1.8),true)
  }
})
test('Upper door frames stop a walker before the glazing',async()=>{
  const {bridge}=await server.ssrLoadModule('/src/ku-sci-e-layout.ts')
  for(const i of [2,4]){
    const [a,b]=bridge[i],[c,d]=bridge[(i+1)%bridge.length],length=Math.hypot(c-a,d-b)
    const [x,z]=world((a+c)/2+(b-d)*.44/length,(b+d)/2+(c-a)*.44/length)
    assert.equal(geo.hitsBuilding(x,z,deck,.23,1.8),true)
  }
})

both('E01 sightline from the survey to the Engineering corner',[local(-941.42,632.66),[-43.25,-216]])
both('Bridge south rail above both piers',[[-47.75,-211.45],[-40.8,-211.1]],deck)
both('E05 rock garden to the laboratory apron',[local(-910.7,698.2),[-42.3,-139],[-41.8,-131.4],[-46.7,-131.4]])
test('The rocky slope stays west of the laboratory sign and below the court drive',()=>{
  for(const [u,v,solid] of [[-47,-135,true],[-49,-136,true],[-41,-135,false],[-47,-139,false]]){
    const [x,z]=world(u,v)
    assert.equal(geo.hitsBuilding(x,z,geo.rawHeight(x,z),.22,1.8),solid,[u,v].join())
  }
})
both('E03 to the stairwell view along the parking aisle',[local(-932.11,661.67),[-53,-194]])

test('Rear landing joins the promenade without a drop or a steep return slope',()=>{
  for(const u of [-20.9,-20.46,-20]){
    for(const direction of [1,-1]){
      const [x,z]=world(u,direction===1?-115.3:-84.3)
      const angle=Math.PI/6+(direction===1?0:Math.PI)
      let pose=motion.place(x,z,geo.rawHeight(x,z),angle,'walk')
      assert.ok(pose)
      for(let i=0;i<310;i++){
        const next=motion.move({...pose,angle},.1,0,'walk')
        const change=direction*(next.y-pose.y)
        assert.ok(!next.blocked&&change>=-.002&&change<=.009,
          'landing '+local(next.x,next.z)+' height change '+change)
        pose=next
      }
    }
  }
})
test('The laboratory cross stairs have level verges at the tread edges',()=>{
  const height=(u,v)=>geo.surfaceHeight(...world(u,v),30)
  for(let u=-14;u<=14;u+=.5){
    const center=-125.51+(u+14.6)*.6/29.45
    const tread=height(u,center)
    for(const sign of [-1,1]){
      const verge=height(u,center+sign*1.45)
      assert.ok(verge<=tread+.025&&verge>=tread-.31,[u,center,tread,verge].join())
    }
  }
})

test('Robotics portal stops at the forward glass with an open approach',()=>{
  const span=Math.hypot(24.5,25.8)
  for(const [distance,solid] of [[1.8,false],[1.42,true],[.65,true]]){
    const [x,z]=world(-27.15+distance*25.8/span,47-distance*24.5/span)
    assert.equal(geo.hitsBuilding(x,z,27.2,.22,1.8),solid)
  }
})
both('E10 lattice and kerb from the rear approach',[[-23,34],[-16,31],[-3,31],[7,31],[11,33],[17,37],[14,39],[0,39],[-9,40]])
both('E10 at gable end and along the court',[[-26,34],[-23,34],[-21,39],[-21,43],[-23,46]])
test('E10 equipment enclosure follows the crossfall and keeps its open lane',()=>{
  const y=(u,v)=>geo.surfaceHeight(...world(u,v),27)
  for(let u=-14;u<=6;u+=2){
    assert.ok(geo.hitsBuilding(...world(u,28.63),y(u,28.63),.22,1.8))
    assert.ok(Math.abs(y(u,29.5)-y(u,31))<.06)
    assert.ok(y(u,29.5)+1.8<32.9)
  }
  assert.ok(y(4,49)-y(4,41)>2.5)
  for(const [u,v] of [[-28,36.5],[-26,36.6],[-30,39.8]]){
    assert.ok(geo.hitsBuilding(...world(u,v),y(u,v),.22,1.8))
  }
})
both('Robotics entrance beside the name stone and glass rail',
  [forecourt(12,7),forecourt(10,6.4),forecourt(5,6.4),forecourt(4.7,3),forecourt(2,2)])
test('Robotics parapet and plaque block walking into the recess',()=>{
  for(const [s,d] of [[5.5,3],[10,5.6],[6.6,5.65],[8,4],[11,3]]){
    const [x,z]=world(...forecourt(s,d))
    assert.ok(geo.hitsBuilding(x,z,27.2,.22,1.8))
  }
})

test('Robotics front keeps seven rows of six side windows below separate roof glazing',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const [u,v]=forecourt(0,0),[x,z]=forecourt(0,1)
  const rows=new Map()
  let roof=0
  const batch={tri(){},quad(a,b,c,d,t,n,kind){
    if(kind!==22)return
    const [p,q]=local(a[0],a[2])
    if(Math.abs((p-u)*(x-u)+(q-v)*(z-v)-.06)>.001)return
    const width=Math.hypot(a[0]-d[0],a[2]-d[2])
    if(width>30&&a[1]>56)roof++
    if(Math.abs(width-1.1)<.001){
      assert.ok(b[1]<57)
      rows.set(a[1],(rows.get(a[1])??0)+1)
    }
  }}
  draw({geo,tile:()=>batch,pave(){}})
  assert.equal(roof,1)
  assert.deepEqual([...rows.values()],[6,6,6,6,6,6,6])
})
both('E10 alternative camera from the courtyard',[local(-787.77,839.63),[8.6,33]])
both('E10 reverse camera along the lattice',[local(-787.77,839.63),[-13,34]])

both('E01 fork up the short ramp beside Industry',[[-47,-210.5],[-48,-208],[-52,-206.4],[-59.7,-206]])
both('E03 clear aisle between the two grille banks and the tunnel',
  [[-52,-206],[-53.4,-201],[-53.4,-192],[-53.4,-182],[-53.4,-167],[-52.5,-155]])
both('E03 parking edge and both ends of the stair glazing',
  [[-48.3,-202],[-48.3,-190],[-48.3,-176],[-50,-169],[-52,-162]])
both('E03 reverse sightline through the centre of the aisle',
  [local(-932.11,661.67),[-50.9,-186.6],[-51.5,-188]])
test('E03 kerb, slope and return wall stop short of the two public paths',()=>{
  const height=(u,v)=>geo.surfaceHeight(...world(u,v),35)
  for(const point of [[-55,-196],[-55,-180],[-57,-188],[-53,-209.5],[-40.81,-190.8]]){
    assert.ok(geo.hitsBuilding(...world(...point),height(...point),.22,1.8),point.join())
  }
  assert.ok(height(-59.7,-206)>height(-52,-206)+1.3)
  assert.ok(height(-57.4,-188)>height(-53.4,-188)+2)
  for(let v=-201;v<=-165;v++){
    assert.ok(Math.abs(height(-53.4,v)-height(-48.3,v))<.04)
  }
})

async function checkPaving(material,include,areas,pitch,tolerance){
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const kindId=(await server.ssrLoadModule('/src/ku-street-materials.ts'))[material]
  const triangles=[]
  const point=([x,y,z])=>[...local(x,z),y]
  const batch={tri(){},quad(a,b,c,d,tint,normal,kind){
    if(kind!==kindId)return
    const start=point(a)
    if(!include(...start))return
    // Match GeometryBatch.quad's two triangles.
    triangles.push([start,point(b),point(c)],[start,point(c),point(d)])
  }}
  draw({geo,pave(){},tile:()=>batch})
  for(const [left,width,start,length] of areas){
    for(let i=0;i<width;i++)for(let j=0;j<length;j++){
      const u=left+pitch*i,v=start+pitch*j
      const y=geo.surfaceHeight(...world(u,v),35)
      let error=Infinity
      for(const [[x,z,h],[a,b,c],[d,e,f]] of triangles){
        const det=(a-x)*(e-z)-(b-z)*(d-x)
        const p=((u-x)*(e-z)-(v-z)*(d-x))/det,q=((v-z)*(a-x)-(u-x)*(b-z))/det
        if(p>=-1e-6&&q>=-1e-6&&p+q<=1.000001)error=Math.min(error,Math.abs(h+p*(c-h)+q*(f-h)-y))
      }
      assert.ok(error<tolerance,material+' error '+error+' at '+u+','+v)
    }
  }
}

test('E01 climbing branch and E03 aisle have continuous asphalt at walking height',()=>
  checkPaving('kuRoadAsphalt',(u,v)=>u<=-45&&v<=-163,
    [[-59.8,69,-208.9,33],[-54.2,32,-201.8,189]],.2,.05))

test('E04 south landing and approach paving follow the surface to within 3 cm',()=>
  checkPaving('kuAnamGranitePavers',(u,v)=>u< -12&&v> -149&&v< -134,
    [[-23.75,43,-143.6,16],[-23.75,43,-142,28]],.1,.03))

for(const x of [-942.4,-940.1]){
  both('B10 pier to E03 planting pocket via '+x,
    [local(-941.42,632.66),local(x,636),local(x,639),local(-941,643)])
}

both('E03 aligned stair glazing from the parking aisle',[local(-932.11,661.67),[-51.9,-184.9]])
both('E04 rail to the south doors',[[-27,-142.6],[-24,-142.6],[-21.7,-142.6],[-21.7,-143.2]])
both('E04 south landing from the public crossing',[[-21.8,-139],[-21.8,-141.7],[-21.7,-143.1]])
test('E04 has solid return rails and a recessed public door threshold',()=>{
  for(const [u,v] of [[-24,-141.78],[-19.4,-142.8],[-22,-143.61],[-25,-143.55]]){
    const [x,z]=world(u,v)
    assert.ok(geo.hitsBuilding(x,z,geo.surfaceHeight(x,z,33),.2,1.8),u+','+v)
  }
})
test('Engineering stair slot sits before two bays and the upper return',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const panes=[]
  let slot=false,roof=false
  const batch={tri(){},quad(a,b,c,d,t,n,kind){
    const [u,v]=local(a[0],a[2]),[x,z]=local(d[0],d[2])
    const close=(x,y)=>Math.abs(x-y)<.001
    if(close(u,-40.32)&&close(v,-176.2)&&close(z,-179.7)&&kind===22)slot=true
    if(close(u,-40)&&close(v,-166.3)&&close(z,-176.2)&&kind===22)panes.push(a[1])
    if(close(u,-40)&&close(x,-33)&&close(a[1],37.3)&&n[1]>.99)roof=true
  }}
  draw({geo,tile:()=>batch,pave(){}})
  assert.equal(panes.length,5)
  for(const [i,sill] of panes.entries())assert.ok(Math.abs(sill-33.28-3.24*i)<.001)
  assert.ok(slot&&roof)
})

test('Engineering south threshold agrees with all four doors and meets the stair approach',()=>{
  const y=(u,v)=>geo.surfaceHeight(...world(u,v),33)
  for(let i=0;i<=42;i++){
    const u=-23.75+i*.1
    for(const v of [-143.62,-143.24,-142.86,-142.14])assert.ok(Math.abs(y(u,v)-32.71)<.005)
    for(let j=0;j<44;j++){
      const v=-142.2+j*.1
      assert.ok(Math.abs(y(u,v+.1)-y(u,v))<.055)
    }
  }
})

both('E03 path through the gap at the end of the parking row',
  [[-48.6,-177],[-49,-175.6],[-49.1,-172.3],[-50,-169],[-52,-162]])

test('E03 raised planting beds keep the passage and driving aisle separate',()=>{
  for(const [u,v,blocked] of [[-44,-174,true],[-51,-173.35,true],[-49.1,-174,false],[-52.4,-173,false]]){
    const [x,z]=world(u,v)
    assert.equal(geo.hitsBuilding(x,z,geo.surfaceHeight(x,z,35),.2,1.8),blocked,u+','+v)
  }
})

test('E04 glazing remains reflective above the landing and in the side window',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const panes=[]
  const batch={tri(){},quad(a,b,c,d,t,n,kind,style){
    if(kind!==22||style!==2)return
    const [u,v]=local(a[0],a[2])
    if(Math.abs(v+143.67)<.03&&u< -18&&u> -29)panes.push([a[1],b[1]])
  }}
  draw({geo,tile:()=>batch,pave(){}})
  assert.deepEqual(panes,[[32.71,35.38],[33.88,35.25]])
})

test('E03 tree crowns are closed with outward non-degenerate triangles',async()=>{
  const {crown}=await server.ssrLoadModule('/src/ku-sci-e-foliage.ts')
  const {color}=await server.ssrLoadModule('/src/ku-sci-e-geometry.ts')
  const edges=new Map()
  function triangle(a,b,c){
    const [x,y,z]=a,[u,v,w]=b,[p,q,r]=c
    assert.ok(x*(v*r-w*q)+y*(w*p-u*r)+z*(u*q-v*p)>1e-6)
    for(const [i,j] of [[a,b],[b,c],[c,a]]){
      const key=i+'>'+j
      assert.ok(!edges.has(key))
      edges.set(key,j+'>'+i)
    }
  }
  const batch={quad(a,b,c,d){triangle(a,b,c);triangle(a,c,d)}}
  crown(batch,[0,0,0],.68,.48,.63,color('#687337'),261)
  assert.ok(edges.size>0)
  for(const reverse of edges.values())assert.ok(edges.has(reverse))
})

test('E building batches contain the facade, bridge and canopy but exclude road paving',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const {kuRoadAsphalt,kuAnamGranitePavers}=await server.ssrLoadModule('/src/ku-street-materials.ts')
  const counts={bridge:0,canopy:0,glass:0,asphalt:0}
  const building={tri(a,b,c){
    if(a[1]===deck&&b[1]===deck&&c[1]===deck)counts.bridge++
  },quad(a,b,c,d,t,n,kind){
    assert.notEqual(kind,kuRoadAsphalt)
    assert.notEqual(kind,kuAnamGranitePavers)
    if(kind===22)counts.glass++
    if(Math.abs(a[1]-36.23)<.001&&Math.abs(b[1]-36.23)<.001)counts.canopy++
  }}
  const road={tri(){},quad(a,b,c,d,t,n,kind){
    if(kind===kuRoadAsphalt)counts.asphalt++
  }}
  draw({geo,tile:()=>road,buildingTile:()=>building,pave(){}})
  for(const [name,count] of Object.entries(counts))assert.ok(count>0,name)
})

test('Creative Hall has eleven roof spans, six glazed levels and two door pairs under a folded eave',async()=>{
  const {creativeFront}=await server.ssrLoadModule('/src/ku-sci-e-creative.ts')
  const {sides}=await server.ssrLoadModule('/src/ku-sci-e-geometry.ts')
  const {masses}=await server.ssrLoadModule('/src/ku-sci-e-layout.ts')
  const quads=[]
  const ctx={tile:()=>({quad:(a,b,c,d,_,normal,kind)=>{
    const [u,v]=local(a[0],a[2])
    quads.push({u,v,y:a[1],top:c[1],a,b,c,d,normal,kind})
  }})}
  creativeFront(ctx,sides(ctx,masses[3])[0])
  const at=(a,b)=>Math.abs(a-b)<1e-5
  const posts=quads.filter(q=>at(q.u,12.84)&&at(q.y,49.51)&&at(q.top,54.92)&&at(q.normal[0],Math.sqrt(.75)))
  assert.equal(posts.length,12)
  for(const [i,post] of posts.entries())assert.ok(at(post.v-posts[0].v,75*i/11))
  const curtain=quads.find(q=>q.kind===22&&at(q.u,12.065))
  assert.ok(at(curtain.v,-117+150/11)&&at(curtain.top,45.61))
  assert.equal(quads.filter(q=>at(q.u,12.38)&&at(q.top-q.y,.14)&&at(q.normal[0],Math.sqrt(.75))).length,6)
  assert.equal(quads.filter(q=>at(q.u,14.154)&&at(q.y,26.08)).length,4)
  assert.equal(quads.filter(q=>q.kind===34&&q.normal[1]===-1&&at(q.y,28.644)).length,6)
  const fold=quads.filter(q=>at(q.u,15.15)&&at(local(q.c[0],q.c[2])[0],15.83)&&
    (at(q.top-q.y,.32)||at(q.top-q.b[1],.32)))
  assert.equal(fold.length,4)
  for(const {a,b,c,normal:[nx,ny,nz]} of fold){
    const [x,y,z]=b.map((t,i)=>t-a[i]),[r,s,t]=c.map((t,i)=>t-a[i])
    assert.ok(nx*(y*t-z*s)+ny*(z*r-x*t)+nz*(x*s-y*r)>0)
  }
})
both('Creative glazed frontage to both door pairs',[[14.55,-99],[14.55,-94.5],[16.8,-94.5],[16.8,-91],[16.8,-44]])

test('Creative and New Engineering kerb and red lane follow the grade at metre intervals',async()=>{
  const {draw}=await server.ssrLoadModule('/src/ku-sci-e-render.ts')
  const {ground}=await server.ssrLoadModule('/src/ku-sci-e-geometry.ts')
  const samples=new Set()
  const ctx={geo,pave(){},tile:()=>batch}
  const batch={tri(){},quad(a,b,c,d){
    const [u,v]=local(a[0],a[2]),[r,t]=local(c[0],c[2])
    const g=Math.round(v),h=Math.round(t)
    if(g< -116||h>36||g>=h||Math.abs(g-v)+Math.abs(h-t)>1e-6)return
    const line=Math.abs(u-22.7)+Math.abs(r-23)<1e-6
    const strip=g<0?30:23
    if(!line&&Math.abs(u-strip)+Math.abs(r-strip-1)>1e-6)return
    for(const [x,p,q] of [[u,a,b],[r,d,c]])for(let j=g;j<h;j++){
      const y=p[1]+(q[1]-p[1])*(j-g)/(h-g)
      assert.ok(Math.abs(y-ground(ctx,x,j)-(line ? .04 : .035))<1e-5,[x,j,y].join())
      samples.add([line,j].join())
    }
  }}
  draw(ctx)
  assert.equal(samples.size,304)
})

both('E02 parking aisles between the pine island and the north drive',
  [[4,-185],[4,-205],[15,-205],[15,-185]])
test('E10 vestibule returns block the posts and leave the centre approach open',()=>{
  for(const s of [-5.1,0,5.1]){
    const [x,z]=world(...forecourt(s,2.15))
    assert.equal(geo.hitsBuilding(x,z,27.2,.2,1.8),s!==0)
  }
})
