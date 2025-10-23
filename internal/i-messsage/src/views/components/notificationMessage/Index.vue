<template>
  <VWindow v-model="dialogVisible" modal init-width="1200px" init-height="630px" title="通知消息列表">
    <div class="business-content">
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item label="通知类型" prop="type">
          <el-select
            v-model="formData.type"
            filterable
            clearable
            placeholder="请选择通知类型"
            @change="onQuery"
            style="width: 130px"
          >
            <el-option v-for="item in notificationType" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="发送开始日期" prop="sendStartTime">
          <el-date-picker
            v-model="formData.sendStartTime"
            type="datetime"
            placeholder="发送开始日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            @change="onQuery"
            style="width: 170px"
          />
        </el-form-item>
        <el-form-item label="发送结束日期" prop="sendEndTime">
          <el-date-picker
            v-model="formData.sendEndTime"
            type="datetime"
            placeholder="发送结束日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            @change="onQuery"
            style="width: 170px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
        </el-form-item>
      </el-form>
      <div class="content-box">
        <div class="table-box">
          <el-table
            :data="tableData"
            class="tabel"
            stripe
            border
            highlight-current-row
            v-loading="tableLoading"
            @row-click="rowClick"
          >
            <el-table-column label="序号" type="index" align="center" width="55" />
            <el-table-column label="通知类型" prop="type">
              <template v-slot="scope">
                {{ getValueByCode(notificationType, scope.row.type, 'name') }}
              </template>
            </el-table-column>
            <el-table-column label="内容" prop="content" show-overflow-tooltip />
            <el-table-column label="发送时间" prop="sendTime" width="150" />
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
  import { reactive, computed, Ref, ref, onMounted } from 'vue'

  import type { FormInstance } from 'element-plus'
  import { findSystemNotificationPage, dictQueryDictionaryList } from '../../../api/inManage'
  import { GlobalDictCode, getValueByCode } from '../../../utils/enum/enumApi'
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

  const tableLoading = ref<boolean>(false)

  const tableData = ref<any[]>([])

  const notificationType = ref<any[]>([])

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
    findSystemNotificationPage({
      ...formData,
      deptId: GET_LOGON()['DEP.ID'],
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

  const onQuery = () => {
    pageNum.value = 1
    getData()
  }

  const rowClick = (row: any) => {
    currentRow.value = row
  }

  const onRest = () => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  const getNotificationType = () => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.SYSTEM_NOTIIC_TYPE }).then((res: any) => {
      let data = res.data
      notificationType.value = data
    })
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
    getNotificationType()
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
        .tabel {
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
