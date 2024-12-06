<template>
  <el-select
    v-model="module.options.defaultValue"
    :placeholder="module.options.placeholder"
    :multiple="module.options.multiple"
    :clearable="module.options.clearable"
    :filterable="module.options.filterable"
    :disabled="module.options.disabled"
    :style="{ width: module.options.width }"
    @focus="focus"
    @change="change"
    @blur="blur"
  >
    <el-option
      v-for="item of module.options.remote ? module.options.remoteOptions : module.options.options"
      :key="item[module.options.props.value]"
      :value="item[module.options.props.value]"
      :label="module.options.showLabel ? item[module.options.props.label] : item[module.options.props.value]"
    />
  </el-select>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_select',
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
        width: '',
        multiple: false,
        placeholder: '',
        remote: false,
        showLabel: false,
        filterable: false,
        clearable: false,
        disabled: false,
        props: {
          label: 'label',
          value: 'value',
        },
        options: [],
        remoteOptions: [],
        remoteFunc: '',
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
