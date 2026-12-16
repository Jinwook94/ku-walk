// Add hardware to Ara's fitted canvas pack. Coordinates follow Ara's decimetres.
// The chest binding keeps the details on the pocket throughout the walk cycle.
export async function registerCampusBag(load:(path:string)=>Promise<any>){
  const {garmentById}=await load('src/core/garments/index.ts')
  const {mat,torsoY}=await load('src/core/garments/kit.ts')
  const {Caster}=await load('src/core/garments/project.ts')
  const {cord,frameOf,merge,ribbon,roundedBox}=await load('src/core/garments/ring.ts')
  const base=garmentById.get('backpack')
  garmentById.set(base.id,{...base,build(g:any,style:any){
    const parts=base.build(g,style)
    const body=parts[0].mesh
    const back=new Caster(body,null,()=>true,'back')
    const bottom=torsoY(g.body,.22),top=torsoY(g.body,.88)
    const anchor=[0,torsoY(g.body,.75),g.body.L.torsoZ]
    const hardware:any[]=[],webbing:any[]=[],steel:any[]=[]
    const point=(x:number,y:number,lift=.013)=>{
      const hit=back.hit(x,y)
      if(!hit)throw new Error('No canvas at '+x+', '+y)
      return [x,y,hit.p[2]-lift]
    }
    function line(x:number,y:number,dx:number,dy:number,lift:number){
      return Array.from({length:25},(_,i)=>point(x+dx*i/24,y+dy*i/24,lift))
    }
    const box=(p:number[],size:number[])=>roundedBox(frameOf(p,[0,0,-1],[0,1,0]),size,0)
    const handleZ=point(0,top+.09)[2]+.58
    const handle=Array.from({length:19},(_,i)=>{
      const a=i*Math.PI/18
      return [.43*Math.cos(a),top+.385*Math.sin(a),handleZ]
    })
    webbing.push(ribbon(handle,handle.map(()=>[0,0,-1]),.115,.032))
    // Piping around the lid and pocket, with the zip slider on one side.
    webbing.push(cord(line(-1.38,top-.93,2.76,0,.012),.021,false,6))
    for(const sign of [-1,1]){
      webbing.push(cord(line(sign*.96,bottom+.56,0,1.06,.012),.019,false,6))
      const strap=line(sign*.704,top-.52,0,-.85,.025)
      hardware.push(ribbon(strap,strap.map(()=>[0,0,-1]),.168,.018))
      hardware.push(box(point(sign*.704,top-1.067,.061),[.122,.14,.03]))
      steel.push(box(point(sign*.704,top-1.07,.097),[.09,.024,.01]))
    }
    const zipper=bottom+1.56
    hardware.push(cord(line(-.93,zipper,1.86,0,.025),.035,false,8))
    steel.push(cord(line(-.93,zipper,1.86,0,.057),.009,false,5))
    steel.push(box(point(.66,zipper,.077),[.049,.06,.02]))
    steel.push(cord([point(.66,zipper,.085),point(.73,zipper-.17,.065),
      point(.79,zipper-.16,.065),point(.69,zipper,.085)],.014,true,6))
    // Small woven identification tab.
    hardware.push(box(point(-.57,bottom+.79,.022),[.222,.088,.016]))
    for(const d of [-.1,-.04,.02,.08])steel.push(box(point(-.57+d,bottom+.79,.048),[.019,.032,.006]))
    for(const [name,pieces,color,roughness] of [
      ['Backpack piping',webbing,'#adadad',.91],
      ['Backpack fittings',hardware,'#24242a',.63],
      ['Backpack zipper',steel,'#b6b1a7',.32],
    ] as const){
      const mesh=merge(pieces)
      const skinAt=new Float32Array(mesh.positions.length)
      for(let i=0;i<skinAt.length;i+=3)skinAt.set(anchor,i)
      parts.push({mesh,material:mat(name,null,{color,roughness,doubleSided:true}),skinAt})
    }
    return parts
  }})
}
