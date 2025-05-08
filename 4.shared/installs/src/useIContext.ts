import { App } from 'vue'
import { useViewStore } from '@e-hit/shared--stores'
export default function install(app: App) {
  //缓存组件信息
  const ViewStore = useViewStore()
  const modules = import.meta.glob('../../../2.kernel/i-context/src/views/**/**.vue')
  const internal = import.meta.glob('../../../internal/i-messsage/src/views/**/**.vue')
  let CACHE_MODULES: any = {}
  const _modules: any = modules
  const _internal: any = internal
  for (const key in _modules) {
    const file_key = 'kernel/' + key.split('2.kernel/')[1]
    //console.log(file_key)
    CACHE_MODULES[file_key] = _modules[key]
  }
  for (const key in internal) {
    const file_key = 'internal/' + key.split('internal/')[1]
    console.log('2222222', file_key, _internal[key])
    //console.log(file_key)
    CACHE_MODULES[file_key] = _internal[key]
  }
  //缓存引入的组件路径
  ViewStore.CACHE_MODULES(CACHE_MODULES)
}
