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
      <div>{{ `${text}站内消息模板` }}</div>
    </template>
    <el-form :model="form" ref="formDataRef" :rules="rules" label-width="90" class="formData">
      <el-row>
        <el-form-item label="模板编码" prop="innerMessageCode">
          <el-input v-model="form.innerMessageCode" placeholder="请输入模板编码" />
        </el-form-item>
        <el-form-item label="模板名称" prop="innerMessageName">
          <el-input v-model="form.innerMessageName" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板类型" prop="messageType">
          <el-select v-model="form.messageType" filterable clearable placeholder="请选择模板类型">
            <el-option v-for="item in messageTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="业务类型" prop="businessType">
          <el-select v-model="form.businessType" filterable clearable placeholder="请选择业务类型">
            <el-option v-for="item in businessTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="应用类型">
          <el-select v-model="form.applyType" filterable clearable placeholder="请选择应用类型">
            <el-option v-for="item in applyTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="模板标题" prop="messageTitle">
          <el-input v-model="form.messageTitle" placeholder="请输入模板标题" />
        </el-form-item>
        <el-form-item label="模板内容" prop="messageTemplateContent">
          <el-input
            v-model="form.messageTemplateContent"
            :autosize="{ minRows: 3, maxRows: 3 }"
            maxlength="300"
            show-word-limit
            type="textarea"
            placeholder="请输入模板内容"
          />
        </el-form-item>
        <el-form-item label="跳转链接" prop="linkAddress">
          <el-input v-model="form.linkAddress" placeholder="请输入跳转链接" />
        </el-form-item>
        <el-form-item label="链接类型" prop="linkType">
          <el-select v-model="form.linkType" filterable clearable placeholder="请选择链接类型">
            <el-option v-for="item in linkTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="提示显示" prop="tipShow">
          <el-input v-model="form.tipShow" placeholder="请输入提示显示" />
        </el-form-item>
        <el-form-item label="提示时间" prop="tipTime">
          <el-input v-model="form.tipTime" placeholder="请输入提示时间" />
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
  import { saveInnerMessageTemplate, updateInnerMessageTemplate } from '../../api/inManage'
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
  // 模板类型
  const messageTypeOptions = {
    SURGERY: { label: '手术', value: 'surgery' },
    CONSULATION: { label: '会诊', value: 'consultation' },
  }
  // 业务类型
  const businessTypeOptions = {
    EMR_SIGN_CHECK: { label: '电子病历签名审核', value: 'EMR_SIGN_CHECK' },
    EMR_QUALITY: { label: '电子病历质控', value: 'EMR_QUALITY' },
  }
  // 应用类型
  const applyTypeOptions = {
    RYRQ: { label: '入院日期', value: 1 },
    CYRQ: { label: '出院日期', value: 2 },
    HSSJRQ: { label: '护士送交日期', value: 7 },
  }
  // 链接类型
  const linkTypeOptions = {
    RYRQ: { label: '入院日期', value: 1 },
    CYRQ: { label: '出院日期', value: 2 },
    HSSJRQ: { label: '护士送交日期', value: 7 },
  }
  const form: any = reactive({
    id: null,
    innerMessageCode: '', // 模板编码
    innerMessageName: '', // 模板名称
    messageType: '', // 模板类型
    businessType: '', // 业务类型
    applyType: '', // 应用类型
    messageTitle: '', // 模板标题
    messageTemplateContent: '', // 模板内容
    linkAddress: '', // 跳转链接
    linkType: '', // 链接类型
    tipShow: '', // 提示显示
    tipTime: '', // 提示时间
    status: 1, // 状态
    remark: '', // 备注
  })
  //表单校验
  const rules: any = reactive({
    innerMessageCode: { required: true, message: '请选择模板编码', trigger: 'blur' },
    innerMessageName: { required: true, message: '请选择模板名称', trigger: 'blur' },
    messageType: { required: true, message: '请选择模板类型', trigger: 'change' },
    businessType: { required: true, message: '请选择业务类型', trigger: 'change' },
    messageTitle: { required: true, message: '请输入模板标题', trigger: 'blur' },
    messageTemplateContent: { required: true, message: '请输入模板内容', trigger: 'blur' },
    linkAddress: { required: true, message: '请输入跳转链接', trigger: 'blur' },
    linkType: { required: true, message: '请选择链接类型', trigger: 'change' },
    tipShow: { required: true, message: '请输入提示显示', trigger: 'blur' },
    tipTime: { required: true, message: '请输入提示时间', trigger: 'blur' },
    status: { required: true, message: '请选择状态', trigger: 'change' },
  })
  const submitForm = async (formEl: any): Promise<unknown> => {
    if (!formEl) return
    await formEl.validate((valid: Boolean): void => {
      if (valid) {
        loading.value = true
        form.id = props.handleType ? null : form.id
        let requestUrl = form.id ? updateInnerMessageTemplate : saveInnerMessageTemplate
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
