// Local distances estimated from the September street views, in metres.
export const row162={
  left:-144.68,right:-126.8,front:3.24,height:10.46,depth:10.62,dinerDepth:8.92,
  salonLeft:-137.49,salonRight:-134.26,
  dinerDoor:-138.55,salonDoor:-136.44,decorDoor:-131.58,
}
export const salonSteps={count:17,start:1.18,tread:.265,rise:.174}
export const salonEnd=salonSteps.start+salonSteps.count*salonSteps.tread
export const salonBasement={
  bottom:-salonSteps.count*salonSteps.rise,
  floorAt:(_u:number,d:number)=>-salonSteps.rise*Math.max(0,Math.min(salonSteps.count,Math.ceil((d-salonSteps.start)/salonSteps.tread))),
}
const rect=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const salonFixtures=[
  rect(-135.58,-134.42,0,salonEnd+.06),
  rect(-135.48,-134.44,6.12,7.46),
  rect(-137.32,-136.35,7.61,8.93),
  rect(-137.27,-136.73,9.01,9.62),
  rect(-135.02,-134.43,9.01,9.62),
]
export const decorFixtures=[
  rect(-130.19,-127.08,.42,1.13),
  rect(-134.02,-132.82,1.76,8.61),
  rect(-128.12,-127.08,2.13,8.66),
  rect(-131.94,-129.28,9.06,10.25),
]
export const dinerFixtures=[
  rect(-144.47,-137.77,7.48,8.66),
  ...[-144.18,-141.67].flatMap(left=>[1.05,3.15,5.25].map(d=>rect(left,left+1.43,d,d+1.84))),
]
export const posts162=[{u:-144.09,d:2.71,r:.44},{u:-127.98,d:.3,r:.58},{u:-133.94,d:.07,r:.105}]
export const trees162=[-140.12,-145.16]
