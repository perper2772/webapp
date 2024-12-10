<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div class="flex-column" style="width: 30%; height: 100%">
      <div style="padding: 2px">
        <div class="v-table-toolbar border-bottom">
          <el-input
            v-model="state.formInline.keyword"
            style="width: 200px"
            size="small"
            placeholder="关键字"
            @keyup.enter="queryUser()"
          ></el-input>
          <el-button type="primary" size="small" style="margin-left: 4px" @click="queryUser">查询</el-button>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 36px)">
        <el-table :data="state.U_Ary" border :height="'100%'" @row-click="rowClick" highlight-current-row size="small">
          <el-table-column type="index" width="45" />
          <el-table-column prop="USER_CODE" label="帐号" width="100"></el-table-column>
          <el-table-column prop="USER_NAME" label="名称"></el-table-column>
        </el-table>
        <el-pagination
          small
          background
          @current-change="UserCurChange"
          :current-page="state.CurPage"
          :page-size="state.PageSize"
          layout="total, prev, pager, next"
          :total="state.U_Total"
        >
        </el-pagination>
      </div>
    </div>
    <div style="width: 70%; height: 100%; padding: 2px">
      <v-tabs
        :active-name="state.ActiveName"
        :active-color="theme.color"
        width="100%"
        height="100%"
        font-size="12px"
        @tabClick="tabclick"
        ref="tabs"
      >
        <v-tabs-pane label="访问设置" name="user_access" banner="normal">
          <user-access :User="state.curuser"></user-access>
        </v-tabs-pane>
      </v-tabs>
    </div>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  import { VTabs, VTabsPane } from '@e-hit/shared--modules'
  import { http, tool } from '@e-hit/shared--utils'
  import UserAccess from './components/user-access.vue'
  import { useTheme } from '@e-hit/shared--hooks'
  const { theme } = useTheme()

  const state = reactive({
    loading: false,
    wloading: false,
    formInline: {
      keyword: ''
    },
    C_Selection: [],
    curuser: {},
    U_Ary: [],
    U_Total: 0,
    start: 0,
    PageSize: 20,
    CurPage: 1,
    ActiveName: 'user_access',
    Sex_Ary: [
      { CODE: '1', NAME: '男' },
      { CODE: '0', NAME: '女' },
      { CODE: '2', NAME: '未知' }
    ]
  })

  const formatter_sex = function (row, column) {
    if (state.Sex_Ary && row.USER_SEX) {
      return state.Sex_Ary.filter((data) => data.CODE == row.USER_SEX)[0].NAME
    }
    return ''
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {
    state.curuser = row
  }
  const queryUser = function () {
    const url = APP_GLOBAL.API['BASE']['user-query']
    const params = { keyword: state.formInline.keyword, start: state.start, limit: state.PageSize }
    return http
      .request('post', url, params)
      .then((response) => {
        state.U_Ary = response.root
        state.U_Total = response.total
        if (response.message) {
          tool.message(response.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const tabclick = function (tab) {
    state.ActiveName = tab.name
  }

  const UserSizeChange = function (val) {
    state.start = 0
    state.PageSize = val
    queryUser()
  }
  const UserCurChange = function (page) {
    state.CurPage = page
    state.start = (state.CurPage - 1) * state.PageSize
    queryUser()
  }
  const resize = function () {
    //设置表格和表单高度
    state.w_height = window.innerHeight - 134
  }
  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    nextTick(function () {
      resize()
      queryUser()
    })
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  :deep(.el-tabs--border-card > .el-tabs__content) {
    padding: 4px;
  }

  :deep(.el-tabs__header) {
    margin: 0px !important;
  }
</style>
