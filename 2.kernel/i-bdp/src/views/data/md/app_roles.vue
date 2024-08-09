<template>
  <div class="content flex-row">
    <div class="flex-column" style="width: 50%; height: 100%">
      <vMain>
        <template #header>
          <el-form :inline="true" :model="state.formInline" @submit.native.prevent>
            <el-form-item label="角色名称">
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
        <template #default>
          <el-table
            ref="leftTable"
            :data="state.D_Ary"
            border
            @selection-change="C_SelectionChange"
            highlight-current-row
            @row-click="rowClick"
          >
            <el-table-column type="index" width="45"></el-table-column>
            <el-table-column prop="roleCode" label="角色编码"></el-table-column>
            <el-table-column label="角色名称" show-overflow-tooltip>
              <template #default="scope">
                <span :style="{ color: scope.row['roleStatus'] === '1' ? '#000' : '#F56C6C' }">{{ scope.row['roleName'] }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="workFlowName" label="工作流"></el-table-column>
            <el-table-column prop="roleStatus" label="生效状态" :formatter="formatter_status"></el-table-column>

            <el-table-column align="center" label="操作" fixed="right" width="100">
              <template #default="scope">
                <el-button @click="onEdit(scope.row)" link type="primary"> 编辑 </el-button>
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
    </div>
    <vMain style="width: 50%; height: 100%">
      <template #header>
        <div style="padding: 2px">
          <div class="v-table-toolbar">
            <el-button type="primary" :loading="state.saveLoading" style="margin-left: 4px" @click="onSaveWUA">保存</el-button>
          </div>
        </div>
      </template>
      <template #default>
        <div class="flex-column border right-tree">
          <el-tree
            ref="menutree"
            :data="state.MU_Tree"
            :props="state.defaultProps"
            show-checkbox
            :expand-on-click-node="false"
            v-loading="state.loading"
            element-loading-text="loading"
            element-loading-spinner="el-icon-loading"
            @node-click="nodeclick"
            node-key="menuId"
            :default-expanded-keys="state.exkeys"
            :default-checked-keys="state.ckkeys"
          >
            <template v-slot="node">
              <div class="tree-node">
                <div class="tree-node-left">
                  <v-icon :value="node.data.menuIcon" />
                  <span style="display: inline-block; width: 2px"></span>
                  <span style="display: inline-block">{{ node.data.menuName }}</span>
                </div>
                <div class="tree-node-right">
                  <span
                    v-if="state.CurRole && node.data.menuCode == state.CurRole['home']"
                    style="display: inline-block; color: red; margin-left: 2px"
                    >首页</span
                  >
                  <span
                    v-show="
                      state.curNode && node.data.menuCode == state.curNode.menuCode && node.data.menuCode != state.CurRole['home']
                    "
                    @click="SetHome(node.data)"
                    style="display: inline-block; color: #409eff; margin-left: 2px"
                    >设为首页</span
                  >
                </div>
              </div>
            </template>
          </el-tree>
        </div>
      </template>
    </vMain>

    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight" :init-width="state.wwidth">
      <template #head>
        <div>角色信息</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.Data_Form"
            ref="Data_Form"
            :rules="state.rules"
            label-role="right"
            label-width="70px"
            onsubmit="return false;"
          >
            <el-col :span="24">
              <el-form-item label="角色编码" prop="roleCode">
                <el-input v-model="state.Data_Form.roleCode"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="角色名称" prop="roleName">
                <el-input v-model="state.Data_Form.roleName"></el-input>
              </el-form-item>
            </el-col>

            <el-form-item label="工作流" clearable prop="workFlowId">
              <el-select v-model="state.Data_Form.workFlowId" clearable filterable placeholder="请选择" style="width: 100%">
                <el-option v-for="item in state.WFAry" :key="item.wfId" :label="item.wfName" :value="item.wfId"> </el-option>
              </el-select>
            </el-form-item>

            <el-form-item label="生效状态" prop="roleStatus">
              <el-switch
                active-color="#13ce66"
                inactive-color="#ff4949"
                active-value="1"
                inactive-value="0"
                v-model="state.Data_Form.roleStatus"
              >
              </el-switch>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="onSave" style="width: 80px">保存</el-button>
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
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
  } from 'vue'
  import { func, tool, toNodeTree } from '@e-hci/shared--utils'

  const { proxy } = getCurrentInstance()
  const leftTable = ref()
  const _this = proxy
  const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '450px',
    wwidth: '450px',
    Org_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    formInline: {
      keyword: '',
    },
    Data_Form: {
      roleId: '',
      roleCode: '',
      roleName: '',
      roleStatus: '',
      workFlowId: '',
      roleHome: '',
    },
    saveLoading: false,
    rules: {
      roleCode: [
        {
          required: true,
          message: '请输入编码',
          trigger: 'blur',
        },
        { max: 100, message: '编码的长度不能超过100', trigger: 'blur' },
      ],
      roleName: [
        {
          required: true,
          message: '请输入名称',
          trigger: 'blur',
        },
        { max: 100, message: '名称的长度不能超过100', trigger: 'blur' },
      ],
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
    WFAry: [],
    CurRole: null,
    MU_Tree: [],
    curNode: null,
    loading: false,
    defaultProps: {
      children: 'children',
      label: 'menuName',
    },
    ckkeys: [],
    exkeys: [],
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
  })
  const formatter_flow = function (row, column) {
    if (state.WFAry && row.workFlowId) {
      let formatData = state.WFAry.filter((data) => data.id == row.workFlowId)
      if (formatData.length > 0) {
        return state.WFAry.filter((data) => data.id == row.workFlowId)[0].name
      }
    }
    return ''
  }
  const formatter_status = function (row, column) {
    row.roleStatus = row.roleStatus + ''
    if (state.statusAry && row.roleStatus) {
      return state.statusAry.filter((data) => data.code == row.roleStatus)[0].name
    }
    return ''
  }
  const message = function (msg, type) {
    _this.$message({
      showClose: true,
      message: msg || '消息',
      type: type || 'success',
      duration: type === 'error' ? 5000 : 3000,
    })
  }
  //重置
  const reset = () => {
    state.formInline.keyword = ''
    onQuery()
  }
  const notify = function (msg, type) {
    _this.$notify({
      title: '提示',
      message: msg || '消息',
      type: type || 'success',
    })
  }

  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }

  const initWorkFlow = function () {
    const url = APP_GLOBAL.API['BASE']['work-flow-query']
    const keyword = ''
    const params = {
      keyword: keyword,
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http.requestJSON('post', url, params).then((res) => {
      if (res.data) {
        state.WFAry = res.data.records
      }
    })
  }
  const onQuery = function (start, PageSize) {
    if (!PageSize) {
      PageSize = state.PageSize
    }
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASE']['role-query']
    const params = {
      keyword: state.formInline.keyword,
      pageNum: state.CurPage,
      pageSize: PageSize,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        if (response.data) {
          state.D_Ary = response.data.records
          state.D_Total = response.data.total

          // 设置默认值
          if (state.D_Ary.length) {
            rowClick(state.D_Ary[0])
            leftTable.value.setCurrentRow(state.D_Ary[0])
          } else {
            state.MENU_Ary = []
          }
        }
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
    state.Data_Form['orgId'] = state.LOGON['ORG.ID']
    state.Data_Form['roleStatus'] = '1'
  }
  const onSave = function () {
    state.Data_Form['orgId'] = state.LOGON['ORG.ID']
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        if (state.Data_Form.roleId != '') {
          updateFun()
        } else {
          saveFun()
        }
      }
    })
  }
  const updateFun = function () {
    state.viewUpdateLoading = true
    const url = APP_GLOBAL.API['BASE']['role-update']
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code == 'KZ0000') {
          proxy.$message({ type: 'success', message: res.message })
          state.FormVisible = false
          onQuery(0, state.PageSize)
        } else {
          proxy.$message({ type: 'error', message: res.message, duration: 5000 })
        }
      })
      .finally(() => {
        state.viewUpdateLoading = false
      })
  }
  const saveFun = function () {
    state.viewSaveLoading = true
    const url = APP_GLOBAL.API['BASE']['role-save']
    _this.$http
      .requestJSON('post', url, state.Data_Form)
      .then((res) => {
        if (res.code == 'KZ0000') {
          proxy.$message({ type: 'success', message: res.message })
          state.FormVisible = false
          onQuery(0, state.PageSize)
        } else {
          proxy.$message({ type: 'error', message: res.message, duration: 5000 })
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
          state.deptRemoveLoading = true
          let data = [row]
          const url = APP_GLOBAL.API['BASE']['role-delete'] //"/mdm/role/delete";
          const ids = []
          ids.push(row.roleId)
          const params = {
            ids: ids,
          }
          _this.$http
            .requestJSON('post', url, params)
            .then((res) => {
              if (res.code == 'KZ0000') {
                proxy.$message({ type: 'success', message: res.message })
                onQuery(0, state.PageSize)
              } else {
                proxy.$message({ type: 'error', message: res.message, duration: 5000 })
              }
              state.deptRemoveLoading = false
            })
            .finally(() => {
              state.deptRemoveLoading = false
            })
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
  const rowClick = function (row, event, column) {
    state.CurRole = row
    initAccess()
  }
  const initAccess = function () {
    const url = APP_GLOBAL.API['BASE']['work-unit-access-role-query']
    const params = {
      roleId: state.CurRole['roleId'],
      wfId: state.CurRole['workFlowId'],
    }
    state.loading = true
    state.MU_Tree = []
    state.exkeys = []
    state.ckkeys = []
    return _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.data) {
          // 树结构生成返回
          const data = res.data

          const trees = toNodeTree(data, 'menuId', 'menuPid')

          state.MU_Tree = trees.tree

          getChecked()
          state.exkeys = trees.exkeys
          // state.ckkeys = trees.ckkeys
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  function getChecked() {
    const recurse = (data) => {
      if (!data) return

      data.map((it) => {
        if (it.checked) {
          state.ckkeys.push(it.menuId)
        }

        if (it.children) {
          recurse(it.children)
        }
      })
    }

    recurse(state.MU_Tree)
  }

  const nodeclick = function (node) {
    state.curNode = node
  }

  const menutree = ref(null)
  const onSaveWUA = function () {
    onSaveWUAFunc()
    // let DATA=[]
    // var Nodes = menutree.value.getCheckedNodes(false, true);
    // for (var i = 0, l = Nodes.length; i < l; i++) {
    //     DATA.push({WU_ID:Nodes[i]['ID'],ROLE_ID:state.CurRole['ID']})
    // }
    // //先删除 DELETE FROM work_unit_access WHERE ROLE_ID=state.CurRole['ID']
    // const url = APP_GLOBAL.API['BASE']['work-unit-access-save'];
    // const params = {ROLE_ID:state.CurRole['ID'], DATA: JSON.stringify([state.WA_Form]) }
    // _this.$http.request('post', url, params).then((response) => {
    //     message(response.data.message, 'success');
    // });
  }

  const onSaveWUAFunc = function () {
    let DATA = []
    // let DATA = [{ menuId: 1541, roleId: 35 }]
    var Nodes = menutree.value.getCheckedNodes(false, true)
    for (var i = 0, l = Nodes.length; i < l; i++) {
      DATA.push({
        menuId: Nodes[i]['menuId'],
        roleId: state.CurRole['roleId'],
      })
    }

    const url = APP_GLOBAL.API['BASE']['work-unit-access-save']
    state.saveLoading = true
    _this.$http
      .requestJSON('post', url, DATA)
      .then((res) => {
        if (res.code == 'KZ0000') {
          state.FormVisible = false
          message(res.message, 'success')
        } else {
          message(res.message, 'error')
        }
      })
      .finally(() => {
        onQuery(0, state.PageSize)
        state.saveLoading = false
      })
  }

  const SetHome = function (row) {
    //UPDATE app_roles SET ROLE_HOME=row['WU_CODE'] WHERE ROLE_ID=state.CurRole['ID']
    const url = APP_GLOBAL.API['BASE']['role-sethome']
    const params = {
      roleId: state.CurRole['roleId'],
      roleHome: row['viewCode'],
    }
    _this.$http.requestJSON('post', url, params).then((response) => {
      if (res.data) {
        message(response.message, 'success')
      }
    })
  }

  const resize = function () {
    //设置表格和表单高度
    state.tableH = window.innerHeight - 180
    var height = window.innerHeight * 0.3
    var width = window.innerWidth * 0.4
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    window.addEventListener('resize', resize)
    resize()
    initWorkFlow().then(() => {
      onQuery(0, state.PageSize)
    })
  }
  Initializer()

  onBeforeUnmount(() => {
    document.removeEventListener('resize', resize)
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }

  .right-tree {
    overflow-y: auto;
    height: 100%;

    .tree-node {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex: 1;

      .tree-node-left {
        display: flex;
        display: inline-flex;
        display: -webkit-flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;

        .v-icon {
          width: var(--theme-font-size);
        }

        .tree-node-label {
          font-size: var(--theme-font-size);
        }
      }

      .tree-node-right {
        display: flex;
        display: inline-flex;
        display: -webkit-flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        padding-right: 10px;
      }
    }
  }
</style>
