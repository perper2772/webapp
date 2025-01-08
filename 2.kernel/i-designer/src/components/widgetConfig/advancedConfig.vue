<template>
  <div>
    <h4>高级配置</h4>
    隐藏条件
  </div>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed, toRefs, reactive } from 'vue'

  export default defineComponent({
    name: 'basicConfig',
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

      const hasKey = (key: string) => Object.keys(_this.module.options).includes(key)
      const state = reactive({
        eventName: '',
      })

      return {
        hasKey,
        ...toRefs(state),
      }
    },
  })
</script>
