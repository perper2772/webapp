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
      <div>{{ `${text}渠道模板配置` }}</div>
    </template>
    <el-form :model="state.formData" ref="formDataRef" :rules="rules" label-width="120" class="formData">
      <el-row>
        <el-form-item label="模板名称" prop="templateName">
          <el-input v-model="state.formData.templateName" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="模板内容" prop="templateContent">
          <el-input type="textarea" v-model="state.formData.templateContent" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="默认模板" prop="isDefault">
          <el-switch
            v-model="state.formData.isDefault"
            :active-value="true"
            :inactive-value="false"
            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
          />
        </el-form-item>
        <el-form-item label="短信类型" prop="smsType">
          <el-select v-model="state.formData.smsType" placeholder="请选择短信类型">
            <el-option v-for="item in props.smsTypeOptions" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="短信API模板编号" prop="apiTemplateId">
          <el-input v-model="state.formData.apiTemplateId" placeholder="请输入API模板编号" />
        </el-form-item>
        <el-form-item label="短信渠道" prop="channelId">
          <el-select v-model="state.formData.channelId" placeholder="请选择短信渠道">
            <el-option v-for="item in state.messageList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="启用状态" prop="status">
          <el-radio-group v-model="state.formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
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
  import { reactive, getCurrentInstance, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { findMessageChannelList, saveOrUpdateMessageTemplate } from '../../../api/textMessage'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { func } from '@e-hit/shared--utils'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    smsTypeOptions: null,
  })

  const emits = defineEmits(['update:modelValue', 'getPage'])

  const formDataRef = ref<Element>()

  const state: any = reactive({
    loading: false,
    patientId: '',
    messageList: [], //调接口
    formData: {
      templateContent: '',
      templateName: '',
      isDefault: false,
      smsType: null,
      apiTemplateId: '',
      channelId: '',
      status: 1,
      remark: '',
      createBy: func.GET_LOGON()['USER.ID'],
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
        saveOrUpdateMessageTemplate({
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
    findMessageChannelList({
      // ...state.formData,
      // pageNum: pageNum.value,
      // pageSize: pageSize.value,
    })
      .then((res: any): void => {
        let data = res.data
        if (data) {
          state.messageList = data
        }
      })
      .finally((): void => {
        state.tableLoading = false
      })
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
