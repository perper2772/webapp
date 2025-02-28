<template>
  <el-checkbox-group
    v-model="model[module.model]"
    :style="{ width: module.options.width }"
    :disabled="module.options.disabled"
    @focus="focus"
    @change="change"
    @blur="blur"
  >
    <el-checkbox
      v-for="item of module.options.remote ? module.options.remoteOptions : module.options.options"
      :key="item.value"
      :value="item.value"
      :style="{
        display: module.options.inline ? 'inline-block' : 'block',
      }"
    >
      {{ item.label }}
    </el-checkbox>
  </el-checkbox-group>
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_checkboxGroup',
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
