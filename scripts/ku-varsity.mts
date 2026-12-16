import { archedSchoolName } from './ku-varsity-lettering.mts'

// Ara garment extension. The front, back and sleeves use separate UV islands so
// the embroidery follows the skinning weights through the entire stride.
export async function registerVarsity(load:(path:string)=>Promise<any>) {
  const {garmentById}=await load('src/core/garments/index.ts')
  const {shell,mat,isTrunk}=await load('src/core/garments/kit.ts')
  const {REGION:r}=await load('src/core/garments/body.ts')
  garmentById.set('ku_varsity',{id:'ku_varsity',label:'KU varsity',slot:'top',patterns:['solid'],
    color:'#ffffff',color2:'#ffffff',build(g:any){
      const sleeve=(v:any)=>v.region===r.upperarm || v.region===r.lowerarm
      const {mesh}=shell(g,{
        covers:(v:any)=>isTrunk(v)&&v.tt>.033 || v.region===r.neck&&v.tt<1.075 ||
          v.region===r.upperarm || v.region===r.lowerarm&&v.t<.97,
        offset:(v:any)=>{
          if(v.region===r.neck)return .22
          if(sleeve(v)){
            const t=v.t+(v.region===r.lowerarm?1:0)
            const elbow=Math.exp(-12*(t-1.1)**2)
            return .36+.12*elbow*Math.sin(29*t+1.8*Math.cos(v.theta))-.18*Math.max(0,(t-1.73)*4)
          }
          // Draw in the rib knit and gather the fabric just above the waistband.
          const waist=Math.exp(-28*(v.tt-.26)**2)
          return .36+.11*waist*(1+Math.sin(v.theta*11+v.tt*7))-.16*Math.max(0,1-v.tt*7)
        },relax:4,edgeRelax:5,hemDepth:.035,tile:.25,
      })
      const {neckY,hipY,shoulderX,torsoZ}=g.body.L
      // Relaxation bridges the body contours but also flattens small creases.
      // Restore shallow folds along the local normal in decimetres, before rigging.
      for(const [i,ref] of mesh.ref.entries()){
        const v=g.body.info[ref]
        let depth=0
        if(sleeve(v)){
          const t=v.t+(v.region===r.lowerarm?1:0)
          const elbow=Math.exp(-15*(t-1.08)**2)
          const cuff=Math.exp(-70*(t-1.64)**2)
          const crease=t*25+2.4*Math.sin(v.theta)+.72*Math.cos(t*8+v.theta)
          depth=(.115*elbow+.074*cuff)*Math.sin(crease)
            +.028*Math.sin(15*t-3*v.theta)*Math.exp(-4*(t-1.1)**2)
        }else if(isTrunk(v)){
          // A lined wool body bridges the chest and hangs clear of the
          // waist. Relax the front onto a shallow arc between the armholes.
          const p=mesh.positions,x=p[3*i],z=p[3*i+2]-torsoZ
          const t=(p[3*i+1]-hipY)/(neckY-hipY)
          const fullness=Math.exp(-((t-.495)**4)/.016)
          p[3*i]*=1+.087*fullness
          if(z>0){
            const span=Math.max(0,1-(x/(shoulderX*1.17))**2)
            const arc=(1.48+.125*Math.exp(-((t-.62)**2)/.043))*Math.sqrt(span)
            p[3*i+2]+=.97*fullness*Math.max(0,arc-z)
            p[3*i+2]+=.036*Math.exp(-((x+.1)**2)/.025)*Math.min(1,z*1.6)
          }
          const gather=Math.exp(-48*(v.tt-.225)**2)
          const flank=Math.sin(v.theta)**2
          depth=.052*gather*Math.sin(13*v.theta+7*v.tt)
            +.06*flank*Math.exp(-19*(v.tt-.55)**2)*Math.sin(39*v.tt+3*Math.cos(v.theta))
        }
        for(let k=0;k<3;k++)mesh.positions[3*i+k]+=depth*g.body.normals[3*ref+k]
      }
      // Shell rim vertices repeat their source reference. Sample the boundary
      // height by azimuth so the knit follows the opening even at the hips.
      const seen=new Set<number>()
      const waist:{a:number;y:number}[]=[],neck:typeof waist=[]
      for(const [i,ref] of mesh.ref.entries()){
        const v=g.body.info[ref]
        if(seen.has(ref) && !sleeve(v)){
          const point={a:v.tth,y:mesh.positions[3*i+1]}
          if(v.tt<.2)waist.push(point)
          if(v.tt>.84)neck.push(point)
        }
        seen.add(ref)
      }
      function rim(edge:typeof waist,a:number){
        let nearest=Infinity,y=0
        for(const point of edge){
          const d=1-Math.cos(point.a-a)
          if(d<nearest){nearest=d;y=point.y}
        }
        return y
      }
      if(!waist.length || !neck.length)throw Error('Incomplete KU jacket rim')
      const heights=new Float32Array(mesh.ref.length)
      for(const [i,ref] of mesh.ref.entries()){
        const v=g.body.info[ref],p=mesh.positions
        const y=p[3*i+1],length=neckY-hipY,t=(y-hipY)/length
        let uv=(t-.054)/1.066
        if(!sleeve(v) && t<.37){
          const floor=rim(waist,v.tth)
          const blend=Math.max(0,Math.min(1,(.37-t)/.17))
          p[3*i+1]-=blend*(floor-hipY)*.83
          uv+=blend*((y-floor)/length+.009-uv)
        }else if(!sleeve(v) && t>.86 && v.ax<shoulderX*.55){
          const top=rim(neck,v.tth)
          const blend=Math.max(0,Math.min(1,(t-.86)/.115))
          uv+=blend*(.992+(y-top)/length-uv)
        }
        heights[i]=uv
      }
      const coords=[]
      const clamp=(n:number)=>Math.min(.992,Math.max(.008,n))
      let start=0
      for(const size of mesh.faceSizes){
        const ids=Array.from(mesh.faceVerts.slice(start,start+size)) as number[]
        const info=ids.map(i=>g.body.info[mesh.ref[i]])
        const arm=info.every(sleeve) && info.some(v=>v.region===r.lowerarm || v.t>.13)
        const back=info.reduce((s,v)=>s+Math.cos(v.tth),0)<0
        for(const [j,i] of ids.entries()){
          const v=info[j]
          const x=mesh.positions[i*3]/(shoulderX*2.9)
          const panel=clamp(.5+(back?-x:x))
          // Duplicate the inside of the seam rather than interpolating across the patch.
          const theta=v.theta+2*Math.PI*Math.round((info[0].theta-v.theta)/(2*Math.PI))
          const u=arm ? .8+.19*clamp(theta/(2*Math.PI)+.5) : (back?0:.4)+.4*Math.min(.978,Math.max(.022,panel))
          const h=arm ? (v.region===r.lowerarm ? .51-.5*v.t : .98-.47*v.t) : Math.max(.13*(sleeve(v)?1:0),heights[i])
          coords.push(u,clamp(h))
        }
        start+=size
      }
      mesh.faceUVs=Uint32Array.from(mesh.faceVerts,(_:number,i:number)=>i)
      mesh.uvs=Float32Array.from(coords)
      return [{mesh,material:mat('KU varsity',null,{color:'#ffffff',roughness:.74,doubleSided:true}),smooth:true}]
    }})
}

