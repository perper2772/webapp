<template>
  <!-- 对话框模式 -->
  <div class="p-overlay" v-if="model == Model.DIALOG">
    <div class="p-dialog" :style="{ width: width + 'px', height: height + 'px' }">
      <div class="p-header" v-if="!!title">
        <span class="p-title">{{ title }}</span>
        <span class="p-close" @click="close">
          <el-icon><Close /></el-icon>
        </span>
      </div>
      <component :is="component" />
    </div>
  </div>
  <!-- 弹出层模式 -->
  <div class="p-popper" v-if="model == Model.POPOVER" ref="popperRef" :style="popoverStyle">
    <component :is="component" />
  </div>
</template>
<script setup lang="ts">
  import { CSSProperties, ref, VNode, computed } from 'vue'
  import Editor from '../../core/Editor'
  import { Model } from './common.ts'

  const props = withDefaults(
    defineProps<{
      editor: Editor
      component: () => VNode
      close: () => void
      model: Model
      title?: string
      width?: number
      height?: number
    }>(),
    {}
  )

  // 获取编辑器实例和弹窗的宽度、高度
  const { editor, width, height } = props

  // 弹窗组件的 DOM 引用
  const popperRef = ref<HTMLElement>()

  /**
   * 计算弹出层样式
   */
  const popoverStyle = computed<CSSProperties>(() => {
    const { x = 0, y = 0, currentElement } = editor.getCursorRecordData(), // 获取光标位置和当前元素
      { ascent, height: elH } = currentElement.metrics, // 获取字体的上升高度和行高
      scale: number = editor.getSize().getScaleEditorOption().scale!, // 获取缩放比例
      dWidth = popperRef.value?.offsetWidth || 0 // 获取弹窗的宽度
    return {
      left: `${x - (width || dWidth) / 2}px`, // 居中显示
      top: `${y + (elH + ascent) * scale}px`, // 在光标下方显示
      height: height ? `${height}px` : 'auto', // 设置高度
      width: width ? `${width}px` : 'auto', // 设置宽度
    }
  })
</script>

<style lang="scss" scoped>
  .p-overlay {
    position: fixed;
    display: flex;
    background-color: rgba(0, 0, 0, 0.4);
    inset: 0;
    overflow: auto;
    z-index: 100;
    .p-dialog {
      margin: auto;
      background: #ffffff;
      border: 1px solid #e4e7ed;
      box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
      display: flex;
      flex-direction: column;
      .p-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #e4e7ed;
        height: 40px;
        padding: 0 10px;
        .p-title {
          font-size: 15px;
          color: #303133;
          font-weight: bold;
        }
        .p-close {
          cursor: pointer;
          font-size: 14px;
          color: #909399;
          &:hover {
            color: #409eff;
          }
        }
      }
    }
  }
  .p-popper {
    background: #ffffff;
    border: 1px solid #e4e7ed;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;
    position: absolute;
    z-index: 9;
  }
</style>
