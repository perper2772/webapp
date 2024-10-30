<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div style="width: 45%; height: 100%">
      <div style="padding: 2px">
        <v-title text="工作流维护" icon="el#Tickets" />
        <div class="v-table-toolbar border-bottom">
          <el-input v-model="state.formInline1.keyword" style="width: 200px" placeholder="关键字" @keyup.enter.prevent="onQuery">
          </el-input>
          <el-button type="primary" style="margin-left: 4px" @click="onQuery">查询</el-button>
          <el-button type="primary" style="margin-left: 4px" @click="onAdd">新增</el-button>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 64px)">
        <el-table ref="leftTable" :data="state.WF_Ary" border :height="'100%'" highlight-current-row @row-click="rowClick">
          <el-table-column type="index" width="45"></el-table-column>
          <el-table-column prop="wfCode" label="编码" width="100" show-overflow-tooltip></el-table-column>
          <el-table-column label="名称" width="150" show-overflow-tooltip>
            <template #default="scope">
              <span :style="{ color: scope.row['wfState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['wfName'] }}</span>
            </template>
          </el-table-column>
          <!--<el-table-column prop="wfState" label="状态" width="100"></el-table-column>-->
          <el-table-column prop="wfDesc" label="描述" show-overflow-tooltip></el-table-column>
          <el-table-column label="操作" fixed="right" width="120">
            <template #default="scope">
              <el-button @click="onEdit(scope.row)" link type="primary"> 编辑</el-button>
              <el-button @click="onDelete(scope.row)" link type="danger">删除 </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.CurPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="state.PageSize"
          layout="total, sizes, prev, pager, next"
          :total="state.Total"
        >
        </el-pagination>
      </div>
    </div>
    <div style="width: 55%; height: 100%">
      <div style="padding: 2px">
        <v-title text="菜单维护" icon="el#Tickets" />
        <div class="v-table-toolbar border-bottom">
          <el-input
            v-model="state.formInline2.keyword"
            style="width: 200px"
            placeholder="关键字"
            @keyup.enter.prevent="filterMenu1"
            @blur="filterMenu1"
          >
          </el-input>
          <el-button type="primary" style="margin-left: 4px" @click="onAddM">新增</el-button>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 64px)">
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
          <el-table-column label="操作" fixed="right" width="120">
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
    <VWindow v-if="state.MENU_FormVisible" title="菜单配置" v-model="state.MENU_FormVisible" width="460px">
      <el-form :model="state.MENU_Form" label-width="96" onsubmit="return false;">
        <el-form-item label="菜单编码" prop="menuCode">
          <el-input disabled v-model="state.MENU_Form.menuCode">
            <template #suffix>
              <el-icon class="el-input__icon">
                <edit />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="父级菜单" prop="menuPid">
          <v-combogrid
            v-model="state.MENU_Form.menuPid"
            :row-key="'menuId'"
            :data="state.MENU_Ary"
            :fields="['menuId', 'menuName']"
            :pid="'menuPid'"
            :height="'300'"
            :width="'400'"
            :columns="[{ prop: 'menuName', title: '名称' }]"
            :requestJSON-event="['change', 'enter']"
          ></v-combogrid>
        </el-form-item>
        <el-form-item label="菜单名称" prop="menuName">
          <el-input v-model="state.MENU_Form.menuName" maxlength="30">
            <template #suffix>
              <el-icon class="el-input__icon">
                <edit />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item label="关联视图" prop="viewId">
          <v-combogrid
            v-model="state.MENU_Form.viewId"
            v-model:inputlabel="state.MENU_Form.viewName"
            :url="'/appView/pageList'"
            pagination
            filterCode="keyword"
            :pageSizes="[10, 20, 50, 100]"
            :fields="['viewId', 'viewName']"
            :width="'460'"
            :height="'300'"
            :columns="[{ prop: 'viewName', title: '名称' }]"
            :requestJSON-event="['change', 'enter']"
          ></v-combogrid>
        </el-form-item>

        <el-row>
          <el-col :span="8">
            <el-form-item label="菜单序号" prop="menuNo">
              <el-input v-model="state.MENU_Form.menuNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="菜单图标" prop="menuIcon">
              <UnivIconOption v-model="state.MENU_Form.menuIcon" size="16px"></UnivIconOption>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="生效状态" prop="menuState">
              <el-switch
                active-color="#13ce66"
                inactive-color="#ff4949"
                active-value="Y"
                inactive-value="N"
                v-model="state.MENU_Form.menuState"
              >
              </el-switch>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="打开方式" prop="menuOpen">
          <el-radio-group v-model="state.MENU_Form.menuOpen">
            <el-radio value="VF">应用内页签</el-radio>
            <el-radio value="VW">应用内窗口</el-radio>
            <el-radio value="NW">浏览器窗口</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="是否缓存" prop="menuKeepAlive">
          <el-radio-group v-model="state.MENU_Form.menuKeepAlive">
            <el-radio :value="true">是</el-radio>
            <el-radio :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="url参数" prop="extensionFields">
          <el-input v-model="state.MENU_Form.extensionFields.urlParams" maxlength="300"> </el-input>
        </el-form-item>
      </el-form>
      <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
        <el-button type="primary" @click="onSaveM" :loading="state.moduleLoading" style="width: 80px">保存</el-button>
        <el-button @click="state.MENU_FormVisible = false" style="width: 80px">取消</el-button>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { ref, reactive, getCurrentInstance, computed, watch } from 'vue'
  import UnivIconOption from './components/UnivIcon/UnivIconOption.vue'
  import UnivIcon from './components/UnivIcon/UnivIcon.vue'

  import { useAppStore } from '@e-hci/shared--stores'

  import { func, isObject, tool } from '@e-hci/shared--utils'
  const AppStore = useAppStore()
  const theme = computed(() => {
    return AppStore.GET_THEME()
  })

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const leftTable = ref()

  const state = reactive({
    LOGON: null,
    menuloading: false,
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
    MENU_FormVisible: false,
    Tree1_Ary: [],
    Tree2_Ary: [],
    MENU_Form: {
      wfId: '',
      menuId: '',
      menuPid: '',
      menuCode: '',
      menuName: '',
      menuNo: '',
      menuIcon: '',
      menuOpen: '',
      menuState: '',
      viewId: '',
      VIEW_NAME: '',
      menuKeepAlive: false,
      extensionFields: {},
    },
    VIEW_Ary: [],
    VTree_Ary: [],
  })

  //------------------------- 工作流维护 ---------------------------//

  const rowClick = function (row, event, column) {
    state.wfId = row['wfId']
    onQueryM()
  }

  const onQuery = function (flag) {
    const url = APP_GLOBAL.API['BASE']['work-flow-query']
    const params = { keyword: state.formInline1.keyword, pageNum: state.start, pageSize: state.PageSize }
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
    const url = APP_GLOBAL.API['BASE'][state.WF_Form.wfId ? 'work-flow-update' : 'work-flow-save']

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
        const url = APP_GLOBAL.API['BASE']['work-flow-delete']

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
    const url = APP_GLOBAL.API['BASE']['work-flow-menu']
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
      })
  }
  const onAddM = function (row) {
    for (var k in state.MENU_Form) {
      state.MENU_Form[k] = ''
    }
    state.MENU_Form.menuKeepAlive = false
    state.filterText = ''
    state.MENU_Form.extensionFields = {}
    state.MENU_Form['wfId'] = state.wfId
    state.MENU_Form['menuCode'] = tool.guid()
    state.MENU_Form.menuState = 'Y'
    state.MENU_FormVisible = true
  }

  watch(
    () => state.filterText,
    (value, prevValue) => {
      if (value == '') {
        state.MENU_Form['menuPid'] = ''
      }
    }
  )
  //删除了关联视图
  watch(
    () => state.MENU_Form.viewName,
    (value, prevValue) => {
      if (value == '') {
        state.MENU_Form.viewId = ''
      }
    }
  )

  const onEditM = function (row) {
    state.MENU_Form = { ...row }
    if (!row.extensionFields) {
      state.MENU_Form.extensionFields = { urlParams: '' }
    } else {
      state.MENU_Form.extensionFields = isObject(row.extensionFields) ? row.extensionFields : JSON.parse(row.extensionFields)
    }
    state.MENU_FormVisible = true
  }

  const onSaveM = function (data) {
    // 新增修改Api 调用方法
    const url = APP_GLOBAL.API['BASE']['work-flow-menu-save']

    state.moduleLoading = true
    let params = {
      ...state.MENU_Form,
    }
    if (!params.menuPid) params.menuPid = 0
    _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.data) {
          tool.message(res.message, 'success')
          state.MENU_FormVisible = false
          onQueryM()
        }
      })
      .finally(() => {
        state.moduleLoading = false
      })
  }

  const onDelM = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASE']['work-flow-menu-delete']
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

  const filterMenu2 = function () {
    let treeArr = JSON.parse(JSON.stringify(state.MENU_Tree))
    state.Tree2_Ary = tool.filterTree({ value: state.filterText, data: treeArr, prop: 'menuName', filter: true })
  }
  const rowDblclick = function (row) {
    if (state.MENU_Form['menuId'] == row['menuId']) {
      tool.message('父级菜单不能为当前编辑菜单', 'error')
      return
    }
    state.MENU_Form['menuPid'] = row['menuId']
    state.filterText = row['menuName']
  }

  const initViewAry = () => {
    const url = APP_GLOBAL.API['BASE']['app-view-query']
    const params = { keyword: '', start: 0, limit: '-1' }
    _this.$http.requestJSON('post', url, params).then((response) => {
      state.VIEW_Ary = response.records
    })
  }

  const filterView = function () {
    let treeArr = JSON.parse(JSON.stringify(state.VIEW_Ary))
    state.VTree_Ary = tool.filterTree({
      value: state.MENU_Form['VIEW_NAME'],
      data: treeArr,
      prop: 'VIEW_NAME',
      filter: true,
    })
  }

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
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
