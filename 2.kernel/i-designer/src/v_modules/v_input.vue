<template>
  <el-input
    v-model="module.options.defaultValue"
    :type="module.type"
    :placeholder="module.options.placeholder"
    :style="{ width: module.options.width }"
    :maxlength="parseInt(module.options.maxlength)"
    :step="module.options.step"
    :append="module.options.append"
    :clearable="module.options.clearable"
    :readonly="module.options.readonly"
    :rows="module.options.rows"
    :prepend="module.options.prepend"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  ></el-input>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_input',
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
