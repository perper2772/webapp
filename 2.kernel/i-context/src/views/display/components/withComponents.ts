import { h, SetupContext } from 'vue'

export default function withComponents(BaseComponent: any) {
  return {
    name: Date.parse,
    setup(props, { attrs, slots, expose }: SetupContext) {
      const showVipContent = getShowVipContent()
      function getShowVipContent() {
        // 一些业务逻辑判断是否是VIP
        return true
      }

      return () => {
        return showVipContent ? h(BaseComponent) : 'h(OpenVipTip)'
      }
    },
  }
}
