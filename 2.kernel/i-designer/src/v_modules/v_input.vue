<template>
  <el-input
    :class="[module.options.showLine ? 'line-input' : '', module.options.noBackground ? 'no-bg-append' : '']"
    v-model="model[module.model]"
    :type="module.options.type"
    :placeholder="module.options.placeholder"
    :style="{ width: module.options.width, ...styles }"
    :maxlength="parseInt(module.options.maxlength)"
    :step="module.options.step"
    :append="module.options.append"
    :clearable="module.options.clearable"
    :readonly="module.options.readonly"
    :rows="module.options.rows"
    :disabled="module.options.disabled"
    :show-password="module.options.showPassword"
    @focus="focus"
    @change="change"
    @blur="blur"
  >
    <template v-if="module.options.prepend" #prepend>{{ module.options.prepend }}</template>
    <template v-if="module.options.append" #append>{{ module.options.append }}</template>
  </el-input>
</template>

<script>
  import { computed, defineComponent, getCurrentInstance, inject } from 'vue'
  import { getBaseComponent } from '../utils/baseComponents'
  export default defineComponent({
    name: 'v_input',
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
      const { formModel } = getBaseComponent(props.module, props.model)

      const focus = () => {
        const event = '11111111111'
        const api = '2222222222222'
        const item = _this.module.options.eventList?.find((it) => it.type === 'focus')

        if (item) {
          const code = `${_this.module.options.event['focus']} `
          new Function(item.params, code)(_this.module.options.defaultValue, _this.module.options.options)
        }
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }

      const styles = computed(() => {
        const customStyle =
          _this.module.options.style &&
          _this.module.options.style.split(';').reduce((acc, style) => {
            const [key, value] = style.split(':').map((s) => s.trim())
            if (key && value) {
              acc[key] = value
            }
            return acc
          }, {})
        return customStyle
      })

      return {
        focus,
        change,
        blur,
        styles,
        formModel,
        // ...toRefs(state),
      }
    },
  })
</script>

<style>
  .line-input .el-input__wrapper {
    box-shadow: 0 1px 0 var(--el-border-color) !important;
    border-radius: 0 !important;
  }
</style>

<style scoped>
  .no-bg-append :deep(.el-input-group__append) {
    background: none !important;
    box-shadow: none !important;
    padding: 0 10px !important;
  }
  .no-bg-append :deep(.el-input-group__append .el-button) {
    padding: 0 !important;
    background: none !important;
    border: none !important;
  }
</style>
