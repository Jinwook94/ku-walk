import {sunRadius as radius} from './world-demand'
import {
  DepthTexture, DoubleSide, Frustum, Matrix4, Mesh, MeshDepthMaterial, NearestFilter, OrthographicCamera,
  UnsignedIntType, WebGLRenderTarget, type Object3D, type Scene, type Vector3, type WebGLRenderer,
} from 'three'

const layer = 1
const size = 1536

export class SunShadow {
  readonly depth = new DepthTexture(size,size,UnsignedIntType)
  readonly transform = new Matrix4()
  private readonly camera = new OrthographicCamera(-radius,radius,radius,-radius,1,1300)
  private readonly pass = new MeshDepthMaterial({side:DoubleSide})
  private readonly target = new WebGLRenderTarget(size,size,{depthTexture:this.depth,stencilBuffer:false})
  private capturing=false
  readonly inPass=()=>this.capturing
  private anchor?: {x:number;z:number}

  constructor() {
    this.camera.layers.set(layer)
    this.depth.minFilter = NearestFilter
    this.depth.magFilter = NearestFilter
    this.pass.onBeforeCompile = shader => {
      // Keep the opaque frames in the depth pass while the new panes admit sunlight.
      shader.vertexShader = 'attribute vec2 detail; varying float surfaceKind;\n'+
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsurfaceKind = detail.x;')
      shader.fragmentShader = 'varying float surfaceKind;\n'+
        shader.fragmentShader.replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nif (surfaceKind > 37.5 && surfaceKind < 38.5) discard;')
    }
  }

  invalidate() {
    this.anchor = undefined
  }

  markCasters(scene: Object3D) {
    let found=false
    const cached=this.anchor && new Frustum().setFromProjectionMatrix(this.transform)
    scene.traverse(node => {
      if (/^(Building tile |Canopies |Street fixtures)/.test(node.name)) {
        node.layers.enable(layer)
        // Only newly attached world-space packets outside the existing
        // shadow camera can be ignored. Unknown/local bounds stay conservative.
        const box=node instanceof Mesh && node.geometry.boundingBox
        if(!cached || !box || !node.name.startsWith('Building tile ') || cached.intersectsBox(box))found=true
      }
    })
    if(found)this.invalidate()
  }

  render(renderer: WebGLRenderer, scene: Scene, sun: Vector3, x: number, y: number, z: number) {
    if (this.anchor && Math.abs(x-this.anchor.x) < 72 && Math.abs(z-this.anchor.z) < 72) return
    this.camera.position.copy(sun).multiplyScalar(580)
    this.camera.position.x += x
    this.camera.position.y += y
    this.camera.position.z += z
    this.camera.lookAt(x,y,z)
    this.camera.updateMatrixWorld()
    this.transform.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse)
    const previous = renderer.getRenderTarget()
    const material = scene.overrideMaterial
    scene.overrideMaterial = this.pass
    renderer.setRenderTarget(this.target)
    try {
      this.capturing=true
      renderer.render(scene,this.camera)
      this.anchor = {x,z}
    } finally {
      this.capturing=false
      renderer.setRenderTarget(previous)
      scene.overrideMaterial = material
    }
  }
}
