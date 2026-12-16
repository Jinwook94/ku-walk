import type { Ring } from './geo'
import { shopFront, type ShopFront, type ShopPlan } from './naks-shop-layout'

export const orinaldakAddress = '고려대로24길 47'
export const orinaldakName = '오리날닭'
export const oozyAddress = '개운사길 22-3'
export const gaeunsaDaeheungAddress = '개운사길 30'
export const gaeunsaIseAddress = '개운사길 32'
export const gaeunsaShabuAddress = '개운사길 34'
export const gaeunsaCafeJAddress = '개운사길 36'
export const gaeunsaAdanaAddress = '개운사길 31'
export const gaeunsaThunderAddress = '개운사길 38'
export const gaeunsaDongwooAddress = '개운사길 45'
export const gaeunsaWaffleAddress = '개운사길 42-3'
export const dearBreadAddress = '개운사1길 29'
export const seoulNoodlesAddress = '개운사길 21-4'
export const anamBurgerAddress = '안암로 73'
export const yeopsariSquidAddress = '고려대로26길 15'
export const yeopsariChickenAddress = '고려대로26길 12'
export const yeopsariKumaAddress = '고려대로26길 9'
export const yeopsariPhotoismAddress = '고려대로26길 5'
export const yeopsariMeokgeoriAddress = '고려대로26길 7'
export const yeopsariOpticalAddress = '고려대로 94'
export const yeopsariTeaAddress = '고려대로 98'
export const yeopsariCastellaAddress = '고려대로 96'
export const yeopsariLaundryAddress = '고려대로26길 1'
export const yeopsariTelecomAddress = '고려대로26길 3'
export const chunjaAddress = '고려대로26길 45-4'
export const jjokkiCornerAddress = '고려대로24길 3-42'
export const yeopsariAeilAddress = '고려대로24길 3-44'
export const yeopsariRamenAddress = '고려대로26길 14'

const entryPlan:ShopPlan = {
  streetHeading:[.024,1], minimumFrontWidth: 8,
  left:.13, right:.89, doorLeft:.44, doorRight:.59,
  floor:.17, soffit:2.97, depth:4.8,
  obstacles:[
    {left:.17,right:.34,near:1.65,far:2.55},
    {left:.69,right:.85,near:1.65,far:2.55},
  ],
}

// The café opens from the chamfer facing the intersection. The west and south
// windows face the paved sidewalk and the branch alley, respectively.
const oozyCorner:ShopPlan = {
  streetHeading:[.662,.750], minimumFrontWidth:3.8,
  left:.08,right:.96,doorLeft:.61,doorRight:.944,
  floor:.45,soffit:3.08,depth:4.35,
  landing:{depth:.84,run:.49,rise:.28},
  obstacles:[
    {left:.12,right:.54,near:.56,far:1.21},
    {left:.12,right:.91,near:3.28,far:4.32},
  ],
}

const burgerDining:ShopPlan = {
  streetHeading:[.858,-.513], minimumFrontWidth:6.6,
  left:.055,right:.95,doorLeft:.42,doorRight:.63,
  floor:.24,soffit:3.02,depth:4.15,
  obstacles:[
    {left:.08,right:.30,near:.7,far:2.13},
    {left:.71,right:.92,near:.84,far:2.36},
    {left:.10,right:.91,near:3.52,far:4.15},
  ],
}

const squidDining:ShopPlan = {
  streetHeading:[.045,.999], minimumFrontWidth:12,
  left:.075,right:.94,doorLeft:.37,doorRight:.50,
  floor:.24,soffit:2.93,depth:5.42,
  landing:{depth:.46,run:.42,rise:.17},
  obstacles:[
    {left:.1,right:.27,near:1.06,far:2.25},
    {left:.64,right:.86,near:1.42,far:2.75},
    {left:.10,right:.92,near:4.16,far:5.26},
  ],
}
const norangDining:ShopPlan = {
  streetHeading:[-.023,-1], minimumFrontWidth:7.8,
  left:.08,right:.94,doorLeft:.43,doorRight:.66,
  floor:.35,soffit:2.99,depth:5.04,
  landing:{depth:.98,run:.55,rise:.22},
  obstacles:[
    {left:.11,right:.33,near:.89,far:2.25},
    {left:.70,right:.89,near:1.63,far:2.75},
    {left:.11,right:.91,near:3.95,far:4.89},
  ],
}
const kumaDining:ShopPlan = {
  streetHeading:[.999,-.051], minimumFrontWidth:7.5,
  left:.075,right:.94,doorLeft:.45,doorRight:.68,
  floor:.19,soffit:2.96,depth:4.52,
  obstacles:[
    {left:.16,right:.33,near:.88,far:2.35},
    {left:.72,right:.91,near:1.05,far:2.50},
    {left:.11,right:.91,near:3.65,far:4.43},
  ],
}

