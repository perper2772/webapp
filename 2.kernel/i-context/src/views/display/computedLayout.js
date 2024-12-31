import { useAppStore } from '@e-hit/shared--stores'
import { computed } from 'vue'

// 根据菜单展开收缩设置页面布局
export const computedLayout = computed(() => {
  const AppStore = useAppStore()
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const menuVertical = computed(() => AppStore.GET_CONFIG()?.layout.menuVertical)
  return menuVertical.value ? (AppConfig.value.layout?.asideShow ? 'p-main-expansion' : 'p-main-collapse') : ''
})
