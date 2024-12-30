<!--
 * @Author: actor
 * @Date: 2024-12-11 18:36:15
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-27 18:35:33
 * @FilePath: \webapp\2.kernel\i-editor\src\components\bar\EditorBottomBar.vue
 * @Description: 
-->
<template>
  <div class="editor-bottom-bar w-pct-100 p-all-5 fx-row-c fx-j-sb">
    <div>页面：1/3 ； 字数：1000</div>
    <div class="fx-row-c">
      <span class="cur-ptr" @click="handleClickScale('-')">
        <svg class="icon svg-icon" aria-hidden="true" style="width: 14px; height: 14px">
          <use xlink:href="#icon-edit-min"></use>
        </svg>
      </span>
      <span class="pl-5 pr-5">{{ Math.round(Number(scaleVal.toFixed(1)) * 100) }}%</span>
      <span class="cur-ptr" @click="handleClickScale('+')">
        <svg class="icon svg-icon" aria-hidden="true" style="width: 14px; height: 14px">
          <use xlink:href="#icon-edit-add"></use>
        </svg>
      </span>
      <span
        class="ml-10"
        :title="fullScreenVal === IconClass.FULL_SCREEN ? '全屏模式' : '退出全屏'"
        @click="handleSwitchFullScreen"
      >
        <svg class="icon svg-icon" aria-hidden="true" style="width: 14px; height: 14px">
          <use :xlink:href="'#icon-edit-' + fullScreenVal"></use>
        </svg>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref } from 'vue'
  import { IconClass } from '../../dataset/enum/IconClass'

  /**
   * 父组件值
   */
  const props = defineProps({
    scale: {
      type: Number,
      default: '',
    },
  })

  // 定义向父组件传值的事件
  const $emit = defineEmits<{
    (e: 'updateFullScreen', val: boolean): void
    (e: 'updateEditorScale', val: number): void
  }>()

  // 初始化数据
  let fullScreenVal: Ref<string> = ref(IconClass.FULL_SCREEN),
    scaleVal: Ref<number> = ref(!!props.scale ? props.scale : 1)

  // 函数方法
  // 切换是否全屏模式
  const handleSwitchFullScreen = () => {
    let isFullScreen: boolean = fullScreenVal.value === IconClass.FULL_SCREEN
    fullScreenVal.value = isFullScreen ? IconClass.EXIT_FULL_SCREEN : IconClass.FULL_SCREEN
    $emit('updateFullScreen', isFullScreen)
  }
  // 放大或者缩小
  const handleClickScale = (val: string) => {
    if (!!val && val === '-' && Number(scaleVal.value.toFixed(1)) > 0.5) scaleVal.value -= 0.1
    if (!!val && val === '+' && Number(scaleVal.value.toFixed(1)) < 3) scaleVal.value += 0.1
    console.log(123321, Number(scaleVal.value.toFixed(1)))
    $emit('updateEditorScale', Number(scaleVal.value.toFixed(1)))
  }
</script>

<style scoped lang="scss">
  .editor-bottom-bar {
    background-color: var(--whiteGray);
    border-top: 1px solid var(--darkgray);
  }
</style>
