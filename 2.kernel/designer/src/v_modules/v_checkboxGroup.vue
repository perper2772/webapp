<template>
  <el-checkbox-group
    v-model="module.options.defaultValue"
    :style="{ width: module.options.width }"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  >
    <el-checkbox
      v-for="item of module.options.remote ? module.options.remoteOptions : module.options.options"
      :key="item[module.options.props.value]"
      :value="item[module.options.props.value]"
      :style="{
        display: module.options.inline ? 'inline-block' : 'block',
      }"
    >
      {{ module.options.showLabel ? item[module.options.props.label] : item[module.options.props.value] }}
    </el-checkbox>
  </el-checkbox-group>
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
        options: [],
        remoteOptions: [],
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(_this.module.options, initConfig) //Object.assign(_this.options,_this.module.options)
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
