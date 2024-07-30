<template>
  <div class="univ-icon" :style="[{ height: state.size }, state.style]" :class="[state.class]">
    <template v-if="['el', 'element'].includes(state.type)">
      <el-icon :style="{ color: state.color || '' }">
        <component v-if="state.value" :is="state.value"></component>
      </el-icon>
    </template>
    <template v-if="['vicon'].includes(state.type)">
      <Icon :color="state.color || ''">
        <component v-if="state.value" :is="state.value"></component>
      </Icon>
    </template>
    <template v-if="['img', 'image'].includes(state.type)">
      <el-image :style="{ width: state.size, height: state.size }" :src="state.value" fit="fill" />
    </template>

    <template v-if="['iconfont'].includes(state.type)">
      <i :class="{ iconfont: true, [state.value]: true }" :title="title" :style="{ color: state.color }"></i>
    </template>
  </div>
</template>
<script setup>
  import {
    inject,
    ref,
    unref,
    toRefs,
    reactive,
    defineComponent,
    getCurrentInstance,
    computed,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
    nextTick,
  } from 'vue'
  import { Icon } from '@vicons/utils'
  const { proxy } = getCurrentInstance()
  const _this = proxy

  const props = defineProps({
    modelValue: {
      type: String,
      default: () => {
        return ''
      },
    },
    value: [String, undefined], // type#code
    size: {
      type: String,
      default: '14px',
    },
    color: {
      type: String,
      default: () => null,
    },
    style: {
      type: Object,
      default: () => {},
    },
    class: {
      type: [Object, String],
      default: () => {},
    },
    title: String,
  })
  const state = reactive({
    modelValue: props.modelValue || props.value,
    type: '',
    value: '',
    size: props.size,
    color: props.color,
    style: props.style,
    class: props.class,
  })

  const init = () => {
    if (state.modelValue) {
      const _ary = state.modelValue.split('#')
      if (_ary[0]) state.type = _ary[0]
      if (_ary[1]) state.value = _ary[1]
    }
    //console.log('------------color---------------')
    //console.log(state.color)
  }
  watch(
    () => props,
    (newVal, oldVal) => {
      state.modelValue = props.modelValue
      if (props.value) {
        state.modelValue = props.value
      }
      state.size = props.size
      state.color = props.color
      state.style = props.style
      state.class = props.class
      init()
    },
    { deep: true }
  )

  onMounted(() => {
    if (props.value) {
      init()
    }
  })

  onUnmounted(() => {})
</script>
<style scoped rel="stylesheet/scss" lang="scss">
  .univ-icon {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
    font-size: 18px;
  }
</style>
