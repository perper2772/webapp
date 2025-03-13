<template>
  <el-slider
    v-model="model[module.model]"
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
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_slider',
    props: {
      module: {
        type: Object,
        default: null,
      },
      model: {
        type: Object,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }

      return {
        focus,
        change,
        blur,
        // ...toRefs(state),
      }
    },
  })
</script>
