<template>
  <div>{{ module.options.columns }}</div>
  <div>{{ module.options.data }}</div>
  <v-table :columns="module.options.columns" :data="module.options.data" />
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  export default defineComponent({
    name: 'v_table',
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

      return {
        // ...toRefs(state),
      }
    },
  })
</script>
