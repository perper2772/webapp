<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-09 17:43:38
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-13 16:20:52
 * @FilePath: \webapp\2.kernel\i-editor\src\components\exhibition\ElasticArea.vue
 * @Description:弹出窗封装内容区
-->
<template>
  <div>
    <!-- 弹出框 -->
    <Elastic
      :visible="state.PopUp.visible"
      :width="state.PopUp.width"
      :height="state.PopUp.height"
      :button="state.PopUp.button"
      :buttonText="state.PopUp.buttonText"
      @confirm="confirm"
    >
      <template v-slot:header> {{ state.PopUp.title }} </template>
      <!-- 内容区 -->
      <div>
        <!-- 文本选择框 -->
        <textInput v-if="state.PopUp.elementType == ElementType.INPUT" :data="state.PopUp.data"></textInput>
        <!-- 时间选择框 -->
        <dateSelection v-if="state.PopUp.elementType == ElementType.DATE" :data="state.PopUp.data"></dateSelection>
        <!-- 签名 -->
        <Signature v-if="state.PopUp.elementType == ElementType.SIGNATURE" :data="state.PopUp.data"></Signature>
      </div>
    </Elastic>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive, defineProps } from 'vue'
  import { IPopUp } from '../../interface/IPopupData'
  import { popUpConfirmed } from '../../dataset/constant/PopupData'
  import { ElementType, editHandleType } from '../../dataset/enum/ElementType'
  const Elastic = defineAsyncComponent(() => import('../popUpBox/Elastic.vue'))
  const textInput = defineAsyncComponent(() => import('./area/textInput.vue'))
  const dateSelection = defineAsyncComponent(() => import('./area/dateSelection.vue'))
  const Signature = defineAsyncComponent(() => import('./area/Signature.vue'))

  const props = defineProps({
    PopUp: {
      type: Object as () => IPopUp,
      default: (): IPopUp => ({
        visible: false,
        title: '',
        button: false,
        buttonText: '',
      }),
    },
  })

  // 下拉框 弹出框数据
  const state = reactive({
    PopUp: { ...props.PopUp } as IPopUp,
  })
  const confirm = () => {
    state.PopUp.visible = false
    popUpConfirmed(state.PopUp)
  }
  watch(
    () => props.PopUp,
    (newValue) => {
      nextTick(() => {
        state.PopUp = newValue
      })
    },
    {
      deep: true,
      immediate: true,
    }
  )
</script>

<style scoped lang="scss"></style>
