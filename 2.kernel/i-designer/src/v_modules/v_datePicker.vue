<template>
  <el-date-picker
    v-model="model[module.model]"
    :placeholder="module.options.placeholder"
    :type="module.type"
    :readonly="module.options.readonly"
    :editable="module.options.editable"
    :clearable="module.options.clearable"
    :format="module.options.format"
    :value-format="module.options.valueFormat"
    :disabled="module.options.disabled"
    :style="{ width: module.options.width }"
    @focus="focus"
    @change="change"
    @blur="blur"
  ></el-date-picker>
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_datePicker',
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
