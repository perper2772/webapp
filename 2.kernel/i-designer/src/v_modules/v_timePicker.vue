<template>
  <el-time-picker
    v-model="model[module.model]"
    :placeholder="module.options.placeholder"
    :readonly="module.options.readonly"
    :editable="module.options.editable"
    :clearable="module.options.clearable"
    :format="module.options.format"
    :value-format="module.options.format"
    :disabled="module.options.disabled"
    :style="{ width: module.options.width }"
    @focus="focus"
    @change="change"
    @blur="blur"
  ></el-time-picker>
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_timePicker',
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
