import { App} from 'vue';
import {useViewStore} from '@e-hci/shared--stores'
export default function install(app: App) {
      //缓存组件信息
      const ViewStore = useViewStore();
      const modules=import.meta.glob('../../../2.kernel/i-context/src/views/**/**.vue')
      let CACHE_MODULES:any={}
      const _modules:any = modules
      for (const key in _modules) {
            const file_key='kernel/'+key.split('2.kernel/')[1];
            //console.log(file_key)
            CACHE_MODULES[file_key]=_modules[key]
      }
      //缓存引入的组件路径
      ViewStore.CACHE_MODULES(CACHE_MODULES);
}