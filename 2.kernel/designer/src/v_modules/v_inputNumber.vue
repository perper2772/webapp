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
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        defaultValue: 0,
        required: false,
        dataType: 'string',
        pattern: '',
        placeholder: '',
        disabled: false,
        size: 'default',
        rules: {},
        labelwidth: '0',
        style: '',
        controls: true,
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
