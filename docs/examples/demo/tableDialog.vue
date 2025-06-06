<template>
  <VWindow title="配置" ref="formInRef" v-model="dialogVisible" :rules="rules" width="460px">
    <el-form :model="state.formIn" label-width="45" onsubmit="return false;">
      <el-form-item label="名称" prop="name">
        <el-input v-model="state.formIn.name" />
      </el-form-item>
      <el-form-item label="编码" prop="code">
        <el-input v-model="state.formIn.code" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.loading">保存</el-button>
    </template>
  </VWindow>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance, ref } from 'vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const formInRef = ref(null)

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  const rules = {
    name: [{ required: true, message: 'Please input Activity name', trigger: 'blur' }],
  }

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
    formIn: { ...props.form },
    loading: false,
  })

  // 业务操作
  const onSaveM = function (data) {
    formInRef.value.validate((valid, fields) => {
      if (valid) {
        console.log('submit!')
        state.loading = true

        setTimeout(() => {
          // 数据处理后，调用父组件刷新页面
          emits('done')
          state.loading = false
        }, 1000)
      } else {
        console.log('error submit!', fields)
      }
    })
  }
</script>

<style lang="scss" scoped></style>
