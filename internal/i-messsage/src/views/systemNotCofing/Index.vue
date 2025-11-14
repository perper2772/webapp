<!--
 * @Author: fangxia
 * @Description: 系统通知配置
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="state.formData" ref="formDataRef" inline class="formData">
        <el-form-item label="通知标题" prop="title">
          <el-input v-model="state.formData.title" placeholder="请输入通知标题" />
        </el-form-item>
        <el-form-item label="通知类型" prop="type">
          <el-select v-model="state.formData.type" filterable clearable placeholder="请选择通知类型" @change="onQuery">
            <el-option v-for="item in notificationType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="state.formData.status" filterable clearable placeholder="请选择状态" @change="onQuery">
            <el-option v-for="item in EffectiveState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="推送状态" prop="pushStatus">
          <el-select v-model="state.formData.pushStatus" filterable clearable placeholder="请选择推送状态" @change="onQuery">
            <el-option v-for="item in PushStatus" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
          <el-button type="primary" @click="openModal(null)">新增</el-button>
          <el-button type="primary" @click="business()">业务消息列表</el-button>
          <el-button type="primary" @click="notice()">通知消息列表</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="通知标题" prop="title" />
        <el-table-column label="通知类型" prop="type">
          <template v-slot="scope">
            {{ getEnumName(notificationType, scope.row.type) }}
          </template>
        </el-table-column>
        <el-table-column label="通知内容" prop="content" />
        <el-table-column label="状态" prop="status">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{
              getEnumName(EffectiveState, scope.row.status)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建人" prop="createByName" />
        <el-table-column label="创建时间" prop="createTime" />
        <el-table-column label="推送状态" prop="pushStatus">
          <template v-slot="scope">
            <el-tag :type="scope.row.pushStatus == 1 ? 'success' : 'info'">{{
              getEnumName(PushStatus, scope.row.pushStatus)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button type="primary" link @click="openModal(row)">编辑</el-button>
            <el-button type="danger" link @click="onDelete(row)">删除</el-button>
            <el-button v-if="row.pushStatus == 0" type="primary" link @click="onPush(row)">推送</el-button>
          </template>
        </el-table-column>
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
  <!-- 新增、修改 -->
  <FormModal
    v-model="state.formModal"
    @getPage="onQuery"
    v-if="state.formModal"
    :rowData="state.rowData"
    :notificationType="notificationType"
  />

  <BusinessMessage v-model="state.busModal" v-if="state.busModal" />
  <NotificationMessage v-model="state.noticeModal" v-if="state.noticeModal" />
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted, Ref } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import { func } from '@e-hit/shared--utils'
  import FormModal from './FormModal.vue'
  import BusinessMessage from '../components/businessMessage/Index.vue'
  import NotificationMessage from '../components/notificationMessage/Index.vue'
  import {
    findSystemNotificationPage,
    removeSystemNotificationById,
    pushSystemNotification,
    dictQueryDictionaryList,
  } from '../../api/inManage'
  import { EffectiveState, PushStatus, getEnumName, GlobalDictCode, recursiveAddNewKey } from '../../utils/enum/enumApi.ts'
  import { NotificationQueue, UseNotificationStore, WebSocketClient } from '@e-hit/internal--i-messsage'
  const formDataRef = ref<FormInstance>() //查询表单实例
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    busModal: false,
    noticeModal: false,
    rowData: null,
    formData: {
      title: '',
      type: '',
      businessType: '',
      pushStatus: null,
      status: null,
    },
  })
  const notificationType: Ref<any[]> = ref([])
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

  //新增、修改弹窗
  const openModal = (row: any): void => {
    state.rowData = row
    state.formModal = true
  }

  //删除
  const onDelete = (row: any): void => {
    ElMessageBox.confirm(`确定删除？`, '提示', {
      type: 'warning',
    }).then((): void => {
      removeSystemNotificationById({
        id: row.id,
      }).then((res: any): void => {
        let data = res.data
        if (data) {
          ElMessage({ message: `删除成功`, type: 'success' })
          onRest()
        }
      })
    })
  }

  // 推送
  const onPush = (row: any): void => {
    ElMessageBox.confirm(`确定推送？`, '提示', {
      type: 'warning',
    }).then((): void => {
      pushSystemNotification({
        id: row.id,
      }).then((res: any): void => {
        let data = res.data
        if (data) {
          ElMessage({ message: `推送成功`, type: 'success' })
          onRest()
        }
      })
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
  const business = (): void => {
    state.busModal = true
  }

  const notice = (): void => {
    state.noticeModal = true
  }
  // 链接类型
  const getNotificationType = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.SYSTEM_NOTIIC_TYPE }).then((res: any) => {
      let data = res.data
      for (let item of data) {
        recursiveAddNewKey(item, ['label', 'value'], ['name', 'code'])
      }
      notificationType.value = data
    })
  }
  onMounted((): void => {
    //初始化请求
    onQuery()
    getNotificationType()
  })
</script>

<style scoped lang="scss"></style>