const ramenDining:ShopPlan = {
  streetHeading:[-.031,-.999], minimumFrontWidth:19,
  left:.568,right:.963,doorLeft:.813,doorRight:.909,
  floor:.23,soffit:3.13,depth:5.10,
  landing:{depth:.53,run:.41,rise:.13},
  obstacles:[
    {left:.59,right:.67,near:.86,far:2.81},
    {left:.680,right:.76,near:2.12,far:3.36},
    {left:.59,right:.95,near:3.81,far:4.94},
  ],
}

const photoismBox:ShopPlan = {
  streetHeading:[.086,.996], minimumFrontWidth:5.5,
  left:.095,right:.56,doorLeft:.34,doorRight:.54,
  floor:.22,soffit:2.48,depth:3.65,
  landing:{depth:.23,run:.34,rise:.14},
  obstacles:[
    {left:.12,right:.26,near:1.31,far:2.83},
    {left:.13,right:.53,near:3.17,far:3.59},
  ],
}

const aeilCafe:ShopPlan = {
  streetHeading:[-.999,.035], minimumFrontWidth:7.7,
  left:.055,right:.89,doorLeft:.15,doorRight:.31,
  floor:.22,soffit:2.71,depth:4.38,
  landing:{depth:.27,run:.33,rise:.14},
  obstacles:[
    {left:.36,right:.60,near:.84,far:1.54},
    {left:.65,right:.85,near:1.66,far:2.38},
    {left:.09,right:.87,near:3.55,far:4.28},
  ],
}

const meokgeoriDining:ShopPlan = {
  streetHeading:[.092,.996], minimumFrontWidth:2.58,
  left:.083,right:.96,doorLeft:.16,doorRight:.57,
  floor:.19,soffit:2.52,depth:6.20,
  landing:{depth:.19,run:.43,rise:.17},
  obstacles:[
    {left:.62,right:.94,near:1.55,far:2.69},
    {left:.62,right:.94,near:3.47,far:4.72},
    {left:.11,right:.91,near:5.63,far:6.18},
  ],
}

const castellaBakery:ShopPlan = {
  streetHeading:[-.992,.127], minimumFrontWidth:4.5,
  left:.055,right:.94,doorLeft:.20,doorRight:.47,
  floor:.20,soffit:2.55,depth:3.65,
  landing:{depth:.25,run:.40,rise:.14},
  obstacles:[
    {left:.54,right:.91,near:.48,far:2.57},
    {left:.15,right:.91,near:3.06,far:3.60},
  ],
}

const whiteLaundry:ShopPlan = {
  streetHeading:[-.921,.390], minimumFrontWidth:8.5,
  left:.08,right:.955,doorLeft:.71,doorRight:.865,
  floor:.21,soffit:2.85,depth:4.82,
  landing:{depth:.23,run:.39,rise:.15},
  obstacles:[
    {left:.13,right:.34,near:.97,far:3.68},
    {left:.51,right:.64,near:1.35,far:2.62},
    {left:.082,right:.93,near:4.06,far:4.74},
  ],
}

const huarenTelecom:ShopPlan = {
  streetHeading:[.019,1], minimumFrontWidth:9,
  left:.091,right:.92,doorLeft:.42,doorRight:.56,
  floor:.21,soffit:2.77,depth:3.32,
  landing:{depth:.16,run:.37,rise:.13},
  obstacles:[
    {left:.63,right:.86,near:.88,far:2.1},
    {left:.12,right:.92,near:2.60,far:3.25},
  ],
}

const bogosipdaOptical:ShopPlan = {
  streetHeading:[-.999,.05], minimumFrontWidth:8.5,
  left:.37,right:.967,doorLeft:.58,doorRight:.753,
  floor:.29,soffit:2.93,depth:5.19,
  landing:{depth:.24,run:.47,rise:.15},
  obstacles:[
    {left:.392,right:.520,near:1.22,far:3.62},
    {left:.810,right:.932,near:.93,far:3.40},
    {left:.396,right:.943,near:4.27,far:5.11},
  ],
}

