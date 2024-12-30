<template>
  <div
    ref="refTooltipElement"
    class="tooltip"
    :style="{
      backgroundColor: props.theme,
      color: props.color,
      position: 'fixed',
      top: state.top,
      right: state.right,
      bottom: state.bottom,
      left: state.left,
    }"
  >
    {{ props.content }}
  </div>
</template>

<script setup lang="ts">
  interface IState {
    top: string | number
    left: string | number
    right: string | number
    bottom: string | number
    arrowTop: string | number
    arrowLeft: string | number
  }
  import { ref, reactive, watch, nextTick, onMounted, onUnmounted } from 'vue'
  /**
   * 父组件值
   * */
  const props: any = defineProps({
    theme: {
      // 主体色
      type: String,
      default: '#000',
    },
    color: {
      // 字体颜色
      type: String,
      default: '#fff',
    },
    content: {
      // 提示信息
      type: String,
      default: '请传入提示显示的内容',
    },
    placement: {
      // 出现的位置（top、left、right、bottom）
      type: String,
      default: 'bottom',
    },
    element: {
      // 哪一个元素的提示
      type: Element,
      default: null,
    },
  })
  /**
   * 初始化数据
   * */
  let refTooltipElement = ref<Element>(),
    state: IState = reactive({
      top: 'initial',
      left: 'initial',
      right: 'initial',
      bottom: 'initial',
      arrowTop: 0,
      arrowLeft: 0,
    })
  /**
   * 定义向父组件传值的事件
   */
  const $emit = defineEmits<{
    (e: 'clearTooltipData', flag?: any): void
  }>()

  /**
   * 监听器
   * */
  watch(
    (): void => props.element,
    (): void => {
      console.log(222222222)

      nextTick((): void => {
        let placement: string = props.placement
        let elementBoundingClientRect: DOMRect = (props.element as Element).getBoundingClientRect()
        let tooltipBoundingClientRect: DOMRect = (refTooltipElement.value as Element).getBoundingClientRect()
        switch (placement) {
          case 'top':
            state.arrowTop = tooltipBoundingClientRect.height - 5 + 'px'
            state.arrowLeft = tooltipBoundingClientRect.width / 2 - 4.5 + 'px'
            state.left =
              elementBoundingClientRect.left + elementBoundingClientRect.width / 2 - tooltipBoundingClientRect.width / 2 + 'px'
            state.top = elementBoundingClientRect.top - tooltipBoundingClientRect.height - 5 + 'px'
            break
          case 'right':
            state.arrowTop = tooltipBoundingClientRect.height / 2 - 4.5 + 'px'
            state.arrowLeft = '-4px'
            state.left = elementBoundingClientRect.left + elementBoundingClientRect.width + 5 + 'px'
            state.top =
              elementBoundingClientRect.top + elementBoundingClientRect.height / 2 - tooltipBoundingClientRect.height / 2 + 'px'
            break
          case 'left':
            state.arrowTop = tooltipBoundingClientRect.height / 2 - 4.5 + 'px'
            state.arrowLeft = tooltipBoundingClientRect.width - 5 + 'px'
            state.left = elementBoundingClientRect.left - tooltipBoundingClientRect.width - 5 + 'px'
            state.top =
              elementBoundingClientRect.top + elementBoundingClientRect.height / 2 - tooltipBoundingClientRect.height / 2 + 'px'
            break
          case 'bottom':
            state.arrowTop = '-4px'
            state.arrowLeft = tooltipBoundingClientRect.width / 2 - 4.5 + 'px'
            state.left =
              elementBoundingClientRect.left + elementBoundingClientRect.width / 2 - tooltipBoundingClientRect.width / 2 + 'px'
            state.top = elementBoundingClientRect.top + tooltipBoundingClientRect.height + 5 + 'px'
            break
        }
      })
    },
    {
      deep: true,
      immediate: true,
    }
  )
</script>

<style scoped lang="scss">
  .tooltip {
    z-index: 99;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.12);
    border-radius: 4px;
    font-size: 12px;
    padding: 4px 6px;
    &::after {
      content: '';
      display: block;
      width: 7px;
      height: 7px;
      background-color: v-bind('props.theme');
      position: absolute;
      top: v-bind('state.arrowTop');
      left: v-bind('state.arrowLeft');
      transform: rotate(45deg);
      z-index: -1;
    }
  }
</style>
