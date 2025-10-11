import { App } from 'vue'
import { useViewStore } from '@e-hit/shared--stores'
export default function installContext() {
  //缓存组件信息
  import.meta.glob('../views/**/**.vue')
  import.meta.glob('../../../../internal/i-messsage/src/views/**/**.vue')
  import.meta.glob('../../../i-system/src/views/**/**.vue')
  import.meta.glob('../../../i-bdp/src/views/**/**.vue')
}