const chaBaidaoCafe:ShopPlan = {
  streetHeading:[-1,.01], minimumFrontWidth:9,
  left:.33,right:.91,doorLeft:.565,doorRight:.715,
  floor:.27,soffit:2.96,depth:3.05,
  landing:{depth:.31,run:.48,rise:.15},
  obstacles:[
    {left:.37,right:.49,near:.96,far:2.76},
    {left:.77,right:.90,near:.80,far:2.51},
    {left:.36,right:.90,near:2.45,far:3.01},
  ],
}

const daeheungCafe:ShopPlan = {
  streetHeading:[.016,1], minimumFrontWidth:6.1,
  left:.055,right:.744,doorLeft:.306,doorRight:.501,
  floor:.31,soffit:2.68,depth:4.74,
  landing:{depth:.43,run:.43,rise:.19},
  obstacles:[
    {left:.091,right:.238,near:1.04,far:2.66},
    {left:.542,right:.713,near:1.42,far:2.81},
    {left:.07,right:.718,near:3.81,far:4.67},
  ],
}

const iseDining:ShopPlan = {
  streetHeading:[.028,1], minimumFrontWidth:6.9,
  left:.082,right:.705,doorLeft:.445,doorRight:.604,
  floor:.29,soffit:2.77,depth:5.01,
  landing:{depth:.27,run:.38,rise:.14},
  obstacles:[
    {left:.112,right:.304,near:.91,far:2.64},
    {left:.136,right:.322,near:3.01,far:4.46},
    {left:.112,right:.691,near:4.53,far:4.97},
  ],
}

const shabuRaisedDining:ShopPlan = {
  streetHeading:[.063,.998], minimumFrontWidth:6.1,
  left:.07,right:.965,doorLeft:.742,doorRight:.921,
  floor:1.29,soffit:3.75,depth:5.53,
  landing:{depth:.38,tread:.246,riser:.158,steps:7},
  obstacles:[
    {left:.105,right:.335,near:.90,far:2.97},
    {left:.39,right:.65,near:1.81,far:3.93},
    {left:.128,right:.928,near:4.77,far:5.43},
  ],
}

export const cafeJPosts = [[.050,2.54],[.365,2.38],[.737,.49]] as const

export function cafeJFixtureBlocks(x:number,z:number) {
  const dx=x+544.8,dz=z-190
  const along=.035692*dx+.999363*dz
  const out=-.999363*dx+.035692*dz
  const width=5.604
  return cafeJPosts.some(([u,d])=>Math.abs(along-u*width)<=.098 && Math.abs(out-d+.0825)<=.088) ||
    along>=.13 && along<=width*.365 && Math.abs(out-2.55)<=.044
}

const cafeJFirstFloor:ShopPlan = {
  streetHeading:[.027,1], minimumFrontWidth:5.4,
  left:.057,right:.93,doorLeft:.435,doorRight:.659,
  floor:.25,soffit:2.58,depth:5.22,
  landing:{depth:.43,tread:.24,riser:.115,steps:1},
  obstacles:[
    {left:.091,right:.345,near:1.08,far:2.52},
    {left:.725,right:.891,near:1.31,far:2.63},
    {left:.102,right:.913,near:4.28,far:5.13},
  ],
}

const adanaDining:ShopPlan = {
  streetHeading:[-.054,-.998], minimumFrontWidth:9.5,
  left:.054,right:.714,doorLeft:.542,doorRight:.671,
  floor:.22,soffit:2.81,depth:6.04,
  landing:{depth:.30,run:.46,rise:.15},
  obstacles:[
    {left:.085,right:.233,near:1.09,far:2.74},
    {left:.353,right:.481,near:1.18,far:3.71},
    {left:.082,right:.695,near:5.22,far:5.93},
  ],
}

const thunderDining:ShopPlan = {
  streetHeading:[.024,.999], minimumFrontWidth:6.0,
  left:.067,right:.634,doorLeft:.300,doorRight:.476,
  floor:.33,soffit:2.64,depth:4.36,
  landing:{depth:.43,tread:.27,riser:.16,steps:1},
  obstacles:[
    {left:.100,right:.244,near:1.26,far:2.98},
    {left:.503,right:.604,near:1.27,far:2.30},
    {left:.076,right:.609,near:3.64,far:4.30},
  ],
}

