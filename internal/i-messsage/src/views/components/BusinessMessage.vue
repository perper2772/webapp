<template>
  <VWindow v-model="dialogVisible" modal init-width="1200px" init-height="630px" :loading="loading" ref="VWind">
    <template #head>
      <div>{{ title }}</div>
    </template>
    <v-main>
      <template #header>
        <el-form :model="formData" ref="formDataRef" inline class="formData">
          <el-form-item label="消息类型" prop="messageType">
            <el-select v-model="formData.messageType" filterable clearable placeholder="请选择模板类型" @change="onQuery">
              <el-option v-for="item in messageTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="发送开始日期" prop="startTime">
            <el-date-picker
              v-model="formData.startTime"
              type="datetime"
              placeholder="发送开始日期"
              value-format="YYYY-MM-DD HH:mm:ss"
              clearable="false"
              @change="onQuery"
            />
          </el-form-item>
          <el-form-item label="发送结束日期" prop="endTime">
            <el-date-picker
              v-model="formData.endTime"
              type="datetime"
              placeholder="发送结束日期"
              value-format="YYYY-MM-DD HH:mm:ss"
              clearable="false"
              @change="onQuery"
            />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="formData.status" filterable clearable placeholder="请选择状态" @change="onQuery">
              <el-option v-for="item in ProcessState" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="本人" prop="isSelf">
            <el-checkbox v-model="formData.isSelf" :true-label="1" :false-label="0" @change="onQuery" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onQuery">查询</el-button>
          </el-form-item>
        </el-form>
      </template>
      <template #default> </template>
    </v-main>
  </VWindow>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, onMounted } from 'vue'
  import { func } from '@e-hit/shared--utils'
  import { messageTypeOptions, ProcessState, getEnumName } from '../../utils/enum/enumApi.ts'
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
  const title: any = ref('业务消息列表')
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
  const formData: any = reactive({
    status: 0,
    isSelf: 1,
    deptId: func.GET_LOGON()['DEP.ID'],
    startTime: '',
    endTime: '',
  })
  const onQuery = (): void => {}
  onMounted((): void => {})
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
