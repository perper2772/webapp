<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div class="content flex-column" style="height: 100%; width: 40%">
      <div style="padding: 2px">
        <v-title text="服务目录" size="12" icon="el#Menu" style="height: 32px">
          <template #right> </template>
        </v-title>
        <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
          <div class="flex-row flex-center" style="height: 100%">
            <el-radio-group v-model="state.formInline.rootDir" @change="changeRoot" style="margin-left: 10px">
              <el-radio v-for="(item, index) in state.rootDir_Ary" :key="index" :value="item.value">{{ item.label }}</el-radio>
            </el-radio-group>
          </div>
          <div class="flex-row flex-center" style="height: 100%">
            <el-button @click="onAddFolder(null)" type="primary" icon="FolderAdd" style="font-size: 14px"></el-button>
          </div>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 76px)">
        <el-table
          :data="state.Folder_Ary"
          :tree-props="{ children: 'children' }"
          row-key="relativeDir"
          default-expand-all
          border
          @row-click="clickFolderEvent"
          @row-dblclick="dblclickFolderEvent"
          highlight-current-row
          :height="'100%'"
        >
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column prop="fileName" label="名称">
            <template #default="scope">
              <el-link
                v-if="scope.row.fileType == 'folder'"
                style="color: #000; font-size: 12px"
                @click="openFolder(scope.row.relativeDir)"
              >
                {{ scope.row.fileName }}</el-link
              >
              <el-link v-if="scope.row.fileType == 'file'" style="color: #000; font-size: 12px" @click="onEdit(scope.row)">
                {{ scope.row.fileName }}</el-link
              >
            </template>
          </el-table-column>
          <!--<el-table-column prop="relativeDir" label="路径" show-overflow-tooltip> </el-table-column>-->
          <el-table-column label="操作" fixed="right" width="120">
            <template #default="scope">
              <template v-if="scope.row.fileType == 'folder'">
                <el-button
                  @click="onAddFolder(scope.row)"
                  link
                  type="primary"
                  icon="FolderAdd"
                  style="font-size: 14px"
                ></el-button>
                <el-button
                  @click="onAddFile(scope.row)"
                  link
                  type="success"
                  icon="DocumentAdd"
                  style="font-size: 14px"
                ></el-button>
              </template>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <div class="content flex-column" style="height: 100%; width: 60%">
      <div style="padding: 2px">
        <v-title text="服务列表" size="12" icon="el#Menu" style="height: 32px">
          <template #right> </template>
        </v-title>
        <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
          <div class="flex-row flex-center" style="height: 100%">
            <div class="flex-row flex-center" style="width: auto; height: 100%">
              <!--
            <div class="icon-root">
              <el-link type="primary" @click="routeRoot" icon="HomeFilled" style="font-size: 16px"></el-link>

              <el-icon v-if="state.Folder_Ary.length > 0" class="el-breadcrumb__separator" :style="{ 'font-size': '14px' }">
                <ArrowRight />
              </el-icon>
            </div>
            <el-breadcrumb separator-icon="ArrowRight">
              <el-breadcrumb-item v-for="(item, index) in state.Folder_Ary" :key="index">
                <el-link type="primary" @click="routeFolder(index)"> {{ item }}</el-link>
              </el-breadcrumb-item>
            </el-breadcrumb>
            -->
            </div>
          </div>
          <div class="flex-row flex-center" style="height: 100%">
            <el-input
              v-model="state.formInline.keyword"
              style="width: 200px; margin-left: 10px"
              placeholder="关键字"
              @keyup.enter="dataFilter()"
              @input="dataFilter()"
            ></el-input>
            <el-radio-group v-model="state.viewType" @change="changeView" style="margin-left: 10px">
              <el-radio value="grid">表格</el-radio>
              <el-radio value="card">卡片</el-radio>
            </el-radio-group>
          </div>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 76px)">
        <template v-if="state.viewType == 'grid'">
          <el-table
            :data="state.File_Ary"
            default-expand-all
            border
            @row-click="clickEvent"
            @row-dblclick="dblclickEvent"
            highlight-current-row
            :height="'100%'"
          >
            <el-table-column type="index" width="45" label="序号"></el-table-column>
            <el-table-column prop="fileType" label="类型" width="50" align="center">
              <template #default="scope">
                <el-icon v-if="scope.row.fileType == 'folder'" color="#409EFF" size="14px"><FolderOpened /></el-icon>
                <el-icon v-else color="#00DD00" size="14px"><Document /></el-icon>
              </template>
            </el-table-column>
            <el-table-column prop="fileName" label="名称" width="300">
              <template #default="scope">
                <el-link
                  v-if="scope.row.fileType == 'folder'"
                  style="color: #000; font-size: 12px"
                  @click="openFolder(scope.row.relativeDir)"
                >
                  {{ scope.row.fileName }}</el-link
                >
                <el-link v-if="scope.row.fileType == 'file'" style="color: #000; font-size: 12px" @click="onEdit(scope.row)">
                  {{ scope.row.fileName }}</el-link
                >
              </template>
            </el-table-column>
            <el-table-column prop="relativeDir" label="路径" show-overflow-tooltip> </el-table-column>
            <el-table-column label="操作" fixed="right" width="120">
              <template #default="scope">
                <template v-if="scope.row.fileType == 'folder'">
                  <el-button
                    @click="onAddFolder(scope.row)"
                    link
                    type="primary"
                    icon="FolderAdd"
                    style="font-size: 14px"
                  ></el-button>
                  <el-button
                    @click="onAddFile(scope.row)"
                    link
                    type="success"
                    icon="DocumentAdd"
                    style="font-size: 14px"
                  ></el-button>
                </template>
                <template v-if="scope.row.fileType == 'file'">
                  <el-button @click="onDel(scope.row)" link type="danger" icon="DeleteFilled" style="font-size: 14px"></el-button>
                  <el-button @click="onEdit(scope.row)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
                  <el-button @click="onExec(scope.row)" link type="success" icon="Promotion" style="font-size: 14px"></el-button>
                </template>
              </template>
            </el-table-column>
          </el-table>
        </template>
        <template v-else>
          <el-scrollbar style="width: 100%; height: 100%" class="border">
            <VueDraggable
              v-model="state.File_Ary"
              :disabled="state.disabled"
              :animation="150"
              ghostClass="ghost"
              class="file-list"
            >
              <v-card
                v-for="(item, index) in state.File_Ary"
                :key="index"
                @click="clickEvent(item)"
                @dblclick="dblclickEvent(item)"
                :id="item.relativeDir"
                width="150px"
                height="140px"
                :class="{
                  'file-card': true
                }"
              >
                <template #header>
                  <div
                    :class="{
                      'file-header': true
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
                    <el-icon v-if="item.fileType == 'folder'" color="#409EFF" size="64px"><FolderOpened /></el-icon>
                    <el-icon v-else color="#00DD00" size="64px"><Document /></el-icon>
                  </div>
                </div>
                <template #footer>
                  <div class="flex-row" style="width: 100%; height: 100%; justify-content: flex-end; align-items: center">
                    <template v-if="item.fileType == 'folder'">
                      <el-button @click="onAddFolder(item)" link type="primary" icon="FolderAdd"></el-button>
                      <el-button @click="onAddFile(item)" link type="success" icon="DocumentAdd"></el-button>
                    </template>
                    <template v-if="item.fileType == 'file'">
                      <el-button @click="onDel(item)" link type="danger" icon="DeleteFilled"></el-button>
                      <el-button @click="onEdit(item)" link type="primary" icon="Edit"></el-button>
                      <el-button @click="onExec(item)" link type="success" icon="Promotion"></el-button>
                    </template>
                  </div>
                </template>
              </v-card>
            </VueDraggable>
          </el-scrollbar>
        </template>

        <div class="pagination-bar border">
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
    </div>

    <v-window
      v-if="state.Folder_FormVisible"
      v-model="state.Folder_FormVisible"
      modal
      :init-height="state.wheight1"
      :init-width="state.wwidth1"
    >
      <template #head>
        <div>新增目录</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.Folder_Form"
            :rules="state.Folder_FormRules"
            label-width="80px"
            class=""
            onsubmit="return false;"
          >
            <el-form-item label="目录名称" prop="fileName" label-width="100px">
              <el-input v-model="state.Folder_Form.fileName" style="width: 100%"></el-input>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button type="primary" @click="state.Folder_FormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="onSaveFolder" style="width: 80px">保存</el-button>
        </div>
      </div>
    </v-window>

    <v-window
      v-if="state.File_FormVisible"
      v-model="state.File_FormVisible"
      modal
      :init-height="state.wheight2"
      :init-width="state.wwidth2"
    >
      <template #head>
        <div>程序编辑</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <div style="padding: 2px; height: 30px">
          <el-form :inline="true" :model="state.File_Form" class="demo-form-inline">
            <el-form-item label="文件名称">
              <el-input v-model="state.File_Form.fileName" style="width: 200px" placeholder="文件名称" />
            </el-form-item>
            <el-form-item label="文件类型">
              <el-select v-model="state.File_Form.fileType" placeholder="文件类型" style="width: 80px">
                <el-option label="xml" value="xml" />
              </el-select>
            </el-form-item>
          </el-form>
        </div>
        <div style="width: 100%; height: calc(100% - 80px); padding: 2px">
          <CodeMirror
            v-model:code="state.File_Form.script"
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
  import { VWindow, VIcon, VTitle, VCard } from '@e-hit/shared--modules'
  import { http, tool } from '@e-hit/shared--utils'
  import { VueDraggable } from 'vue-draggable-plus'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()

  import CodeMirror from './components/CodeMirror.vue'

  const state = reactive({
    viewType: 'grid', //grid card
    wheight1: '180px',
    wwidth1: '300px',
    wheight2: '200px',
    wwidth2: '400px',
    total: 0,
    pageSize: 10,
    curPage: 1,
    rootDir_Ary: [],
    Folder_Ary: [],
    CurFolder: null,
    Folder_FormVisible: false,
    Folder_FormRules: {
      FOLDER_NAME: [{ required: true, message: '请输入', trigger: 'blur' }]
    },
    Folder_Form: {
      fileName: ''
    },
    File_FormVisible: false,
    formInline: {
      keyword: '',
      relativeDir: '',
      rootDir: ''
    },
    Original: [],
    File_Ary: [],
    CurFile: null,
    CurType: null, // new edit
    File_Form: {
      fileName: '',
      fileType: 'xml',
      script: ''
    }
  })
  const changeView = function (val) {
    onQuery()
  }
  const changeRoot = function (val) {
    state.formInline.root = val
    state.formInline.relativeDir = ''
    onQuery()
  }

  const clickFolderEvent = function (row) {
    state.CurFolder = row
    if (row && row.fileType == 'folder') {
      openFolder(row['relativeDir'])
    }
  }
  const dblclickFolderEvent = function (row) {}
  const openFolder = function (relativeDir) {
    //生成路径
    //state.Folder_Ary = relativeDir.split('/')
    state.formInline.relativeDir = relativeDir
    onQuery()
  }

  const clickEvent = function (row) {
    state.CurFile = row
  }
  const dblclickEvent = function (row) {}

  /*
  const routeRoot = function () {
    state.Folder_Ary = []
    state.formInline.relativeDir = ''
    onQuery()
  }

  const routeFolder = function (index) {
    let subArray = state.Folder_Ary.slice(0, 1 + index)
    state.formInline.relativeDir = subArray.join('/')
    state.Folder_Ary = state.Folder_Ary.slice(0, 1 + index)
    onQuery()
  }
    */
  const getRoot = function () {
    const url = APP_GLOBAL.API['BASIS']['process-repo-folder-rootdir']
    http.request('post', url, {}).then((response) => {
      if (response.success == true) {
        state.rootDir_Ary = response.data

        nextTick(function () {
          state.formInline.rootDir = state.rootDir_Ary[0].value
          onQueryFolder()
        })
      } else {
        tool.message(response.message, 'error')
      }
    })
  }
  const onQueryFolder = function () {
    const url = APP_GLOBAL.API['BASIS']['process-repo-folder-list']
    const params = {
      rootDir: state.formInline.rootDir,
      relativeDir: '' //state.formInline.relativeDir
    }
    http.request('post', url, params).then((response) => {
      console.log(response)
      if (response.success == true) {
        state.Folder_Ary = tool.conv2Tree(response.data, 'relativeDir', 'fileParentDir', '')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const onQuery = function () {
    const url = APP_GLOBAL.API['BASIS']['process-repo-file-list']
    const params = {
      rootDir: state.formInline.rootDir,
      relativeDir: state.formInline.relativeDir
    }
    http.request('post', url, params).then((response) => {
      if (response.success == true) {
        console.log(response)
        state.Original = tool.conv2Tree(response.data, 'relativeDir', 'fileParentDir', state.formInline.relativeDir)
        state.Temp_Ary = state.Original
        handleData(state.Temp_Ary)
      } else {
        tool.message(response.message, 'error')
      }
    })
  }
  const dataFilter = function () {
    if (state.formInline.keyword) {
      //关键字查询显示下级目录
      let treeArr = JSON.parse(JSON.stringify(state.Original))
      let keyword = state.formInline.keyword
      state.Temp_Ary = tool.tree2List(
        tool.filterTree({
          value: keyword,
          data: treeArr,
          prop: 'relativeDir',
          filter: true,
          callback: function (node) {
            //console.log(node)
          }
        })
      )
    } else {
      state.Temp_Ary = state.Original
    }
    handleData(state.Temp_Ary)
  }
  const onAddFolder = function (row) {
    for (var k in state.Folder_Form) {
      state.Folder_Form[k] = ''
    }
    let relativeDir = ''
    if (row && row['relativeDir']) {
      relativeDir = row['relativeDir']
    } else {
      relativeDir = state.Folder_Ary.join('/')
    }
    openFolder(relativeDir)
    state.Folder_FormVisible = true
  }
  const onSaveFolder = function (row) {
    const url = APP_GLOBAL.API['BASIS']['proc-install-mkdir']
    const params = {
      rootDir: state.formInline.rootDir,
      relativeDir: state.formInline.relativeDir,
      name: state.Folder_Form['fileName']
    }
    console.log(params)
    http
      .request('post', url, params)
      .then((response) => {
        if (response.success) {
          tool.message(response.message, 'success')
          onQuery()
          state.Folder_FormVisible = false
        } else {
          tool.message(response.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }

  const onAddFile = function (row) {
    let relativeDir = ''
    if (row && row['relativeDir']) {
      relativeDir = row['relativeDir']
    } else {
      relativeDir = state.Folder_Ary.slice(1, state.Folder_Ary.length).join('/')
    }
    openFolder(relativeDir)

    state.CurType = 'new'
    state.CurFile = null
    state.File_Form.fileName = ''
    state.File_Form.script = ''
    state.File_FormVisible = true
  }

  const onEdit = function (row) {
    state.CurType = 'edit'
    state.CurFile = row
    state.File_Form.fileName = row['relativeDir']

    state.File_FormVisible = true
    const url = APP_GLOBAL.API['BASIS']['proc-install-read']
    const params = {
      path: row['filePath']
    }
    http.request('post', url, params).then((response) => {
      state.File_Form.script = tool.DecryptDES(response, '01234567')
    })
  }
  const onSaveFile = function () {
    if (state.CurType == 'new') {
      const url = APP_GLOBAL.API['BASIS']['proc-install-upload']
      const params = {
        rootDir: state.formInline.rootDir,
        relativeDir: state.formInline.relativeDir,
        name: state.File_Form.fileName + '.' + state.File_Form.fileType,
        script: tool.EncryptDES(state.File_Form.script, '01234567')
      }
      console.log(params)
      http.request('post', url, params).then((response) => {
        if (response.success == true) {
          tool.message(response.message, 'success')
          onQuery()
          state.File_FormVisible = false
        } else {
          tool.message(response.message, 'error')
        }
      })
    }
    if (state.CurType == 'edit') {
      const url = APP_GLOBAL.API['BASIS']['proc-install-save']
      const params = {
        path: state.CurFile['filePath'],
        script: tool.EncryptDES(state.File_Form.script, '01234567')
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

  const onDel = function (row) {
    tool
      .confirm('确定卸载?')
      .then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASIS']['proc-install-remove']
        const params = {
          rootDir: row['rootDir'],
          relativeDir: row['relativeDir']
        }
        console.log(params)
        http
          .request('post', url, params)
          .then((res) => {
            if (res.success == true) {
              tool.message(res.message, 'success')
              onQuery()
            } else {
              tool.message(res.message, 'error')
            }
          })
          .catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error')
          })
      })
      .catch((err) => {
        console.log('取消')
      })
  }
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
    getRoot()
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
  :deep(.el-radio) {
    margin-right: 8px;
  }
  .icon-root {
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .file-list {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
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
    display: -webkit-flex; /* Safari */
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
    display: -webkit-flex; /* Safari */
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
    display: -webkit-flex; /* Safari */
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
    display: -webkit-flex; /* Safari */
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
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-content: center;
    align-items: center;
    border-top: 0;
  }
</style>
