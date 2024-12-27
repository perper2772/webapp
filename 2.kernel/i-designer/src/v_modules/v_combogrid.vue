<template>
  module.options.defaultValue {{ module.options.defaultValue }}
  <v-combogrid
    v-model="module.options.defaultValue"
    v-model:inputlabel="module.options.inputlabel"
    :fields="module.options.fields"
    :width="module.options.width"
    :data="module.options.options"
    :disabled="module.options.disabled"
    :columns="columns"
    :url="typeof module.options.remoteFunc === 'object' ? null : module.options.remoteFunc"
  />
</template>

<script>
  import { computed, defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_combogrid',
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
        pattern: '',
        placeholder: '',
        disabled: false,
        width: 420,
        rules: {},
        style: '',
        options: [],
        fields: ['id', 'name'],
        remoteFunc: null,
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

      const columns = computed(() => _this.module.options.options.map((it) => ({ prop: it.value, label: it.label, ...it })))

      return {
        focus,
        change,
        blur,
        columns,
        // ...toRefs(state),
      }
    },
  })
</script>
