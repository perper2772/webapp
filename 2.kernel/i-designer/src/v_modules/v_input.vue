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
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        defaultValue: '',
        required: false,
        dataType: 'string',
        pattern: '',
        placeholder: '',
        disabled: false,
        size: 'default',
        type: 'input',
        rules: {},
        labelwidth: '0',
        style: '',
        event: {},
        eventList: [
          { type: 'focus', function: '' },
          { type: 'change', function: '' },
          { type: 'blur', function: '' },
        ],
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
