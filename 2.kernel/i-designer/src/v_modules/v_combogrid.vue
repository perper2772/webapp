<template>
  <template v-if="module.options.remoteFunc">
    <v-combogrid
      v-model="module.options.defaultValue"
      v-model:inputlabel="module.options.inputlabel"
      :fields="module.options.fields"
      :width="module.options.width"
      :disabled="module.options.disabled"
      :columns="module.options.columns"
      :url="module.options.remoteFunc"
      :requestArgs="aryToObj(module.options.requestArgs)"
      :filterCode="module.options.filterCode"
      :pagination="module.options.pagination"
      @rowDblclick="rowDblclick"
    />
  </template>
  <template v-else>
    <v-combogrid
      v-model="module.options.defaultValue"
      v-model:inputlabel="module.options.inputlabel"
      :fields="module.options.fields"
      :width="module.options.width"
      :data="module.options.options"
      :disabled="module.options.disabled"
      :columns="module.options.columns"
      :pagination="module.options.pagination"
      @rowDblclick="rowDblclick"
    />
  </template>
</template>

<script>
  import { computed, defineComponent, getCurrentInstance, inject, onMounted } from 'vue'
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

      const patchValue = inject('patchValue', () => {})

      const focus = () => {
        eval(_this.module.options.event['focus'])
      }
      const change = () => {
        eval(_this.module.options.event['change'])
      }
      const blur = () => {
        eval(_this.module.options.event['blur'])
      }

      const rowDblclick = (row, column, event, close) => {
        eval(_this.module.options.event['rowDblclick'])
      }
      const aryToObj = (ary) => {
        const resultObject = {}
        ary.forEach((item) => {
          const key = item.label.replace(/\s+/g, '')
          resultObject[key] = item.value
        })
        return resultObject
      }
      return {
        focus,
        change,
        blur,
        rowDblclick,
        aryToObj,
        // ...toRefs(state),
      }
    },
  })
</script>
