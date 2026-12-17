import {prints,sections,type Print} from './ku-sci-banners'
import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'

// Appended after Marni. Keep long legends in word-sized cells, and give
// vertically stacked or widely tracked characters their own mounting points.
import {legends02} from './ku-natural-02-signs'
const signs: [string, string, number][] = [
  ['#632534','고려대학교 안암병원',800], ['#263c67','가까운동문약국',800],
  ['#ac2734','약',900], ['#ffffff','약|백두산약국',900],
  ['#16171a','보행자우선도로',700], ['#282e2e','버스|및|대형차량|진입금지',800],
  ['#161817','4',800], ['#f2eddc','안|암|역',600],
  ['#202123','콩나물국밥|돌솥굴밥|완|산|골|낙지한마리|국수',900],
  ['#fff2dc','전주',800], ['#202123','고대본점|953-5311|(야채|비빔밥)',700],
  ['#e9ebe8','GRILLBOX',800],
  ['#302e27','하나과학관|HANA|SCIENCE|HALL',700], ['#302f2c','하나과학관',700],
  ['#b2995d','메디힐지구환경관',600], ['#f2f1ec','아산이학관|P|고려대로|GORYEODAE-RO|56|52',700],
  ['#b4aa99','한국기초|과학지원|연구원|서울센터',600], ['#e8c16d','産|學|館',700],
  ['#ffdf83','2.15m',800],
  ['#373f46','과학도서관|SCIENCE|LIBRARY|B2',600],
  ['#e6e3d9','과학도서관|HANA|SQUARE|UNISTORE|하나은행|고대빵|샌드프레소|맘스터치|차량통과높이|2.15m|B112',700],
  ['#e6e3d9','이마트24',900],
  ['#f0f0df','JUNG|WOONOH|IT|&|GENERAL|EDUCATION|CENTER',600], ['#22282b','출|구',800],
  ['#eee8d0','공학관|신공학관',600], ['#c5bfb1','창의관',600],
  ['#252c34','제2실험관',700], ['#d2d1c9','로봇융합관',600],
  ['#252d32','송현스퀘어|Student|Union|학생회관',700], ['#ab343b','DDORANG',800],
  ['#ab343b','주|정|차|금|지',800],
  ['#eee9df','WE|ARE|THE|NEXT|KOREA|UNIVERSITY',800],
  ['#fafafa','주|차|금|지',800],
  ['#252d32',"Joe's|Grill",800],
  ['#e2e1da','제|육|볶|음',800],
  ['#252d32','행|운|돈|까|스|청|국|장|행운돈까스|청국장|순두부|이공김밥|함흥냉면',800],
  ['#e2e1da','화궁방|마라탕|양꼬치|미래탑|코리아|PC카페|KOREA|CAFE',800],
  ['#ffc457','Mr.WANG|고려대점|부동산|라멘',900],
  ['#42739c','14세대|RTX|5060|240Hz|모니터',800],
  ['#ffc457','COMPOSE|COFFEE',900], ['#42739c','CPU',900], ['#e2e1da','PC|3',800],
  ...legends02,
]
const words = signs.flatMap(([ink,names,weight]) =>
  names.split('|').map(text => ({text,ink,weight})))

// Keep road paint and banner strips in whole cells. Material 15 uses
// negative styles for two or four legends sharing one physical cell.
const partsFor=(word:typeof words[number])=>word.ink==='#fafafa'||word.text.length>6?1:word.text.length<=2?4:2
const full=words.filter(w=>partsFor(w)===1)
const halves=words.filter(w=>partsFor(w)===2)
const quarters=words.filter(w=>partsFor(w)===4)
const quarterStart=full.length+Math.ceil(halves.length/2)
const strips=prints.flatMap(name=>Array.from({length:sections},(_,section)=>({
  text:name+'-'+section,ink:'#ffffff',weight:700,name,section
})))
// Append whole cells after the banner strips to keep existing UVs stable.
const plaques=[
  {text:'산학관',ink:'#6b3830',weight:700},
  {text:'고려대 CJ식품안전관',ink:'#35444a',weight:700},
]
export const scienceLabels:Array<typeof words[number] | typeof strips[number]>=[...full,...halves,...quarters,...strips,...plaques]
const wordCells=quarterStart+Math.ceil(quarters.length/4)
export const scienceCellCount=wordCells+strips.length+plaques.length
export function printStyle(base:number,name:Print,section:number){
  return base+wordCells+prints.indexOf(name)*sections+section
}
export function scienceSlot(base:number,index:number){
  if(index>=words.length){
    const cell=base+wordCells+index-words.length
    return {cell,half:0,parts:1,style:cell}
  }
  const offset=index-full.length
  if(offset<0)return {cell:base+index,half:0,parts:1,style:base+index}
  if(offset>=halves.length){
    const part=offset-halves.length,cell=base+quarterStart+Math.floor(part/4),half=part%4
    return {cell,half,parts:4,style:-(2049+4*cell+half)}
  }
  const cell=base+full.length+Math.floor(offset/2),half=offset%2
  return {cell,half,parts:2,style:-(2*cell+half+1)}
}

export function scienceIndex(text:string,ink:string) {
  const index=scienceLabels.findIndex(label=>label.text===text && label.ink===ink)
  if(index<0)throw Error('Unregistered KU sign '+text+' '+ink)
  return index
}

const white=new Color(0xffffff)
export function scienceFace(batch:GeometryBatch,text:string,ink:string,left:Vertex,right:Vertex,height:number) {
  const dx=right[0]-left[0],dz=right[2]-left[2],length=Math.hypot(dx,dz)
  const top=([x,y,z]:Vertex):Vertex=>[x,y+height,z]
  batch.quad(left,right,top(right),top(left),white,[-dz/length,0,dx/length],
    15,scienceSlot(batch.scienceSignBase,scienceIndex(text,ink)).style,1,1)
}
