import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

// Route identifiers are shared with the field inventory. Paths start in the
// through street, visit the inner bend or dead end, and retrace their steps.
const routes={
  W1:[[-548,353],[-553.7,353.1],[-592.8,352]],
  W2:[[-592.8,352],[-595.1,299.9],[-597.8,263.1],[-599.3,258.3]],
  W3:[[-599.3,258.3],[-601.4,237.3],[-601.6,218],[-606.4,162.4]],
  W4:[[-606.4,162.4],[-614.1,100.8]],
  W5:[[-553.1,261.9],[-557.1,262],[-574,260],[-586.2,258.6],[-594.9,258],[-599.3,258.3]],
  W6:[[-558.3,161],[-563.1,161],[-606.4,162.4]],
  W7:[[-561,76.8],[-614.1,100.8]],
  W8:[[-614.1,100.8],[-590.6,121.5],[-581.1,109.6],[-579,106],[-564,106],[-560.4,94.8]],
  T1:[[-614.1,100.8],[-619.8,97.9],[-623,91],[-626,83],[-646.8,53.7],[-652.2,48.3]],
  E1:[[-480.5,367.7],[-484.8,357],[-499.3,325],[-503.5,315.7],[-506,295]],
  E2:[[-506,295],[-508,257.5],[-509,221.7],[-509,205],[-509,178.5],[-511,162],[-514.2,158.1]],
  E3:[[-514.2,158.1],[-514.7,129.3],[-521.7,108]],
  E4:[[-521.7,108],[-525,103.8],[-527.3,99.8],[-530.3,96],[-534.4,92.9],[-538.3,90.3],[-542.1,87.2],[-544.3,83.6],[-544.4,74.9],[-549,72.3],[-554.7,72.4],[-561,76.8]],
  E5:[[-553.1,261.9],[-548.1,261.4],[-510.4,257.5]],
  E6:[[-558.3,161],[-514,161]],
  E7:[[-514.7,129.3],[-510,128],[-504,126],[-493,127],[-471,128]],
  E22:[[-548,349],[-542,349],[-531,348],[-523,347],[-517,346.8]],
  E23:[[-514.7,129.3],[-511,121],[-508,116],[-502,115],[-498,112.8],[-488,112.7]],
  E24:[[-542.1,87.2],[-539,86.5],[-529,79.7],[-523.5,76]],
  N8:[[-539,-72.3],[-535,-72],[-529,-69],[-521,-64.5]],
  E8:[[-508,257.5],[-496,255.9],[-491.5,248.5],[-491.5,241],[-479,241]],
  E9:[[-509,221.7],[-465.8,220.9]],
  E10:[[-509,205],[-497,205],[-491,203],[-477,196],[-476,191],[-477,185]],
  E11:[[-509,178.5],[-497,178],[-492,173],[-480,163],[-475,157]],
  E12:[[-514.2,158.1],[-510,156],[-503,154],[-497,149],[-493,146]],
  E13:[[-499.3,325],[-500.027,321.293],[-494.995,316.868],[-487.6,311.5],[-480.5,318.4]],
  E14:[[-511,162],[-513.8,167],[-514.3,170.3]],
  E15:[[-491.5,248.5],[-489.6,250.4],[-481,250.4]],
  E17:[[-552.5,198.4],[-545.8,197.86],[-537,197.7],[-531.2,197.65]],
  E18:[[-552,209.2],[-545,209.6],[-533.8,209.6]],
  E19:[[-552,185],[-546,185.1],[-533,185.1]],
  E20:[[-509,197.2],[-515,197.32],[-529.5,197.4]],
  E21:[[-509,210.7],[-515,210.7],[-528.8,210.7]],
  W17:[[-557,205.3],[-560.4,205.48],[-561.55,205.48]],
  E16:[[-557.9,174.7],[-550,174.8]],
  N1:[[-562.6,66.6],[-555,61.8],[-550,60.2],[-546,59.6],[-534.9,46.8],[-520.7,31.6],[-488.4,12.2]],
  N2:[[-488.4,12.2],[-494.7,-12.7]],
  N3:[[-494.7,-12.7],[-531.8,-6.8],[-567.9,-0.1]],
  N4:[[-494.7,-12.7],[-451.9,-49.5],[-433.6,-65.3]],
  N5:[[-567.9,-0.1],[-571.4,0.5],[-574.2,0.5],[-586.9,-2.2],[-589.6,-4.4],[-593.4,-15.8],[-610,-34.5]],
  N6:[[-610,-34.5],[-626.5,-53.1],[-628.6,-72.6]],
  N7:[[-554.9,-42.6],[-581.8,-61.1],[-582.4,-62.8],[-582.6,-64]],
  R65:[[-608.2,17.9],[-617.8,-0.6]],
  R66:[[-629.6,23.8],[-624.6,6.6],[-622.6,3.9],[-617.8,-0.6],[-610,-5.8],[-607.7,-17.2],[-617.9,-22.6],[-643.6,-50.4]],
  R1107:[[-561,76.8],[-569.5,74.6],[-571.9,72.3]],
  R1108:[[-607.7,-17.2],[-603.4,-16],[-599.5,-13.9],[-597.9,-11.1],[-597.1,-9],[-594.9,-2.6],[-592.9,1.3],[-591.2,3.3],[-589.2,4.3],[-571,8.5]],
  R1109:[[-571.9,72.3],[-575.7,71.6],[-580.4,71.6]],
  R1110:[[-580.4,71.6],[-576.7,69],[-575.5,67],[-575.3,63.6],[-585.7,25.3],[-586.8,22.6],[-588.7,20.9],[-595.8,19.4],[-601.1,21.1],[-607.5,25.8],[-609.6,28.9],[-610.1,32.2],[-608.9,34.9],[-588.7,67.2],[-586.2,69.9],[-583.2,71.6],[-580.4,71.6]],
  C86:[[-554.9,-42.6],[-553.8,-45.7],[-553.8,-50],[-553.8,-53.2],[-557.1,-54.5]],
  R1111:[[-557.1,-54.5],[-539,-72.3]],
  R1113:[[-582.6,-64],[-577.6,-81.7]],
  R1114:[[-582.6,-64],[-584.4,-66.8],[-584.6,-69.2],[-581.2,-82.6]],
  R1122:[[-652.2,48.3],[-664,40.1],[-691.4,32.6],[-696.3,17.8],[-715,14.4]],
  R1123:[[-655.9,55.9],[-675,56.5],[-687.8,61.6]],
  R1124:[[-652.2,48.3],[-655.9,55.9]],
  R1125:[[-655.9,55.9],[-656.6,76.8]],
  R341:[[-526.6,-147.2],[-499,-127]],
  R342:[[-515.6,-176.8],[-516.5,-181.9]],
  R343:[[-474.6,-167.2],[-488,-164.6],[-501.5,-170.6],[-515.6,-176.8],[-516.6,-173.9],[-523.2,-156.3],[-526.6,-147.2],[-586,-146.6]],
  R349:[[-644.5,-207.7],[-601.9,-209.8]],
  R350:[[-690.4,-239],[-689.5,-244.4],[-687.8,-247.9],[-685,-250.3],[-674.4,-257.4],[-665.2,-266],[-662,-268.1],[-658.6,-267.6],[-653,-263],[-650.6,-260],[-645.9,-256.8]],
  R504:[[-566.6,-88.2],[-566.9,-95],[-566.5,-108.1],[-573.7,-108.5],[-573.5,-114.7],[-574.7,-117.4],[-577.9,-121.7]],
  R505:[[-630.1,-163.2],[-615,-159.8],[-596,-159.8],[-596,-162],[-592,-162],[-592,-146.6],[-586,-146.6]],
  R791:[[-673.6,-193.4],[-649.5,-222]],
  R814:[[-636.5,-187.9],[-650.5,-187.7]],
  R815:[[-499,-127],[-490.3,-120.6]],
  R816:[[-523.2,-156.3],[-508,-149.4]],
  R817:[[-620,-249],[-617,-247.1],[-613,-245.9],[-607.3,-247.3],[-600.5,-247.3],[-587.9,-239.5],[-580.4,-235],[-571.5,-222.6]],
  R818:[[-571.5,-222.6],[-569.6,-168.1],[-522.2,-168.6]],
  R819:[[-501.5,-170.6],[-512,-172.8]],
  R820:[[-562.6,-174.8],[-562.5,-173.1],[-520.9,-174.3]],
  R821:[[-520.9,-174.3],[-522.2,-168.6]],
  R822:[[-520.9,-174.3],[-516.6,-173.9]],
  R882:[[-662.8,-237],[-650.6,-260]],
  R883:[[-641.1,-199.4],[-629.3,-200.4],[-622.8,-195.9],[-619.3,-175.9],[-629.4,-169.3]],
  R1065:[[-860.8,-188.1],[-853.8,-196.5],[-827.7,-228.1],[-788.1,-276.5]],
  R1068:[[-834.4,-233.7],[-831.3,-231.1],[-827.7,-228.1]],
  R1069:[[-788.1,-276.5],[-785.2,-280],[-782.3,-283.1]],
  R254:[[-868.2,-274.1],[-866.2,-272.4],[-836.9,-247.9],[-825.4,-238.2]],
  R255:[[-819,-296.9],[-818,-293.2],[-800.7,-276.3],[-797.5,-273.5]],
  R724:[[-897,-282.9],[-895.5,-282.8],[-893.6,-282.4],[-873.7,-267]],
  R725:[[-790.1,-331.2],[-808.9,-306.9],[-830.9,-320],[-854.4,-286.8]],
  R726:[[-854.4,-286.8],[-830,-262.9],[-831.5,-261.1],[-856.4,-284.4],[-858.3,-282],[-832.6,-260]],
  R727:[[-832.6,-260],[-833.6,-258.6],[-844.5,-267.8],[-860.6,-281.4],[-861,-281.8],[-868,-285],[-873,-286],[-882,-276],[-873.7,-267]],
  R728:[[-873.7,-267],[-861.7,-256.5]],
  R729:[[-861.7,-256.5],[-834.4,-233.7]],
  R730:[[-873.7,-267],[-879.8,-265],[-878.4,-262],[-893.3,-267.2],[-899.3,-267.7],[-906.7,-267.5],[-913.4,-267.4],[-913.5,-270.5],[-913.6,-273.5],[-919.4,-272.1]],
  R731:[[-919.4,-262.6],[-935.3,-257.9],[-950.9,-247.4],[-968.2,-237.2],[-989.4,-214.6],[-998.5,-191.6],[-1003.6,-170.6],[-1004.5,-166.2],[-1001.1,-147],[-992.7,-119],[-972,-104.4],[-943.8,-104.2]],
  R732:[[-913.6,-273.5],[-906.7,-273.2],[-906.7,-267.5]],
  R733:[[-906.7,-273.2],[-903.9,-275.2],[-898.9,-272.4],[-897.2,-277.6],[-895.5,-282.8]],
  R734:[[-899.3,-267.7],[-898.9,-272.4]],
  R735:[[-897.2,-277.6],[-891.1,-273.2],[-879.8,-265]],
  R736:[[-893.3,-267.2],[-891.1,-273.2]],
  R870:[[-915.8,-263.7],[-919.4,-262.6],[-923,-267.1]],
  R871:[[-919.4,-272.1],[-915.8,-263.7]],
  R872:[[-915.8,-263.7],[-913.5,-264.8],[-912.2,-265.1],[-906.9,-266.3],[-899.2,-266.5],[-893.3,-265.9],[-888.2,-265],[-883.7,-263.5],[-878.9,-261.1],[-874.1,-257.8],[-871.3,-255.5],[-869.4,-253.9],[-865.9,-250.3],[-863.1,-246.3],[-860.2,-248.4],[-837.6,-229.1]],
  R873:[[-863.1,-246.3],[-861.5,-243.6],[-859.7,-239.8],[-857.6,-235],[-856.4,-231.5],[-855.7,-227.2],[-855,-221.4],[-855.3,-215.8],[-856.5,-209],[-860.3,-200.3],[-837.6,-229.1]],
  R874:[[-912.2,-265.1],[-911.9,-263.2],[-910.4,-253]],
  R875:[[-880.2,-245.2],[-872,-254.8]],
  R876:[[-872,-254.8],[-871.3,-255.5]],
  R877:[[-911.9,-263.2],[-917.3,-261.8],[-922.4,-259.5],[-927.4,-257.7],[-937.4,-250.1],[-945.9,-239.9],[-967.6,-214.1],[-989.6,-187.6],[-994,-182.3],[-996.9,-176.1],[-998.5,-171.7],[-1000,-165.6],[-999.6,-158.7],[-999,-155.4],[-998.7,-154.2],[-997.9,-149.5],[-995.5,-143],[-992.5,-135.2],[-988.1,-128.8],[-984.2,-123.9],[-982.1,-121.9],[-978.5,-119],[-971.3,-113.9],[-962.9,-112],[-957.9,-111.3],[-950.7,-111.4],[-942.1,-112.3],[-937.7,-114.5]],
  R83:[[-593.4,352],[-601.1,361.4],[-603.4,370.3]],
  W14:[[-580,352],[-580,359],[-580,367.6]],
  W15:[[-566,368],[-578,368],[-590,368],[-598,368],[-603.4,370.3]],
  R338:[[-868.4,-185.8],[-863.2,-185.2],[-845.5,-182],[-826.9,-166.2]],
  R359:[[-715,14.4],[-719,13.4],[-726.1,-3.7],[-727.4,-15]],
  R361:[[-715,14.4],[-714.9,35.1],[-720.6,45.5],[-725.1,46.8]],
  R839:[[-599.3,258.3],[-600,257.5],[-606,257.5],[-608.7,257.2],[-611.1,254.9],[-613.3,250.4],[-619.7,219.7],[-626.4,183.3],[-628.2,177],[-630,172.9],[-631.7,170.9],[-633.5,169.5],[-636,168.2],[-637.9,167.2],[-641.2,166.1],[-643.7,165.4]],
  R628:[[-554,364.3],[-556.4,367.4],[-566,368],[-578,368],[-590,368],[-598,368],[-603.4,370.3]],
  R1074:[[-782.3,-283.1],[-781.1,-284.7],[-753.7,-318.4],[-746.6,-325.7],[-741,-330.1],[-735.3,-332.9],[-706.4,-346.5],[-701.5,-349.8],[-695.4,-354.4],[-692.7,-355.9],[-690,-357.4],[-686.7,-358.5],[-681.5,-358.9],[-676.2,-358.7]],
  R1075:[[-782.3,-283.1],[-782.4,-282.4],[-782.2,-281.8],[-781.7,-281.2],[-781,-280.7],[-756.7,-261.8]],
  R1076:[[-751.4,-253.5],[-728.2,-279.8],[-721.4,-283.5],[-714.5,-286.3],[-711,-286.9],[-708,-286.9],[-703.3,-285],[-697.2,-281.7],[-694.2,-281.2],[-691.6,-281.8],[-689.4,-283.8],[-673.9,-303]],
  R1077:[[-726.5,-305],[-719.6,-300.3],[-718.4,-301.9],[-725.2,-306.5],[-723.9,-308],[-717,-303.1]],
  R71:[[-480.5,318.4],[-482.1,321.6],[-473.3,328],[-465.1,330.5],[-460.2,325.2],[-433.5,297.1],[-431,294.5],[-427.1,290.3],[-422.3,292.8]],
  C9:[[-751.4,-253.5],[-744.09,-254.93],[-741.62,-258.08],[-737.92,-262.8],[-733.6,-268.3],[-731.74,-270.66],[-728.2,-279.8]],
  R346:[[-790.1,-331.2],[-778,-321.3],[-773.2,-323.7],[-769.2,-320.5],[-769,-314],[-765.7,-310.9]],
  R831:[[-739.1,-349.3],[-769,-314],[-784.8,-294.3],[-788.9,-289.1],[-796.4,-279.8]],
  R1070:[[-781.6,-291.6],[-784.8,-294.3],[-787.7,-297.1]],
  R1071:[[-725,-347.1],[-732.6,-348.6],[-734.9,-348.3],[-737.4,-347.2],[-747,-336.2],[-748.8,-333.3],[-752.1,-327.3]],
  R1072:[[-725,-347.1],[-721.2,-347.6],[-715.7,-349],[-711.8,-350.7],[-706.5,-354.9],[-701.2,-361]],
  R1073:[[-752.1,-327.3],[-744.5,-332.6],[-739.1,-335.8],[-735.9,-337.3],[-729.8,-341.9],[-727.4,-344.3],[-725,-347.1]],
  R1078:[[-778,-321.3],[-767.7,-335],[-780.1,-344.8],[-775.1,-351.2]],
  R1085:[[-691.2,-366.3],[-690.5,-362.2],[-690,-357.4]],
  C1:[[-756.7,-261.8],[-751.4,-253.5]],
  C2:[[-728.2,-279.8],[-726.5,-305]],
  R283:[[-496.5,366.5],[-493,365],[-484,365],[-484,359],[-484.8,357]],
  W16:[[-599.3,258.3],[-600,255.2],[-603,255.2],[-607,255.2],[-611.1,254.9]],
}

