<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div style="padding: 2px; width: 100%">
      <v-title text="流程列表" size="12" icon="el#Menu" style="height: 32px">
        <template #right> </template>
      </v-title>
      <v-form>
        <v-form-item label="path" width="80%" label-width="80px">
          <el-link type="primary" icon="HomeFilled" style="font-size: 16px"></el-link>
          <!--
                <el-icon v-if="state.Folder_Ary.length > 0" class="el-breadcrumb__separator" :style="{ 'font-size': '14px' }">
                  <ArrowRight />
                </el-icon>
                <el-breadcrumb separator-icon="ArrowRight">
                  <el-breadcrumb-item v-for="(item, index) in state.formInline1.relativeDir.split('/')" :key="index">
                    <el-link type="primary"> {{ item }}</el-link>
                  </el-breadcrumb-item>
                </el-breadcrumb>
                -->
        </v-form-item>

        <v-form-item label="" width="20%" label-width="0px">
          <el-radio-group v-model="state.viewType" @change="changeView">
            <el-radio value="grid">表格</el-radio>
            <el-radio value="card">卡片</el-radio>
          </el-radio-group>
        </v-form-item>
        <v-form-item label="name" width="80%" label-width="80px">
          <el-input
            v-model="state.formInline2.keyword"
            style="width: 200px"
            placeholder="关键字"
            @keyup.enter="dataFilter"
            @input="dataFilter"
          ></el-input>
          <el-button @click="dataFilter" type="primary" icon="Search" style="margin-left: 10px"></el-button>
        </v-form-item>
        <v-form-item label="" width="20%" label-width="0px">
          <el-button @click="onLoadFile(null)" type="primary" icon="Position">发布</el-button>
          <el-button @click="onRemoveFile(null)" type="primary" icon="DeleteFilled">卸载</el-button>
        </v-form-item>
      </v-form>
    </div>
    <div class="flex-column" style="padding: 2px; height: calc(100% - 100px); width: 100%">
      <template v-if="state.viewType == 'grid'">
        <el-table
          :data="state.File_Ary"
          default-expand-all
          border
          @row-click="clickEvent"
          @row-dblclick="dblclickEvent"
          highlight-current-row
          @selection-change="File_SelectionChange"
          :height="'100%'"
          :width="'100%'"
        >
          <el-table-column type="selection" width="45"></el-table-column>
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column prop="flowName" label="流程名称" width="300" show-overflow-tooltip>
            <template #default="scope">
              <el-link v-if="scope.row.fileType == 'file'" style="color: #000; font-size: 12px" @click="onEditFile(scope.row)">
                {{ scope.row.flowName }}
              </el-link>
            </template>
          </el-table-column>
          <el-table-column prop="flowEnabled" label="激活时间" width="140"> </el-table-column>
          <el-table-column prop="flowPath" label="流程路径" show-overflow-tooltip> </el-table-column>
          <el-table-column label="操作" fixed="right" width="140">
            <template #default="scope">
              <el-tooltip class="box-item" effect="dark" content="编辑" placement="top">
                <el-button @click="onEditFile(scope.row)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="发布" placement="top">
                <el-button
                  @click="onLoadFile(scope.row)"
                  link
                  type="primary"
                  icon="Promotion"
                  style="font-size: 14px"
                ></el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="卸载" placement="top">
                <el-button
                  @click="onRemoveFile(scope.row)"
                  link
                  type="danger"
                  icon="DeleteFilled"
                  style="font-size: 14px"
                ></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-else>
        <el-scrollbar style="width: 100%; height: 100%" class="border">
          <VueDraggable v-model="state.File_Ary" :disabled="state.disabled" :animation="150" ghostClass="ghost" class="file-list">
            <v-card
              v-for="(item, index) in state.File_Ary"
              :key="index"
              @click="clickEvent(item)"
              @dblclick="dblclickEvent(item)"
              :id="item.relativeDir"
              width="150px"
              height="140px"
              :class="{
                'file-card': true,
              }"
            >
              <template #header>
                <div
                  :class="{
                    'file-header': true,
                  }"
                >
                  <el-tooltip :content="item.fileName" placement="bottom">
                    <div class="file-name">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.fileName }}</span>
                    </div>
                  </el-tooltip>
                </div>
              </template>
              <div class="flex-column file-info" style="width: 100%; overflow: hidden">
                <div class="file-icon">
                  <el-icon v-if="item.fileType == 'folder'" color="#409EFF" size="64px">
                    <FolderOpened />
                  </el-icon>
                  <el-icon v-else color="#00DD00" size="64px">
                    <Document />
                  </el-icon>
                </div>
              </div>
              <template #footer>
                <div class="flex-row" style="width: 100%; height: 100%; justify-content: flex-end; align-items: center">
                  <el-tooltip class="box-item" effect="dark" content="编辑" placement="top">
                    <el-button @click="onEditFile(item)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
                  </el-tooltip>
                  <el-tooltip class="box-item" effect="dark" content="发布" placement="top">
                    <el-button @click="onLoadFile(item)" link type="primary" icon="Promotion" style="font-size: 14px"></el-button>
                  </el-tooltip>

                  <el-tooltip class="box-item" effect="dark" content="卸载" placement="top">
                    <el-button
                      @click="onRemoveFile(item)"
                      link
                      type="danger"
                      icon="DeleteFilled"
                      style="font-size: 14px"
                    ></el-button>
                  </el-tooltip>
                </div>
              </template>
            </v-card>
          </VueDraggable>
        </el-scrollbar>
      </template>

      <div class="pagination-bar border" style="border-top: none">
        <el-pagination
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.curPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="state.pageSize"
          layout="total, sizes, prev, pager, next"
          :total="state.total"
        >
        </el-pagination>
      </div>
    </div>

    <v-window
      v-if="state.File_FormVisible"
      v-model="state.File_FormVisible"
      modal
      :init-height="state.wheight2"
      :init-width="state.wwidth2"
    >
      <template #head>
        <div>流程编辑</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <div style="padding: 2px; height: 30px">
          <el-form :inline="true" :model="state.File_Form" class="demo-form-inline">
            <el-form-item label="流程名称">
              <el-input v-model="state.File_Form.flowName" style="width: 200px" placeholder="文件名称" />
            </el-form-item>
          </el-form>
        </div>
        <div style="width: 100%; height: calc(100% - 80px); padding: 2px">
          <v-code-mirror
            v-model:code="state.File_Form.flowText"
            dark
            :codeStyle="{ width: '100%', height: '100%', fontSize: '16px' }"
            @ready="onReady"
            @change="onChange"
            @focus="onFocus"
            @blur="onBlur"
          />
        </div>
        <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.File_FormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="onSaveFile" style="width: 80px">保存</el-button>
        </div>
      </div>
    </v-window>
  </div>
