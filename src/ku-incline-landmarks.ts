import { BackSide, BufferAttribute, CanvasTexture, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Geography } from './geo'
import { exitOneIncline, inclinePoint, inclineY } from './ku-exit-one-approach-layout'
import { ellipsoid, graniteMaterial, sculpt, sculptGeometry, segment, type Field } from './ku-stone-carving'

// Megastudy 1128430, 20261006_KakaoTalk_20261005_115808863. Local +Z faces downhill.
// The rear of the sculpture is hidden by the head and tree in the photograph.
export function recumbentTigerField(){
  const forms:Field[]=[
    ellipsoid([0,.13,-.108],[.193,.165,.345]),
    ellipsoid([0,.171,.108],[.194,.201,.206]),
    ellipsoid([0,.29,.224],[.153,.179,.147]),
    ellipsoid([0,.37,.267],[.183,.151,.15]),
    ellipsoid([0,.287,.367],[.118,.063,.082]),
    ellipsoid([0,.374,.409],[.06,.066,.061]),
    ellipsoid([0,.35,.467],[.047,.024,.02]),
  ]
  const cuts:Field[]=[]
  for(const side of [-1,1]){
    forms.push(
      ellipsoid([side*.163,.104,-.263],[.092,.128,.164]),
      segment([side*.143,.194,.117],[side*.15,.069,.324],.082,.068),
      ellipsoid([side*.151,.058,.367],[.099,.066,.093]),
      ellipsoid([side*.119,.341,.298],[.095,.119,.118],side*.26),
      ellipsoid([side*.147,.458,.226],[.056,.065,.045]),
      ellipsoid([side*.058,.328,.412],[.076,.051,.052]),
      ellipsoid([side*.08,.421,.386],[.092,.028,.037],side*.28),
    )
    cuts.push(
      ellipsoid([side*.083,.39,.409],[.042,.018,.025],side*.14),
      ellipsoid([side*.15,.467,.265],[.031,.035,.021]),
      segment([0,.307,.458],[side*.102,.29,.398],.011,.007),
      segment([side*.012,.347,.484],[side*.032,.35,.479],.008),
      segment([side*.147,.382,.414],[side*.206,.404,.305],.013,.005),
      segment([side*.161,.341,.4],[side*.221,.368,.305],.012,.005),
      segment([side*.022,.476,.383],[side*.053,.515,.283],.01,.006),
    )
    for(const offset of [-.043,0,.043]){
      const x=side*(.15+offset)
      cuts.push(segment([x,.018,.461],[x,.12,.413],.009,.006))
    }
    for(const z of [-.24,-.136,-.038,.05])
      cuts.push(segment([side*.12,.287,z],[side*.202,.175,z+.06],.017,.009))
  }
  return sculpt(forms,cuts,.023)
}

function rulesTexture(){
  const canvas=document.createElement('canvas')
  canvas.width=900
  canvas.height=800
  const ctx=canvas.getContext('2d')!
  for(const [pad,color] of [[0,'#7b212f'],[14,'#e9e6e4']] as const){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.roundRect(pad,pad,900-pad*2,800-pad*2,34-pad)
    ctx.fill()
  }
  ctx.fillStyle='#26232a'
  ctx.textBaseline='middle'
  function line(text:string,x:number,y:number,size:number,width:number){
    ctx.font='800 '+size+'px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(width/ctx.measureText(text).width,1)
    ctx.fillText(text,0,0)
    ctx.restore()
  }
  line('이륜차 운행 준수사항',121,151,77,658)
  ctx.fillRect(121,214,658,11)
  line('• 20km/h 이하 서행',122,305,59,490)
  line('• 중앙광장 위 운행 금지,',122,430,59,604)
  line('• 역주행, 폭주, 소음 운행 금지',122,552,59,660)
  line('고 려 대 학 교',244,687,78,412)
  for(const x of [52,848])for(const y of [52,400,748]){
    ctx.fillStyle='#737071'
    ctx.beginPath()
    ctx.arc(x,y,5,0,Math.PI*2)
    ctx.fill()
  }
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

// Darken recesses where the relief blocks light. Bake once in local coordinates.
export function inclineTigerGeometry(material:MeshStandardMaterial){
  const field=recumbentTigerField()
  const stone=sculptGeometry(field,[0,.256,0],[.286,.306,.543],56,material)
  const pos=stone.getAttribute('position'),normal=stone.getAttribute('normal')
  const shade=new Float32Array(3*pos.count)
  for(let i=0;i<pos.count;i++){
    const r=.034
    const gap=field(pos.getX(i)+r*normal.getX(i),pos.getY(i)+r*normal.getY(i),pos.getZ(i)+r*normal.getZ(i))
    const value=.27+.73*Math.min(1,Math.max(0,gap/r))
    shade.fill(value,3*i,3*i+3)
  }
  stone.setAttribute('color',new BufferAttribute(shade,3))
  return stone
}

export function inclineMaterials(){
  const material=graniteMaterial('#726f67')
  material.vertexColors=true
  const map=rulesTexture()
  const paint=new MeshStandardMaterial({map,alphaTest:.5,roughness:.83})
  const backing=new MeshStandardMaterial({color:'#6a6461',side:BackSide,alphaMap:map,alphaTest:.05})
  return {material,paint,backing,dispose(){
    for(const asset of [material,map,paint,backing])asset.dispose()
  }}
}

export function addInclineLandmarks(geo:Geography,world:Group,{material,paint,backing}:ReturnType<typeof inclineMaterials>,prepared?:ReturnType<typeof inclineTigerGeometry>){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const [x,z]=inclinePoint(0,0),[a,b]=inclinePoint(-1,0)
  const yaw=Math.atan2(a-x,b-z)
  const stone=prepared??inclineTigerGeometry(material)
  const tiger=new Mesh(stone,material)
  const d=exitOneIncline.half
  const [u,v]=inclinePoint(3.87,d+.555)
  tiger.position.set(u,inclineY(3.31,d,ground)+.91,v)
  tiger.rotation.y=yaw
  tiger.castShadow=tiger.receiveShadow=true
  const panel=new PlaneGeometry(1.075,.956)
  const rules=new Mesh(panel,paint)
  const [px,pz]=inclinePoint(2.99,4.18)
  rules.position.set(px,inclineY(3.04,4.18,ground)+.666,pz)
  rules.rotation.set(-.15,yaw,0,'YXZ')
  rules.castShadow=rules.receiveShadow=true
  const rear=new Mesh(panel,backing)
  rear.position.copy(rules.position)
  rear.rotation.copy(rules.rotation)
  rear.translateZ(-.008)
  world.add(tiger,rules,rear)
  return {dispose(){
    world.remove(tiger,rules,rear)
    for(const asset of [stone,panel])asset.dispose()
  }}
}