const dongwooDining:ShopPlan = {
  streetHeading:[.007,-1], minimumFrontWidth:6.4,
  left:.045,right:.96,doorLeft:.275,doorRight:.491,
  floor:.38,soffit:2.76,depth:5.8,
  landing:{depth:.75,tread:.29,riser:.13,steps:2},
  obstacles:[
    {left:.055,right:.24,near:.88,far:4.44},
    {left:.56,right:.89,near:1.42,far:4.22},
    {left:.07,right:.94,near:4.91,far:5.73},
  ],
}

const waffleCafe:ShopPlan = {
  streetHeading:[.003,1], minimumFrontWidth:11,
  left:.054,right:.999,doorLeft:.319,doorRight:.469,rightDoor:{near:2.83,far:4.05},
  floor:.25,soffit:2.79,depth:5.25,
  landing:{depth:.96,run:.36,rise:.13},
  obstacles:[
    {left:.09,right:.266,near:.97,far:3.22},
    {left:.548,right:.875,near:1.42,far:2.52},
    {left:.08,right:.91,near:4.17,far:5.19},
  ],
}

export function anamShopBase(name:string,base:number,ground:(x:number,z:number)=>number) {
  if(name==='화정체육관')return ground(-896,-286)-.35
  if(name===chunjaAddress) return ground(-466.4,596.1)-.14
  return name===dearBreadAddress ? ground(-601.08,260.89)-.14 : base
}

const dearBreadShop:ShopPlan = {
  streetHeading:[-.103,-.995], minimumFrontWidth:11,
  left:.652,right:.973,doorLeft:.780,doorRight:.897,
  floor:.22,soffit:2.63,depth:5.08,
  landing:{depth:.53,run:.37,rise:.12},
  obstacles:[
    {left:.655,right:.734,near:.87,far:3.62},
    {left:.899,right:.964,near:1.32,far:3.77},
    {left:.667,right:.955,near:4.08,far:4.89},
  ],
}

const seoulNoodlesDining:ShopPlan = {
  streetHeading:[1,0], minimumFrontWidth:13,
  left:.100,right:.775,doorLeft:.177,doorRight:.261,
  floor:.50,soffit:2.78,depth:6.20,
  landing:{depth:.86,tread:.28,riser:.13,steps:2},
  obstacles:[
    {left:.101,right:.149,near:1.28,far:4.18},
    {left:.304,right:.446,near:1.71,far:4.31},
    {left:.532,right:.715,near:1.64,far:4.41},
    {left:.108,right:.738,near:5.4,far:6.12},
  ],
}

// Local coordinates on the short wall, measured from the pub corner.
// Project along the 23.49 m frontage from the brick end to the corner.
function chunjaDeck(x:number,z:number){
  if(x< -468||x> -458||z<585||z>597)return
  const dx=x+453.7,dz=z-579.1,len=Math.hypot(13.1,19.5)
  return {u:(19.5*dz-13.1*dx)/len,d:-(19.5*dx+13.1*dz)/len,len}
}

function chunjaSide(x:number,z:number) {
  if(x< -469 || x> -460 || z<597 || z>605)return
  const dx=x+466.8,dz=z-598.6,len=Math.hypot(8.8,5.9)
  return {u:(8.8*dx+5.9*dz)/len,d:(8.8*dz-5.9*dx)/len}
}

export function chunjaSideHeight(x:number,z:number) {
  const deck=chunjaDeck(x,z)
  if(deck&&deck.u>=9.49&&deck.u<=19.78&&deck.d>=.01&&deck.d<=1.49)return .328
  const side=chunjaSide(x,z)
  if(!side)return
  const {u,d}=side
  if(u>=-.68 && u<=1.85 && d>=0 && d<=1.38)return .31
  if(u>=-.65 && u<=.62 && d>1.38 && d<=1.81)return .32-.22*(d-1.38)/.43
  if(u<1.95 || u>7.1 || d<.11 || d>1.42)return
  return .32+Math.min(17,Math.floor((u-1.95)/.23))*.18
}

export function chunjaRailBlocks(x:number,z:number,radius:number) {
  const deck=chunjaDeck(x,z)
  if(deck&&Math.abs(deck.d-1.4)<radius+.06&&
    (Math.abs(deck.u-.585*deck.len)<.52+radius||Math.abs(deck.u-.795*deck.len)<.52+radius))return true
  const side=chunjaSide(x,z)
  if(!side)return false
  const {u,d}=side
  const margin=radius+.035
  return (Math.abs(u-1.81)<margin && d>.06-margin && d<1.38+margin) ||
    (u>1.95-margin && u<7.1+margin && Math.min(Math.abs(d-.16),Math.abs(d-1.39))<margin)
}

