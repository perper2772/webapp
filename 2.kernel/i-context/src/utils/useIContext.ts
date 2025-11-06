import { App } from 'vue'
import { useViewStore } from '@e-hit/shared--stores'

const modules = import.meta.glob('../views/**/**.vue')
const internal = import.meta.glob('../../../../internal/i-messsage/src/views/**/**.vue')
const system = import.meta.glob('../../../i-system/src/views/**/**.vue')
const bdpModules = import.meta.glob('../../../i-bdp/src/views/**/**.vue')

const CACHE_MODULES: Record<string, () => Promise<any>> = {}

for (const key in modules) {
  const file_key = 'kernel/i-context/src/' + key.split('../')[1]
  CACHE_MODULES[file_key] = modules[key]
}
for (const key in system) {
  const file_key = 'kernel/' + key.split('../../../')[1]
  CACHE_MODULES[file_key] = system[key]
}
for (const key in bdpModules) {
  const file_key = 'kernel/' + key.split('../../../')[1]
  CACHE_MODULES[file_key] = bdpModules[key]
}
for (const key in internal) {
  const file_key = 'internal/' + key.split('internal/')[1]
  CACHE_MODULES[file_key] = internal[key]
}

export default function installContext(path: string) {
  const loader = CACHE_MODULES[path]
  if (!loader) {
    console.warn('[DynamicModules] 未匹配路径:', path)
    return Promise.resolve(null)
  }
  return loader()
}