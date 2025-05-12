<template>
  <VWindow
    v-model="dialogVisible"
    modal
    init-width="700px"
    :loading="state.loading"
    @confirm="submitForm(formDataRef)"
    footer
    ref="VWind"
  >
    <template #head>
      <div>{{ `${text}渠道商配置` }}</div>
    </template>
    <el-form :model="state.formData" ref="formDataRef" :rules="rules" label-width="120" class="formData">
      <el-row>
        <el-form-item label="渠道名称" prop="name">
          <el-input v-model="state.formData.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="渠道编码" prop="code">
          <el-input v-model="state.formData.code" placeholder="请输入编码" />
        </el-form-item>
        <el-form-item label="厂商编码" prop="vendorCode">
          <el-select v-model="state.formData.vendorCode" placeholder="请选择厂商编码">
            <el-option label="阿里" value="1" />
            <el-option label="腾讯" value="2" />
            <el-option label="容联云" value="3" />
            <el-option label="七牛" value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="API账号" prop="accessKey">
          <el-input v-model="state.formData.accessKey" placeholder="请输入API账号" />
        </el-form-item>
        <el-form-item label="API密钥" prop="secretKey">
          <el-input v-model="state.formData.secretKey" placeholder="请输入API密钥" />
        </el-form-item>
        <el-form-item label="回调URL" prop="callbackUrl">
          <el-input v-model="state.formData.callbackUrl" placeholder="请输入回调URL" />
        </el-form-item>
        <el-form-item label="短信签名" prop="smsSign">
          <el-input v-model="state.formData.smsSign" placeholder="请输入短信签名" />
        </el-form-item>
        <el-form-item label="启用状态" prop="status">
          <el-radio-group v-model="state.formData.status">
            <el-radio :label="true">启用</el-radio>
            <el-radio :label="false">关闭</el-radio>
          </el-radio-group>
          <!-- <el-switch
            v-model="state.formData.status"
            :active-value="1"
            :inactive-value="0"
            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
          /> -->
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" v-model="state.formData.remark" placeholder="请输入备注" />
        </el-form-item>
      </el-row>
    </el-form>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { saveOrUpdateMessageChannel } from '../../../api/textMessage'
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
      vendorCode: '',
      accessKey: '',
      secretKey: '',
      callbackUrl: '',
      status: true,
      remark: '',
      smsSign: '',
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
        saveOrUpdateMessageChannel({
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
