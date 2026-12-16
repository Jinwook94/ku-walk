/// <reference lib="webworker" />
import {MeshoptEncoder} from 'meshoptimizer/encoder'
import { MeshBasicMaterial } from 'three'
import { Geography, type WorldData } from './geo'
import { buildMeshes } from './meshes'
import { serializeMeshes } from './mesh-transfer'
import type { WorldBuildMessage } from './world'

const scope = self as DedicatedWorkerGlobalScope

scope.onmessage = async ({ data:{data,compress} }: MessageEvent<{data:WorldData,compress:boolean}>) => {
  try {
    const geo = new Geography(data)
    const placeholder = new MeshBasicMaterial()
    const scene = await buildMeshes(geo,placeholder,new AbortController().signal,async () => {},stage=>{
      scope.postMessage({stage} satisfies WorldBuildMessage)
    })
    const encoder=compress && MeshoptEncoder.supported && await MeshoptEncoder.ready.then(()=>MeshoptEncoder,()=>undefined)
    const { meshes, transfer } = serializeMeshes(scene,encoder||undefined)
    scope.postMessage({meshes} satisfies WorldBuildMessage,transfer)
  } catch (error) {
    scope.postMessage({error:error instanceof Error ? error.message : 'Failed to prepare meshes'} satisfies WorldBuildMessage)
  }
}
