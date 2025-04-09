<template>
  <el-rate
    v-model="model[module.model]"
    :max="module.options.max"
    :allow-half="module.options.allowHalf"
    :disabled="module.options.disabled"
    :clearable="module.options.clearable"
    @focus="focus"
    @change="change"
    @blur="blur"
  />
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_rate',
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
        const code = `${_this.module.options.event['change']} `
        new Function('model', code)(props.model)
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
