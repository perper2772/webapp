<template>
  <VWindow v-model="dialogVisible" modal init-width="1200px" init-height="630px" title="业务消息列表">
    <div class="business-content">
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item label="消息类型" prop="messageType">
          <el-select
            v-model="formData.messageType"
            filterable
            clearable
            placeholder="请选择模板类型"
            @change="onQuery"
            style="width: 120px"
          >
            <el-option v-for="item in messageTypeOptions" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="发送开始日期" prop="startTime">
          <el-date-picker
            v-model="formData.startTime"
            type="datetime"
            placeholder="发送开始日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            @change="onQuery"
            style="width: 170px"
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
            style="width: 170px"
          />
        </el-form-item>
        <el-form-item label="状态" prop="readStatus">
          <el-select
            v-model="formData.readStatus"
            filterable
            clearable
            placeholder="请选择状态"
            @change="onQuery"
            style="width: 100px"
          >
            <el-option v-for="item in ReadState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
          <el-button type="primary" :disabled="multipleSelection.length ? false : true" @click="oneClick">一键阅读</el-button>
        </el-form-item>
      </el-form>
      <div class="content-box">
        <div class="table-box">
          <el-table
            class="table"
            :data="tableData"
            stripe
            border
            highlight-current-row
            v-loading="tableLoading"
            @row-click="rowClick"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="25" />
            <el-table-column label="状态" prop="readStatus" width="70">
              <template v-slot="scope">
                <el-tag :type="scope.row.readStatus == 1 ? 'success' : 'info'">{{
                  getEnumName(ReadState, scope.row.readStatus)
                }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="消息标题" prop="messageTitle" show-overflow-tooltip />
            <el-table-column label="消息类型" prop="messageType" width="65">
              <template v-slot="scope">
                {{ getValueByCode(messageTypeOptions, scope.row.messageType, 'name') }}
              </template>
            </el-table-column>
            <el-table-column label="内容" prop="messageContent" show-overflow-tooltip />
            <el-table-column label="发送时间" prop="createTime" width="130" />
          </el-table>
          <el-pagination
            class="pageFooter"
            v-model:current-page="pageNum"
            v-model:page-size="pageSize"
            :page-sizes="pageSizes"
            background
            :layout="layout"
            :total="total"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
        <div class="detail-info">
          <DetailInfo :detailData="currentRow" />
        </div>
      </div>
    </div>
  </VWindow>
</template>
<script setup lang="ts">
  import { reactive, computed, toRaw, ref, onMounted } from 'vue'

  import type { FormInstance } from 'element-plus'
  import { findInnerMessageRecordPage, updateBatchReadStatus, dictQueryDictionaryList } from '../../../api/inManage'
  import { ReadState, getEnumName, GlobalDictCode, getValueByCode } from '../../../utils/enum/enumApi'
  import { useWebSocketStore } from '../../../stores/webSocketStore'
  import { ElMessage } from 'element-plus'
  import { GET_LOGON } from '@e-hit/shared--utils'
  import { usePagin } from '@e-hit/shared--hooks'
  import DetailInfo from './DetailInfo.vue'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
  })
  const emits = defineEmits(['update:modelValue'])

  const formDataRef = ref<FormInstance>() //查询表单实例

  const multipleSelection = ref<any[]>([])

  const tableLoading = ref<boolean>(false)

  const tableData = ref<any[]>([])

  const messageTypeOptions = ref<any[]>([])

  const currentRow = ref<any>({})

  const formData: any = reactive({
    type: '',
    status: 1,
    sendStartTime: '',
    sendEndTime: '',
    pushStatus: 1,
  })

  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)

  //计算属性
  const dialogVisible = computed({
    get: (): void => props.modelValue,
    set: (val): void => {
      emits('update:modelValue', val)
    },
  })

  function getData() {
    tableLoading.value = true
    findInnerMessageRecordPage({
      ...formData,
      receiveUserId: GET_LOGON()['EMP.ID'],
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
      .then((res: any) => {
        let data = res.data
        if (data) {
          tableData.value = data.records
          total.value = data.total
        }
      })
      .finally(() => {
        tableLoading.value = false
      })
  }

  const rowClick = (row: any) => {
    currentRow.value = row
  }

  //勾选
  const handleSelectionChange = (selection: any): void => {
    // 使用 toRaw 获取原始对象数据
    const rawSelection = selection.map((item: any) => {
      return toRaw(item)
    })
    multipleSelection.value = rawSelection
  }

  // 一键阅读
  const oneClick = () => {
    const ids = multipleSelection.value.map((item) => item.id)
    updateBatchReadStatus({
      ids: ids,
    }).then((res: any): void => {
      let data = res.data
      if (data) {
        useWebSocketStore().updateMessageNum()
        ElMessage({ message: `操作成功`, type: 'success' })
        onQuery()
      }
    })
  }

  // 消息类型
  const getMessageTypeOptions = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.MESSAGE_TEMPLATE_TYPE }).then((res: any) => {
      let data = res.data
      messageTypeOptions.value = data
    })
  }
  const onQuery = () => {
    pageNum.value = 1
    getData()
  }

  const onRest = () => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
    getMessageTypeOptions()
  })
</script>

<style lang="scss" scoped>
  .business-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .content-box {
      flex: 1;
      height: 0;
      display: flex;
      gap: 10px;
      .table-box {
        display: flex;
        flex-direction: column;
        width: 500px;
        .table {
          flex: 1;
        }
        .pageFooter {
          margin-top: 10px;
        }
      }
    }
    .detail-info {
      flex: 1;
      width: 0;
    }
  }
</style>
