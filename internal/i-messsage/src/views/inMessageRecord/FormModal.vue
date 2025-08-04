<template>
  <VWindow v-model="dialogVisible" modal init-width="800px" :loading="loading" ref="VWind">
    <template #head>
      <div>{{ `站内消息记录详情` }}</div>
    </template>
    <el-form :model="form" ref="formDataRef" label-width="90" class="formData">
      <el-row>
        <el-col :span="12">
          <el-form-item label="用户类型:">
            <span>{{ form.sendUserType }}</span>
          </el-form-item></el-col
        >
        <el-col :span="12">
          <el-form-item label="发送用户ID:">
            <span>{{ form.sendUserId }}</span>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="发送人姓名:">
            <span>{{ form.sendUserName }}</span>
          </el-form-item></el-col
        >
        <el-col :span="12">
          <el-form-item label="发送人科室:">
            <span>{{ form.sendDeptName }}</span>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="模板编码:">
            <span>{{ form.innerMessageCode }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="模板参数:">
            <span>{{ form.messageTemplateParam }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="模板类型:">
            <span>{{ getEnumName(props.messageTypeOptions, form.messageType) }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="业务类型:">
            <span>{{ form.businessTypeName }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="应用类型:">
            <span> {{ getEnumName(props.applyTypeOptions, form.applyType) }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="消息标题:">
            <span>{{ form.messageTitle }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="跳转地址:">
            <span>{{ form.linkAddress }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="跳转参数:">
            <span>{{ form.linkAddressParam }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="阅读状态:">
            <span> {{ getEnumName(applyTypeOptions, form.applyType) }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="阅读完成时间:">
            <span>{{ form.readTime }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="接收者:">
            <span>{{ form.receiveUserName }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="接收人科室:">
            <span>{{ form.receiveDeptName }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="消息内容:">
          <div>{{ form.messageContent }}</div>
        </el-form-item>
      </el-row>
      <el-row>
        <el-form-item label="备注信息:">
          <div>{{ form.remark }}</div>
        </el-form-item>
      </el-row>
    </el-form>
  </VWindow>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, onMounted } from 'vue'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { getEnumName } from '../../utils/enum/enumApi.ts'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    docTempType: null,
    handleType: null,
    messageTypeOptions: null,
    applyTypeOptions: null,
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
    ...props.rowData,
  })

  // onMounted((): void => {
  //   //编辑赋值
  //   if (props.rowData) {
  //     deepAssignObj(form, props.rowData)
  //   }
  // })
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
