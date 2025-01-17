<template>
  <VWindow title="配置" v-model="dialogVisible" width="460px">
    <el-form :model="state.menuForm" label-width="45" onsubmit="return false;">
      <el-form-item label="名称" prop="name">
        <el-input v-model="state.menuForm.name" />
      </el-form-item>
      <el-form-item label="编码" prop="code">
        <el-input v-model="state.menuForm.code" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.loading">保存</el-button>
    </template>
  </VWindow>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 弹框开关
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
  })

  const state = reactive({
    menuForm: { ...props.form },
    loading: false,
  })

  // 业务操作
  const onSaveM = function (data) {
    state.loading = true

    setTimeout(() => {
      // 数据处理后，调用父组件刷新页面
      emits('done')
      state.loading = false
    }, 1000)
  }
</script>

<style lang="scss" scoped></style>
