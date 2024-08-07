<template>
  <div class="content flex-column">
    <vMain>
      <template #header>
        <el-form :inline="true" :model="state.formInline" @submit.prevent>
          <el-form-item label="科室名称">
            <el-select
              v-model="state.formInline.deptId"
              clearable
              filterable
              @change="ChangeDep"
              placeholder="请选择科室"
              v-show="true"
            >
              <el-option v-for="item in state.Dep_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="岗位名称">
            <el-input placeholder="根据名称模糊匹配" v-model="state.formInline.keyword" @keyup.enter.prevent="onQuery()">
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="state.viewQueryLoading" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="onAdd">新增</el-button>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot="{ tableHeight }">
        <el-table
          :data="state.D_Ary"
          border
          :height="tableHeight - 4"
          @selection-change="C_SelectionChange"
          highlight-current-row
          @row-click="rowClick"
        >
          <el-table-column type="index" width="45"></el-table-column>
          <el-table-column prop="stationCode" label="岗位编码"></el-table-column>
          <el-table-column prop="stationName" label="岗位名称"></el-table-column>
          <el-table-column prop="stationStatus" label="生效状态" :formatter="formatter_status"></el-table-column>
          <el-table-column align="center" label="操作" fixed="right" width="100">
            <template #default="scope">
              <el-button @click="onEdit(scope.row)" link type="primary">编辑 </el-button>
              <el-button :loading="state.viewRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #pageFooter>
        <el-pagination
          small
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.CurPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="state.PageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="state.D_Total"
        >
        </el-pagination>
      </template>
    </vMain>

    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" title="岗位信息">
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.Data_Form"
            ref="Data_Form"
            :rules="state.rules"
            label-station="right"
            label-width="120px"
            onsubmit="return false;"
          >
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="岗位编码" prop="stationCode">
                    <el-input v-model="state.Data_Form.stationCode"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="岗位名称" prop="stationName">
                    <el-input v-model="state.Data_Form.stationName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="生效状态" prop="stationStatus">
                    <el-switch
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      active-value="1"
                      inactive-value="0"
                      v-model="state.Data_Form.stationStatus"
                    >
                    </el-switch>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
          <el-button
            type="primary"
            :loading="state.Data_Form.stationId ? state.viewUpdateLoading : state.viewSaveLoading"
            @click="onSave"
            style="width: 80px"
            >保存</el-button
          >
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  import { func } from '@e-hci/shared--utils'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    LOGON: null,
    tableH: 400,
    Org_Ary: [],
    Dep_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    formInline: {
      orgId: '',
      deptId: '',
      keyword: '',
    },
    Data_Form: {
      stationId: '',
      deptId: '',
      stationCode: '',
      stationName: '',
      stationStatus: '',
    },
    rules: {
      stationCode: [
        {
          required: true,
          message: '请输入编码',
          trigger: 'blur',
        },
      ],
      stationName: [
        {
          required: true,
          message: '请输入名称',
          trigger: 'blur',
        },
      ],
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    statusAry: [
      {
        code: '0',
        name: '不生效',
      },
      {
        code: '1',
        name: '生效',
      },
    ],
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
  })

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
  //重置
  const reset = () => {
    state.formInline.keyword = ''
    onQuery()
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {}
  const formatter_status = function (row, column) {
    row.stationStatus = row.stationStatus + ''
    if (state.statusAry && row.stationStatus) {
      return state.statusAry.filter((data) => data.code == row.stationStatus)[0].name
    }
    return ''
  }
  const initOrgAry = function () {
    const url = APP_GLOBAL.API['BASE']['organiz-query']
    const params = {
      pageNum: 0,
      pageSize: 100,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        if (response.data.code == 'KZ0000') {
          state.Org_Ary = response.data.records
        }
        if (state.Org_Ary.length > 0) {
        }
      })
      .finally(() => {})
  }
  const ChangeOrg = function () {
    state.formInline.deptId = ''
    state.D_Ary = []
    state.D_Total = 0
    state.CurPage = 1
    initDepAry()
  }
  const initDepAry = function () {
    const url = APP_GLOBAL.API['BASE']['department-query']
    const keyword = ''
    const params = {
      orgId: state.formInline.orgId,
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.Dep_Ary = response.data.records
      })
      .finally(() => {})
  }
  const ChangeDep = function () {
    onQuery(0, state.PageSize)
  }
  const onQuery = function (start, PageSize) {
    if (!PageSize) {
      PageSize = state.PageSize
    }
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASE']['station-query']
    const params = {
      keyword: state.formInline.keyword,
      orgId: state.formInline.orgId,
      deptId: state.formInline.deptId,
      pageNum: state.CurPage,
      pageSize: PageSize,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.D_Ary = response.data.records
        state.D_Total = response.data.total
        state.CurPage = response.data.pageNum
        state.viewQueryLoading = false
      })
      .finally(() => {
        state.viewQueryLoading = false
      })
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery(0, state.PageSize)
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery((page - 1) * state.PageSize, state.PageSize)
  }
  const onAdd = function () {
    if (!state.formInline.deptId) {
      message('请选择科室！', 'error')
      return
    }
    state.FormVisible = true
    for (var k in state.Data_Form) {
      state.Data_Form[k] = ''
    }
    state.Data_Form['orgId'] = state.formInline.orgId
    state.Data_Form['deptId'] = state.formInline.deptId
    state.Data_Form['stationStatus'] = '1'
  }
  const onSave = function () {
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        if (state.Data_Form.stationId != '') {
          updateFun()
        } else {
          saveFun()
        }
      }
    })
  }
  const updateFun = function () {
    state.viewUpdateLoading = true
    const url = APP_GLOBAL.API['BASE']['station-update']
    state.Data_Form.deptId = state.formInline.deptId
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.FormVisible = false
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
  const saveFun = function () {
    state.viewSaveLoading = true
    const url = APP_GLOBAL.API['BASE']['station-save']
    state.Data_Form.deptId = state.formInline.deptId
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.FormVisible = false
          onQuery(0, state.PageSize)
        } else {
          message(res.message, 'error')
        }
        state.viewSaveLoading = false
      })
      .finally(() => {
        state.viewSaveLoading = false
      })
  }
  const onDelete = function (row) {
    _this.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          state.viewRemoveLoading = true
          let data = [row]
          const url = APP_GLOBAL.API['BASE']['station-delete'] //"/mdm/role/delete";
          const ids = []
          ids.push(row.stationId)
          _this.$http
            .requestJSON('post', url, ids)
            .then((res) => {
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery(0, state.PageSize)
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
  const onEdit = function (row) {
    state.FormVisible = true
    for (var k in state.Data_Form) {
      state.Data_Form[k] = ''
      if (row[k]) {
        state.Data_Form[k] = row[k]
      }
    }
  }

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    state.formInline.orgId = state.LOGON['ORG.ID']
    initDepAry().then(() => {
      onQuery(0, state.PageSize)
    })
  }
  Initializer()
</script>

<style lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }
</style>
