<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div class="flex-column" style="width: 30%; height: 100%">
      <vMain>
        <template #header>
          <el-form :inline="true" :model="state.formInline" @submit.prevent>
            <el-form-item :label="DO + '名称'">
              <el-select v-model="state.formInline.deptId" clearable filterable @change="queryUser" placeholder="请选择科室">
                <el-option v-for="item in state.Dept_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="用户名称">
              <el-input
                placeholder="根据名称模糊匹配"
                v-model="state.formInline.keyword"
                @keyup.enter.prevent="queryUser"
                style="width: 120px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="角色">
              <el-select v-model="state.formInline.roleId" clearable filterable placeholder="请选择角色" @change="queryUser">
                <el-option v-for="item in state.Role_Ary" :key="item.roleId" :label="item.roleName" :value="item.roleId">
                </el-option>
              </el-select>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="queryUser">查询</el-button>
              <el-button @click="reset">重置</el-button>
              <ImportButton name="导入" class="mgl10" url="/system/sysUserAccess/importUserAccess" />
              <ExportButton
                class="mgl10"
                method="post"
                :params="{...state.formInline.roleId, pageSize: state.U_Total, pageNum: state.UCurPage, }"
                :total="state.U_Ary?.length"
                url="/system/sysUserAccess/export"
              />
            </el-form-item>
          </el-form>
        </template>
        <template v-slot="{ tableHeight }">
          <el-table
            :data="state.U_Ary"
            border
            :height="tableHeight - 4"
            @selection-change="C_SelectionChange"
            highlight-current-row
            @row-click="rowClick"
          >
            <el-table-column type="index" width="45"></el-table-column>
            <el-table-column prop="userLoginName" label="用户帐号"></el-table-column>
            <el-table-column prop="userDisplayName" label="用户名称"></el-table-column>
          </el-table>
        </template>
        <template #pageFooter>
          <el-pagination
            background
            @size-change="UserSizeChange"
            @current-change="UserCurChange"
            :current-page="state.UCurPage"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="state.UPageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="state.U_Total"
          >
          </el-pagination>
        </template>
      </vMain>
    </div>
    <div style="width: 70%; height: 100%; padding: 2px;background: var(--bg-color);">
      <v-tabs :data="[{ name: '访问设置' }]" :active-name="'访问设置'" width="100%" height="100%" @tabClick="tabclick" ref="tabs">
        <user_access :User="state.curuser"></user_access>
      </v-tabs>
    </div>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, onMounted } from 'vue'
  import user_access from './components/user-access.vue'
  import { func } from '@e-hit/shared--utils'
  import ImportButton from './components/importButton.vue'
  import ExportButton from './components/exportButton.vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const DO = APP_GLOBAL.CONFIG.PRODUCTORG && APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? '机构' : '科室'
  const state = reactive({
    loading: false,
    wloading: false,
    formInline: {
      orgId: '',
      keyword: '',
      deptId: '',
    },
    C_Selection: [],
    curuser: {},
    U_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    U_Total: 0,
    UPageSize: 20,
    UCurPage: 1,
    ActiveName: 'user_access',
    Sex_Ary: [
      {
        CODE: '1',
        NAME: '男',
      },
      {
        CODE: '2',
        NAME: '女',
      },
      {
        CODE: '0',
        NAME: '未知',
      },
    ],
    Dept_Ary: [],
    Role_Ary: [],
  })

  //重置
  const reset = () => {
    state.formInline.keyword = ''
    onQuery()
  }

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
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASE']['user-config-query']
    const params = {
      deptId: state.formInline.deptId,
      roleId: state.formInline.roleId,
      keyword: state.formInline.keyword,
      // loginName: state.formInline.keyword,
      // displayName: state.formInline.keyword,
      // phoneNumber: state.formInline.keyword,
      pageNum: state.UCurPage,
      pageSize: state.UPageSize,
    }

    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.U_Ary = response.data.records
        state.U_Total = response.data.total
        state.UCurPage = response.data.pageNum
        state.viewQueryLoading = false
      })
      .finally(() => {
        state.viewQueryLoading = false
      })
  }
  const tabclick = function (idx, tab) {
    state.ActiveName = tab.name
  }
  const initDep = function (orgId) {
    const url = APP_GLOBAL.API['BASE']['department-listByCondition']
    const keyword = ''
    const params = {
      // code: keyword,
      // name: keyword,
      orgId: state.formInline.orgId,
      // pageNum: 0,
      // pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.DepAry = response.data
        state.Dept_Ary = response.data
      })
      .finally(() => {})
  }
  const initrole = function (orgId) {
    const url = APP_GLOBAL.API['BASE']['role-query']
    const params = {
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.Role_Ary = response.data?.records || []
      })
      .finally(() => {})
  }
  const UserSizeChange = function (val) {
    state.UPageSize = val
    queryUser()
  }
  const UserCurChange = function (page) {
    state.UCurPage = page
    queryUser()
  }
  queryUser()

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    state.formInline.orgId = state.LOGON['ORG.ID']
    initDep(state.formInline.orgId)
    initrole()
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
