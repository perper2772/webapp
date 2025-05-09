<template>
  <vMain>
    <!-- <Main :pageNum="state.pageNum" :pageSize="state.pageSize" :total="state.total"> -->
    <template #default>
      <div style="padding: 2px">
        <v-title text="视图维护" icon="el#Tickets" />
        <div class="v-table-toolbar border-bottom">
          <el-input v-model="state.formInline.keyword" style="width: 200px" placeholder="关键字" @keyup.enter.prevent="onQuery">
          </el-input>
          <el-button type="primary" style="margin-left: 4px" @click="onQuery">查询</el-button>
          <el-button type="primary" style="margin-left: 4px" @click="onAdd">新增</el-button>
        </div>
      </div>
      <el-table :data="state.VIEW_Ary" row-key="VIEW_ID" border default-expand-all highlight-current-row>
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="appCode" label="应用编码" width="188"></el-table-column>
        <el-table-column prop="viewCode" label="编码" width="260" show-overflow-tooltip></el-table-column>
        <el-table-column prop="viewName" label="名称" width="250" show-overflow-tooltip>
          <template #default="scope">
            <span :style="{ color: scope.row['viewState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['viewName'] }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="viewDesc" label="说明" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" fixed="right" width="120">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
            <el-button @click="onDel(scope.row)" link type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 表单窗口 -->
      <VWindow v-if="state.VIEW_FormVisible" v-model="state.VIEW_FormVisible" title="视图配置" width="90vw" height="90vh">
        <div class="flex-column" style="width: 100%; height: 100%">
          <view-designer v-model="state.VIEW_Form" @save="onSave"></view-designer>
        </div>
      </VWindow>
    </template>
    <template #pageFooter>
      <el-pagination
        background
        @size-change="SizeChange"
        @current-change="CurChange"
        :current-page="state.pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="state.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="state.total"
      >
      </el-pagination>
    </template>
  </vMain>
</template>

<script setup>
  import { reactive, getCurrentInstance } from 'vue'
  import ViewDesigner from './components/view-designer.vue'
  import { tool } from '@e-hit/shared--utils'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const state = reactive({
    total: 0,
    pageNum: 1,
    pageSize: 15,
    formInline: {
      keyword: '',
    },
    VIEW_Ary: [],
    VIEW_FormVisible: false,
    VIEW_Form: {
      viewId: '',
      viewCode: '',
      viewName: '',
      viewLplan: '',
      viewState: 'Y',
      viewDesc: '',
      appViewUnits: [],
    },
  })

  const onQuery = function () {
    const url = APP_GLOBAL.API['BASIS']['app-view-page']
    const params = { keyword: state.formInline.keyword, pageNum: state.pageNum, pageSize: state.pageSize }
    _this.$http.requestJSON('post', url, params).then((response) => {
      if (response.data) {
        state.VIEW_Ary = response.data.records
        state.total = response.data.total
      }
    })
  }

  const SizeChange = function (val) {
    state.pageNum = 1
    state.pageSize = val
    onQuery()
  }
  const CurChange = function (page) {
    state.pageNum = page
    onQuery()
  }

  const onAdd = function (row) {
    state.VIEW_Form = {
      viewCode: '',
      viewName: '',
      viewLplan: '',
      viewState: 'Y',
      viewDesc: '',
      appViewUnits: [],
    }
    state.VIEW_Form['viewCode'] = tool.guid()
    state.VIEW_FormVisible = true
  }
  const onEdit = function (row) {
    state.VIEW_Form = { ...row }
    state.VIEW_FormVisible = true
  }

  const onSave = function (data) {
    const url = APP_GLOBAL.API['BASIS'][data.viewId ? 'app-view-update' : 'app-view-save']
    _this.$http.requestJSON('post', url, data).then((res) => {
      if (res.data) {
        tool.message(res.message, 'success')
        state.VIEW_FormVisible = false
        onQuery()
      } else {
        tool.message(res.message, 'error')
      }
    })
  }

  const onDel = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['app-view-delete']
        _this.$http.requestJSON('post', url, [row.viewId]).then((res) => {
          if (res.data) {
            tool.message(res.message, 'success')
            onQuery()
          } else {
            tool.message(res.message, 'error')
          }
        })
      })
      .catch((err) => {
        console.log('取消')
      })
  }

  const Initializer = function () {
    onQuery()
  }
  Initializer()
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }
</style>
