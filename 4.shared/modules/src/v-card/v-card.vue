<!--
 * @use: 
 * @description: 
 * @SpecialInstructions: 无
 * @Author: vision
 * @Date: 2023-06-16 11:25:31
 * @FilePath: /shared/modules/src/components/v-card/src/v-card.vue
-->
<template>
  <div class="v-card" :style="[{ width: state.width, height: state.height }, { ...state.style }]" v-size-change:10="resize">
    <div class="flex-row v-card-header" v-if="slotHeader">
      <slot name="header"></slot>
    </div>
    <div
      class="flex-row"
      :style="{
        height: calcHeight(),
        width: '100%',
      }"
    >
      <slot></slot>
    </div>
    <div class="flex-row v-card-footer" v-if="slotFooter">
      <slot name="footer"></slot>
    </div>
  </div>
</template>
<script setup lang="ts">
  import {
    //provide,
    useSlots,
    reactive,
    //getCurrentInstance,
    //ComponentInternalInstance,
    onMounted,
    watch,
    nextTick,
  } from 'vue'

  //import {vSizeChange} from '@i-model/shared-directives'

  //const instance = <ComponentInternalInstance>getCurrentInstance()
  //const { proxy } = getCurrentInstance() as ComponentInternalInstance
  //const _this = instance?.proxy;
  defineOptions({ name: 'v-card' })

  interface Props {
    id: string
    width?: string
    height?: string
    style?: object
  }
  const props = withDefaults(defineProps<Props>(), {
    id: () => 'v-card',
  })

  const state = reactive({
    id: props.id,
    width: props.width,
    height: props.height,
    style: props.style,
    trigger: 0,
  })
  //判断<slot name="footer"/>是否有传值
  const slotHeader = !!useSlots().header
  const slotFooter = !!useSlots().footer

  watch(
    () => props,
    () => {
      init()
    },
    { deep: true }
  )
  const calcHeight = function (): any {
    var _header = 36
    var _footer = 24
    var _reduce = 0
    if (slotHeader) {
      _reduce = _reduce + _header
    }
    if (slotFooter) {
      _reduce = _reduce + _footer
    }
    return 'calc(100% - ' + _reduce + 'px)'
  }
  const init = function () {
    state.width = props.width
    state.height = props.height
    state.style = props.style
  }
  /*
const provideData = () =>{
  return {
    'resize': ()=>state.trigger,
  }
}
provide('provideData',provideData);
*/
  //广播事件
  const resize = function () {
    state.trigger++
  }

  onMounted(() => {
    //console.log(_this?.$attrs)
    nextTick(function () {
      init()
    })
  })
</script>
<style lang="scss" scoped>
  .v-card {
    padding: 0px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    -webkit-user-select: auto;
    -moz-user-select: auto;
    -ms-user-select: auto;
    user-select: auto;
  }
  .v-card:hover {
    box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.4);
  }
  .v-card-header {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: nowrap;
    height: 36px;
    width: 100%;
    border-bottom: 0.5px solid #dcdfe6;
    justify-content: flex-start;
    align-items: center;
  }
  .v-card-footer {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    height: 24px;
    width: 100%;
    border-top: 0.5px solid #dcdfe6;
    justify-content: flex-start;
    align-items: center;
  }
</style>
