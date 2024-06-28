<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div style="width: 35%; height: 100%">
      <div style="padding: 2px">
        <div class="v-table-toolbar border-bottom">
          <el-input
            v-model="state.formInline1.keyword"
            style="width: 150px"
            placeholder="关键字"
            @keyup.enter="onQueryApp()"
          ></el-input>
          <el-button type="primary" style="margin-left: 15px" @click="onQueryApp">查 询</el-button>
          <el-button type="primary" @click="onAddApp">新 增</el-button>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 36px)">
        <el-table
          :data="state.App_Ary"
          border
          @selection-change="App_SelectionChange"
          @row-click="AppClickEvent"
          highlight-current-row
          :height="'100%'"
        >
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column
            prop="APP_CODE"
            label="应用编码"
            width="120"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="APP_NAME"
            label="应用名称"
            width="120"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column prop="APP_STATE" label="生效状态"></el-table-column>
          <el-table-column label="操作" fixed="right" width="80">
            <template #default="scope">
              <el-button @click="onDelApp(scope.row)" link type="danger" icon="delete"></el-button>
              <el-button @click="onEditApp(scope.row)" link type="primary" icon="edit"></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          small
          background
          @size-change="App_SizeChange"
          @current-change="App_CurChange"
          :current-page="state.App_CurPage"
          :page-sizes="[10, 20, 30, 40]"
          :page-size="state.App_PageSize"
          layout="sizes, prev, pager, next,total"
          :total="state.App_Total"
        >
        </el-pagination>
        <v-window
          v-if="state.App_FormVisible"
          v-model="state.App_FormVisible"
          modal
          :init-height="state.wheight1"
          :init-width="state.wwidth1"
        >
          <template #head>
            <div>应用配置</div>
          </template>
          <div class="flex-column" style="width: 100%; height: 100%">
            <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
              <el-form
                :model="state.App_Form"
                :rules="state.App_FormRules"
                label-width="0px"
                class=""
                onsubmit="return false;"
              >
                <el-form-item label-width="0px">
                  <el-row style="width: 100%">
                    <el-col :span="12">
                      <el-form-item label="应用编码" prop="APP_CODE" label-width="100px">
                        <el-input
                          v-model="state.App_Form.APP_CODE"
                          size="small"
                          style="width: 100%"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="应用名称" prop="APP_NAME" label-width="100px">
                        <el-input
                          v-model="state.App_Form.APP_NAME"
                          size="small"
                          style="width: 100%"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item label="应用说明" prop="APP_DESC" label-width="100px">
                  <el-input type="textarea" v-model="state.App_Form.APP_DESC"></el-input>
                </el-form-item>
                <el-form-item label-width="0px">
                  <el-row style="width: 100%">
                    <el-col :span="12">
                        <el-form-item label="应用序号" prop="APP_NO" label-width="100px">
                        <el-input v-model="state.App_Form.APP_NO" size="small"></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="生效状态" prop="APP_STATE" label-width="100px">
                        <el-switch
                          active-color="#13ce66"
                          inactive-color="#ff4949"
                          active-value="Y"
                          inactive-value="N"
                          v-model="state.App_Form.APP_STATE"
                        >
                        </el-switch>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item label="应用图标" label-width="100px">
                        <v-icon-option
                          v-model="state.App_Form.APP_ICON"
                          size="16px"
                          :color="theme.color"
                        ></v-icon-option>
                 </el-form-item>

              </el-form>
            </el-scrollbar>
            <div
              class="flex-row border-bottom"
              style="justify-content: center; align-items: center; height: 40px; padding: 5px"
            >
              <el-button @click="state.App_FormVisible = false" size="small" style="width: 80px"
                >取消</el-button
              >
              <el-button type="primary" @click="onSaveApp" size="small" style="width: 80px">保存</el-button>
            </div>
          </div>
        </v-window>
      </div>
    </div>
    <div style="width: 65%; height: 100%">
      <div style="padding: 2px">
        <div class="v-table-toolbar border-bottom">
          <el-input
            v-model="state.formInline2.keyword"
            size="small"
            style="width: 150px"
            placeholder="关键字"
            @keyup.enter="onQueryM()"
          ></el-input>
          <el-button type="primary" style="margin-left: 4px" size="small" @click="onQueryM">查询</el-button>
          <el-button type="primary" size="small" @click="onAddModule">新增</el-button>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 36px)">
        <el-table
          :data="state.M_Ary"
          row-key="MOD_ID"
          :height="'100%'"
          border
          default-expand-all
          @selection-change="M_SelectionChange"
          highlight-current-row
          
        >
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column prop="MOD_CODE" label="组件编码" width="200" show-overflow-tooltip></el-table-column>
          <el-table-column prop="MOD_NAME" label="组件名称" width="200" show-overflow-tooltip>
            <template #default="scope">
              <span :style="{ color: scope.row['MOD_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{
                scope.row['MOD_NAME']
              }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="MOD_TYPE" label="组件类型" width="80"></el-table-column>
          <el-table-column prop="MOD_PATH" label="组件路径" show-overflow-tooltip> </el-table-column>
          <el-table-column label="操作" fixed="right" width="80">
            <template #default="scope">
              <el-button
                @click="onDelModule(scope.row)"
                link
                type="danger"
                icon="delete"
                size="small"
              ></el-button>
              <el-button
                @click="onEditModule(scope.row)"
                link
                type="primary"
                icon="edit"
                size="small"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          small
          background
          @size-change="M_SizeChange"
          @current-change="M_CurChange"
          :current-page="state.M_CurPage"
          :page-sizes="[20, 50, 100]"
          :page-size="state.M_PageSize"
          layout="sizes, prev, pager, next,total"
          :total="state.M_Total"
        >
        </el-pagination>
      </div>
      <!-- 表单窗口 -->
      <v-window
        v-if="state.M_FormVisible"
        v-model="state.M_FormVisible"
        modal
        :init-height="state.wheight1"
        :init-width="state.wwidth1"
      >
        <template #head>
          <div>组件配置</div>
        </template>
        <div class="flex-column" style="width: 100%; height: 100%">
          <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
            <el-form label-width="80px" onsubmit="return false;">
              <el-form-item label="组件类型" prop="MOD_TYPE">
                <el-radio-group v-model="state.M_Form.MOD_TYPE" >
                    <el-radio label="VUE组件" value="vue" border />
                    <el-radio label="外部地址" value="url" border />
                </el-radio-group>
              </el-form-item>
              <el-form-item label="组件编码" prop="MOD_CODE">
                <el-input disabled v-model="state.M_Form.MOD_CODE" size="small">
                  <template #suffix>
                    <el-icon class="el-input__icon">
                      <edit />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="组件名称" prop="MOD_NAME">
                <el-input v-model="state.M_Form.MOD_NAME" size="small">
                  <template #suffix>
                    <el-icon class="el-input__icon">
                      <edit />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="组件路径" prop="MOD_PATH">
                <el-input v-model="state.M_Form.MOD_PATH" size="small">
                  <template #suffix>
                    <el-icon class="el-input__icon">
                      <edit />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="生效状态" prop="MOD_STATE">
                <el-switch
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  active-value="Y"
                  inactive-value="N"
                  v-model="state.M_Form.MOD_STATE"
                >
                </el-switch>
              </el-form-item>
            </el-form>
          </el-scrollbar>
          <div
            class="flex-row border-bottom"
            style="justify-content: center; align-items: center; height: 40px; padding: 5px"
          >
            <el-button @click="state.M_FormVisible = false" size="small" style="width: 80px"
              >取消</el-button
            >
            <el-button type="primary" @click="onSaveModule" size="small" style="width: 80px">保存</el-button>
          </div>
        </div>
      </v-window>
    </div>
  </div>
