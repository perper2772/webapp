<template>
  <el-cascader
    v-model="module.options.defaultValue"
    :options="module.options.remoteOptions"
    :placeholder="module.options.placeholder"
    :filterable="module.options.filterable"
    :clearable="module.options.clearable"
    :disabled="module.options.disabled"
    :style="{ width: module.options.width }"
    @focus="focus"
    @change="change"
    @blur="blur"
  />
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  export default defineComponent({
    name: 'v_cascader',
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
