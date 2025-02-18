<template>
  <el-radio-group
    v-model="module.options.defaultValue"
    :placeholder="module.options.placeholder"
    :style="{ width: module.options.width }"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  >
    <el-radio
      v-for="item of module.options.remote ? module.options.remoteOptions : module.options.options"
      :key="item[module.options.props.label]"
      :value="item[module.options.props.value]"
      :style="{
        display: module.options.inline ? 'inline-block' : 'block',
      }"
      >{{ module.options.showLabel ? item[module.options.props.label] : item[module.options.props.value] }}</el-radio
    >
  </el-radio-group>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  export default defineComponent({
    name: 'v_radioGroup',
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
        const code = `${_this.module.options.event['change']} `
        new Function('formValue', 'list', code)(_this.module.options.defaultValue, _this.module.options.options)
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
