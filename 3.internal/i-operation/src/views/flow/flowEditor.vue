<template>
  <div class="content flex-row">
    <div class="flex-column border-right" v-if="state.storeActive && !props.readOnly" style="width: 310px; height: 100%">
      <comp-store ref="storeRef" :flowGraph="state.flowGraph" :flowDnd="state.flowDnd"></comp-store>
    </div>
    <div
      class="flex-column"
      :style="{ width: state.storeActive && !props.readOnly ? 'calc(100% - 310px)' : '100%', height: '100%' }"
    >
      <graph-canvas
        ref="canvasRef"
        v-model="state.flowData"
        :flow-name="props.flowName"
        :store-active="state.storeActive"
        :read-only="props.readOnly"
        @targetIcon="targetIcon"
      >
      </graph-canvas>
    </div>
  </div>
</template>

<script setup>
  import { defineComponent, ref, reactive, onMounted, onUnmounted, nextTick, provide, watch } from 'vue'
  import CompStore from './panels/comp-store.vue'
  import GraphCanvas from './panels/graph-canvas.vue'

  const storeRef = ref(null)
  const canvasRef = ref(null)
  const props = defineProps({
    flowName: null,
    readOnly: [String, Boolean],
  })

  const state = reactive({
    storeActive: true, //显示组件面板
    flowGraph: null,
    flowDnd: null,
    flowData: null,
  })

  //监听state.flowData变化
  watch(
    () => state.flowData,
    (newValue, oldValue) => {
      if (newValue) {
        console.log('state.flowData变化了')
        console.log(JSON.stringify(newValue))
      }
    }
  )
  const targetIcon = function (boole) {
    state.storeActive = boole
  }

  const resize = () => {
    // 添加具体的resize逻辑
  }

  const initializer = () => {
    window.addEventListener('resize', resize)
    resize()
  }

  const cleanup = () => {
    window.removeEventListener('resize', resize)
  }

  onMounted(() => {
    nextTick(function () {
      //获取flowGraph实例
      if (canvasRef.value) {
        state.flowGraph = canvasRef.value.flowGraph
        state.flowDnd = canvasRef.value.flowDnd
        // 注入实例
        provide('x6Graph', state.flowGraph)
      }
    })
    initializer()
  })

  onUnmounted(() => {
    cleanup()
  })
</script>

<style scoped lang="scss">
  .content {
    width: 100%;
    height: 100%;
  }
  .comp-panel {
    width: 300px;
    height: 100%;
  }
</style>
