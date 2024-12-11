<template>
  <el-slider
    v-model="module.options.defaultValue"
    :min="module.options.min"
    :max="module.options.max"
    :step="module.options.step"
    :range="module.options.range"
    :disabled="module.options.disabled"
    :style="{ width: module.options.width }"
    @focus="focus"
    @change="change"
    @blur="blur"
  />
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_switch',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        defaultValue: 0,
        width: '',
        min: 0,
        max: 100,
        step: 1,
        disabled: false,
        range: false,
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(initConfig, _this.module.options) //Object.assign(_this.options,_this.module.options)
        }
      }
      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }
      Initializer()

      return {
        focus,
        change,
        blur,
        // ...toRefs(state),
      }
    },
  })
</script>
