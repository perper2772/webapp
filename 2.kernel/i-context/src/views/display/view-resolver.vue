<template>
  <view-canvas v-model="state.view.VIEW_PANEL" :z-index="state.zIndex" :render-type="state.renderType"> </view-canvas>
</template>

<script setup>
  import { reactive, watch, onMounted } from 'vue'
  //import {tool} from "@e-hci/shared--utils"
  import { conv2Panel } from './scripts/view-gen.js'
  import ViewCanvas from './components/view-canvas.vue'

  const props = defineProps({
    modelValue: {
      type: [Object, undefined],
      default: function () {
        return {}
      },
    },
  })
  const state = reactive({
    zIndex: 9,
    renderType: 'V',
    view: {},
  })
  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      // state.view = newVal
      // console.log('viewviewview,', state.view)
    },
    { deep: true }
  )
  //生成视图数据
  const generateView = function (data) {
    // VIEW_UNIT ==>  VIEW_PANEL
    const datas = conv2Panel(data?.appView)
    state.view['VIEW_PANEL'] = datas
    // state.view['VIEW_PANEL'] = [data]
  }

  generateView(props.modelValue)
</script>

<style rel="stylesheet/scss" lang="scss" scoped></style>
