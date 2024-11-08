import { useAppStore } from '@e-hci/shared--stores'
import { computed } from 'vue'

// 根据菜单展开收缩设置页面布局
export const computedLayout = computed(() => {
  const AppStore = useAppStore()
  const AppConfig = computed(() => AppStore.GET_CONFIG())

  return AppConfig.value.layout?.asideShow ? 'p-main-expansion' : 'p-main-collapse'
})
