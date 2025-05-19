<template>
  <div :class="['popper', { 'is-align-center': alignCenter }]" :style="positionStyle" @click.stop>
    <component :is="component" ref="componentRef" />
  </div>
</template>
<script setup lang="ts">
  import { CSSProperties, onMounted, ref, VNode } from 'vue'
  import Editor from '../../core/Editor'

  const props = withDefaults(
    defineProps<{
      editor: Editor
      component: () => VNode
      close: () => void
      alignCenter?: boolean
    }>(),
    {
      alignCenter: false,
    }
  )

  // 弹窗定位样式
  const positionStyle = ref<CSSProperties>({})

  // 弹窗内容组件的 DOM 引用
  const componentRef = ref<HTMLElement>()

  /**
   * 初始化弹窗位置
   * 若未居中，则根据 editor 的光标位置定位弹窗
   */
  const init = () => {
    if (!componentRef.value) return
    if (props.alignCenter) {
      //居中显示
      positionStyle.value = {
        position: 'fixed',
        zIndex: 2016,
        left: '50%',
        marginLeft: '-' + componentRef.value.offsetWidth / 2 + 'px',
        top: '50%',
        marginTop: '-' + componentRef.value.offsetHeight / 2 + 'px',
      }
    } else {
      //光标定位显示
      positionStyle.value = {
        position: 'absolute',
        zIndex: 2016,
        left: (props.editor.getCursorRecordData().x || 0) - componentRef.value.offsetWidth / 2 + 'px',
        top: (props.editor.getCursorRecordData().y || 0) + 20 + 'px',
      }
    }
  }

  onMounted(() => {
    init()
  })
</script>

<style lang="scss" scoped>
  .popper {
    background: #ffffff;
    border: 1px solid #e4e7ed;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
    padding: 8px;
  }
  .is-align-center {
    margin: auto;
  }
</style>
