<template>
  <el-switch
    v-model="module.options.defaultValue"
    :active-text="module.options.activeText"
    :inactive-text="module.options.inactiveText"
    :disabled="module.options.disabled"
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
        defaultValue: '',
        disabled: false,
        activeText: '',
        inactiveText: '',
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(_this.module.options, initConfig) //Object.assign(_this.options,_this.module.options)
        }
      }
      Initializer()

      return {
        // ...toRefs(state),
      }
    },
  })
</script>
