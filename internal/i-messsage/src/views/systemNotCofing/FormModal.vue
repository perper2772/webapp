<template>
  <VWindow
    v-model="dialogVisible"
    modal
    init-width="450px"
    :loading="loading"
    @confirm="submitForm(formDataRef)"
    footer
    ref="VWind"
  >
    <template #head>
      <div>{{ `${text}系统通知配置` }}</div>
    </template>
    <el-form :model="form" ref="formDataRef" :rules="rules" label-width="90" class="formData">
      <el-row>
        <el-form-item label="通知编码" prop="notificationCode">
          <el-input v-model="form.notificationCode" placeholder="请输入通知编码" />
        </el-form-item>
        <el-form-item label="通知标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入通知标题" />
        </el-form-item>
        <el-form-item label="通知类型" prop="type">
          <el-select v-model="form.type" filterable clearable placeholder="请选择通知类型">
            <el-option v-for="item in NotificationType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="通知内容" prop="content">
          <el-input
            v-model="form.content"
            :autosize="{ minRows: 3, maxRows: 3 }"
            maxlength="300"
            show-word-limit
            type="textarea"
            placeholder="请输入通知内容"
          />
        </el-form-item>
        <el-form-item label="提示显示" prop="showAlert">
          <el-switch
            active-color="#13ce66"
            inactive-color="#ff4949"
            :active-value="true"
            :inactive-value="false"
            v-model="form.showAlert"
          />
        </el-form-item>
        <el-form-item label="提示时间" prop="alertTime" v-if="form.showAlert">
          <el-input-number v-model="form.alertTime" :min="1" :max="60" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch active-color="#13ce66" inactive-color="#ff4949" :active-value="1" :inactive-value="0" v-model="form.status">
          </el-switch>
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="form.remark"
            :autosize="{ minRows: 3, maxRows: 3 }"
            maxlength="300"
            show-word-limit
            type="textarea"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-row>
    </el-form>
  </VWindow>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { saveSystemNotification, updateSystemNotification } from '../../api/inManage'
  import { NotificationType } from '../../utils/enum/enumApi.ts'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    docTempType: null,
    handleType: null,
  })

  const emits = defineEmits(['update:modelValue', 'getPage'])
  const formDataRef = ref<Element>()
  const loading = ref<boolean>(false)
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
  const form: any = reactive({
    id: null,
    notificationCode: '', // 通知编码
    title: '', // 通知标题
    type: '', // 通知类型
    content: '', // 通知内容
    showAlert: false, // 提示显示
    alertTime: '', // 提示时间
    status: 1, // 状态
    remark: '', // 备注
  })
  //表单校验
  const rules: any = reactive({
    notificationCode: { required: true, message: '请选择模板编码', trigger: 'blur' },
    title: { required: true, message: '请选择通知标题', trigger: 'blur' },
    type: { required: true, message: '请选择通知类型', trigger: 'change' },
    content: { required: true, message: '请输入通知内容', trigger: 'blur' },
    showAlert: { required: true, message: '请选择提示显示', trigger: 'blur' },
    alertTime: { required: true, message: '请输入提示时间', trigger: 'blur' },
    status: { required: true, message: '请选择状态', trigger: 'change' },
  })
  const submitForm = async (formEl: any): Promise<unknown> => {
    if (!formEl) return
    await formEl.validate((valid: Boolean): void => {
      if (valid) {
        loading.value = true
        form.id = props.handleType ? null : form.id
        let requestUrl = form.id ? updateSystemNotification : saveSystemNotification
        requestUrl({
          ...form,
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
            loading.value = false
          })
      }
    })
  }

  onMounted((): void => {
    //编辑赋值
    if (props.rowData) {
      deepAssignObj(form, props.rowData)
    }
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
    .sort-width {
      width: 140px;
    }
  }
</style>