// Use the same roaring tiger in reverse thread colours on the arm shield.
function tiger(transform:string,thread:string,ground:string){
  return `<g transform="${transform}" fill="${thread}">
        <path d="M151 216C174 204 163 183 193 159C208 146 198 120 232 99C259 84 266 50 315 45C335 46 344 29 368 37
            Q389 41 426 67L423 75L430 86L422 95L419 105L410 110L424 125L406 118Q401 140 413 176L405 169L402 181L396 188
            Q393 206 403 223Q392 221 387 193L375 215L379 235Q384 266 397 279L390 282L388 293L380 301Q325 264 327 299
            Q339 339 305 353Q263 351 259 323Q248 318 243 291L254 295L245 276L215 258L227 274Q206 275 192 252L178 245
            Q153 250 147 236Z"/>
        <g fill="${ground}">
          <path d="M164 209Q170 196 181 192L175 204Q191 183 196 161L215 147L219 124L226 109L234 106L230 114L255 111
            Q224 99 249 91Q265 87 264 101L278 98Q285 84 260 82Q270 66 292 71L289 66L305 64Q305 39 325 62Q334 84 352 78
            Q327 60 340 47L358 41Q362 53 375 54Q397 60 395 79L383 68L358 61L347 51L352 69L360 80L387 74L365 91Q413 66 393 101
            L378 130L348 112L355 133Q369 141 376 130Q389 186 365 202L385 193L401 165L407 112L418 100L401 151L392 191L378 213
            L374 245L375 264L341 251Q340 273 355 271L355 260L373 262L369 246Q340 239 334 217L339 198Q338 186 321 169
            Q341 131 324 100L314 80Q302 80 296 104L321 99Q331 127 315 157L323 187L331 184L336 213L326 224Q363 221 343 237
            Q324 241 326 279Q315 291 324 321Q311 352 290 344Q277 340 273 322Q321 338 317 298L302 270Q298 224 278 211L250 190
            Q243 213 215 220L243 185Q221 198 208 223Q188 230 200 236L212 233L196 240L214 241Q177 259 184 225L197 196
            Q179 216 164 209Z"/>
          <path d="M221 156Q228 122 256 129Q264 118 276 124Q276 140 251 159L244 162Q267 160 268 130L273 116L290 105L283 125L279 132L275 166L282 171L278 186Q298 219 264 195Q253 178 257 168L215 173Q243 158 253 166L212 160L218 137L211 150Z"/>
          <path d="M294 143L304 111Q319 130 307 153Q321 203 310 224L300 224L297 190L291 191L285 171L294 162L298 184L304 174Z"/>
          <path d="M342 119Q361 134 352 165L354 192Q374 183 364 141L372 134Q381 192 359 206L346 200Z"/>
          <path d="M213 233Q240 225 248 211Q273 208 279 228L257 224L238 231Z M228 246Q233 234 251 266
            Q229 257 228 246Z M260 240Q286 252 288 269L293 261Q307 301 297 305Q288 310 280 282L269 274Z M248 299L265 307
            L268 320Z M269 294L291 310Q284 330 269 294Z M199 255L213 256L219 270Z"/>
        </g>
        <path d="M217 171Q235 162 256 165L249 172Z
          M287 107Q280 131 273 143Q267 159 277 167L276 181Q289 199 279 205Q259 191 267 173L260 168Q269 141 272 116Z
          M304 113Q319 133 307 154L314 177L311 187Q320 221 301 225L296 189L301 175L295 152Q291 130 304 113Z
          M321 99Q338 120 336 136L329 158L343 183L335 202Q334 215 350 217L368 248L343 246L326 255L332 236L354 235L326 222L331 212L328 185L316 155Q331 134 321 99Z
          M340 109Q360 122 353 138L357 155L354 192Q371 188 364 145L367 134Q373 160 369 182L357 202L346 191L347 162Z
          M383 122Q408 130 392 184L365 204Q379 184 378 166L374 147Z
          M287 163L294 174L289 192Q282 176 287 163Z"/>
        <path d="M224 155Q224 128 253 131Q266 123 273 128Q256 127 248 150Z M360 98L388 94L373 115Q360 114 360 98Z"/>
        <path fill="${ground}" d="M230 151Q236 127 250 140L244 148L239 143Z"/>
        <path stroke="${thread}" stroke-linecap="round" stroke-width="2.4" fill="none" d="M173 223L118 198M172 225L112 211M172 228L96 217M172 230L104 231M173 232L109 248M176 234L119 258M177 234L149 265"/>
      </g>`
}

