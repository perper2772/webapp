<template>
  <div class="content flex-column">
    <vMain>
      <template #header>
        <el-form :inline="true" :model="state.formInline" @submit.prevent>
          <el-form-item label="名称">
            <el-input placeholder="根据模糊匹配" v-model="state.formInline.keyword" @keyup.enter.prevent="onQuery()"> </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="state.viewQueryLoading" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="onAddUA">新增</el-button>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot="{ tableHeight }">
        <el-table :data="state.UA_Ary" border highlight-current-row>
          <el-table-column type="index" width="45"></el-table-column>
          <el-table-column prop="orgName" :label="GP"></el-table-column>
          <el-table-column prop="deptName" :label="DO == '科室' ? '科室/部门' : DO"></el-table-column>
          <el-table-column prop="roleName" label="角色/权限"></el-table-column>
          <el-table-column prop="empName" label="关联人员"></el-table-column>
          <el-table-column prop="posName" label="职位"></el-table-column>
          <el-table-column prop="accStatus" label="状态" :formatter="formatter_status"></el-table-column>
          <el-table-column prop="accLogonDefault" label="默认登录" :formatter="formatter_logon"></el-table-column>
          <el-table-column prop="accEffectTime" label="生效时间" :formatter="formatter_effect"></el-table-column>
          <el-table-column prop="accExpiryTime" label="失效时间" :formatter="formatter_expiry"></el-table-column>

          <el-table-column align="center" label="操作" fixed="right" width="100">
            <template #default="scope">
              <el-button @click="onEditUA(scope.row)" link type="primary">编辑 </el-button>
              <el-button :loading="state.viewRemoveLoading" @click="onDelUA(scope.row)" link type="danger">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <!-- <template #pageFooter>
				<el-pagination  background @size-change="SizeChange" @current-change="CurChange"
					:current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
					layout="total, sizes, prev, pager, next, jumper" :total="state.D_Total">
				</el-pagination>
			</template> -->
    </vMain>

    <VWindow v-if="state.UAFormVisible" v-model="state.UAFormVisible" title="访问设置" :width="760">
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form :model="state.UAform" ref="Data_Form" :rules="state.rules" label-width="100px" onsubmit="return false;">
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item :label="GP" prop="orgId">
                    <el-select
                      v-model="state.UAform.orgId"
                      clearable
                      filterable
                      @change="ChangeOrg"
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option v-for="item in state.OrgAry" :key="item.orgId" :label="item.orgName" :value="item.orgId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item :label="DO == '科室' ? '科室/部门' : DO" prop="deptId">
                    <el-select
                      v-model="state.UAform.deptId"
                      clearable
                      filterable
                      @change="ChangeDept"
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option v-for="item in state.DepAry" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="关联人员" clearable prop="empId">
                    <el-select v-model="state.UAform.empId" clearable filterable placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in state.WorkerAry" :key="item.empId" :label="item.empName" :value="item.empId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="角色/权限" prop="roleId">
                    <el-select v-model="state.UAform.roleId" clearable filterable placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in state.RoleAry" :key="item.roleId" :label="item.roleName" :value="item.roleId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="生效时间" prop="accEffectTime">
                    <el-date-picker
                      v-model="state.UAform.accEffectTime"
                      type="datetime"
                      format="YYYY 年 MM 月 DD 日 HH 时 mm 分 ss 秒"
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="选择生效时间"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="失效时间" prop="accExpiryTime">
                    <el-date-picker
                      v-model="state.UAform.accExpiryTime"
                      type="datetime"
                      format="YYYY 年 MM 月 DD 日 HH 时 mm 分 ss 秒"
                      value-format="YYYY-MM-DD HH:mm:ss"
                      placeholder="选择失效时间"
                      style="width: 100%"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="使用状态" prop="accStatus">
                    <el-select v-model="state.UAform.accStatus" clearable placeholder="使用状态">
                      <el-option v-for="item in state.StateAry" :key="item.code" :label="item.name" :value="item.code">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="职位" prop="posId">
                    <el-select v-model="state.UAform.posId" clearable filterable placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in state.PosAry" :key="item.posId" :label="item.posName" :value="item.posId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="默认登录" prop="accLogonDefault">
                    <el-radio-group v-model="state.UAform.accLogonDefault">
                      <el-radio :value="'1'">是</el-radio>
                      <el-radio :value="'0'">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.UAFormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="onSaveUA" style="width: 80px">保存</el-button>
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script lang="ts" setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    getCurrentInstance,
    computed,
    defineComponent,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
  } from 'vue'

  import { tool, func, dateformat } from '@e-hit/shared--utils'

  const props = defineProps({
    User: Object,
  })
  const { proxy } = getCurrentInstance()
  const _this = proxy

  const DO = APP_GLOBAL.CONFIG.PRODUCTORG && APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? '组织/机构' : '科室'
  const GP = APP_GLOBAL.CONFIG.PRODUCTORG && APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? '平台名称' : '组织/机构'
  const state = reactive({
    LOGON: null,
    wheight: '400px',
    wwidth: '400px',
    C_Selection: [],
    User: props.User,
    formInline: {
      keyword: '',
    },
    UA_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    D_Total: 0,
    PageSize: 100,
    CurPage: 1,
    UAFormVisible: false,
    UAform: {
      accId: '',
      userId: '',
      orgId: '',
      roleId: '',
      deptId: '',
      empId: '',
      posId: '',
      accStatus: '',
      accEffectTime: '',
      accExpiryTime: '',
      accLogonDefault: '',
    },
    rules: {
      orgId: [
        {
          required: true,
          message: '请选择医院',
          trigger: 'blur',
        },
      ],
      roleId: [
        {
          required: true,
          message: '请选择角色',
          trigger: 'blur',
        },
      ],
      empId: [
        {
          required: true,
          message: '请选择职工',
          trigger: 'blur',
        },
      ],
      accStatus: [
        {
          required: true,
          message: '请选择使用状态',
          trigger: 'blur',
        },
      ],
      deptId: [
        {
          required: true,
          message: '请选择部门',
          trigger: 'blur',
        },
      ],
      accEffectTime: [
        {
          required: true,
          message: '请选择生效时间',
          trigger: 'blur',
        },
      ],
    },
    OrgAry: [],
    RoleAry: [],
    PosAry: [],
    DepAry: [],
    WorkerAry: [],
    StateAry: [
      {
        code: '0',
        name: '待审',
      },
      {
        code: '1',
        name: '有效',
      },
      {
        code: '2',
        name: '无效',
      },
    ], //A/V/I
    logonAry: [
      {
        code: '0',
        name: '否',
      },
      {
        code: '1',
        name: '是',
      },
    ],
  })

  watch(
    () => props.User,
    (value, prevValue) => {
      state.User = value
      onQuery()
    }
  )
  const formatter_status = function (row, column) {
    row.accStatus = row.accStatus + ''
    if (state.StateAry && row.accStatus) {
      return state.StateAry.filter((data) => data.code == row.accStatus)[0].name
    }
    return ''
  }
  const formatter_logon = function (row, column) {
    row.accLogonDefault = row.accLogonDefault + ''
    if (state.logonAry && row.accLogonDefault) {
      return state.logonAry.filter((data) => data.code == row.accLogonDefault)[0].name
    }
    return ''
  }
  const formatter_effect = function (row, column) {
    if (row.accEffectTime) {
      return row.accEffectTime.slice(0, 10)
    }
    return ''
  }
  const formatter_expiry = function (row, column) {
    if (row.accExpiryTime) {
      return row.accExpiryTime.slice(0, 10)
    }
    return ''
  }
  //重置
  const reset = () => {
    state.formInline.keyword = ''
    onQuery()
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery(0, state.PageSize)
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery((page - 1) * state.PageSize, state.PageSize)
  }
  const message = function (msg, type) {
    _this.$message({
      showClose: true,
      message: msg || '消息',
      type: type || 'success',
      duration: type === 'error' ? 5000 : 3000,
    })
  }
  const notify = function (msg, type) {
    _this.$notify({
      title: '提示',
      message: msg || '消息',
      type: type || 'success',
    })
  }
  const ChangeOrg = function (val) {
    state.UAform.orgId = val
    state.UAform.deptId = ''
    state.WorkerAry = []
    state.UAform.empId = ''
    initDep(val)
  }
  const ChangeDept = function (val) {
    state.UAform.deptId = val
    state.WorkerAry = []
    state.UAform.empId = ''
    initWorker()
  }
  const initOrg = function () {
    const url = APP_GLOBAL.API['BASE']['organiz-query']
    const keyword = ''
    const params = {
      code: keyword,
      name: keyword,
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.OrgAry = response.data.records
      })
      .finally(() => {})
  }
  const initDep = function (ORG_ID) {
    const url = APP_GLOBAL.API['BASE']['department-listByCondition']
    console.log(`initDep->url`, url)
    const keyword = ''
    const params = {
      code: keyword,
      name: keyword,
      orgId: state.UAform.orgId,
      pageNum: 1,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.DepAry = response.data
      })
      .finally(() => {})
  }
  const initWorker = function () {
    const url = APP_GLOBAL.API['BASE']['access-worker-query']
    const keyword = ''
    const params = {
      keyword: keyword,
      orgId: state.UAform.orgId,
      deptId: state.UAform.deptId,
      pageNum: 0,
      pageSize: 1000,
    }

    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        console.log(`response->`, response)
        state.WorkerAry = response.data.records
      })
      .finally(() => {})
  }
  const initRoles = function () {
    const url = APP_GLOBAL.API['BASE']['access-role-query']
    const keyword = ''
    const params = {
      code: keyword,
      name: keyword,
      pageNum: 1,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.RoleAry = response.data.records
      })
      .finally(() => {})
  }

  const initPosition = function () {
    const url = APP_GLOBAL.API['BASE']['position-query']
    const keyword = ''
    const params = {
      keyword: keyword,
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.PosAry = response.data.records
      })
      .finally(() => {})
  }

  const onQuery = function () {
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASE']['user-access-query']
    const params = {
      userId: state.User.userId,
      keyword: state.formInline.keyword,
      pageNum: state.CurPage,
      pageSize: state.PageSize,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.UA_Ary = response.data.records
        state.D_Total = response.data.totalCount
        state.CurPage = response.data.pageNum
        state.viewQueryLoading = false
      })
      .finally(() => {
        state.viewQueryLoading = false
      })
  }
  const onAddUA = function () {
    if (!state.User.userId) {
      message('请选择用户', 'error')
      return
    }
    state.UAFormVisible = true
    for (var k in state.UAform) {
      state.UAform[k] = ''
    }
    state.UAform.accLogonDefault = '1'
    state.UAform.accStatus = '1'
    state.WorkerAry = []
    state.UAform.empId = ''
    state.UAform.accEffectTime = dateformat(new Date(), 'YYYY-MM-DD HH:mm:ss')
    if (state.OrgAry.length > 0) {
      state.UAform.orgId = state.OrgAry[0].orgId
    }
    initDep(state.UAform.orgId)
  }
  const UAClick = function () {}
  const onSaveUA = function () {
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        if (state.UAform.accId != '') {
          onUpdateUAFunc()
        } else {
          onSaveUAFunc()
        }
      }
    })
  }
  const onUpdateUAFunc = function () {
    state.viewUpdateLoading = true
    const url = APP_GLOBAL.API['BASE']['user-access-update']
    state.UAform.userId = state.User.userId
    _this.$http
      .requestJSON('post', url, state.UAform)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.UAFormVisible = false
          onQuery(0, state.PageSize)
        } else {
          message(res.message, 'error')
        }
        state.viewUpdateLoading = false
      })
      .finally(() => {
        state.viewUpdateLoading = false
      })
  }
  const onSaveUAFunc = function () {
    state.viewSaveLoading = true
    const url = APP_GLOBAL.API['BASE']['user-access-save']
    state.UAform.userId = state.User.userId
    const list = []
    list.push(state.UAform)
    _this.$http
      .requestJSON('post', url, list)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.UAFormVisible = false
          onQuery()
        } else {
          message(res.message, 'error')
        }
        state.viewSaveLoading = false
      })
      .finally(() => {
        state.viewSaveLoading = false
      })
  }
  const onDelUA = function (row) {
    _this.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          state.viewRemoveLoading = true
          const url = APP_GLOBAL.API['BASE']['user-access-delete']
          const ids = []
          ids.push(row.accId)
          const params = {
            ids: ids,
          }
          _this.$http
            .requestJSON('post', url, params)
            .then((res) => {
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery()
              } else {
                message(res.message, 'error')
              }
              state.viewRemoveLoading = false
            })
            .finally(() => {
              state.viewRemoveLoading = false
            })
        } else {
          message('已取消删除', 'error')
        }
      },
    })
  }
  const onEditUA = function (row) {
    console.log(row)

    state.UAFormVisible = true
    Promise.resolve()
      .then((res) => {
        state.UAform.orgId = row['orgId']
        return initDep(row['orgId'])
      })
      .then(() => {
        state.UAform.orgId = row['orgId']
        return initWorker(row['orgId'])
      })
      .then(() => {
        for (var k in state.UAform) {
          var v = row[k]
          state.UAform[k] = v
        }
      })
  }

  const resize = function () {
    //设置表格和表单高度
    var height = window.innerHeight * 0.35
    var width = window.innerWidth * 0.5
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    window.addEventListener('resize', function () {
      resize()
    })
    nextTick(function () {
      initOrg()
      initRoles()
      initPosition()
      resize()
    })
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    width: 100%;
    height: 100%;
  }
</style>
