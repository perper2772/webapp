<template>
  <v-window v-model="dataCodeVisible" title="生产代码" :width="800" height="80vh">

    <template #footer>
      <el-button @click="() => (dataCodeVisible = false)">取消</el-button>
      <el-button type="primary" @click="handleCopyClick(dataCodeTemplate)">Copy</el-button>
    </template>
  </v-window>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  export default defineComponent({
    name: 'v_dialogue',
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

      return {
        focus,
        change,
        blur,
        // ...toRefs(state),
      }
    },
  })
</script>
