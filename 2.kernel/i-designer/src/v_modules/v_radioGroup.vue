<template>
  <el-radio-group
    v-model="model[module.model]"
    :placeholder="module.options.placeholder"
    :style="{
      display: 'flex',
      flexDirection: module.options.layoutDirection === 'vertical' ? 'column' : 'row',
      alignItems: 'flex-start',
    }"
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
  import { defineComponent, getCurrentInstance, inject, watchEffect } from 'vue'
  export default defineComponent({
    name: 'v_radioGroup',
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
      // const change = () => {
      //   const code = `${_this.module.options.event['change']} `
      //   new Function('formValue', 'list','model', code)(_this.module.options.defaultValue, _this.module.options.options,model.value)
      // }
      const change = () => {
        const code = `${_this.module.options.event['change']} `
        new Function('model', code)(props.model)
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }
      watchEffect(() => {
        if (props.module.options.event?.effect) {
          new Function('model', props.module.options.event.effect)(props.model)
        }
      })
      return {
        focus,
        change,
        blur,
        // ...toRefs(state),
      }
    },
  })
</script>
