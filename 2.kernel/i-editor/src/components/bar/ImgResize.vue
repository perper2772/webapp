<template>
  <div
    class="resizer-selection"
    :style="{
      width: resize.width + 'px',
      height: resize.height + 'px',
      top: resize.top + 'px',
      left: resize.left + 'px',
    }"
  >
    <img :src="imgUrl" :style="{ width: resize.width + 'px', height: resize.height + 'px' }" />
    <div
      v-for="(item, index) in handles"
      :key="index"
      class="resizer"
      :class="'handle-' + index"
      :style="handleStyle(item)"
      @pointerdown="makeResizable($event, index)"
    ></div>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'

  /**
   * 组件属性定义
   */
  const props = withDefaults(
    defineProps<{
      width: number // 选区宽度
      height: number // 选区高度
      top: number // 选区顶部位置
      left: number // 选区左侧位置
      imgUrl: string // 图片地址
    }>(),
    {
      width: 0,
      height: 0,
      top: 0,
      left: 0,
    }
  )

  /**
   * 当前选区的尺寸与位置
   */
  const resize = reactive({
    width: props.width,
    height: props.height,
    top: props.top,
    left: props.left,
  })

  /**
   * 拖拽手柄的类型与位置
   * direction: 0-同时改变宽高, 1-只改宽, 2-只改高
   */
  type Handle = {
    top: () => number
    left: () => number
  }

  const handles: Handle[] = [
    { top: () => -5, left: () => -5 }, // 左上
    { top: () => -5, left: () => resize.width / 2 - 5 }, // 上中
    { top: () => -5, left: () => resize.width - 5 }, // 右上
    { top: () => resize.height / 2 - 5, left: () => resize.width - 5 }, // 右中
    { top: () => resize.height - 5, left: () => resize.width - 5 }, // 右下
    { top: () => resize.height - 5, left: () => resize.width / 2 - 5 }, // 下中
    { top: () => resize.height - 5, left: () => -5 }, // 左下
    { top: () => resize.height / 2 - 5, left: () => -5 }, // 左中
  ]

  /**
   * 计算拖拽手柄的样式
   */
  const handleStyle = (item: Handle) => ({ top: item.top() + 'px', left: item.left() + 'px' })

  /**
   * 拖拽改变宽高的核心方法
   * @param e1 PointerEvent
   * @param handleIndex 手柄索引
   */
  const makeResizable = (pointerE: PointerEvent, handleIndex: number) => {
    pointerE.preventDefault()
    pointerE.stopPropagation()
    const startX = pointerE.clientX
    const startY = pointerE.clientY
    const startWidth = resize.width
    const startHeight = resize.height
    const startTop = resize.top
    const startLeft = resize.left

    /**
     * 处理不同手柄的拖拽逻辑
     */
    function onPointerMove(e: PointerEvent) {
      const dx = e.clientX - startX
      const dy = e.clientY - startY

      switch (handleIndex) {
        case 0: // 左上
          resize.width = Math.max(0, startWidth - dx)
          resize.height = Math.max(0, startHeight - dy)
          resize.left = startLeft + dx
          resize.top = startTop + dy
          break
        case 1: // 上中
          resize.height = Math.max(0, startHeight - dy)
          resize.top = startTop + dy
          break
        case 2: // 右上
          resize.width = Math.max(0, startWidth + dx)
          resize.height = Math.max(0, startHeight - dy)
          resize.top = startTop + dy
          break
        case 3: // 右中
          resize.width = Math.max(0, startWidth + dx)
          break
        case 4: // 右下
          resize.width = Math.max(0, startWidth + dx)
          resize.height = Math.max(0, startHeight + dy)
          break
        case 5: // 下中
          resize.height = Math.max(0, startHeight + dy)
          break
        case 6: // 左下
          resize.width = Math.max(0, startWidth - dx)
          resize.height = Math.max(0, startHeight + dy)
          resize.left = startLeft + dx
          break
        case 7: // 左中
          resize.width = Math.max(0, startWidth - dx)
          resize.left = startLeft + dx
          break
      }
    }

    // 监听鼠标移动事件
    function onPointerUp() {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerup', onPointerUp)
    }

    // 添加鼠标移动和释放事件监听
    document.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerup', onPointerUp)
  }
</script>

<style scoped lang="scss">
  .resizer-selection {
    position: absolute;
    border: 1px solid #4182d9;
    .resizer {
      position: absolute;
      z-index: 9;
      width: 10px;
      height: 10px;
      box-shadow: 0 1px 4px #0000004d;
      border-radius: 5px;
      border: 2px solid #ffffff;
      box-sizing: border-box;
      pointer-events: initial;
      background: #4182d9;
      transform: scale(1);
      left: -5px;
      top: -5px;
    }
    .handle-0 {
      cursor: nw-resize;
    }
    .handle-1 {
      cursor: n-resize;
    }
    .handle-2 {
      cursor: ne-resize;
    }
    .handle-3 {
      cursor: e-resize;
    }
    .handle-4 {
      cursor: se-resize;
    }
    .handle-5 {
      cursor: s-resize;
    }
    .handle-6 {
      cursor: sw-resize;
    }
    .handle-7 {
      cursor: w-resize;
    }
  }
</style>
