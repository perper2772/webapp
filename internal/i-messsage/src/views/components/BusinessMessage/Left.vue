<!--
 * @Author: fangxia
 * @Description: 左侧业务消息列表
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item label="消息类型" prop="businessType">
          <el-select v-model="formData.businessType" filterable clearable placeholder="请选择模板类型" @change="onQuery">
            <el-option v-for="item in businessTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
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
            <el-option v-for="item in ReadState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- <el-form-item label="本人" prop="isSelf" class="is-self">
          <el-checkbox v-model="formData.isSelf" :true-label="1" :false-label="0" @change="onQuery" />
        </el-form-item> -->
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
          <el-button type="primary" @click="oneClick">一键阅读</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading" @row-click="rowClick">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="状态" prop="status">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{ getEnumName(ReadState, scope.row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="消息类型" prop="businessType" show-overflow-tooltip>
          <template v-slot="scope">
            {{ getEnumName(businessTypeOptions, scope.row.businessType) }}
          </template>
        </el-table-column>
        <el-table-column label="内容" prop="messageTemplateContent" show-overflow-tooltip />
        <el-table-column label="发送时间" prop="createTime" width="150" />
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        class="pageFooter"
        small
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
  import { reactive, ref, onMounted } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import { func } from '@e-hit/shared--utils'
  import { findSystemNotificationPage, removeSystemNotificationById } from '../../../api/inManage'
  import { businessTypeOptions, EffectiveState, ReadState, getEnumName } from '../../../utils/enum/enumApi.ts'
  import { NotificationQueue, UseNotificationStore, WebSocketClient } from '@e-hit/internal--i-messsage'
  const emits = defineEmits(['select'])
  const formDataRef = ref<FormInstance>() //查询表单实例
  const formData: any = reactive({
    status: 0,
    deptId: func.GET_LOGON()['DEP.ID'],
    startTime: '',
    endTime: '',
  })
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    busModal: false,
    rowData: null,
    formData: {
      title: '',
      type: '',
      businessType: '',
      pushStatus: null,
      status: null,
    },
  })
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  function getData(): void {
    state.tableLoading = true
    findSystemNotificationPage({
      ...state.formData,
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
  onMounted((): void => {
    //初始化请求
    onQuery()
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
