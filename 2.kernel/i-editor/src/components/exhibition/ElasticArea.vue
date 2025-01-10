<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-09 17:43:38
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-09 18:07:55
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
    >
      <template v-slot:header> {{ state.PopUp.title }} </template>
      <div>1</div>
    </Elastic>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive, defineProps } from 'vue'
  import { IPopUp } from '../../interface/IPopupData'

  const Elastic = defineAsyncComponent(() => import('../popUpBox/Elastic.vue'))

  const props = defineProps({
    PopUp: {
      type: Object as () => IPopUp,
      default: (): IPopUp => ({
        visible: false,
        title: '',
        width: '500px',
        height: '300px',
        button: false,
        buttonText: '',
      }),
    },
  })

  // 下拉框 弹出框数据
  const state = reactive({
    PopUp: { ...props.PopUp } as IPopUp,
  })

  watch(
    () => props.PopUp,
    (newValue) => {
      console.log('state.PopUp', state.PopUp)
      state.PopUp = newValue
    },
    {
      deep: true,
      immediate: true,
    }
  )
</script>

<style scoped lang="scss"></style>