test('Every field route has a matching walk in both directions',()=>{
  const survey=readFileSync(new URL('../docs/anam-lanes.md',import.meta.url),'utf8')
  const rows=[...survey.matchAll(/^\| ([WETNRC]\d+) \| [^|]+ \| ([-.0-9,]+) \| ([-.0-9,]+) \|/gm)]
  assert.deepEqual(rows.map(m=>m[1]).sort(),Object.keys(routes).sort())
  for(const [,id,from,to] of rows){
    assert.equal(routes[id][0].join(','),from,id)
    assert.equal(routes[id].at(-1).join(','),to,id)
  }
})

test('Documented wire runs, walls and parking limits follow the surveyed layouts',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,ws:false,watch:null}})
  t.after(()=>server.close())
  const {utilityRuns,laneWalls,manbokPoles,yardEdges}=await server.ssrLoadModule('/src/gaeunsa-utilities-layout.ts')
  const survey=readFileSync(new URL('../docs/anam-lanes.md',import.meta.url),'utf8')
  const rows=survey.split('\n').map(line=>line.split('|').map(s=>s.trim()))
  function compare(names,lines){
    const expected=lines.map(line=>line.map(point=>point.join(',')).join(' → ')).sort()
    const actual=rows.filter(row=>names.includes(row[1])).map(row=>row[3]).sort()
    assert.deepEqual(actual,expected,names.join(', '))
  }
  compare(['전주·배선'],utilityRuns)
  compare(['골목 담장','녹지 경계'],laneWalls)
  compare(['주택가 전주'],[manbokPoles])
  compare(['주차면 경계'],yardEdges.map(({x,z})=>[[x,z]]))
})

