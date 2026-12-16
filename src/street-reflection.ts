import {
  CubeCamera, LinearFilter, LinearMipmapLinearFilter, Vector3, WebGLCubeRenderTarget,
  Mesh, type Material, type Camera, type Object3D, type Scene, type WebGLRenderer,
} from 'three'

import {reflectionFar} from './world-demand'
const reflectionLayer = 2
const target = () => new WebGLCubeRenderTarget(64,{
  minFilter:LinearMipmapLinearFilter, magFilter:LinearFilter, generateMipmaps:true,
})

export class StreetReflection {
  private display = target()
  private pending = target()
  private readonly camera = new CubeCamera(.65,reflectionFar,this.pending)
  private readonly skyPosition = new Vector3()
  private readonly skyScale = new Vector3()
  private capture: {kind:'idle'; nextAt:number} | {kind:'capturing'; nextAt:number; face:number} = {kind:'idle',nextAt:0}
  private published: 'empty' | 'ready' = 'empty'
  get texture() { return this.published === 'ready' ? this.display.texture : null }

  get phase() { return this.capture.kind === 'capturing' ? 'capturing' : this.published }

  constructor(sky: Object3D, private readonly captureMaterial:Material) {
    this.camera.layers.set(reflectionLayer)
    sky.layers.enable(reflectionLayer)
  }

  compile(renderer:WebGLRenderer,sky:Mesh,camera:Camera,scene:Scene) {
    // The cube pass uses linear output and needs its own program variant.
    const previous=renderer.getRenderTarget()
    const face=renderer.getActiveCubeFace(),level=renderer.getActiveMipmapLevel()
    try {
      renderer.setRenderTarget(this.pending,0)
      renderer.compile(new Mesh(sky.geometry,this.captureMaterial),camera,scene)
    } finally {
      renderer.setRenderTarget(previous,face,level)
    }
  }

  markWorld(world: Object3D) {
    let affectsCapture=false
    const {x,y,z}=this.camera.position
    world.traverse(object => {
      if (object.name.startsWith('Building tile ') || object.name.startsWith('Elevation tile ')) {
        object.layers.enable(reflectionLayer)
        // Streamed tiles use world coordinates. A distant preload cannot
        // change any face of the current cube. Keep its reflection live.
        const box=object instanceof Mesh && object.geometry.boundingBox
        if(!box || (box.max.x>=x-reflectionFar && box.min.x<=x+reflectionFar &&
          box.max.y>=y-reflectionFar && box.min.y<=y+reflectionFar &&
          box.max.z>=z-reflectionFar && box.min.z<=z+reflectionFar))affectsCapture=true
      }
    })
    return affectsCapture
  }

  invalidate() {
    this.published = 'empty'
    this.capture = {kind:'idle',nextAt:0}
  }

  render(renderer: WebGLRenderer, scene: Scene, sky: Object3D, x: number,y: number,z: number, now: number) {
    const capture = this.capture
    if (now < capture.nextAt) return
    const camera = this.camera
    if (capture.kind === 'idle') {
      if (this.published === 'ready' && Math.hypot(camera.position.x-x,camera.position.z-z,camera.position.y-y) < 46) return
      if (camera.coordinateSystem !== renderer.coordinateSystem) {
        camera.coordinateSystem = renderer.coordinateSystem
        camera.updateCoordinateSystem()
      }
      camera.position.set(x,y,z)
      camera.updateMatrixWorld()
    }
    const face = capture.kind === 'idle' ? 0 : capture.face
    const previous = renderer.getRenderTarget()
    const previousFace = renderer.getActiveCubeFace()
    const previousLevel = renderer.getActiveMipmapLevel()
    this.skyPosition.copy(sky.position)
    this.skyScale.copy(sky.scale)
    sky.position.copy(camera.position)
    sky.scale.setScalar(.026)
    this.pending.texture.mipmapsAutoUpdate = face === 5
    const override=scene.overrideMaterial
    scene.overrideMaterial=this.captureMaterial
    renderer.setRenderTarget(this.pending,face)
    try {
      renderer.render(scene,camera.children[face] as Camera)
    } finally {
      scene.overrideMaterial=override
      renderer.setRenderTarget(previous,previousFace,previousLevel)
      sky.position.copy(this.skyPosition)
      sky.scale.copy(this.skyScale)
    }
    if (face === 5) {
      const finished = this.pending
      this.pending = this.display
      this.display = finished
      this.capture = {kind:'idle',nextAt:now+850}
      this.published = 'ready'
    } else {
      this.capture = {kind:'capturing',nextAt:now+83,face:face+1}
    }
  }
}
