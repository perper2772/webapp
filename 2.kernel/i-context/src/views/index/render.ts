import { getCurrentInstance, h, ref, SetupContext } from 'vue'
import ViewResolver from '../display/view-resolver.vue'

export default function renderNameComponents(BaseComponent: any) {
  console.log(`BaseComponent`, BaseComponent)
  return {
    props: BaseComponent.props,
    setup(props, { attrs, slots, expose }: SetupContext) {
      const showVipContent = getShowVipContent()
      function getShowVipContent() {
        // 一些业务逻辑判断是否是VIP
        return true
      }

      console.log(`output->props`, props)
      return () => {
        return h(
          BaseComponent,
          {
            name: 'vip-content',
            ...props,
            ...attrs,
          },
          slots // 新增代码
        )
      }
    },
  }
}
