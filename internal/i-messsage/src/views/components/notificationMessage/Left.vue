<!--
 * @Author: fangxia
 * @Description: 左侧消息列表
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item label="通知类型" prop="type">
          <el-select v-model="formData.type" filterable clearable placeholder="请选择通知类型" @change="onQuery">
            <el-option v-for="item in notificationType" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="发送开始日期" prop="sendStartTime">
          <el-date-picker
            v-model="formData.sendStartTime"
            type="datetime"
            placeholder="发送开始日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable="false"
            @change="onQuery"
          />
        </el-form-item>
        <el-form-item label="发送结束日期" prop="sendEndTime">
          <el-date-picker
            v-model="formData.sendEndTime"
            type="datetime"
            placeholder="发送结束日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable="false"
            @change="onQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading" @row-click="rowClick">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="通知类型" prop="type">
          <template v-slot="scope">
            {{ getValueByCode(notificationType, scope.row.type, 'name') }}
          </template>
        </el-table-column>
        <el-table-column label="内容" prop="content" show-overflow-tooltip />
        <el-table-column label="发送时间" prop="sendTime" width="150" />
      </el-table>
    </template>
    <template #pageFooter>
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
    </template>
  </v-main>
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted, Ref } from 'vue'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import { func } from '@e-hit/shared--utils'
  import { findSystemNotificationPage, dictQueryDictionaryList } from '../../../api/inManage'
  import { getEnumName, GlobalDictCode, getValueByCode } from '../../../utils/enum/enumApi.ts'
  const emits = defineEmits(['select'])
  const formDataRef = ref<FormInstance>() //查询表单实例
  const formData: any = reactive({
    type: '',
    status: 1,
    deptId: func.GET_LOGON()['DEP.ID'],
    sendStartTime: '',
    sendEndTime: '',
    pushStatus: 1,
  })
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    busModal: false,
    rowData: null,
  })
  const notificationType: Ref<any[]> = ref([])
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  function getData(): void {
    state.tableLoading = true
    findSystemNotificationPage({
      ...formData,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
      .then((res: any): void => {
        let data = res.data
        if (data) {
          state.tableData = data.records
          total.value = data.total
        }
      })
      .finally((): void => {
        state.tableLoading = false
      })
  }
  const onQuery = (): void => {
    pageNum.value = 1
    getData()
  }
  const onRest = (): void => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  // 打开右侧消息详情
  const rowClick = (row: any) => {
    emits('select', row)
  }

  // 一键阅读
  const oneClick = () => {}
  const getNotificationType = (): void => {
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

<style scoped lang="scss">
  .formData {
    .el-form-item {
      width: initial;
    }
    .is-self {
      min-width: 45px !important;
    }
    .query-btn {
      min-width: 100px !important;
    }
  }
  .el-form--inline .el-form-item {
    margin-right: 5px;
  }
</style>
