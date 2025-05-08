<template>
  <VWindow
    v-model="dialogVisible"
    modal
    init-width="450px"
    :loading="state.loading"
    @confirm="submitForm(formDataRef)"
    footer
    ref="VWind"
  >
    <template #head>
      <div>{{ `${text}诊断字典` }}</div>
    </template>
    <el-form :model="state.formData" ref="formDataRef" :rules="rules" label-width="70" class="formData">
      <el-row>
        <el-form-item label="名称" prop="name">
          <el-input v-model="state.formData.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="编码" prop="code">
          <el-input v-model="state.formData.code" placeholder="请输入编码" />
        </el-form-item>
      </el-row>
    </el-form>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { diagnosisDictSave } from '../../api/dictManage'
  import { deepAssignObj } from '@e-hit/shared--utils'

  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
  })

  const emits = defineEmits(['update:modelValue', 'getPage'])

  const formDataRef = ref<Element>()

  const state: any = reactive({
    loading: false,
    patientId: '',
    formData: {
      code: '',
      name: '',
    },
  })

  //计算属性
  const dialogVisible = computed({
    get: (): void => props.modelValue,
    set: (val): void => {
      emits('update:modelValue', val)
    },
  })

  const text = computed((): string => {
    return props.rowData ? '修改' : '新增'
  })

  //表单校验
  const rules: any = reactive({
    name: { required: true, message: '请输入名称', trigger: 'change' },
    code: { required: true, message: '请输入编码', trigger: 'change' },
  })

  const submitForm = async (formEl: any): Promise<unknown> => {
    if (!formEl) return
    await formEl.validate((valid: Boolean): void => {
      if (valid) {
        state.loading = true
        diagnosisDictSave({
          ...state.formData,
          id: props.rowData?.id,
        })
          .then((res: any): void => {
            let data = res.data
            if (data) {
              emits('getPage')
              emits('update:modelValue', false)
              ElMessage({ message: `${text.value}成功`, type: 'success' })
            }
          })
          .finally((): void => {
            state.loading = false
          })
      }
    })
  }

  onMounted((): void => {
    //编辑赋值
    if (props.rowData) deepAssignObj(state.formData, props.rowData)
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
