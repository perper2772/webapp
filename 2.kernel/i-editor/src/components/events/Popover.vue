<template>
  <div class="popper" :style="positionStyle" @click.stop ref="popperRef">
    <div class="popper-header" v-if="!!title">
      <span class="title">{{ title }}</span>
      <span class="close" @click="props.close">
        <el-icon><Close /></el-icon>
      </span>
    </div>
    <component :is="component" />
  </div>
</template>
<script setup lang="ts">
  import { CSSProperties, onMounted, ref, VNode, nextTick } from 'vue'
  import Editor from '../../core/Editor'

  const props = withDefaults(
    defineProps<{
      editor: Editor
      component: () => VNode
      close: () => void
      alignCenter?: boolean
      title?: string
      width?: number
      height?: number
    }>(),
    {
      alignCenter: false,
    }
  )

  // 弹窗定位样式
  const positionStyle = ref<CSSProperties>({})

  // 弹窗组件的 DOM 引用
  const popperRef = ref<HTMLElement>()

  /**
   * 初始化弹窗位置
   * 若未居中，则根据 editor 的光标位置定位弹窗
   */
  const init = () => {
    if (!popperRef.value) return
    if (props.alignCenter) {
      //居中显示
      positionStyle.value = {
        position: 'fixed',
        zIndex: 2016,
        left: '50%',
        marginLeft: '-' + (props.width || popperRef.value.offsetWidth) / 2 + 'px',
        top: '50%',
        marginTop: '-' + (props.height || popperRef.value.offsetHeight) / 2 + 'px',
      }
    } else {
      //光标定位显示
      const { x = 0, y = 0 } = props.editor.getCursorRecordData?.() || {}
      positionStyle.value = {
        position: 'absolute',
        zIndex: 2016,
        left: `${x - (props.width || popperRef.value.offsetWidth) / 2}px`,
        top: `${y + 20}px`,
      }
    }
    if (!!props.width) positionStyle.value.width = props.width + 'px'
    if (!!props.height) positionStyle.value.height = props.height + 'px'
  }

  onMounted(() => {
    nextTick(init)
  })
</script>

<style lang="scss" scoped>
  .popper {
    background: #ffffff;
    border: 1px solid #e4e7ed;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-direction: column;

    .popper-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e4e7ed;
      height: 40px;
      padding: 0 10px;
      .title {
        font-size: 15px;
        color: #303133;
        font-weight: bold;
      }
      .close {
        cursor: pointer;
        color: #909399;
        &:hover {
          color: #409eff;
        }
      }
    }
  }
</style>