</template>

<script setup>
  import { reactive, nextTick, onMounted } from 'vue'
  import {VWindow,VComboGrid,VIcon,VTitle,VIconOption} from '@e-hci/shared--modules'
  import { http, tool } from '@e-hci/shared--utils'
  import useTheme from "@e-hci/shared--hooks/src/use-theme";
  const {theme} =useTheme();
  const state = reactive({
    LOGON: null,
    wheight1: '400px',
    wwidth1: '400px',
    CurApp:null,
    /*应用维护*/
    formInline1: {
      keyword: ''
    },
    App_FormVisible: false,
    App_FormRules: {
      APP_CODE: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      APP_NAME: [{ required: true, message: '请输入名称', trigger: 'blur' }]
    },
    App_Selection: [],
    App_Start: 0,
    App_PageSize: 20,
    App_Total: 0,
    App_CurPage: 1,
    App_Ary: [],
    App_Form: {
      APP_ID: '',
      APP_CODE: '',
      APP_NAME: '',
      APP_DESC: '',
      APP_ICON: '',
      APP_STATE: 'Y',
      APP_NO: ''
    },
    /*组件维护*/
    formInline2: {
      keyword: ''
    },
    M_FormVisible: false,
    M_FormRules: {
      MOD_CODE: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      MOD_NAME: [{ required: true, message: '请输入名称', trigger: 'blur' }]
    },
    M_Selection: [],
    M_Start: 0,
    M_PageSize: 20,
    M_Total: 0,
    M_CurPage: 1,
    M_Ary: [],
    M_Form: {
      APP_ID: '',
      MOD_ID: '',
      MOD_CODE: '',
      MOD_NAME: '',
      MOD_PATH: '',
      MOD_STATE: 'Y',
      MOD_TYPE: ''
    }
  })
  const App_SelectionChange = function (selection) {
    state.App_Selection = selection
  }
  const M_SelectionChange = function (selection) {
    state.M_Selection = selection
  }
  const onQueryApp = function () {
    const url = APP_GLOBAL.API['BASE']['app-store-query']
    const params = {
      keyword: state.formInline1.keyword,
      start: state.App_Start,
      limit: state.App_PageSize
    }
    http.request('post', url, params).then((response) => {
      state.App_Ary = response.root
      state.App_Total = response.total
    })
  }
  const onQueryM = function () {
    const url = APP_GLOBAL.API['BASE']['app-module-query']
    const params = {
      app_id: state.CurApp.APP_ID,
      keyword: state.formInline2.keyword,
      start: state.M_Start,
      limit: state.M_PageSize
    }
    http.request('post', url, params).then((response) => {
      state.M_Ary = response.root
      state.M_Total = response.total
    })
  }
  const AppClickEvent = function (row) {
    state.CurApp=row;
    onQueryM()
  }
  const onEditApp = function (row) {
    for (var k in state.App_Form) {
      state.App_Form[k] = row[k]
    }
    state.App_FormVisible = true
  }
  const onEditModule = function (row) {
    for (var k in state.M_Form) {
      state.M_Form[k] = row[k]
    }
    state.M_FormVisible = true
  }
  const onDelApp = function (row) {
    let data = [row]
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASE']['app-store-delete']
        const params = { data: JSON.stringify(data) }
        http.request('post', url, params).then((response) => {
          tool.message(response.message, 'success')
          onQueryApp()
        })
      })
      .catch((err) => {
        console.log('取消')
      })
  }

  const onDelModule = function (row) {
    let data = [row]
    tool
      .confirm('确定删除')
      .then(() => {
        const url = APP_GLOBAL.API['BASE']['app-module-delete']
        const params = { data: JSON.stringify(data) }
        http.request('post', url, params).then((response) => {
          tool.message(response.message, 'success')
          onQueryM()
        })
      })
      .catch((err) => {
        console.log('取消')
      })
  }
  const onAddApp = function () {
    for (var k in state.App_Form) {
      state.App_Form[k] = ''
    }
    //state.App_Form['APP_CODE'] = tool.guid()
    state.App_FormVisible = true
  }
  const onAddModule = function () {
    if(!state.CurApp){
        tool.message('请选择应用', 'error')
        return;
    }
    for (var k in state.M_Form) {
      state.M_Form[k] = ''
    }
    state.M_Form['APP_ID']=state.CurApp.APP_ID;
    state.M_Form['MOD_CODE'] = tool.guid()
    state.M_FormVisible = true
  }
  const onSaveApp = function () {
    const url = APP_GLOBAL.API['BASE']['app-store-save']
    const params = { data: JSON.stringify([state.App_Form]) }
    http
      .request('post', url, params)
      .then((response) => {
        if(response.success){
            tool.message(response.message, 'success')
            state.App_FormVisible = false
            onQueryApp()
        }else{
            tool.message(response.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const onSaveModule = function () {
    const url = APP_GLOBAL.API['BASE']['app-module-save']
    const params = { data: JSON.stringify([state.M_Form]) }
    http
      .request('post', url, params)
      .then((response) => {
        if(response.success){
            tool.message(response.message, 'success')
            state.M_FormVisible = false
            onQueryM()
        }else{
            tool.message(response.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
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
  const resize = function () {
    //设置表格和表单高度
    state.wheight1 = window.innerHeight * 0.6 + 'px'
    state.wwidth1 = window.innerWidth * 0.4 + 'px'
  }
  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    nextTick(function () {
      resize()
      onQueryApp()
    })
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
    flex-shrink: 1;
  }
</style>
