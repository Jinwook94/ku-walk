import { Color } from 'three'
import type { Wall } from './gwanak-facades'

export const gumsanBuilding = '금산빌딩'
export const inheonCornerBuilding = '남부순환로247길 3'
export const gumsanRoofRise = 2.46
export const inheonCornerRoofRise = 2.48
export const inheonCornerRoof = new Color('#47413e')

const tile = new Color('#b4babc')
const tileShade = new Color('#a4acaf')
const frame = new Color('#383b3b')
const stone = new Color('#807972')
const beige = new Color('#b1a89c')
const glass = new Color('#668187')
const glassShade = new Color('#544f4c')
const brick = new Color('#8e5143')
const trim = new Color('#cfcbc0')
const darkWood = new Color('#695045')
const red = new Color('#8e3833')
const green = new Color('#528362')
const teal = new Color('#315d66')
const black = new Color('#373333')

function windows(wall: Wall,l:number,r:number,low:number,high:number,divisions:number,
                 tint=glass,depth=.053,border=frame) {
  wall.glass(l,r,low,high,tint,1,depth,.68)
  for(let i=0;i<=divisions;i++) {
    const x=l+(r-l)*i/divisions
    wall.panel(x-.027,x+.027,low,high,border,depth+.017)
  }
  wall.panel(l,r,low-.036,low+.028,border,depth+.018)
  wall.panel(l,r,high-.024,high+.033,border,depth+.018)
}

export function gumsanFacade(wall: Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.78 && w>19
  if(!front) {
    wall.surface(0,w,0,h,tileShade,0,23,1.8)
    if(w>3 && Math.abs(normal[0])>.55){
      for(const y of [2.02,5.01,8.13,11.35]){
        windows(wall,w*.13,w*.30,y,y+1.12,1)
        windows(wall,w*.58,w*.81,y-.21,y+.84,1,glassShade)
      }
    }
    return
  }

  wall.surface(0,w,3.62,h,tile,0,23,1.8)
  wall.surface(0,w,0,3.62,stone,0,21,.55)
  const bays = [
    [.022,.125,.077],
    [.132,.242,.191,'naksGumsanPizza'],
    [.248,.374,.312,'naksGumsanToast'],
    [.379,.510,.457,'naksGumsanPub'],
    [.516,.664,.580,'naksGumsanPrint'],
    [.670,.949,.786,'naksGumsanRealty'],
  ] as const
  for(const [l,r,door,label] of bays){
    wall.shopfront(w*l,w*r,.19,2.73,w*door,Math.min(1.40,w*(r-l)*.55),frame,glassShade,.081)
    if(label)wall.naksSign(label,offset,w*(l+r)*.5,3.09,.148)
    wall.panel(w*l,w*r,2.74,2.79,beige,.125)
    wall.fixture(w*l-.017,w*r+.02,.065,.17,.005,.34,beige,21)
  }
  wall.surface(w*.952,w,0,4.04,tile,0,23,1.8)
  for(const [i,[low,high]] of [[3.81,5.39],[6.87,8.46],[10.17,11.93]].entries()){
    windows(wall,w*.028,w*.966,low,high,19,i===2?glassShade:glass)
    wall.panel(w*.028,w*.967,low-.054,low-.027,frame,.076)
  }
  wall.panel(w*.045,w*.109,3.85,5.06,glassShade,.108)
  wall.panel(w*.578,w*.690,6.96,8.40,new Color('#b5a95c'),.076)
  wall.panel(w*.697,w*.797,6.96,8.40,new Color('#c5dad0'),.076)
  wall.panel(w*.859,w*.949,6.96,8.40,new Color('#bfc8a8'),.076)
  wall.naksSign('naksGumsanHair',offset,w*.819,5.80,.114)
  wall.naksSign('naksGumsanArt',offset,w*.633,9.33,.114)
  wall.naksSign('naksGumsanBrow',offset,w*.852,9.34,.115)
  wall.fixture(0,w,h-.17,h,-.10,.108,tileShade,23,1.8)

  // Recessed rooftop room and the glazed stair headhouse.
  wall.fixture(w*.343,w*.637,h-.13,h+1.38,-4.16,-1.04,frame)
  wall.fixture(w*.330,w*.648,h+1.35,h+1.54,-4.24,-.93,tileShade,23,1.8)
  wall.fixture(w*.457,w*.614,h-.08,h+2.33,-3.54,-.67,tileShade,23,1.8)
  windows(wall,w*.471,w*.594,h+.08,h+2.15,2,glassShade,-.646)
  wall.fixture(w*.444,w*.627,h+2.30,h+gumsanRoofRise,-3.67,-.52,tile,23,1.8)
}

function gimbapFront(wall:Wall,offset:number) {
  const w=wall.width,l=w*.035,r=w*.536
  wall.fixture(l,r,.12,.56,0,.69,darkWood,21)
  wall.fixture(l,w*.245,.06,.28,.66,.99,darkWood,21)
  wall.fixture(w*.285,r,.06,.28,.66,.99,darkWood,21)
  wall.surface(l-.025,r+.025,.56,2.80,green,.085,6)
  wall.shopfront(l+.10,r-.12,.56,2.46,w*.362,1.17,darkWood,glassShade,.106)
  wall.shopAwning(l,r,2.58,2.34,.76,new Color('#b67947'),trim)
  wall.naksSign('naksCornerGimbap',offset,w*.280,2.77,.137)
  wall.panel(w*.545,w*.957,2.53,3.02,teal,.102)
  wall.naksSign('naksCornerRealty',offset,w*.747,2.77,.143)
  wall.shopfront(w*.552,w*.934,.16,2.50,w*.821,1.50,frame,glass,.10)
}

export function inheonCornerFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.85 && w>9
  const side=normal[0]>.55 && w>8
  wall.surface(0,w,0,h,brick,0,23)
  wall.panel(0,w,h-.15,h,trim,.090)
  if(!front){
    if(w>3)for(const y of [4.39,7.73]){
      windows(wall,w*.12,w*.31,y,y+1.20,2,glass,.085,trim)
      windows(wall,w*.52,w*.86,y,y+1.20,2,glassShade,.085,trim)
    }
    if(side){
      wall.shopfront(w*.12,w*.83,.16,2.45,w*.49,1.39,darkWood,glassShade,.083)
      wall.naksSign('naksCornerCoffee',offset,w*.48,2.78,.111)
    }
    return
  }

  gimbapFront(wall,offset)
  for(const [row,y] of [3.66,6.98].entries()){
    for(const [l,r] of [[.064,.294],[.344,.574],[.635,.924]]){
      windows(wall,w*l,w*r,y,y+1.42,2,glass,.095,row===0?red:trim)
      wall.panel(w*l-.049,w*r+.041,y-.068,y+.008,trim,.130)
    }
  }
  wall.panel(w*.070,w*.925,5.32,6.12,teal,.086)
  wall.naksSign('naksCornerClinic',offset,w*.494,5.71,.127)
  wall.naksSign('naksCornerPilates',offset,w*.291,h-.33,.137)
  wall.naksSign('naksCornerBilliards',offset,w*.774,h-.32,.137)
  for(const [l,r] of [[.142,.291],[.425,.575],[.720,.868]]){
    wall.fixture(w*l,w*r,h+.18,h+1.28,-1.36,-.27,trim)
    windows(wall,w*l+.084,w*r-.084,h+.29,h+1.18,2,glassShade,-.244,trim)
    wall.ramp(w*l-.09,w*r+.09,-1.40,-.16,h+1.53,h+1.27,inheonCornerRoof)
  }
}
