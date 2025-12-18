<template>
  <vMain>
    <div class="table-panel">
      <div class="left-panel">
        <v-title text="工作流维护" icon="el#Tickets" />
        <el-form :model="state.formInline1" inline>
          <el-form-item label="关键字">
            <el-input v-model="state.formInline1.keyword" placeholder="关键字" @keyup.enter.prevent="onQuery" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onQuery">查询</el-button>
            <el-button type="primary" @click="onAdd">新增</el-button>
          </el-form-item>
        </el-form>
        <el-table ref="leftTable" :data="state.WF_Ary" border class="table" highlight-current-row @row-click="rowClick" v-loading="state.workFlowLoading">
          <el-table-column type="index" width="45"></el-table-column>
          <el-table-column prop="wfCode" label="编码" width="100" show-overflow-tooltip></el-table-column>
          <el-table-column label="名称" width="150" show-overflow-tooltip>
            <template #default="scope">
              <span :style="{ color: scope.row['wfState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['wfName'] }}</span>
            </template>
          </el-table-column>
          <!--<el-table-column prop="wfState" label="状态" width="100"></el-table-column>-->
          <el-table-column prop="wfDesc" label="描述" show-overflow-tooltip></el-table-column>
          <el-table-column label="操作" fixed="right" width="100">
            <template #default="scope">
              <el-button @click="onEdit(scope.row)" link type="primary"> 编辑</el-button>
              <el-button @click="onDelete(scope.row)" link type="danger">删除 </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          class="pagination"
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.CurPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="state.PageSize"
          layout="total, sizes, prev, pager, next"
          :total="state.Total"
        />
      </div>
      <div class="right-panel">
        <v-title text="菜单维护" icon="el#Tickets" />
        <el-form :model="state.formInline2" inline>
          <el-form-item label="关键字">
            <el-input v-model="state.formInline2.keyword" placeholder="关键字" @keyup.enter.prevent="filterMenu1" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="filterMenu1">查询</el-button>
            <el-button type="primary" @click="onAddM">新增</el-button>
          </el-form-item>
        </el-form>
        <el-table
          :data="state.MENU_Ary"
          row-key="menuId"
          border
          v-loading="state.menuloading"
          default-expand-all
          highlight-current-row
          @row-click="MENU_Click"
        >
          <el-table-column prop="menuName" label="名称" width="200" show-overflow-tooltip>
            <template #default="scope">
              <span :style="{ color: scope.row['menuState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['menuName'] }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="menuNo" label="序号" width="60"></el-table-column>
          <el-table-column prop="menuIcon" label="图标">
            <template #default="scope">
              <v-icon :value="scope.row['menuIcon']" size="16px" />
            </template>
          </el-table-column>
          <el-table-column label="操作" fixed="right" width="100">
            <template #default="scope">
              <el-button @click="onEditM(scope.row)" link type="primary">编辑</el-button>
              <el-button @click="onDelM(scope.row)" link type="danger">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" title="工作流信息" width="460px">
      <el-form :model="state.WF_Form" label-role="right" label-width="50px" onsubmit="return false;">
        <el-form-item label="编码" prop="wfCode">
          <el-input disabled v-model="state.WF_Form.wfCode"></el-input>
        </el-form-item>
        <el-form-item label="名称" prop="wfName">
          <el-input v-model="state.WF_Form.wfName" maxlength="30"></el-input>
        </el-form-item>
        <el-form-item label="描述" prop="wfDesc">
          <el-input
            type="textarea"
            v-model="state.WF_Form.wfDesc"
            maxlength="300"
            show-word-limit
            :autosize="{ minRows: 3, maxRows: 3 }"
          ></el-input>
        </el-form-item>
        <el-form-item label="状态" prop="wfState">
          <el-switch
            active-color="#13ce66"
            inactive-color="#ff4949"
            active-value="Y"
            inactive-value="N"
            v-model="state.WF_Form.wfState"
          >
          </el-switch>
        </el-form-item>
      </el-form>
      <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
        <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
        <el-button type="primary" @click="onSave" style="width: 80px">保存</el-button>
      </div>
    </VWindow>
    <!-- 表单窗口 -->
    <menuDialog
      v-if="state.menuFormVisible"
      v-model="state.menuFormVisible"
      :form="state.menuForm"
      :MENU_Ary="state.MENU_Ary"
      @done="onQueryM"
    />
  </vMain>
</template>