// Reference photographs and palette in public/pedestrians/SOURCES.txt.
export function varsityPrint(black:boolean) {
  const body=black?'#242328':'#731628',ivory=black?'#e8e7ef':'#fff5e7'
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" text-anchor="middle">
    <rect width="1000" height="1000" fill="${body}"/>
    <rect x="800" width="200" height="1000" fill="${black?'#19191d':'#f2e9da'}"/>
    <g fill="${ivory}">
      ${archedSchoolName(ivory)}
      ${tiger(black?'translate(98 336) scale(.34 .89)':'translate(132 330) scale(.242 .60)',ivory,body)}
      <text transform="translate(200 ${black?702:589}) scale(${black?'.53 1.28':'.33 .98'})" font-size="31">1905</text>
      <text transform="translate(200 ${black?784:652}) scale(${black?'.4 1.64':'.445 1.41'}) rotate(${black?0:-4})" font-size="26" font-weight="bold" fill="${black?'#f5d391':ivory}" stroke="${black?'#f5d391':ivory}" stroke-width=".52" font-family="Snell Roundhand">${black?'School of Biomedical Engineering':'National Statistics &amp; Data'}</text>
      <!-- Layered felt block letter, narrow edging and mitred serifs. -->
      <g transform="translate(665 328) scale(${black?'.735 1.86':'.65 1.62'})">
        <path d="M-38 -43H-4V-28H-10V-13L7 -29H3V-43H37V-29H31L11 -8L31 29H38V43H3V29H8L-5 6L-10 11V29H-4V43H-38V29H-32V-29H-38Z"
          stroke="${ivory}" stroke-width="4" fill="${black?'#555459':ivory}" stroke-linejoin="round"/>
      </g>
      <path stroke="#100810" opacity=".44" stroke-width="4" d="M585 74V904"/>
      <path stroke="${ivory}" stroke-opacity=".32" stroke-width=".9" stroke-dasharray="2 4" d="M588 74V904M614 74V904"/>
      ${Array.from({length:7},(_,i)=>`<g transform="translate(600 ${140+119*i}) scale(.505 1)">
        <circle cy="2" r="13" fill="#0b080c" opacity=".56"/>
        <circle r="11.3" fill="#19171a" stroke="#484548" stroke-width="1.3"/>
        <path d="M-9 0Q-8 -10 2 -9" stroke="#b3aaa4" stroke-width="1.6" fill="none"/>
      </g>`).join('')}
      <path stroke="${black?'#101012':ivory}" stroke-width="15" d="M514 663l-26 138M686 663l26 138"/>
      ${[0,400].map(x=>`<path transform="translate(${x} 0)" fill="${black?'#19191d':'#f2e9da'}" d="M0 0H53Q96 232 61 450L38 900H0ZM400 0H347Q304 232 339 450L362 900H400Z"/>`).join('')}
      ${black?`<g transform="translate(841 291) scale(-.49 1.56)">
        <path d="M-46 -56H46V8Q46 41 0 63Q-46 41 -46 8Z" fill="#ece9e4" stroke="#0f0e13" stroke-width="5"/>
        <path d="M-46 -56H46V-20H-46Z" fill="#17161b"/>
        <path stroke="${ivory}" stroke-width="1.2" d="M-43 -53H43M-43 -34H43M-43 -22H43"/>
        <text y="-36" font-family="serif" font-size="19" letter-spacing="3">KOREA</text>
        <text y="-24" font-family="sans-serif" font-size="10" letter-spacing="1.8">UNIVERSITY</text>
        ${tiger('translate(-58 -17) scale(.217 .17)','#17161b','#ece9e4')}
        <text y="52" fill="#17161b" font-size="10" font-weight="bold">1905</text>
      </g>`:''}
      ${black?'': [200,600].map(x=>`<path fill="none" stroke="${ivory}" stroke-width="9" d="M${x-64} 28h128M${x-64} 57h128"/>`).join('')}
      <rect y="893" width="1000" height="107" fill="${body}"/>
      ${black?'':[916,953].map(y=>`<rect y="${y}" width="1000" height="15"/>`).join('')}
    </g></svg>`)
}

// Distance from the armhole binding in print units. Follow the quadratic
// cut of the two-tone panel in varsityPrint, then its straight lower edge.
function armhole(v:number){
  if(v>=450)return 61-23*(v-450)/450
  const t=2*v/(464+Math.sqrt(464**2-56*v))
  return 53+86*t-78*t*t
}

// An opaque jacket uses its alpha byte for surface height (12 mm range).
// This keeps stitching and creases aligned with the print at every mip level.
// Keep the seed fixed so repeated exports have the same weave.
export function finishVarsity(pixels:Buffer,width:number,height:number,fit=0) {
  let seed=1905
  const base=Buffer.from(pixels)
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4,u=x*1000/width,v=y*1000/height
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const noise=seed/4294967296-.5
    const rib=v>893 || v<85 && Math.abs(u%400-200)<54 && u<800
    const motif=v>95 && (v<824 && u>85&&u<315 || v<430 && u>631&&u<706 || u>816&&u<866&&v>194&&v<392)
    const white=base[i+1]>160
    // Roll the edges of satin stitches and felt patches. Use the local
    // outline to turn the thread direction along curves in the lettering.
    const gx=motif ? (base[i+5]-base[i-3])/255 : 0
    const gy=motif ? (base[i+width*4+1]-base[i-width*4+1])/255 : 0
    const bevel=Math.min(1,Math.hypot(gx,gy))
    let shade=1+noise*(white&&!motif ? .035 : .088)
    if(u<800){
      const side=Math.abs(u%400-200)/200
      const underarm=Math.exp(-((v-412)**2)/28000)*Math.exp(-((side-.76)**2)/.026)
      shade-=.24*underarm*Math.min(1,Math.max(0,(.62-side)*15))
      if(v<115 && side<.62)shade-=.18*(1-v/115)
    }
    let mm=0
    if(u<800 && !rib){
      const xPanel=u%400-200,side=Math.abs(xPanel)
      const seam=200-side-armhole(v)
      const stitch=Math.exp(-(((seam+3)/.82)**2))*(.6+.4*Math.sin(v*1.13))
      const groove=Math.exp(-((seam/1.42)**2))
      mm+=.87*Math.exp(-(((seam+3)/3.1)**2))-.93*groove-.26*stitch
      shade-=.25*groove+.16*stitch
      if(seam>0){
        // Compression fans out below the armhole and towards the pocket.
        // Vary the tension across the two sides and keep the placket stiff.
        const front=u>400
        const twist=Math.sin(fit*2.3+(front?1.2:0)+Math.sign(xPanel)*1.6)
        const offset=twist*37
        const reach=Math.min(1,seam/15)*Math.min(1,(893-v)/70)*
          Math.min(1,Math.max(0,(side-(front?24:18))/78))
        const crease=(d:number,w:number)=>.65*Math.exp(-(((d-w*1.7)/(w*1.48))**2))-Math.exp(-((d/w)**2))
        const pull=v-434-(1.18+.58*twist)*seam-.006*seam*seam-offset
        const waist=v-756+(.62-.41*twist)*seam+offset
        const fold=reach*((2.85-.44*twist)*crease(pull,22+5*twist)+1.35*crease(pull-68,13)+
          (1.94+.69*twist)*crease(waist,26)+1.19*crease(waist-67,14))
        mm+=fold
        shade+=.052*fold
      }
    }
    if(rib){
      const wale=Math.cos(x*1.85)
      shade+=.08*wale-.07
      mm+=.26*wale
    }
    if(motif && white){
      const thread=Math.sin(x*2.2+y*.72+1.35*gx-.9*gy)
      const satin=u<315 && v<412
      // A recessed lockstitch follows the inside of the raised lettering.
      const edge=satin ? Math.min(base[i-7],base[i+9],base[i+1-width*8],base[i+1+width*8])/255 : 1
      const lock=(1-edge)*(1-bevel)*(.5+.5*Math.sin(1.7*x+1.3*y))
      shade+=.072*thread-.028-.105*bevel-.21*lock
      mm-=.36*lock
      mm+=(satin?1.85:1.28)*(1-.4*bevel)+.16*thread
    }
    if(motif)shade+=(gx+gy)*(white ? .092 : .18)
    if(u>400 && u<800 && v>90 && v<893){
      const placket=Math.abs(u-600)
      if(placket<15)mm+=1.1
      if(Math.abs(placket-13)<.8)mm-=.5
      const radius=Math.hypot((u-600)/.505,(v-140+59.5)%119-59.5)
      if(radius<12)mm+=2.3*Math.sqrt(1-(radius/12)**2)
      if(v>663 && v<801){
        const welt=Math.abs(Math.abs(u-600)-86-26*(v-663)/138)
        mm+=1.85*Math.exp(-((welt/7)**4))
        shade-=.31*Math.exp(-(((welt-8)/1.7)**2))
      }
      if(u>632 && u<701 && v>242 && v<410 && !white && base[i+1]>60)mm+=.78
    }
    if(v<893 && v>650){
      const gather=Math.sin(.057*x+.02*y)*Math.sin((v-650)*Math.PI/243)
      mm+=1.5*gather
      shade+=.061*gather
    }
    if(u>=800 && !rib){
      // Leather compresses into alternating diagonal folds inside the elbow.
      const theta=(u-895)/190*2*Math.PI
      const elbow=Math.exp(-(((v-506)/128)**2)),wrist=Math.exp(-(((v-823)/82)**2))
      const phase=.066*v+3.18*Math.sin(theta+.009*v)+.0049*v*Math.cos(theta-.013*v)
      const folds=Math.sin(phase)+.39*Math.sin(phase*2+.8)
      const wrinkle=folds*(elbow+.68*wrist)+.21*Math.sin(4*theta+.02*v)
      mm+=2.34*wrinkle
      shade+=.079*wrinkle
      const seam=Math.abs(u-861-2.6*Math.sin(v*.013))
      if(seam<1.1){mm-=.29;shade-=.046}
    }
    const join=Math.exp(-(((v-893)/4)**2))
    mm-=join*1.4
    shade-=.25*join
    pixels[i+3]=Math.max(20,Math.min(255,Math.round(128+mm*21)))
    for(let c=0;c<3;c++)pixels[i+c]=Math.min(255,Math.round(base[i+c]*shade))
  }
}

// Both sleeves share one UV island. On the right arm the left outer patch
// would project onto the inner bicep. Sample the plain part of the leather
// there, leaving the longitudinal coordinates of the folds and cuffs intact.
export function separateSleeves(positions:Int16Array,uv:Float32Array,tiles:Uint8Array,jacketTile:number){
  for(let i=0;i<tiles.length;i++){
    const u=uv[i*2]
    if(tiles[i]===jacketTile && positions[3*i]<0 && u>.8){
      uv[i*2]=.871+(u-.8)*.119/.19
    }
  }
}
