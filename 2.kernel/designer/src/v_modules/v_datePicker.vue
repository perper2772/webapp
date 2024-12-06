<template>
  <el-date-picker
    v-model="module.options.defaultValue"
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
        controls: false,
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(initConfig, _this.module.options) //Object.assign(_this.options,_this.module.options)
        }
      }
      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }
      Initializer()

      return {
        focus,
        change,
        blur,
        // ...toRefs(state),
      }
    },
  })
</script>
