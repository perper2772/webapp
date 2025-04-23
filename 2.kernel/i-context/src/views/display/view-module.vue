<template>
  <v-main>
    <div class="content flex-row" style="height: 100%; width: 100%">
      <div style="width: 35%; height: 100%">
        <div class="v-table-toolbar border-bottom">
          <el-input
            v-model="state.formInline1.keyword"
            style="width: 150px"
            placeholder="关键字"
            @keyup.enter="onQueryApp"
          ></el-input>
          <el-button type="primary" style="margin-left: 15px" @click="onQueryApp">查 询</el-button>
          <el-button type="primary" @click="onAddApp">新 增</el-button>
        </div>
        <div class="flex-column" style="padding: 2px; height: calc(100% - 36px)">
          <el-table
            :data="state.App_Data"
            border
            @selection-change="App_SelectionChange"
            @row-click="AppClickEvent"
            highlight-current-row
            :height="'100%'"
          >
            <el-table-column type="index" width="45" label="序号"></el-table-column>
            <el-table-column prop="appCode" label="应用编码" width="180" show-overflow-tooltip></el-table-column>
            <el-table-column label="应用名称" prop="appName" show-overflow-tooltip>
              <template #default="scope">
                <span :style="{ color: scope.row['appState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['appName'] }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" fixed="right" width="80">
              <template #default="scope">
                <el-button @click="onDelApp(scope.row)" link type="danger" icon="delete"></el-button>
                <el-button @click="onEditApp(scope.row)" link type="primary" icon="edit"></el-button>
              </template>
            </el-table-column>
          </el-table>
          <v-window v-if="state.APP_FormVisible" v-model="state.APP_FormVisible" title="应用配置">
            <div class="flex-column" style="width: 100%; height: 100%">
              <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
                <el-form :model="state.App_Form" ref="appform" :rules="state.APP_FormRules" label-width="70px">
                  <el-form-item label="应用编码" prop="appCode">
                    <el-input v-model="state.App_Form.appCode">
                      <template #suffix> <v-title :value="'el#edit'" /> </template>
                    </el-input>
                  </el-form-item>
                  <el-form-item label="应用名称" prop="appName">
                    <el-input v-model="state.App_Form.appName">
                      <template #suffix> <v-title :value="'el#edit'" /> </template>
                    </el-input>
                  </el-form-item>
                  <el-form-item label="应用说明" prop="appDesc">
                    <el-input
                      v-model="state.App_Form.appDesc"
                      type="textarea"
                      maxlength="300"
                      show-word-limit
                      :autosize="{ minRows: 3, maxRows: 3 }"
                    >
                      <template #suffix> <v-title :value="'el#edit'" /> </template>
                    </el-input>
                  </el-form-item>
                  <el-form-item label="应用排序" prop="appNo">
                    <el-input v-model="state.App_Form.appNo">
                      <template #suffix> <v-title :value="'el#edit'" /> </template>
                    </el-input>
                  </el-form-item>
                  <el-form-item label="生效状态" prop="appState">
                    <el-switch
                      v-model="state.App_Form.appState"
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      active-value="Y"
                      inactive-value="N"
                    >
                    </el-switch>
                  </el-form-item>
                </el-form>
              </el-scrollbar>
              <div
                class="flex-row border-bottom"
                style="justify-content: center; align-items: center; height: 40px; padding: 5px"
              >
                <el-button @click="state.APP_FormVisible = false" size="small" style="width: 80px">取消</el-button>
                <el-button type="primary" @click="onSaveApp" size="small" style="width: 80px">保存</el-button>
              </div>
            </div>
          </v-window>
        </div>
      </div>
      <div style="width: 65%; height: 100%">
        <vMain style="padding-top: 0">
          <template #header>
            <div class="v-table-toolbar border-bottom">
              <el-input
                v-model="state.modulekeyword"
                size="small"
                style="width: 150px"
                placeholder="关键字"
                @keyup.enter="onQueryM"
              ></el-input>
              <el-button type="primary" style="margin-left: 4px" size="small" @click="onQueryM">查询</el-button>
              <el-button type="primary" size="small" @click="onAddModule">新增</el-button>
            </div>
          </template>
          <template #default>
            <el-table
              :data="state.Module_Ary"
              row-key="menuId"
              :height="'100%'"
              border
              default-expand-all
              @selection-change="M_SelectionChange"
              highlight-current-row
              style="margin-top: 2px"
            >
              <el-table-column type="index" width="45" label="序号"></el-table-column>
              <el-table-column prop="modName" label="名称" width="200" show-overflow-tooltip>
                <template #default="scope">
                  <span :style="{ color: scope.row['modState'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['modName'] }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="modCode" label="组件编码" width="200" show-overflow-tooltip></el-table-column>
              <el-table-column prop="modType" label="组件类型" width="80"></el-table-column>
              <el-table-column prop="modPath" label="组件路径" show-overflow-tooltip> </el-table-column>
              <el-table-column label="操作" fixed="right" width="80">
                <template #default="scope">
                  <el-button @click="onDelModule(scope.row)" link type="danger" icon="delete" size="small"></el-button>
                  <el-button @click="onEditModule(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                </template>
              </el-table-column>
            </el-table>
          </template>
          <template #pageFooter>
            <el-pagination
              v-model:current-page="pageNum"
              v-model:page-size="pageSize"
              :page-sizes="pageSizes"
              background
              :layout="layout"
              :total="total"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </template>
        </vMain>

        <!-- 表单窗口 -->
        <v-window v-if="state.M_FormVisible" v-model="state.M_FormVisible" title="组件配置">
          <div class="flex-column" style="width: 100%; height: 100%">
            <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
              <el-form ref="moduleForm" :model="state.Module_Form" label-width="80px" :rules="state.MOD_FormRules">
                <el-form-item label="组件类型" prop="modType">
                  <el-radio-group v-model="state.Module_Form.modType">
                    <el-radio label="vue">VUE组件</el-radio>
                    <el-radio label="url">外部地址</el-radio>
                    <el-radio label="vform">动态表单</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="组件编码" prop="modCode">
                  <el-input disabled v-model="state.Module_Form.modCode">
                    <template #suffix>
                      <v-title :value="'el#edit'" />
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item label="组件名称" prop="modName">
                  <el-input v-model="state.Module_Form.modName">
                    <template #suffix>
                      <v-title :value="'el#edit'" />
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item label="组件路径" prop="modPath">
                  <el-input v-model="state.Module_Form.modPath" v-if="state.Module_Form.modType !== 'vform'">
                    <template #suffix>
                      <v-title :value="'el#edit'" />
                    </template>
                  </el-input>
                  <v-select
                    v-else
                    v-model="state.Module_Form.modPath"
                    v-model:inputlabel="state.Module_Form.modPathName"
                    :url="pageUrl"
                    code="id"
                    label="name"
                    :params="{
                      pageNum: 1,
                      pageSize: 15,
                    }"
                  />
                </el-form-item>
                <el-form-item label="生效状态" prop="modState">
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#ff4949"
                    active-value="Y"
                    inactive-value="N"
                    v-model="state.Module_Form.modState"
                  >
                  </el-switch>
                </el-form-item>
              </el-form>
            </el-scrollbar>
            <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
              <el-button @click="state.M_FormVisible = false" size="small" style="width: 80px">取消</el-button>
              <el-button type="primary" @click="onSaveModule" :loading="state.menuSaveLoading" style="width: 80px"
                >保存</el-button
              >
            </div>
          </div>
        </v-window>
      </div>
    </div>
  </v-main>
