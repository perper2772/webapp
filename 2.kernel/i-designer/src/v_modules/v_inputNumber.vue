<template>
  <el-input-number
    v-model="model[module.model]"
    :placeholder="module.options.placeholder"
    :readonly="module.options.readonly"
    :style="{ width: module.options.width }"
    :max="module.options.max"
    :min="module.options.min"
    :controls="module.options.controls"
    :disabled="module.options.disabled"
    :precision="module.options.precision"
    @focus="focus"
    @change="change"
    @blur="blur"
  ></el-input-number>
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_inputNumber',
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
      const formModel = inject('formModel', {})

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