test('Gaeunsa public lanes and private boundaries',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,ws:false,watch:null}})
  t.after(()=>server.close())
  const load=name=>server.ssrLoadModule('/src/'+name+'.ts')
  const {Geography}=await load('geo')
  const {StreetMotion}=await load('street-motion')
  const {streetLamps}=await load('street-lamps')
  const {laneBuildings,replacedLane,w5Rack}=await load('gaeunsa-lanes-layout')
  const {manbokPoles,yardEdges,rampGate,bakeryGate,churchLamp,deadEndPole,poles,laneWalls,laneTrees}=await load('gaeunsa-utilities-layout')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const blocked=([x,z])=>geo.hitsBuilding(x,z,geo.meshHeight(x,z),.25,1.8)
  function roundTrip(id,points,mode='walk'){
    const [x,z]=points[0]
    let pose=motion.place(x,z,geo.meshHeight(x,z),0,mode)
    assert.ok(pose&&Math.hypot(x-pose.x,z-pose.z)<.03,id+' entrance')
    for(const [a,b] of [...points.slice(1),...points.slice(0,-1).reverse()]){
      const angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,mode)
      assert.ok(!pose.blocked&&Math.hypot(pose.x-a,pose.z-b)<.03,JSON.stringify({id,a,b,pose}))
    }
  }
  for(const [id,points] of Object.entries(routes))await t.test(id,()=>{
    roundTrip(id,points)
    roundTrip(id,[...points].reverse())
  })
  await t.test('H7–H8 stair edges, ramp and closed garage rear',async()=>{
    const {gymPoint,hwajeongWalkHeight,hwajeongStairs,hwajeongRun,hwajeongDrivewayPoint:lane,
      hwajeongParkingRun:run,gymTrunks}=await load('anam-gym-layout')
    const height=(x,z)=>geo.meshHeight(x,z)
    for(const side of [-1,1]){
      const path=[18,15,8,0,-5,-19,-27].map(d=>gymPoint(side*4,d))
      roundTrip('gym stair '+side,path)
      for(let i=0;i<hwajeongStairs.steps;i++){
        const point=gymPoint(side*5.6,(i+.01)*hwajeongRun/hwajeongStairs.steps)
        assert.ok(hwajeongWalkHeight(...point,height)>height(...point)+.105,'buried tread '+i)
      }
    }
    for(const mode of ['walk','drive'])roundTrip('gym ramp '+mode,[-2,3,23,run-1].map(d=>lane(0,d)),mode)
    for(const p of gymTrunks)assert.ok(blocked(lane(...p)),'trunk '+p)
    assert.ok(blocked(lane(3.85,17)))
    assert.ok(blocked(lane(0,run+6.4)))
    const [x,z]=lane(0,run-1),[a,b]=lane(0,run+8)
    const pose=motion.place(x,z,height(x,z),Math.atan2(a-x,b-z),'walk')
    const stop=motion.move(pose,9,0,'walk')
    assert.ok(stop.blocked&&Math.hypot(stop.x-x,stop.z-z)<7.34)
  })
  // Continue from the last waypoint to the adjoining pavement rather
  // than treating nearby endpoints as proof that the paths meet.
  for(const [id,to,landing] of [
    ['W8','eastWalk',[-556.904,94.683]],
    ['E5','E2',[-508.002,257.433]],
    ['E6','E2',[-512.697,159.931]],
    ['E14','E2',[-510.056,169.786]],
    ['R1108','westWalk',[-573.67,7.51]],
    ['R791','upper',[-647.66,-222.643]],
    ['R819','R343',[-511.109,-174.825]],
    ['R883','upper',[-627.578,-169.992]],
    ['R254','R1065',[-821.828,-235.277]],
    ['R255','R1065',[-793.34,-270.096]],
  ])roundTrip(id+' to '+to,[...routes[id],landing])
  // Also cross the actual shop thresholds along the street and on both
  // sides of the lanes. A clipped corner has its own entrance normal.
  const rooms=geo.shops.filter(q=>q.x> -615&&q.x< -480&&q.z> -80&&q.z<370)
  const survey=readFileSync(new URL('../docs/anam-lanes.md',import.meta.url),'utf8')
  assert.deepEqual([...survey.matchAll(/^\| D\d+ \| ([^|]+) \|/gm)].map(m=>m[1]).sort(),rooms.map(q=>q.name).sort())
  for(const {x,z,ax,az,width,plan,name} of rooms){
    const corner=plan.diagonalDoor
    const entry=t=>{
      const u=corner?corner.width-corner.cut/2-t*Math.SQRT1_2:width*(plan.doorLeft+plan.doorRight)/2
      const d=corner?corner.cut/2+t*Math.SQRT1_2:t
      return [x+ax*u+az*d,z+az*u-ax*d]
    }
    roundTrip(name,[-.9,0,.9].map(entry))
  }
  assert.ok(!geo.data.buildings.some(replacedLane))
  const {units27}=await load('ku-27-layout')
  const backing=units27.filter(u=>['흰 벽돌 주택','亭 宇','寶 成 타 워'].includes(u.label))
  assert.equal(backing.length,3)
  const yards=backing.map(({front,w,depth,building,label})=>{
    assert.ok(depth>15&&blocked([front.x-depth+.4,front.z-w/2]),label+' rear wall')
    return {frame:front,w,d:depth,building,address:label}
  })
  checkLaneFootprints([...laneBuildings,w5Rack,...yards],geo.data.buildings,[...poles,...manbokPoles,churchLamp,...laneTrees])
  roundTrip("W5 parking approach",[routes.W5[2],[-574.6,264],[-574.6,266.4]])
  for(const u of [.35,1.7,3.03])assert.ok(blocked(w5Rack.point(u,.35)),"W5 equipment")
  assert.ok(blocked([-578.45,263.2]),"21-3 lobby")
  assert.ok(blocked([-515.8,346.8])&&blocked([-528,350]),'E22 house and shutter')
  // The two former rear walls now lie in the paved turning space.
  roundTrip('E23 widened court',[routes.E23.at(-1),[-488,110.8],[-488,114.2]])
  assert.ok(blocked([-488,109.8])&&blocked([-488,115.8]),'E23 residential edges')
  roundTrip('E22 restaurant frontage',[routes.E22[3],[-523,349]])
  roundTrip('86 outer lane',[...routes.R1111,...routes.N8.slice(1)])
  const fork=routes.E4.findIndex(([x,z])=>x===routes.E24[0][0]&&z===routes.E24[0][1])
  assert.ok(fork>0)
  roundTrip('56 return to Iljumun',[...routes.E24].reverse().concat(routes.E4.slice(fork+1)))
  roundTrip('56 to 52',[...routes.E24].reverse().concat(routes.E4.slice(0,fork).reverse()))
  // Start south of the Huchon corner and take the east side past the entrance.
  roundTrip('temple bend by car',[[-511,162],[-511.7,158.1],[-515.2,129.3],...routes.E4,...routes.R1107.slice(1)],'drive')
  // Return to the junction center before the fixed post on the GS25 side.
  assert.equal(motion.place(-558.377,76.881,geo.meshHeight(-558.377,76.881),0,'walk'),undefined)
  for(const side of [-1.65,1.65]){
    const edge=routes.E4.map(([x,z],i,points)=>{
      if(i===points.length-1)return [x,z]
      const [a,b]=points[Math.max(0,i-1)],[c,d]=points[i+1]
      const scale=side/Math.hypot(c-a,d-b)
      return [x-(d-b)*scale,z+(c-a)*scale]
    })
    roundTrip('temple bend edge '+side,edge)
  }
  // Street-view positions from the main bend. A path through a shifted
  // neighbouring lot can pass a centerline-only round trip.
  for(const [x,z] of [[-546.4,84.3],[-542.1,87.2],[-538.3,90.3],[-534.4,92.9],[-530.3,96],[-527.3,99.8]]){
    assert.ok(routes.E4.some(([a,b])=>Math.hypot(x-a,z-b)<2.3),'survey bend '+x)
  }
  assert.ok(blocked([-522,74])&&blocked([-522,76])&&blocked([-528,-59]),'56 and 86 residential boundaries')
  roundTrip('E7 south of parking barrier',[[-493,127],[-487,128.8],[-479,129],[-471,128]])
  for(const dz of [-.85,0,.85])assert.ok(blocked([rampGate[0],rampGate[1]+dz]),'E7 barrier')
  const {fence,creamArm,creamRear}=await load('gaeunsa-works-layout')
  for(const obstacle of [creamArm,creamRear]){
    for(const du of [-1,0,1])assert.ok(blocked(fence.point(obstacle.u+du,obstacle.d+.03)),'31 parking')
  }
  for(const point of manbokPoles)assert.ok(blocked(point),String(point))
  for(const {x,z,span} of yardEdges){
    for(const offset of [-.41,0,.41])assert.ok(blocked([x,z+span*offset]),'parking edge')
    // Approach on the driveway centreline, clear of 35's rear corner.
    const approach=(z<200?routes.E20:routes.E21).at(-1)[1]
    for(const sign of [-1,1]){
      const start=motion.place(x+sign,approach,geo.meshHeight(x+sign,approach),-sign*Math.PI/2,'walk')
      assert.ok(start&&Math.hypot(start.x-x-sign,start.z-approach)<.03,'parking approach '+approach)
      const end=motion.move(start,2,0,'walk')
      assert.ok(end.blocked&&(end.x-x)*sign>0,'no cross-block passage '+approach)
    }
  }
  roundTrip('Manbok north to south via pavement',[...routes.E17].reverse().concat(routes.E18))
  roundTrip('Jungwoo both sides via 27-gil',[...routes.E20].reverse().concat(routes.E21))
  const parcels=[...survey.matchAll(/^\| [WETNR]\d+ [좌우] \| ([^|]+) \| [-.0-9,]+ \/ \d+ \|/gm)]
  assert.deepEqual(parcels.map(m=>m[1]).sort(),laneBuildings.map(b=>b.address).sort())
  for(const b of laneBuildings){
    assert.ok(b.segment in routes,b.address)
    const {x,z,ax,az}=b.frame
    const bearing=(Math.round(Math.atan2(az,-ax)*180/Math.PI)+360)%360
    assert.ok(survey.includes(`| ${b.address} | ${x},${z} / ${bearing} | ${b.levels} / ${b.w}×${b.d} | ${b.finish} /`),b.address)
    assert.equal(geo.data.buildings.filter(row=>row[4]===b.building[4]).length,1,b.address)
    if(b.shop)roundTrip(b.address,[-2,-.5,1,3].map(d=>b.point(b.door,d)))
    else assert.ok(blocked(b.point(b.w*.5,b.d*.5)),b.address)
  }
  roundTrip('83 to 86 across the junction',[...routes.N7].reverse().concat(routes.C86.slice(1),routes.R1111.slice(1)))
  const sol=laneBuildings.find(b=>b.address==='청솔하우스')
  const young=laneBuildings.find(b=>b.address==='유영빌딩')
  const corner=laneBuildings.find(b=>b.address==='개운사2길31')
  for(const house of [sol,young,corner]){
    assert.equal(house.levels,5)
    assert.ok(blocked(house.point(house.w*.75,.14)),house.address+' private parking')
  }
  roundTrip('2-gil through bend to 13-31',[...routes.T1,...routes.R1124.slice(1),[-656.3,64],sol.point(4.58,-1.55)])
  roundTrip('2-gil to 31',[routes.T1.at(-1),corner.point(6.1,-1.26)])
  roundTrip('2-gil to 17',[routes.T1[1],young.point(4.8,-1.4)])
  assert.ok(blocked([-631,56])&&blocked([-611,80]),'construction boundaries')
  const care=laneBuildings.find(b=>b.address==='승가원행복마을')
  assert.equal(care.levels,4)
  roundTrip('W4 public apron',[routes.W4.at(-1),care.point(care.w+5,3),care.point(care.w+5,9.4),care.point(care.w+1,9.4)])
  for(const v of [5,10.5])assert.ok(blocked(care.point(care.w-.15,v)),'private drive and lobby')
  const jung=laneBuildings.find(b=>b.address==='JUNG빌딩')
  assert.ok(jung.frame.x>routes.C86[2][0],'JUNG is on the east side of the fork')
  assert.ok(blocked(jung.point(1.92,.18)),'JUNG residential door')
  const house86=laneBuildings.find(b=>b.address==='86-2')
  assert.ok(blocked(house86.point(6.51,.23)),'86-2 shutter')
  const ilwol=laneBuildings.find(b=>b.label==='일월의제면소')
  const x=ilwol.point(ilwol.door)[0]
  roundTrip('W6 east to Ilwol',[...routes.W6.slice(0,2),[x,161.5],ilwol.point(ilwol.door,3)])
  roundTrip('W6 west to Ilwol',[routes.W6.at(-1),[x,161.5],ilwol.point(ilwol.door,3)])
  for(const u of [15,29,35,41])assert.ok(blocked(fence.point(u,0)),'main screen '+u)
  assert.ok(blocked(fence.point(29,13)),'enclosed worksite')
  for(const b of laneBuildings.filter(b=>b.segment==='W8'&&b.use==='stilts')){
    assert.ok(blocked(b.point(b.w*.5,.14)),b.address+' private garage')
  }
  const {cjPoint,cjLeft,cjRight,cjDivider,cjPiers,cjSoffit}=await load('anam-cj-layout')
  for(const v of cjPiers)assert.ok(blocked(cjPoint(cjDivider,v)),'CJ pier '+v)
  for(const v of [1,6,11]){
    for(const u of [cjLeft-.25,cjRight+.25])assert.ok(blocked(cjPoint(u,v)),'CJ side wall '+u)
    for(const u of [8.5,13.3])assert.ok(!blocked(cjPoint(u,v)),'CJ passage '+u)
  }
  assert.ok(!blocked([-745,-261]),'CJ driveway')
  assert.ok(geo.hitsBuilding(...cjPoint(9,6),cjSoffit-1,.25,1.8),'CJ ceiling')
  roundTrip('CJ vehicle entrance',routes.R1076,'drive')
  roundTrip('CJ vehicle exit',[...routes.R1076].reverse(),'drive')
  roundTrip('gym to CJ court',[...routes.R1069,...routes.R1075.slice(1),...routes.C1.slice(1),...routes.R1076.slice(1)])
  for(const [x,z] of laneTrees)assert.ok(blocked([x,z]),String([x,z]))
  assert.equal(poles.filter(([x,z])=>x===deadEndPole[0]&&z===deadEndPole[1]).length,1)
  roundTrip('church west curb',[[-564.4,94.8],[-564,115.8],[-563.91,120.57],[-562.7,149.6]])
  for(const point of [churchLamp,...bakeryGate,...poles,...laneWalls.flat()])assert.ok(blocked(point),String(point))
})

