<template>
  <template v-if="module.options.remoteFunc">
    <v-select
      v-model="module.options.defaultValue"
      :remoteOptions="module.options.remoteOptions"
      :url="module.options.remoteFunc"
      :params="aryToObj(module.options.params)"
      :placeholder="module.options.placeholder"
      :multiple="module.options.multiple"
      :clearable="module.options.clearable"
      :filterable="module.options.filterable"
      :disabled="module.options.disabled"
      :code="module.options.value"
      :label="module.options.label"
      :style="{ width: module.options.width }"
      @focus="focus"
      @change="change"
      @blur="blur"
      @input="input"
    >
    </v-select>
  </template>
  <template v-else>
    <v-select
      v-model="module.options.defaultValue"
      :options="module.options.options"
      :placeholder="module.options.placeholder"
      :multiple="module.options.multiple"
      :code="module.options.value"
      :label="module.options.label"
      :clearable="module.options.clearable"
      :filterable="module.options.filterable"
      :disabled="module.options.disabled"
      :style="{ width: module.options.width }"
      @focus="focus"
      @change="change"
      @blur="blur"
      @input="input"
    >
    </v-select>
  </template>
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

      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }
      const input = () => {
        eval(_this.module.options.event['input'])
      }
      const aryToObj = (ary) => {
        const resultObject = {}
        ary.forEach((item) => {
          const key = item.value.replace(/\s+/g, '')
          resultObject[key] = item.label
        })
        return resultObject
      }

      return {
        focus,
        change,
        blur,
        input,
        aryToObj,
        // ...toRefs(state),
      }
    },
  })
</script>
