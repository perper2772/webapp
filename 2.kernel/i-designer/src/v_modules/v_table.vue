<template>
  <v-table :columns="module.options.columns" :data="model[module.model]" />
</template>

<script>
  import { defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_table',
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

      return {
        // ...toRefs(state),
      }
    },
  })
</script>
