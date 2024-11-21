<template>
  <view-resolver v-model="state.data"></view-resolver>
</template>

<script setup>
  import { reactive, watch, onMounted } from 'vue'
  import { tool } from '@e-hci/shared--utils'
  import { useRouter, useRoute } from 'vue-router'
  import ViewResolver from './view-resolver.vue'
  const router = useRouter()
  const route = useRoute()

  const props = defineProps({
    modelValue: {
      type: Object,
      default: function () {
        return {}
      },
    },
  })
  const state = reactive({
    data: props.modelValue,
  })
  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      state.data = newVal
    },
    { deep: true }
  )
  const Initializer = () => {
    //console.log("------------路由参数----------------")
    state.data = JSON.parse(tool.DecryptB64(route.query.view))
    //console.log(state.data)
  }

  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped></style>
