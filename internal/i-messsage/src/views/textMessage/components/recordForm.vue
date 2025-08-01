<template>
  <VWindow v-model="dialogVisible" modal init-width="750px" :loading="state.loading" ref="VWind">
    <template #head>
      <div>{{ `消息记录${text}` }}</div>
    </template>
    <el-form :model="state.formData" ref="formDataRef" :rules="rules" label-width="70" class="formData">
      <el-descriptions v-if="text == '详情'" class="margin-top" label-width="150" :column="1" size="default" border>
        <el-descriptions-item label="发送时间">{{ state.formData.sendTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="发送手机号">{{ state.formData.phoneNumber || '-' }}</el-descriptions-item>
        <el-descriptions-item label="短信内容">{{ state.formData.smsContent || '-' }}</el-descriptions-item>
        <el-descriptions-item label="发送状态">
          <el-tag v-if="state.formData.sendStatus == 0" type="primary">成功</el-tag>
          <el-tag v-else-if="state.formData.sendStatus == 1" type="info">失败</el-tag>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="接收状态">
          <el-tag v-if="state.formData.receiveStatus == 0" type="primary">已接收</el-tag>
          <el-tag v-else-if="state.formData.receiveStatus == 1" type="info">未送达</el-tag>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="短信渠道编码">
          <el-tag v-if="state.formData.smsChannel == 1" type="primary">阿里云</el-tag>
          <el-tag v-else-if="state.formData.smsChannel == 2" type="success">腾讯云</el-tag>
          <el-tag v-else-if="state.formData.smsChannel == 3" type="info">容联云</el-tag>
          <el-tag v-else-if="state.formData.smsChannel == 4" type="primary">七牛</el-tag>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="短信模板编号">{{ state.formData.templateCode || '-' }}</el-descriptions-item>
        <el-descriptions-item label="短信类型">
          <span>{{ getValueByCode(props.smsTypeOptions, state.formData.smsType, 'name') }}</span>
        </el-descriptions-item>
      </el-descriptions>
      <el-row v-else>
        <el-form-item label="发送时间" prop="sendTime">
          <el-date-picker
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            v-model="state.formData.sendTime"
            type="datetime"
            placeholder="选择日期时间"
          />
        </el-form-item>
        <el-form-item label="发送手机号" prop="phoneNumber">
          <el-input type="number" v-model="state.formData.phoneNumber" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="短信内容" prop="smsContent">
          <el-input type="textarea" v-model="state.formData.smsContent" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="短信类型" prop="smsType">
          <el-select v-model="state.formData.smsType" placeholder="请选择短信类型">
            <el-option v-for="item in props.smsTypeOptions" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="短信API模板编号" prop="templateCode">
          <el-input v-model="state.formData.templateCode" placeholder="请输入API模板编号" />
        </el-form-item>
        <el-form-item label="短信渠道" prop="smsChannel">
          <el-select v-model="state.formData.smsChannel" placeholder="请选择短信渠道">
            <!-- <el-option v-for="item in state.messageList" :key="item.id" :label="item.name" :value="item.id" /> -->
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="启用状态" prop="status">
          <el-radio-group v-model="state.formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input type="textarea" v-model="state.formData.remark" placeholder="请输入备注" />
        </el-form-item> -->
      </el-row>
      <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-if="text == '新增'" type="primary" @click="submitForm(formDataRef)">确定</el-button>
      </div>
    </el-form>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { saveOrUpdateMessageLog, getMessageLogById } from '../../../api/textMessage'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { getValueByCode } from '../../../utils/enum/enumApi'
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
    formData: {
      sendTime: '',
      phoneNumber: '',
      smsContent: '',
      sendStatus: null,
      receiveStatus: null,
      smsChannel: 0,
      templateCode: '',
      smsType: null,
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
    return props.rowData ? '详情' : '新增'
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
        saveOrUpdateMessageLog({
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

  // 根据ID查询
  const getById = (id: number): void => {
    getMessageLogById({ id }).then((res: any): void => {
      let data = res.data
      if (data) {
        console.log(data)
        deepAssignObj(state.formData, data)
      }
      console.log(state.formData)
    })
  }

  onMounted((): void => {
    //编辑赋值
    // if (props.rowData) deepAssignObj(state.formData, props.rowData)
    getById(props.rowData?.id)
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
