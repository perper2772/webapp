<template>
  <div
    class="resize-selection"
    :style="{ width: `${resize.width}px`, height: `${resize.height}px`, top: `${resize.top}px`, left: `${resize.left}px` }"
  >
    <img :src="imgUrl" style="width: 100%; height: 100%" />
    <div
      v-for="(item, index) in handles"
      :key="index"
      :class="['resize', `handle-${index}`]"
      :style="handleStyle(item)"
      @pointerdown="makeResizable($event, index)"
    ></div>
  </div>
</template>

<script setup lang="ts">
  import { reactive } from 'vue'
  import Editor from '../core/Editor'
  import { IElement } from '../interface/IElementList'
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
      editor: Editor // 编辑器实例
      removeImageResize: (container: HTMLDivElement) => void // 移除图片调整组件方法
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
   */
  interface Handle {
    top: () => number
    left: () => number
  }

  const offset: number = 5 //偏移

  const handles: Handle[] = [
    { top: () => -offset, left: () => -offset }, // 左上
    { top: () => -offset, left: () => resize.width / 2 - offset }, // 上中
    { top: () => -offset, left: () => resize.width - offset }, // 右上
    { top: () => resize.height / 2 - offset, left: () => resize.width - offset }, // 右中
    { top: () => resize.height - offset, left: () => resize.width - offset }, // 右下
    { top: () => resize.height - offset, left: () => resize.width / 2 - offset }, // 下中
    { top: () => resize.height - offset, left: () => -offset }, // 左下
    { top: () => resize.height / 2 - offset, left: () => -offset }, // 左中
  ]

  /**
   * 计算拖拽手柄的样式
   */
  const handleStyle = (item: Handle) => ({ top: item.top() + 'px', left: item.left() + 'px' })

  /**
   * 拖拽改变宽高的核心方法
   * @param pointerE PointerEvent
   * @param handleIndex 手柄索引
   */
  const makeResizable = (pointerE: PointerEvent, handleIndex: number) => {
    // 阻止默认行为和事件冒泡
    pointerE.preventDefault()
    pointerE.stopPropagation()
    // 记录初始指针位置和元素尺寸/位置
    const startX = pointerE.clientX
    const startY = pointerE.clientY
    const startWidth = resize.width
    const startHeight = resize.height
    const startTop = resize.top
    const startLeft = resize.left

    /**
     * 鼠标移动时根据手柄类型调整尺寸和位置
     */
    function onPointerMove(e: PointerEvent) {
      const dx = e.clientX - startX
      const dy = e.clientY - startY

      switch (handleIndex) {
        case 0: // 左上
          resize.width = Math.max(0, startWidth - dx)
          resize.height = Math.max(0, startHeight - dy)
          resize.left = Math.min(startLeft + dx, startLeft + startWidth)
          resize.top = Math.min(startTop + dy, startTop + startHeight)
          break
        case 1: // 上中
          resize.height = Math.max(0, startHeight - dy)
          resize.top = Math.min(startTop + dy, startTop + startHeight)
          break
        case 2: // 右上
          resize.width = Math.max(0, startWidth + dx)
          resize.height = Math.max(0, startHeight - dy)
          resize.top = Math.min(startTop + dy, startTop + startHeight)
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
          resize.left = Math.min(startLeft + dx, startLeft + startWidth)
          break
        case 7: // 左中
          resize.width = Math.max(0, startWidth - dx)
          resize.left = Math.min(startLeft + dx, startLeft + startWidth)
          break
      }
    }

    // 鼠标释放时处理尺寸限制和数据同步
    function onPointerUp() {
      // 获取当前光标所在元素及相关属性
      const { tableId, tableConfigAttr, currentElement, colIndex = 0 } = props.editor.getCursorRecordData(),
        pageWidth: number = props.editor.getSize().getInnerWidth(),
        pageHeight: number = props.editor.getSize().getHeight()

      // 计算最大允许宽度
      let maxWidth = pageWidth
      if (tableId && tableConfigAttr) {
        const { cols } = tableConfigAttr
        maxWidth = Math.min(maxWidth, cols[colIndex])
      }

      // 获取缩放比例
      const scale: number = props.editor.getSize().getScaleEditorOption().scale ?? 1

      // 限制宽度和高度
      resize.width = Number((Math.min(resize.width, maxWidth) / scale).toFixed(2))
      resize.height = Number((Math.min(resize.height, pageHeight) / scale).toFixed(2))

      // 组装新的图片尺寸数据
      const sizes = { width: resize.width, height: resize.height }

      // 构造新的图片元素数据
      const imgElementData: IElement = {
        ...currentElement,
        ...sizes,
        metrics: { ...currentElement?.metrics, ...sizes },
      }

      // 替换编辑器中的图片元素
      props.editor.getInsertNewData().replaceImageElement(imgElementData)
      // 移除图片调整组件
      props.removeImageResize(props.editor.getContainerParentNode() as HTMLDivElement)
      // 移除事件监听
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerup', onPointerUp)
    }

    // 添加鼠标移动和释放事件监听
    document.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerup', onPointerUp)
  }
</script>

<style scoped lang="scss">
  .resize-selection {
    position: absolute;
    border: 1px solid #4182d9;
    .resize {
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