const chunjaDining:ShopPlan = {
  streetHeading:[-.558,.83],minimumFrontWidth:20,
  left:.053,right:.993,doorLeft:.91,doorRight:.982,
  floor:.31,soffit:2.65,depth:9.2,
  landing:{depth:.68,run:.55,rise:.17},
  obstacles:[1.7,4.65,7.55].flatMap(depth=>
    Array.from({length:8},(_,i)=>({
      left:.087+i*.102,right:.155+i*.102,near:depth-.89,far:depth+.89,
    }))),
}

const jjokkiDining:ShopPlan = {
  streetHeading:[-1,-.005], minimumFrontWidth:8.4,
  left:.084,right:.934,doorLeft:.423,doorRight:.568,
  floor:.30,soffit:2.57,depth:6.55,
  landing:{depth:.40,run:.35,rise:.15},
  obstacles:[
    {left:.128,right:.311,near:.96,far:2.31},
    {left:.647,right:.835,near:.88,far:2.39},
    {left:.126,right:.317,near:3.04,far:4.44},
    {left:.651,right:.883,near:3.05,far:4.59},
    {left:.20,right:.879,near:5.58,far:6.34},
  ],
}

export function anamShopFront(name:string,ring:Ring,base:number):ShopFront|undefined {
  if (name===chunjaAddress) return shopFront(name,ring,base,chunjaDining)
  if (name===jjokkiCornerAddress) return shopFront(name,ring,base,jjokkiDining)
  if (name===dearBreadAddress) return shopFront(name,ring,base,dearBreadShop)
  if (name===seoulNoodlesAddress) return shopFront(name,ring,base,seoulNoodlesDining)
  if (name===gaeunsaDongwooAddress) return shopFront(name,ring,base,dongwooDining)
  if (name===gaeunsaWaffleAddress) return shopFront(name,ring,base,waffleCafe)
  if (name===gaeunsaAdanaAddress) return shopFront(name,ring,base,adanaDining)
  if (name===gaeunsaThunderAddress) return shopFront(name,ring,base,thunderDining)
  if (name===gaeunsaShabuAddress) return shopFront(name,ring,base,shabuRaisedDining)
  if (name===gaeunsaCafeJAddress) return shopFront(name,ring,base,cafeJFirstFloor)
  if (name===gaeunsaDaeheungAddress) return shopFront(name,ring,base,daeheungCafe)
  if (name===gaeunsaIseAddress) return shopFront(name,ring,base,iseDining)
  if (name===yeopsariOpticalAddress) return shopFront(name,ring,base,bogosipdaOptical)
  if (name===yeopsariTeaAddress) return shopFront(name,ring,base,chaBaidaoCafe)
  if (name===yeopsariCastellaAddress) return shopFront(name,ring,base,castellaBakery)
  if (name===yeopsariLaundryAddress) return shopFront(name,ring,base,whiteLaundry)
  if (name===yeopsariTelecomAddress) return shopFront(name,ring,base,huarenTelecom)
  if (name===yeopsariMeokgeoriAddress) return shopFront(name,ring,base,meokgeoriDining)
  if (name===yeopsariPhotoismAddress) return shopFront(name,ring,base,photoismBox)
  if (name===yeopsariAeilAddress) return shopFront(name,ring,base,aeilCafe)
  if (name===yeopsariRamenAddress) return shopFront(name,ring,base,ramenDining)
  if (name===yeopsariSquidAddress) return shopFront(name,ring,base,squidDining)
  if (name===yeopsariChickenAddress) return shopFront(name,ring,base,norangDining)
  if (name===yeopsariKumaAddress) return shopFront(name,ring,base,kumaDining)
  if (name===anamBurgerAddress) return shopFront(name,ring,base,burgerDining)
  if (name===oozyAddress) return shopFront(name,ring,base,oozyCorner)
  if (name!==orinaldakAddress) return
  const reversed = []
  for (let i=ring.length-2;i>=0;i-=2) reversed.push(ring[i],ring[i+1])
  return shopFront(name,reversed,base,entryPlan)
}
