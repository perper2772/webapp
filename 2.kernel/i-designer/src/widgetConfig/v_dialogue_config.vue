<template>
  <el-form-item label="弹窗框宽度">
    <el-input v-model="module.options.floatWidth" />
  </el-form-item>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  export default defineComponent({
    name: 'v_dialogue_config',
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
