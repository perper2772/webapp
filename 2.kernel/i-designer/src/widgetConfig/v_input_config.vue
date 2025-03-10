<template></template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  export default defineComponent({
    name: 'v_input_config',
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
