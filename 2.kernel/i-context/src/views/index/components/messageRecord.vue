<template>
  <div class="message-record">
    <el-badge :value="messageNum" class="badge" @click="openModalFun">
      <el-icon size="20" :color="messageNum > 0 ? '#67c23a' : '#c0c4cc'"><BellFilled /></el-icon>
    </el-badge>
    <!-- 消息记录弹窗 -->
    <VWindow v-model="state.dialogVisible" modal init-width="70%" init-height="70%">
      <template #head>
        <div>消息记录</div>
      </template>
      <div class="message-content">
        <el-form :model="state.queryForm" inline @submit.prevent ref="queryFormRef" class="query-form">
          <el-form-item label="通知类型" prop="messageType">
            <el-select v-model="state.queryForm.messageType">
              <el-option :label="item.label" :value="item.value" v-for="item in NotifyType" :key="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="关键字" prop="keyword">
            <el-input v-model="state.queryForm.keyword" placeholder="患者姓名/内容" />
          </el-form-item>
          <el-form-item label="状态" prop="messageStatus">
            <el-radio-group v-model="state.queryForm.messageStatus">
              <el-radio :value="item.value" v-for="item in MessageStatus" :key="item.value">{{ item.label }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
          </el-form-item>
        </el-form>
        <el-table :data="state.tableData" border v-loading="state.tableLoading" class="table">
          <el-table-column type="index" width="50" label="序号" show-overflow-tooltip />
          <el-table-column label="时间" prop="messageSendTime" width="150" show-overflow-tooltip />
          <el-table-column label="通知类型" prop="messageTitle" width="150" show-overflow-tooltip />
          <el-table-column label="内容" prop="messageContentMap.content" show-overflow-tooltip />
          <el-table-column label="状态" prop="messageStatus" width="100">
            <template #default="{ row }">
              <el-tag :type="row.messageStatus == MessageStatus.UNREAD.value ? 'danger' : 'success'">
                {{ getEnumKey(MessageStatus, row.messageStatus, true) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column fixed="right" label="操作" align="center" width="80">
            <template #default="{ row }">
              <el-button type="primary" @click="readFun(row)" :loading="state.loading" :link="link">知晓</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="pagination"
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
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
  import { MessageStatus, NotifyType, getEnumKey } from '../../../enum/enumApi'

  import { usePagin } from '@e-hci/shared--hooks'
  const { proxy } = getCurrentInstance()
  const queryFormRef = ref()

  let state = reactive({
    dialogVisible: false,
    tableLoading: false,
    tableData: [],
    queryForm: formDefaultData(),
  })

  //消息数量
  const messageNum = ref(0)

  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange } = usePagin(getData)

  function getData() {
    state.tableLoading = true
    const url = APP_GLOBAL.API['BASE']['message-record-query-list']
    proxy.$http
      .requestJSON('post', url, {
        ...state.queryForm,
        pageNum: pageNum.value,
        pageSize: pageSize.value,
      })
      .then((res) => {
        let data = res.data
        if (data) {
          state.tableData = data.records
          total.value = data.total
        }
      })
      .finally(() => {
        state.tableLoading = false
      })
  }

  function openModalFun() {
    state.dialogVisible = true
    state.queryForm = formDefaultData()
    onQuery()
  }

  function onQuery() {
    pageNum.value = 1
    getData()
  }

  function reset() {
    queryFormRef.value.resetFields()
    onQuery()
  }

  // 点击已读操作
  function readFun(row) {
    //
  }

  //已读完成回调
  function readComplete(content) {
    //是否页面跳转  关闭弹窗
    if (content?.isTurn == 1) {
      state.dialogVisible = false
      return
    }
    onQuery()
  }

  function formDefaultData() {
    return {
      keyword: '',
      messageType: '',
      messageStatus: MessageStatus.UNREAD.value,
    }
  }

  onMounted(() => {
    //跟新消息数量
    proxy.$EventBus.on('updataMessageNum', () => {
      const url = APP_GLOBAL.API['BASE']['message-record-query-list']
      proxy.$http
        .requestJSON('post', url, {
          pageNum: 1,
          pageSize: 10,
          messageStatus: MessageStatus.UNREAD.value, //只查未读数量
        })
        .then((res) => {
          let data = res.data
          if (data) {
            messageNum.value = data.total
          }
        })
    })

    //初始化调用
    proxy.$EventBus.emit('updataMessageNum')
  })

  //组件销毁移除
  onUnmounted(() => {
    proxy.$EventBus.off('updataMessageNum')
  })
</script>

<style lang="scss" scoped>
  .message-content {
    display: flex;
    flex-direction: column;
    height: 100%;
    .query-form {
      .el-form-item {
        width: initial;
      }
    }
    .table {
      flex: 1;
      height: 0;
    }
    .pagination {
      margin-top: 10px;
      justify-content: end;
    }
  }
  .message-record {
    margin-right: 15px;
    .badge {
      cursor: pointer;
    }
  }
</style>