</template>

<script setup>
  import { reactive, nextTick, onMounted, ref, getCurrentInstance } from 'vue'
  import { confirm, tool } from '@e-hit/shared--utils'
  import { usePagin } from '@e-hit/shared--hooks'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  const pageUrl = APP_GLOBAL.API['FORM_URL']['dynamicMetadataGetDynamicFormsMetadataPage']

  const appform = ref(null)
  const moduleForm = ref(null)

  const state = reactive({
    LOGON: null,
    CurApp: null,
    /*应用维护*/
    modulekeyword: '',
    formInline1: {
      keyword: '',
    },
    APP_FormVisible: false,
    menuSaveLoading: false,
    App_FormRules: {
      appCode: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      appName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    },
    App_Selection: [],
    App_Start: 0,
    App_PageSize: 20,
    App_Total: 0,
    App_CurPage: 1,
    App_Ary: [],
    App_Form: {
      appId: '',
      appCode: '',
      appName: '',
      appDesc: '',
      appIcon: '',
      appState: 'Y',
      appNo: '',
    },
    /*组件维护*/

    M_FormVisible: false,
    M_Selection: [],
    M_Start: 0,
    M_PageSize: 20,
    M_Total: 0,
    M_CurPage: 1,
    Module_Ary: [],
    Module_Form: {
      appId: '',
      modId: '',
      modCode: '',
      modName: '',
      modPath: '',
      modState: 'Y',
      modType: '',
    },
    MOD_FormRules: {
      modCode: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      modName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
      modPath: [{ required: true, message: '请输入路径', trigger: 'blur' }],
    },
  })
  const App_SelectionChange = function (selection) {
    state.App_Selection = selection
  }
  const M_SelectionChange = function (selection) {
    state.M_Selection = selection
  }
  const onQueryApp = function () {
    state.appQueryLoading = true

    const url = APP_GLOBAL.API['BASIS']['app-store-query']
    const params = { keyword: state.formInline1.keyword, pageNum: state.pageNum, pageSize: state.pageSize } //
    proxy.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.App_Data = response.data
      })
      .finally(() => {
        state.appQueryLoading = false
      })
  }
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange } = usePagin(onQueryM)
  function onQueryM() {
    const url = APP_GLOBAL.API['BASIS']['app-module-query']
    const params = {
      appId: state.CurApp.appId,
      keyword: state.modulekeyword,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    }
    _this.$http.requestJSON('post', url, params).then((response) => {
      state.Module_Ary = response.data.records
      total.value = response.data.total
    })
  }
  const AppClickEvent = function (row) {
    state.CurApp = row
    onQueryM()
  }

  const onEditApp = function (row) {
    state.APP_FormVisible = true
    state.App_Form = { ...row }
  }

  const ModuleClick = function (row) {
    for (var k in state.Module_Form) {
      state.Module_Form[k] = row[k]
    }
  }

  const onEditModule = function (row) {
    ModuleClick(row)
    state.M_FormVisible = true
  }

  const onDelApp = function (row) {
    proxy.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action === 'confirm') {
          const url = APP_GLOBAL.API['BASIS']['app-store-delete']
          _this.$http.requestJSON('post', url, [row.appId]).then((res) => {
            if (res.data) {
              tool.message(res.message, 'success')
              onQueryApp()
            }
          })
        }
      },
    })
  }

  const onDelModule = function (row) {
    confirm('确定删除').then(() => {
      const url = APP_GLOBAL.API['BASIS']['app-module-delete']
      _this.$http.requestJSON('post', url, [row.modId]).then((response) => {
        tool.message(response.message, 'success')
        onQueryM()
      })
    })
  }
  const onAddApp = function () {
    state.APP_FormVisible = true
    for (var k in state.App_Form) {
      state.App_Form[k] = ''
    }
    state.App_Form.appState = 'Y'
  }
  const onAddModule = function () {
    if (!state.CurApp) {
      tool.message('请选择应用', 'error')
      return
    }
    for (var k in state.Module_Form) {
      state.Module_Form[k] = ''
    }
    state.Module_Form.appId = state.CurApp.appId
    state.Module_Form['modCode'] = tool.guid()
    state.Module_Form.modType = 'vue'
    state.Module_Form.modState = 'Y'
    state.M_FormVisible = true
  }
  const onSaveApp = async function () {
    await appform.value.validate((valid, fields) => {
      if (!valid) return

      state.sloading = true
      const url = APP_GLOBAL.API['BASIS']['app-store-update']
      _this.$http
        .requestJSON('post', url, state.App_Form)
        .then((response) => {
          if (response.data) {
            tool.message(response.message, 'success')
            state.APP_FormVisible = false
            onQueryApp()
          }
        })
        .finally(() => {
          state.sloading = false
        })
    })
  }

  const onSaveModule = async function () {
    await moduleForm.value.validate((valid, fields) => {
      console.log(`output->valid`, valid)
      if (!valid) return

      const url = APP_GLOBAL.API['BASIS']['app-module-save']
      state.menuSaveLoading = true
      proxy.$http
        .requestJSON('post', url, state.Module_Form)
        .then((response) => {
          if (response.data) {
            state.M_FormVisible = false
            tool.message(response.message, 'success')
            onQueryM()
          }
        })
        .finally(() => {
          state.menuSaveLoading = false
        })
    })
  }

  const App_SizeChange = function (val) {
    state.App_Start = 0
    state.App_PageSize = val
    onQueryApp()
  }
  const App_CurChange = function (page) {
    state.App_CurPage = page
    state.App_Start = (state.App_CurPage - 1) * state.App_PageSize
    onQueryApp()
  }
  const M_SizeChange = function (val) {
    state.M_Start = 0
    state.M_PageSize = val
    onQueryM()
  }
  const M_CurChange = function (page) {
    state.M_CurPage = page
    state.M_Start = (state.M_CurPage - 1) * state.M_PageSize
    onQueryM()
  }
  const Initializer = function () {
    onQueryApp()
  }
  Initializer()
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
    flex-shrink: 1;
  }
</style>
