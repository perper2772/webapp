<template>
  <el-switch
    v-model="model[module.model]"
    :active-text="module.options.activeText"
    :inactive-text="module.options.inactiveText"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  />
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_switch',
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
