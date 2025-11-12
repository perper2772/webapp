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
            style="width: 120px"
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
            class="table"
            stripe
            border
            highlight-current-row
            v-loading="tableLoading"
            @row-click="rowClick"
          >
            <el-table-column label="通知类型" prop="type">
              <template v-slot="scope">
                {{ getValueByCode(notificationType, scope.row.type, 'name') }}
              </template>
            </el-table-column>
            <el-table-column label="内容" prop="content" show-overflow-tooltip />
            <el-table-column label="发送时间" prop="sendTime" />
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

  /**
   * 组件 props 类型标注
   */
  const props = defineProps<{
    modelValue: boolean
  }>()

  const emits = defineEmits(['update:modelValue'])

  //查询表单实例
  const formDataRef = ref<FormInstance>()

  //表格加载状态
  const tableLoading = ref<boolean>(false)

  //表格数据
  const tableData = ref<any[]>([])

  //通知类型选项
  const notificationType = ref<any[]>([])

  //当前选中行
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

  //弹窗显示控制
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  /**
   * 获取通知消息列表数据
   */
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

  /**
   * 查询
   */
  const onQuery = (): void => {
    pageNum.value = 1
    getData()
  }

  /**
   * 重置查询表单
   */
  const onRest = (): void => {
    formDataRef.value?.resetFields()
    onQuery()
  }

  /**
   * 表格行点击事件，设置当前选中行
   * @param row 当前行数据
   */
  const rowClick = (row: any) => {
    currentRow.value = row
  }

  /**
   * 获取通知类型选项
   */
  const getNotificationType = () => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.SYSTEM_NOTIIC_TYPE }).then((res: any) => {
      let data = res.data
      notificationType.value = data
    })
  }

  /** 页面初始化 */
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
    .formData {
      .el-form-item {
        width: initial !important;
      }
    }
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
          :deep(.el-select) {
            width: 100px;
          }
        }
      }
    }
    .detail-info {
      flex: 1;
      width: 0;
    }
  }
</style>