</template>

<script setup>
  import { reactive, nextTick, onMounted } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { http, tool } from '@e-hit/shared--utils'
  import { VueDraggable } from 'vue-draggable-plus'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()

  //import VCodeMirror from './components/CodeMirror.vue'
  //统一封装
  import { VCodeMirror } from '@e-hit/shared--modules'

  const state = reactive({
    viewType: 'grid', //grid card
    wheight1: '180px',
    wwidth1: '300px',
    wheight2: '200px',
    wwidth2: '400px',
    total: 0,
    pageSize: 20,
    curPage: 1,
    Folder_Selection: [],
    File_FormVisible: false,
    formInline2: {
      keyword: '',
    },
    File_Original: [],
    File_Ary: [],
    CurFile: null,
    CurType: null, // new edit
    File_Form: {
      flowName: '',
      flowText: '',
    },
    File_Selection: [],
  })

  const File_SelectionChange = function (selection) {
    state.File_Selection = selection
  }

  const changeView = function (val) {
    onQueryFile()
  }

  const clickEvent = function (row) {
    state.CurFile = row
  }
  const dblclickEvent = function (row) {}

  const onQueryFile = function () {
    const url = APP_GLOBAL.API['BASIS']['flow-repo-file-list']
    const params = {
      enable: true,
      keyword: state.formInline2.keyword,
    }
    http.request('post', url, params).then((response) => {
      if (response.success == true) {
        state.Temp_Ary = response.data
        handleData(state.Temp_Ary)
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const dataFilter = function () {
    if (state.formInline2.keyword) {
      //关键字查询显示下级目录
      let treeArr = JSON.parse(JSON.stringify(state.File_Original))
      let keyword = state.formInline2.keyword
      state.Temp_Ary = tool.tree2List(
        tool.filterTree({
          value: keyword,
          data: treeArr,
          prop: 'flowName',
          filter: true,
          callback: function (node) {
            //console.log(node)
          },
        })
      )
    } else {
      state.Temp_Ary = state.File_Original
    }
    handleData(state.Temp_Ary)
  }

  const onAddFile = function (row) {
    state.CurType = 'new'
    state.CurFile = null
    state.File_Form.flowName = ''
    state.File_Form.flowText = ''
    state.File_FormVisible = true
  }

  const onRemoveFile = function (row) {
    let list = []
    if (row) {
      list.push(row['flowName'])
    } else {
      list = state.File_Selection.map((item) => {
        return item['flowName']
      })
    }
    if (list.length == 0) {
      tool.message('请选择卸载的服务', 'error')
      return
    }

    tool
      .confirm('确定卸载所选服务?')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['flow-repo-file-unload']
        const params = {
          list: list,
        }
        http.request('post', url, params).then((response) => {
          if (response.success) {
            tool.message(response.message, 'success')
            onQuery()
          } else {
            tool.message(response.message, 'error')
          }
        })
      })
      .catch((err) => {
        tool.message('取消操作', 'info')
      })
  }
  const onLoadFile = function (row) {
    let list = []
    if (row) {
      list.push(row['flowName'])
    } else {
      //list = state.File_Selection
      //遍历state.File_Selection 获取path
      list = state.File_Selection.map((item) => {
        return item['flowName']
      })
    }
    if (list.length == 0) {
      tool.message('请选择发布的服务', 'error')
      return
    }
    const url = APP_GLOBAL.API['BASIS']['flow-repo-file-load']
    const params = {
      list: list,
      cover: true,
    }
    http.request('post', url, params).then((response) => {
      console.log(response)
      if (response.success) {
        tool.message(response.message, 'success')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const onEditFile = function (row) {
    state.CurType = 'edit'
    state.CurFile = row
    state.File_Form.flowName = row['flowName']
    state.File_FormVisible = true
    const url = APP_GLOBAL.API['BASIS']['flow-repo-file-read']
    const params = {
      flowName: row['flowName'],
    }
    http.request('post', url, params).then((response) => {
      if (response.success) {
        state.File_Form.flowText = tool.DecryptDES(response.data, '01234567')
        tool.message(response.message, 'success')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const onSaveFile = function () {
    if (state.CurType == 'new') {
      const url = APP_GLOBAL.API['BASIS']['flow-repo-file-create']
      const params = {
        flowName: state.File_Form.flowName,
        flowText: tool.EncryptDES(state.File_Form.flowText, '01234567'),
      }
      http.request('post', url, params).then((response) => {
        if (response.success == true) {
          tool.message(response.message, 'success')
          onQueryFile()
          state.File_FormVisible = false
        } else {
          tool.message(response.message, 'error')
        }
      })
    }
    if (state.CurType == 'edit') {
      const url = APP_GLOBAL.API['BASIS']['flow-repo-file-update']
      const params = {
        flowName: state.CurFile['flowName'],
        flowText: tool.EncryptDES(state.File_Form.flowText, '01234567'),
      }
      http.request('post', url, params).then((response) => {
        if (response.success == true) {
          tool.message(response.message, 'success')
          state.File_FormVisible = false
        } else {
          tool.message(response.message, 'error')
        }
      })
    }
  }
  const onExec = function (row) {}

  const SizeChange = function (val) {
    state.pageSize = val
    handleData(state.Temp_Ary)
  }
  const CurChange = function (page) {
    state.curPage = page
    handleData(state.Temp_Ary)
  }
  const pagination = (page, pageSize, array) => {
    var offset = (page - 1) * pageSize
    return offset + pageSize >= array.length ? array.slice(offset, array.length) : array.slice(offset, offset + pageSize)
  }
  const handleData = (data) => {
    //本地分页
    state.File_Ary = pagination(state.curPage, state.pageSize, data)
    state.total = data.length
  }
  function onReady(payload) {
    //console.log('ready:', payload)
  }
  function onChange(value, viewUpdate) {
    state.File_Form.origin = value
    //console.log('change:', value)
    //console.log('change:', viewUpdate)
  }
  function onFocus(viewUpdate) {
    //console.log('focus:', viewUpdate)
  }
  function onBlur(viewUpdate) {
    //console.log('blur:', viewUpdate)
  }

  const resize = function () {
    state.wheight2 = window.innerHeight * 0.9 + 'px'
    state.wwidth2 = window.innerWidth * 0.9 + 'px'
  }

  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    resize()
    onQueryFile()
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  @import '../../styles/repo_state.scss';
  .content {
    height: 100%;
    width: 100%;
    flex-shrink: 1;
  }

  :deep(.el-radio) {
    margin-right: 8px;
  }

  .icon-root {
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .file-list {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-content: flex-start;
    height: 100%;
    width: 100%;
  }

  .file-card {
    margin-top: 10px;
    margin-left: 10px;
  }

  .file-header {
    width: 100%;
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }

  .file-name {
    width: 100%;
    height: 100%;
    padding: 2px;
    font-weight: 700;
    font-size: 14px;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .file-info {
    width: 100%;
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .file-icon {
    width: 64px;
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: center;
    align-content: center;
    align-items: center;
  }

  .pagination-bar {
    height: 32px;
    width: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-content: center;
    align-items: center;
    border-top: 0;
  }
</style>
