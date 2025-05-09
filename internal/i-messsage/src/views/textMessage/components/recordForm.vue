<template>
  <VWindow v-model="dialogVisible" modal init-width="750px" :loading="state.loading" ref="VWind">
    <template #head>
      <div>消息记录详情</div>
    </template>
    <el-form :model="state.formData" ref="formDataRef" :rules="rules" label-width="70" class="formData">
      <el-descriptions class="margin-top" label-width="150" :column="1" size="default" border>
        <el-descriptions-item label="短信发送时间">{{ state.formData }}</el-descriptions-item>
        <el-descriptions-item label="发送手机号">18100000000</el-descriptions-item>
        <el-descriptions-item label="短信内容">{{ state.formData.content }}</el-descriptions-item>
        <el-descriptions-item label="发送状态">
          <el-tag size="small" :type="state.formData.status == 1 ? 'primary' : 'info'">{{ state.formData.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="接收状态">
          <el-tag size="small" :type="state.formData.status == 1 ? 'primary' : 'info'">{{ state.formData.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="短信渠道">
          No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province No.1188, Wuzhong Avenue, Wuzhong District, Suzhou,
          Jiangsu Province
        </el-descriptions-item>
        <el-descriptions-item label="模板编号"></el-descriptions-item>
        <el-descriptions-item label="短信类型"></el-descriptions-item>
      </el-descriptions>
      <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
        <el-button @click="dialogVisible = false">取消</el-button>
        <!-- <el-button type="primary" @click="submitForm(formDataRef)">确定</el-button> -->
      </div>
    </el-form>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { diagnosisDictSave } from '../../../api/textMessage'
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
      count: '',
      password: '',
      callbackUrl: '',
      status: 0,
      remark: '',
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
    count: { required: true, message: '请输入API账号', trigger: 'change' },
    password: { required: true, message: '请输入API密钥', trigger: 'change' },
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
    console.log(props.rowData)
    //编辑赋值
    if (props.rowData) deepAssignObj(state.formData, props.rowData)
    console.log(state.formData)
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
