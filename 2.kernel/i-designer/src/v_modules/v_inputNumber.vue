<template>
  <el-input-number
    v-model="module.options.defaultValue"
    :placeholder="module.options.placeholder"
    :readonly="module.options.readonly"
    :style="{ width: module.options.width }"
    :max="module.options.max"
    :min="module.options.min"
    :controls="module.options.controls"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  ></el-input-number>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_inputNumber',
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
