import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import type { GeometryBatch, Normal } from './meshes'
import { lobbyForward, mediaLobbyBody, mediaLobbyDatum, mediaLobbyPiers, mediaLobbyPoint,
  mediaBackLink, mediaLobbyThreshold, mediaLobbyWoodang, mediaLounge, mediaLoungeDoor, mediaLoungeTables, woodangStairHeight } from './ku-media-lobby-layout'

const floor=new Color('#a5a094')
const limestone=new Color('#b4aea3')
const wood=new Color('#78513d')
const woodFloor=new Color('#6e5443')
const black=new Color('#353637')
const silver=new Color('#a3acab')
const grey=new Color('#777c78')
const glass=new Color('#748f98')
const cream=new Color('#e0dbcc')
const tile=new Color('#b39d83')
const burgundy=new Color('#753229')
const wayfindingBlue=new Color('#2d599c')
const tactile=new Color('#cba931')
const down: Normal=[0,-1,0]
const towardWidth:Normal=[lobbyForward[2],0,-lobbyForward[0]]
const invert=(n:Normal):Normal=>[-n[0],-n[1],-n[2]]

export function mediaLobbyMesh(batch:GeometryBatch,glazing:GeometryBatch,ground:(x:number,z:number)=>number,signOffset:number) {
  const base=mediaLobbyDatum(ground)
  function at(u:number,d:number,v:number,e:number,y=0,normal:Normal=lobbyForward,layer=batch) {
    const a=mediaLobbyPoint(u,d),b=mediaLobbyPoint(v,e)
    return new Wall(layer,[a[0],base+y,a[1]],[b[0],base+y,b[1]],normal,5.9)
  }
  const frame=at(0,0,1,0)
  const t=mediaLobbyThreshold,w=mediaLobbyWoodang
  frame.deck(mediaLobbyBody[0],mediaLobbyBody[1],.026,mediaLobbyBody[2],t.at,floor,45)
  const grade=(u:number)=>ground(...mediaLobbyPoint(u,13.25))-base+.06
  frame.ramp(2.1,8.44,t.at,13.25,.026,grade(5.25),floor)
  frame.ramp(5.16,5.52,t.at,13.21,.044,grade(5.25)+.016,tactile)
  frame.deck(-7.6,1.54,.037,-12.8,1.15,woodFloor,44)

  const door=at(0,t.at,1,t.at)
  const doorGlass=at(0,t.at,1,t.at,0,lobbyForward,glazing)
  const skylight=at(0,0,1,0,0,lobbyForward,glazing)
  for(const [a,b] of [[t.left,t.openLeft],[t.openRight,t.right]]) {
    doorGlass.surface(a,b,.13,2.58,glass,-.026,38,.13)
  }
  doorGlass.surface(t.left,t.right,2.59,5.61,glass,-.022,38,.17)
  for(const u of [t.left,2.5,t.openLeft,t.openRight,8.1,t.right]) {
    door.fixture(u-.045,u+.045,0,5.64,-.059,.069,silver)
  }
  for(const y of [2.56,2.73,3.47,5.58]) door.fixture(t.left,t.right,y-.026,y+.031,-.060,.067,silver)
  for(const u of [t.openLeft+.05,t.openRight-.05]) {
    doorGlass.side(u,.12,2.48,-1.36,.015,u<5.4 ? -1 : 1,glass,38,.15)
    door.fixture(u-.031,u+.032,.08,2.54,-1.40,-1.33,silver)
    door.fixture(u-.038,u+.038,1.02,1.23,-1.35,-1.23,silver)
    for(const y of [.11,2.49]) door.fixture(u-.038,u+.038,y,y+.058,-1.39,.05,silver)
  }

  for(const [a,b,c,d] of mediaLobbyPiers) {
    const top=c>0?5.76:5.52
    frame.fixture(a,b,-.22,top,c,d,limestone,21)
  }
  // The entrance canopy is a steel grid projecting past the two outside piers.
  for(let u=1.42;u<9.10;u+=1.09) {
    frame.fixture(u-.048,u+.051,5.61,5.78,-6.71,7.06,grey)
  }
  for(let d=-6.7;d<7.1;d+=1.11) {
    frame.fixture(1.42,9.08,5.62,5.76,d-.048,d+.048,silver)
    skylight.deck(1.43,9.07,5.782,d,d+1.11,glass,38)
  }
  frame.fixture(1.39,9.14,5.54,5.88,6.96,7.15,grey)

  const elevator=at(1.32,2.9,1.32,-7.68,0,towardWidth)
  const hallCut=[3.77,6.62] as const
  elevator.surface(0,hallCut[0],.035,3.28,limestone,0,21)
  elevator.surface(hallCut[1],elevator.width,.035,3.28,limestone,0,21)
  for(const center of [1.28,2.9]) {
    elevator.surface(center-.69,center+.69,.09,2.29,grey,.054,6)
    for(const side of [-1,1]) {
      elevator.fixture(center+side*.66-.047,center+side*.66+.047,.055,2.34,.02,.16,silver)
    }
    elevator.fixture(center-.65,center+.65,2.28,2.36,.02,.16,silver)
    elevator.surface(center-.009,center+.009,.10,2.28,black,.062,6)
    elevator.surface(center-.16,center+.15,2.52,2.69,black,.068,6)
    elevator.surface(center-.044,center+.049,2.57,2.63,burgundy,.074,6)
  }
  elevator.surface(0,elevator.width,3.23,5.2,wood,.09,44)
  elevator.signFace(anamSign('mediaLobbyLetters',signOffset),8.8,.48,elevator.width*.50,4.33,.12)
  elevator.fixture(.15,elevator.width-.13,3.10,3.24,.08,2.50,cream)
  for(const v of [1.6,4.68,7.66,9.07]) elevator.deck(v-.13,v+.13,3.098,.2,2.23,cream,14,down)
  elevator.surface(7.3,8.37,1.15,2.54,burgundy,.11,6)
  for(let y=1.29;y<2.47;y+=.115) {
    elevator.surface(7.4,8.23,y,y+.025,cream,.115,6)
  }

  frame.side(9.07,0,5.60,w.far,3.15,-1,limestone,21)
  frame.fixture(.65,4.05,-.021,5.63,-8.43,-8.27,limestone,21)
  frame.fixture(8.01,9.10,-.021,5.63,-8.43,-8.27,limestone,21)
  const rise=woodangStairHeight(ground)
  const [linkLeft,linkRight,linkNear,linkFar]=mediaBackLink
  frame.deck(linkLeft,linkRight,.023,linkNear,linkFar,floor,45)
  frame.side(linkLeft,0,.48,linkNear,linkFar,1,limestone,21)
  frame.side(linkLeft,.48,3.13,linkNear,linkFar,1,glass,22,1.52)
  for(let d=linkNear;d<linkFar;d+=1.19) {
    frame.fixture(linkLeft-.04,linkLeft+.055,.47,3.13,d-.031,d+.032,silver)
  }
  frame.fixture(linkLeft,linkRight,-.031,3.16,linkNear-.08,linkNear,limestone,21)
  frame.deck(linkLeft,w.end,3.14,linkNear,w.far,cream,6,down)
  frame.deck(w.start,w.top,.028,w.near,w.far,floor,45)
  frame.deck(w.bottom,w.end,-rise+.021,w.near,w.far,tile,45)
  const going=(w.bottom-w.top)/w.steps
  for(let i=0;i<w.steps;i++) {
    const a=w.top+i*going,b=a+going,y=-(i+1)*rise/w.steps
    frame.fixture(a,b,y-.176,y,w.near,w.far,floor,45)
    frame.fixture(a,a+.038,y-.011,y+.007,w.near,w.far,grey)
    for(const [d,tint] of [[w.near+.31,wayfindingBlue],[w.far-.82,burgundy]] as const) {
      frame.deck(a+.065,b-.052,y+.009,d,d+.085,tint,6)
    }
  }
  for(const [d,side] of [[w.near,1],[w.far,-1]] as const) {
    const wall=at(w.start,d,w.end,d,0,side===1?lobbyForward:invert(lobbyForward))
    wall.surface(0,wall.width,-rise-.20,3.13,limestone,0,21)
    const a=w.top-w.start,b=w.bottom-w.start
    for(const y of [.49,.75,1.02]) {
      wall.face([[a,y],[b,y-rise],[b,y+.045-rise],[a,y+.045]],side*.075,silver)
    }
    for(const u of [a,a+1.54,a+3.14,b]) {
      const y=(u-a)/(b-a)*-rise
      wall.fixture(u-.024,u+.024,y,y+1.04,-.028,.112,silver)
    }
  }
  const header=at(w.top,w.near,w.top,w.far,0,towardWidth)
  header.fixture(0,header.width,2.48,3.13,-.075,.17,cream)
  header.fixture(.43,3.40,2.55,2.89,.157,.192,burgundy)
  header.signFace(anamSign('woodangFoyerMedia',signOffset),2.89,.29,1.93,2.72,.200)
  header.surface(1.78,2.12,2.97,3.10,new Color('#85cfc9'),.194,14)

  const [left,right,near,far]=mediaLounge
  const loungeWall=at(left,near,right,near,0,invert(lobbyForward))
  loungeWall.glass(0,loungeWall.width,.25,5.32,glass,6,-.01,1.6)
  const loungeWindow=at(left,far,left,near,0,towardWidth)
  loungeWindow.glass(0,loungeWindow.width,.19,5.29,glass,10,0,1.65)
  for(const y of [.26,1.19,2.91,4.31,5.29]) {
    loungeWindow.fixture(0,loungeWindow.width,y-.033,y+.033,-.04,.04,silver)
    loungeWall.fixture(0,loungeWall.width,y-.033,y+.033,-.04,.04,silver)
  }
  frame.deck(left,right,5.51,near,far,cream,6,down)
  frame.fixture(left,right,0,5.5,far,far+.09,limestone)
  for(const u of [-6.7,-4.83,-2.94,-1.22]) frame.deck(u,u+.06,5.49,near+.33,far-.42,cream,14,down)
  frame.side(right,.039,5.50,near,mediaLoungeDoor.near,-1,wood,44)
  frame.side(right,.039,5.50,mediaLoungeDoor.far,far,-1,wood,44)
  for (const [u,d,radius] of mediaLoungeTables) {
    frame.round(u,d,0,.68,.095,.086,black)
    frame.round(u,d,.69,.745,radius,radius,cream)
    for(const [dx,dz,color] of [[.59,.46,'#c7979c'],[-.55,.42,'#aab8bb'],[.07,-.64,'#c6b335']] as const) {
      const chair=new Color(color),x=u+dx,z=d+dz
      frame.fixture(x-.16,x+.16,.41,.48,z-.16,z+.16,chair)
      frame.fixture(x-.16,x+.16,.48,.84,z-.183,z-.135,chair)
      for(const a of [x-.13,x+.13]) frame.fixture(a-.017,a+.017,0,.42,z-.12,z+.12,black)
    }
  }
}