// Clip each neighboring footprint in the rectangular parcel's own axes.
// A bounding box alone flags the L-shaped block behind 2-gil 59 as a hit.
function overlapArea({frame:{x,z,ax,az},w,d},ring){
  let points=[]
  for(let i=0;i<ring.length;i+=2){
    const dx=ring[i]-x,dz=ring[i+1]-z
    points.push([dx*ax+dz*az,dx*az-dz*ax])
  }
  for(const distance of [([u])=>u,([u])=>w-u,([,v])=>v,([,v])=>d-v]){
    const next=[]
    let a=points.at(-1)
    for(const b of points){
      const m=distance(a),n=distance(b)
      if((m<0)!==(n<0)){
        const t=m/(m-n)
        next.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])
      }
      if(n>=0)next.push(b)
      a=b
    }
    if(next.length<3)return 0
    points=next
  }
  let area=0
  for(const [i,[u,v]] of points.entries()){
    const [a,b]=points.at(i-1)
    area+=u*b-v*a
  }
  return Math.abs(area)/2
}

function checkLaneFootprints(lanes,buildings,fixtures){
  const bounds=buildings.map(([,,,,name,[ring,...holes]])=>{
    const x=ring.filter((_,i)=>i%2===0),z=ring.filter((_,i)=>i%2===1)
    return {name,ring,holes,left:Math.min(...x),right:Math.max(...x),top:Math.min(...z),bottom:Math.max(...z)}
  })
  // Collision at a pole alone also passes if the pole is buried in a
  // building. Check a 40 cm square around each base against actual rings.
  const bases=fixtures.map(([x,z])=>({
    address:'base '+x+','+z,frame:{x:x-.2,z:z+.2,ax:1,az:0},w:.4,d:.4,
    bounds:{left:x-.2,right:x+.2,top:z-.2,bottom:z+.2},
  }))
  const overlaps=[]
  for(const lane of [...lanes,...bases]){
    const parcel=lane.bounds??bounds.find(p=>p.name===lane.building[4])
    for(const other of bounds){
      if(other===parcel||parcel.left>=other.right||parcel.right<=other.left||
        parcel.top>=other.bottom||parcel.bottom<=other.top)continue
      const area=overlapArea(lane,other.ring)-other.holes.reduce((s,h)=>s+overlapArea(lane,h),0)
      if(area>1e-6)overlaps.push([lane.address,other.name||other.ring.slice(0,2),area])
    }
  }
  assert.deepEqual(overlaps,[],'Overlapping lane footprints in square metres')
}
