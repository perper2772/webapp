import { App } from 'vue'
import { useViewStore } from '@e-hit/shared--stores'
export default function installContext() {
  //缓存组件信息
  const modules = import.meta.glob('../views/**/**.vue', { eager: true })
  const internal = import.meta.glob('../../../../internal/i-messsage/src/views/**/**.vue', { eager: true })
  const system = import.meta.glob('../../../i-system/src/views/**/**.vue', { eager: true })
  const bdpModules = import.meta.glob('../../../i-bdp/src/views/**/**.vue', { eager: true })
  let CACHE_MODULES: any = {}
  const _modules: any = modules
  const _internal: any = internal
  for (const key in _modules) {
    const file_key = 'kernel/i-context/src/' + key.split('../')[1]
    CACHE_MODULES[file_key] = _modules[key].default
  }

  for (const key in system) {
    const file_key = 'kernel/' + key.split('../../../')[1]
    CACHE_MODULES[file_key] = system[key].default
  }
  for (const key in bdpModules) {
    const file_key = 'kernel/' + key.split('../../../')[1]
    CACHE_MODULES[file_key] = bdpModules[key].default
  }

  for (const key in internal) {
    const file_key = 'internal/' + key.split('internal/')[1]
    CACHE_MODULES[file_key] = _internal[key].default
  }
}