<script setup>
  import { ref, reactive, getCurrentInstance, computed, watch } from 'vue'
  import { GET_LOGON, isObject, tool } from '@e-hit/shared--utils'
  import menuDialog from './components/workflowDialog.vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const leftTable = ref()

  const state = reactive({
    LOGON: null,
    menuloading: false,
    workFlowLoading: false,
    filterText: '',
    Tree_Ary: [],
    Org_Ary: [],
    formInline1: {
      keyword: '',
    },
    WF_Form: { wfId: '', wfCode: '', wfName: '', wfDesc: '', wfState: '' },
    wfId: '',
    FormVisible: false,
    WF_Ary: [],
    Total: 0,
    start: 1,
    PageSize: 20,
    CurPage: 1,
    formInline2: {
      keyword: '',
    },
    moduleLoading: false,
    MENU_Ary: [],
    MENU_Tree: [],
    menuFormVisible: false,
    Tree1_Ary: [],
    Tree2_Ary: [],
    menuForm: {},
    VIEW_Ary: [],
    VTree_Ary: [],
  })

  //------------------------- 工作流维护 ---------------------------//

  const rowClick = function (row, event, column) {
    state.wfId = row['wfId']
    onQueryM()
  }

  const onQuery = function (flag) {
    const url = APP_GLOBAL.API['BASIS']['work-flow-query']
    const params = { keyword: state.formInline1.keyword, pageNum: state.start, pageSize: state.PageSize }
    state.workFlowLoading = true
    return _this.$http.requestJSON('post', url, params).then((res) => {
      state.WF_Ary = res.data.records
      state.Total = res.data.total

      // 设置默认值
      if (state.WF_Ary.length) {
        rowClick(state.WF_Ary[0])
        leftTable.value.setCurrentRow(state.WF_Ary[0])
      } else {
        state.MENU_Ary = []
        state.MENU_Tree = []
      }
    }).finally(() => {
      state.workFlowLoading = false
    })
  }
  const SizeChange = function (val) {
    state.start = 0
    state.PageSize = val
    onQuery()
  }

  const CurChange = function (page) {
    state.CurPage = page
    state.start = (state.CurPage - 1) * state.PageSize
    onQuery()
  }
  const onAdd = function () {
    state.FormVisible = true
    for (var k in state.WF_Form) {
      state.WF_Form[k] = ''
    }
    state.WF_Form.wfState = 'Y'
    state.WF_Form['wfCode'] = tool.guid()
  }

  // 工作流保存
  const onSave = function () {
    const url = APP_GLOBAL.API['BASIS'][state.WF_Form.wfId ? 'work-flow-saveOrUpdate' : 'work-flow-save']

    _this.$http.requestJSON('post', url, state.WF_Form).then((response) => {
      if (response.data) {
        tool.message(response.message, 'success')
        state.FormVisible = false
        onQuery()
      }
    })
  }

  const onDelete = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['work-flow-delete']

        _this.$http.requestJSON('post', url, [row.wfId]).then((res) => {
          if (res.data) {
            tool.message(res.message, 'success')
            onQuery()
          }
        })
      })
      .catch((err) => {
        console.log('取消')
      })
  }
  const onEdit = function (row) {
    state.FormVisible = true
    state.WF_Form = { ...row }
  }
  //------------------------- 菜单维护 ---------------------------//

  const MENU_Click = function (row, event, column) {
    state.menuId = row['menuId']
  }

  const onQueryM = function () {
    const url = APP_GLOBAL.API['BASIS']['work-flow-menu']
    const params = { wfId: state.wfId }
    state.menuloading = true
    _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.data) {
          // 树结构生成返回
          const trees = tool.initTree(res.data, 'menuId', 'menuPid')
          state.MENU_Tree = trees
          state.MENU_Ary = trees
          state.formInline2.keyword = ''
        }
      })
      .finally(() => {
        state.menuloading = false
        state.menuFormVisible = false
      })
  }

  // 定义菜单表单数据
  const menuFormData = () => ({
    wfId: state.wfId,
    menuId: '',
    menuPid: '',
    menuCode: tool.guid(),
    menuName: '',
    menuNo: '',
    menuIcon: '',
    menuOpen: 'VF',
    menuState: 'Y',
    viewId: '',
    VIEW_NAME: '',
    menuKeepAlive: false,
    extensionFields: {
      urlParams: '',
    },
  })

  // 新增方法
  const onAddM = function (row) {
    // 调用方法重置数据
    state.menuForm = menuFormData()
    state.menuFormVisible = true
  }

  watch(
    () => state.filterText,
    (value, prevValue) => {
      if (value == '') {
        state.menuForm['menuPid'] = ''
      }
    }
  )
  //删除了关联视图
  watch(
    () => state.menuForm.viewName,
    (value, prevValue) => {
      if (value == '') {
        state.menuForm.viewId = ''
      }
    }
  )

  const onEditM = function (row) {
    state.menuForm = { ...row }
    if (!row.extensionFields) {
      state.menuForm.extensionFields = { urlParams: '' }
    } else {
      state.menuForm.extensionFields = isObject(row.extensionFields) ? row.extensionFields : JSON.parse(row.extensionFields)
    }
    state.menuFormVisible = true
  }

  const onDelM = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['work-flow-menu-delete']
        _this.$http.requestJSON('post', url, [row.menuId]).then((res) => {
          if (res.data) {
            tool.message(res.message, 'success')
            onQueryM()
          }
        })
      })
      .catch((err) => {
        console.log('取消')
      })
  }

  const filterMenu1 = function () {
    let treeArr = JSON.parse(JSON.stringify(state.MENU_Tree))
    state.MENU_Ary = tool.filterTree({ value: state.formInline2.keyword, data: treeArr, prop: 'menuName', filter: true })
  }

  const Initializer = function () {
    state.LOGON = GET_LOGON()
    onQuery()
  }

  Initializer()
</script>

<style lang="scss" scoped>
  .table-panel {
    display: flex;
    height: 100%;
    gap: 10px;
    .left-panel {
      width: 40%;
      display: flex;
      flex-direction: column;
    }
    .right-panel {
      flex: 1;
      width: 0;
      display: flex;
      flex-direction: column;
    }
    .el-form-item {
      margin-bottom: 12px;
    }
    .table {
      flex: 1;
      height: 0;
    }
    .pagination {
      margin-top: 12px;
      align-self: flex-end;
    }
  }
</style>
