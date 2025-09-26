<!-- 职位管理 -->
<template>
  <div class="content flex-column">
    <vMain>
      <template #header>
        <el-form :inline="true" :model="state.formInline" @submit.prevent>
          <el-form-item label="职位名称">
            <el-input placeholder="根据名称模糊匹配" v-model="state.formInline.keyword" @keyup.enter.prevent="onQuery()">
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="state.viewQueryLoading" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="onAdd">新增</el-button>
            <ImportButton name="导入" class="mgl10" url="/system/sysPosition/importPosition"/>
            <ExportButton
              class="mgl10"
              method="post"
              :params="{ pageSize: state.D_Total,pageNum:state.CurPage,keyword:state.formInline.keyword}"
              :total="state.D_Ary?.length"
              url="/system/sysPosition/export"
            />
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
          <el-table-column prop="posCode" label="职位编码"></el-table-column>
          <el-table-column prop="posName" label="职位名称"></el-table-column>
          <el-table-column prop="posStatus" label="生效状态" :formatter="formatter_status"></el-table-column>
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
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" title="职位信息">
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.Data_Form"
            ref="Data_Form"
            :rules="state.rules"
            label-position="right"
            label-width="120px"
            onsubmit="return false;"
          >
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="职位编码" prop="posCode">
                    <el-input v-model="state.Data_Form.posCode"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="职位名称" prop="posName">
                    <el-input v-model="state.Data_Form.posName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="生效状态" prop="posStatus">
                    <el-switch
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      active-value="1"
                      inactive-value="0"
                      v-model="state.Data_Form.posStatus"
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
            :loading="state.Data_Form.posId ? state.viewUpdateLoading : state.viewSaveLoading"
            @click="onSave"
            style="width: 80px"
            >保存
          </el-button>
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  import { func } from '@e-hit/shared--utils'
   import ImportButton from './compoents/importButton.vue'
  import ExportButton from './compoents/exportButton.vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    LOGON: null,
    Org_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    formInline: {
      orgId: '',
      keyword: '',
    },
    Data_Form: {
      posId: '',
      orgId: '',
      posCode: '',
      posName: '',
      posStatus: '',
    },
    rules: {
      posCode: [
        {
          required: true,
          message: '请输入编码',
          trigger: 'blur',
        },
      ],
      posName: [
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
    row.posStatus = row.posStatus + ''
    if (state.statusAry && row.posStatus) {
      if (row.posStatus) {
        return state.statusAry.filter((data) => data.code == row.posStatus).name
      }
    }
    return ''
  }
  const initOrgAry = function () {
    const url = APP_GLOBAL.API['BASIS']['organization-query']
    const params = {
      pageNum: 0,
      pageSize: 100,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.data.code === 200) {
          state.Org_Ary = res.data.records
        }
      })
      .finally(() => {})
  }
  const ChangeOrg = function (row) {
    onQuery(0, state.PageSize)
  }
  const onQuery = function (start, PageSize) {
    if (!state.formInline.orgId) {
      message('请选择机构或医院！', 'error')
      return
    }
    if (!PageSize) {
      PageSize = state.PageSize
    }
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASIS']['position-query']
    const params = {
      keyword: state.formInline.keyword,
      orgId: state.formInline.orgId,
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
    state.FormVisible = true
    for (var k in state.Data_Form) {
      state.Data_Form[k] = ''
    }
    state.Data_Form['orgId'] = state.formInline.orgId
    state.Data_Form['posStatus'] = '1'
  }
  const onSave = function () {
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        if (state.Data_Form.posId != '') {
          updateFun()
        } else {
          saveFun()
        }
      }
    })
  }
  const updateFun = function () {
    state.viewUpdateLoading = true
    const url = APP_GLOBAL.API['BASIS']['position-update']
    state.Data_Form.orgId = state.formInline.orgId
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code === 200) {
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
    const url = APP_GLOBAL.API['BASIS']['position-save']
    state.Data_Form.orgId = state.formInline.orgId
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code === 200) {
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
          const url = APP_GLOBAL.API['BASIS']['position-delete'] //"/mdm/role/delete";
          const ids = []
          ids.push(row.posId)
          _this.$http
            .requestJSON('post', url, ids)
            .then((res) => {
              if (res.code === 200) {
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
    initOrgAry().then(() => {
      onQuery(0, state.PageSize)
    })
    onQuery(0, state.PageSize)
  }
  Initializer()
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }
</style>
