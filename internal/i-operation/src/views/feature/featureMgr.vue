<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div class="content flex-column" style="height: 100%; width: 40%">
      <div style="padding: 2px">
        <v-title text="服务目录" size="12" icon="el#Menu" style="height: 32px">
          <template #right> </template>
        </v-title>
        <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
          <div class="flex-row flex-center" style="height: 100%">
            <el-radio-group v-model="state.formInline1.rootDir" style="margin-left: 10px">
              <el-radio v-for="(item, index) in state.rootDir_Ary" :key="index" :value="item.value" @click="changeRoot(item)">{{
                item.label
              }}</el-radio>
            </el-radio-group>
          </div>
        </div>
        <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
          <div class="flex-row flex-center" style="height: 100%">
            <el-input
              v-model="state.formInline1.keyword"
              style="width: 150px; margin-left: 10px"
              placeholder="关键字"
              @keyup.enter="folderFilter()"
              @input="folderFilter()"
            ></el-input>
            <el-button
              @click="onQueryFolder(null)"
              type="primary"
              icon="Search"
              style="font-size: 14px; margin-left: 10px"
            ></el-button>
          </div>
          <div class="flex-row flex-center" style="height: 100%">
            <template v-if="state.formInline1.rootDirType == 'storage'">
              <el-button @click="onDeployFolder(null)" type="primary" icon="Position" style="font-size: 14px">发布</el-button>
              <el-button @click="onAddFolder(null)" type="primary" icon="FolderAdd" style="font-size: 14px">新增</el-button>
            </template>
            <template v-if="state.formInline1.rootDirType == 'deploy'">
              <el-button @click="onRemoveFolder(null)" type="primary" icon="FolderDelete" style="font-size: 14px">删除</el-button>
              <el-button @click="onUninstallFolder(null)" type="primary" icon="DocumentDelete" style="font-size: 14px"
                >卸载</el-button
              >
            </template>
          </div>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 108px)">
        <el-table
          :data="state.Folder_Ary"
          :tree-props="{ children: 'children' }"
          row-key="relativeDir"
          default-expand-all
          border
          @row-click="clickFolderEvent"
          @row-dblclick="dblclickFolderEvent"
          highlight-current-row
          @selection-change="Folder_SelectionChange"
          :height="'100%'"
        >
          <el-table-column type="selection" width="45"></el-table-column>
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column prop="fileName" label="目录名称">
            <template #default="scope">
              <el-link
                v-if="scope.row.fileType == 'folder'"
                style="color: #000; font-size: 12px"
                @click="openFolder(scope.row.relativeDir)"
              >
                {{ scope.row.fileName }}</el-link
              >
              <el-link v-if="scope.row.fileType == 'file'" style="color: #000; font-size: 12px" @click="onEditFile(scope.row)">
                {{ scope.row.fileName }}</el-link
              >
            </template>
          </el-table-column>
          <el-table-column prop="fileState" label="状态" width="80">
            <template #default="scope">
              <span :style="{ color: scope.row.fileState == 'Installed' ? '#67C23A' : '#E6A23C' }" size="14px">{{
                scope.row.fileState
              }}</span>
            </template>
          </el-table-column>
          <!--<el-table-column prop="relativeDir" label="路径" show-overflow-tooltip> </el-table-column>-->
          <el-table-column label="操作" fixed="right" width="100">
            <template #default="scope">
              <template v-if="state.formInline1.rootDirType == 'storage'">
                <el-tooltip class="box-item" effect="dark" content="新增子目录" placement="top">
                  <el-button
                    @click="onAddFolder(scope.row)"
                    link
                    type="primary"
                    icon="FolderAdd"
                    style="font-size: 14px"
                  ></el-button>
                </el-tooltip>
                <el-tooltip class="box-item" effect="dark" content="新增服务" placement="top">
                  <el-button
                    @click="onAddFile(scope.row)"
                    link
                    type="primary"
                    icon="DocumentAdd"
                    style="font-size: 14px"
                  ></el-button>
                </el-tooltip>
                <el-tooltip class="box-item" effect="dark" content="发布服务" placement="top">
                  <el-button
                    @click="onDeployFolder(scope.row)"
                    link
                    type="primary"
                    icon="Promotion"
                    style="font-size: 14px"
                  ></el-button>
                </el-tooltip>
              </template>
              <template v-if="state.formInline1.rootDirType == 'deploy'">
                <el-tooltip
                  v-if="state.formInline1.rootDirType == 'deploy'"
                  class="box-item"
                  effect="dark"
                  content="删除目录"
                  placement="top"
                >
                  <el-button
                    @click="onRemoveFolder(scope.row)"
                    link
                    type="danger"
                    icon="FolderDelete"
                    style="font-size: 14px"
                  ></el-button>
                </el-tooltip>

                <el-tooltip
                  v-if="state.formInline1.rootDirType == 'deploy'"
                  class="box-item"
                  effect="dark"
                  content="卸载服务"
                  placement="top"
                >
                  <el-button
                    @click="onUninstallFolder(scope.row)"
                    link
                    type="danger"
                    icon="DocumentDelete"
                    style="font-size: 14px"
                  ></el-button>
                </el-tooltip>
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
              <div class="icon-root">
                <el-link type="primary" icon="HomeFilled" style="font-size: 16px"></el-link>
                <el-icon v-if="state.Folder_Ary.length > 0" class="el-breadcrumb__separator" :style="{ 'font-size': '14px' }">
                  <ArrowRight />
                </el-icon>
              </div>
              <el-breadcrumb separator-icon="ArrowRight">
                <el-breadcrumb-item v-for="(item, index) in state.formInline1.relativeDir.split('/')" :key="index">
                  <el-link type="primary"> {{ item }}</el-link>
                </el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </div>
          <div class="flex-row flex-center" style="height: 100%">
            <el-radio-group v-model="state.viewType" @change="changeView" style="margin-left: 10px">
              <el-radio value="grid">表格</el-radio>
              <el-radio value="card">卡片</el-radio>
            </el-radio-group>
          </div>
        </div>
        <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
          <div class="flex-row flex-center" style="height: 100%">
            <el-input
              v-model="state.formInline2.keyword"
              style="width: 200px; margin-left: 10px"
              placeholder="关键字"
              @keyup.enter="dataFilter"
              @input="dataFilter"
            ></el-input>
            <el-button @click="dataFilter" type="primary" icon="Search" style="font-size: 14px; margin-left: 10px"></el-button>
          </div>
          <div class="flex-row flex-center" style="height: 100%">
            <template v-if="state.formInline1.rootDirType == 'storage'">
              <el-button @click="onDeployFile(null)" type="primary" icon="Position" style="font-size: 14px">发布</el-button>
            </template>
            <template v-if="state.formInline1.rootDirType == 'deploy'">
              <el-button @click="onRemoveFile(null)" type="primary" icon="DeleteFilled" style="font-size: 14px">卸载</el-button>
            </template>
          </div>
        </div>
      </div>
      <div class="flex-column" style="padding: 2px; height: calc(100% - 108px)">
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
          >
            <el-table-column type="selection" width="45"></el-table-column>
            <el-table-column type="index" width="45" label="序号"></el-table-column>
            <el-table-column prop="fileName" label="名称" show-overflow-tooltip>
              <template #default="scope">
                <el-link
                  v-if="scope.row.fileType == 'folder'"
                  style="color: #000; font-size: 12px"
                  @click="openFolder(scope.row.relativeDir)"
                >
                  {{ scope.row.fileName }}</el-link
                >
                <el-link v-if="scope.row.fileType == 'file'" style="color: #000; font-size: 12px" @click="onEditFile(scope.row)">
                  {{ scope.row.fileName }}</el-link
                >
              </template>
            </el-table-column>
            <el-table-column prop="fileExtension" label="类型" width="50" align="center"></el-table-column>
            <!--<el-table-column prop="relativeDir" label="路径" show-overflow-tooltip> </el-table-column>-->
            <el-table-column label="操作" fixed="right" width="120">
              <template #default="scope">
                <template v-if="state.formInline1.rootDirType == 'storage'">
                  <el-tooltip class="box-item" effect="dark" content="编辑服务" placement="top">
                    <el-button @click="onEditFile(scope.row)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
                  </el-tooltip>
                  <el-tooltip class="box-item" effect="dark" content="发布服务" placement="top">
                    <el-button
                      @click="onDeployFile(scope.row)"
                      link
                      type="primary"
                      icon="Promotion"
                      style="font-size: 14px"
                    ></el-button>
                  </el-tooltip>
                </template>
                <template v-if="state.formInline1.rootDirType == 'deploy'">
                  <el-tooltip class="box-item" effect="dark" content="卸载服务" placement="top">
                    <el-button
                      @click="onRemoveFile(scope.row)"
                      link
                      type="danger"
                      icon="DeleteFilled"
                      style="font-size: 14px"
                    ></el-button>
                  </el-tooltip>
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
                    <template v-if="state.formInline1.rootDirType == 'storage'">
                      <el-tooltip class="box-item" effect="dark" content="编辑服务" placement="top">
                        <el-button @click="onEditFile(item)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
                      </el-tooltip>
                      <el-tooltip class="box-item" effect="dark" content="发布服务" placement="top">
                        <el-button
                          @click="onDeployFile(item)"
                          link
                          type="primary"
                          icon="Promotion"
                          style="font-size: 14px"
                        ></el-button>
                      </el-tooltip>
                    </template>
                    <template v-if="state.formInline1.rootDirType == 'deploy'">
                      <el-tooltip class="box-item" effect="dark" content="卸载服务" placement="top">
                        <el-button
                          @click="onRemoveFile(item)"
                          link
                          type="danger"
                          icon="DeleteFilled"
                          style="font-size: 14px"
                        ></el-button>
                      </el-tooltip>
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
        <div>服务编辑</div>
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
          <v-code-mirror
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
    rootDir_Ary: [],
    Folder_Original: [],
    Folder_Ary: [],
    CurFolder: null,
    Folder_FormVisible: false,
    Folder_FormRules: {
      FOLDER_NAME: [{ required: true, message: '请输入', trigger: 'blur' }],
    },
    Folder_Form: {
      fileName: '',
    },
    Folder_Selection: [],
    File_FormVisible: false,
    formInline1: {
      keyword: '',
      relativeDir: '',
      rootDir: '',
      rootDirType: 'storage',
    },
    formInline2: {
      keyword: '',
    },
    File_Original: [],
    File_Ary: [],
    CurFile: null,
    CurType: null, // new edit
    File_Form: {
      fileName: '',
      fileType: 'xml',
      script: '',
    },
    File_Selection: [],
  })

  const Folder_SelectionChange = function (selection) {
    state.Folder_Selection = selection
  }
  const File_SelectionChange = function (selection) {
    state.File_Selection = selection
  }

  const changeView = function (val) {
    onQuery()
  }
  const changeRoot = function (item) {
    state.formInline1.rootDir = item.value
    state.formInline1.rootDirType = item.label
    state.formInline1.relativeDir = ''
    onQueryFolder()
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
    state.formInline1.relativeDir = relativeDir
    onQueryFile()
  }

  const clickEvent = function (row) {
    state.CurFile = row
  }
  const dblclickEvent = function (row) {}

  const getRoot = function () {
    const url = APP_GLOBAL.API['BASIS']['process-repo-folder-rootdir']
    http.request('post', url, {}).then((response) => {
      console.log(response)
      if (response.success == true) {
        state.rootDir_Ary = response.data
        nextTick(function () {
          state.formInline1.rootDir = state.rootDir_Ary[0].value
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
      rootDir: state.formInline1.rootDir,
      relativeDir: '', //state.formInline1.relativeDir
    }
    http.request('post', url, params).then((response) => {
      if (response.success == true) {
        state.Folder_Original = tool.conv2Tree(response.data, 'relativeDir', 'fileParentDir', '')
        folderFilter()
        onQueryFile()
      } else {
        state.Folder_Ary = []
        tool.message(response.message, 'error')
      }
    })
  }

  const folderFilter = function () {
    if (state.formInline1.keyword) {
      //关键字查询显示下级目录
      let treeArr = JSON.parse(JSON.stringify(state.Folder_Original))
      let keyword = state.formInline1.keyword
      state.Folder_Ary = tool.filterTree({
        value: keyword,
        data: treeArr,
        prop: 'relativeDir',
        filter: true,
        callback: function (node) {
          //console.log(node)
        },
      })
    } else {
      state.Folder_Ary = state.Folder_Original
    }
  }

  const onAddFolder = function (row) {
    for (var k in state.Folder_Form) {
      state.Folder_Form[k] = ''
    }
    let relativeDir = ''
    if (row && row['relativeDir']) {
      relativeDir = row['relativeDir']
    } else {
      relativeDir = ''
    }
    openFolder(relativeDir)
    state.Folder_FormVisible = true
  }
  const onSaveFolder = function (row) {
    const url = APP_GLOBAL.API['BASIS']['process-repo-folder-mkdir']
    const params = {
      rootDir: state.formInline1.rootDir,
      relativeDir: state.formInline1.relativeDir,
      name: state.Folder_Form['fileName'],
    }
    http.request('post', url, params).then((response) => {
      if (response.success) {
        tool.message(response.message, 'success')
        onQueryFolder()
        state.Folder_FormVisible = false
      } else {
        tool.message(response.message, 'error')
      }
    })
  }
  const onDeployFolder = function (row) {
    let list = []
    if (row) {
      list.push(row)
    } else {
      list = state.Folder_Selection
    }
    if (list.length == 0) {
      tool.message('请选择发布服务目录', 'error')
      return
    }
    const url = APP_GLOBAL.API['BASIS']['process-repo-folder-deploy']
    const params = {
      list: list,
    }
    http.request('post', url, params).then((response) => {
      if (response.success) {
        tool.message(response.message, 'success')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }
  const onRemoveFolder = function (row) {
    let list = []
    if (row) {
      list.push(row)
    } else {
      list = state.Folder_Selection
    }
    if (list.length == 0) {
      tool.message('请选择删除服务目录', 'error')
      return
    }
    tool
      .confirm('确定删除服务目录?')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['process-repo-folder-remove']
        const params = {
          list: list,
        }
        http.request('post', url, params).then((response) => {
          if (response.success) {
            tool.message(response.message, 'success')
            onQueryFolder()
          } else {
            tool.message(response.message, 'error')
          }
        })
      })
      .catch((err) => {
        tool.message('取消操作', 'info')
      })
  }

  const onUninstallFolder = function (row) {
    let list = []
    if (row) {
      list.push(row)
    } else {
      list = state.Folder_Selection
    }
    if (list.length == 0) {
      tool.message('请选择卸载服务目录', 'error')
      return
    }

    tool
      .confirm('确定卸载服务目录?')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['process-repo-folder-uninstall']
        const params = {
          list: list,
        }
        http.request('post', url, params).then((response) => {
          if (response.success) {
            tool.message(response.message, 'success')
            onQueryFolder()
          } else {
            tool.message(response.message, 'error')
          }
        })
      })
      .catch((err) => {
        tool.message('取消操作', 'info')
      })
  }

  const onQueryFile = function () {
    const url = APP_GLOBAL.API['BASIS']['process-repo-file-list']
    const params = {
      rootDir: state.formInline1.rootDir,
      relativeDir: state.formInline1.relativeDir,
    }
    http.request('post', url, params).then((response) => {
      if (response.success == true) {
        state.File_Original = tool.conv2Tree(response.data, 'relativeDir', 'fileParentDir', state.formInline1.relativeDir)
        state.Temp_Ary = state.File_Original
        handleData(state.Temp_Ary)
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const dataFilter = function () {
    if (state.formInline1.keyword) {
      //关键字查询显示下级目录
      let treeArr = JSON.parse(JSON.stringify(state.File_Original))
      let keyword = state.formInline2.keyword
      state.Temp_Ary = tool.tree2List(
        tool.filterTree({
          value: keyword,
          data: treeArr,
          prop: 'relativeDir',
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
    let relativeDir = ''
    if (row && row['relativeDir']) {
      relativeDir = row['relativeDir']
    } else {
      relativeDir = state.Folder_Ary.slice(1, state.Folder_Ary.length).join('/')
    }
    state.CurType = 'new'
    state.CurFile = null
    state.File_Form.fileName = ''
    state.File_Form.script = ''
    state.File_FormVisible = true
  }

  const onRemoveFile = function (row) {
    let list = []
    if (row) {
      list.push(row)
    } else {
      list = state.File_Selection
    }
    if (list.length == 0) {
      tool.message('请选择卸载的服务', 'error')
      return
    }

    tool
      .confirm('确定卸载所选服务?')
      .then(() => {
        const url = APP_GLOBAL.API['BASIS']['process-repo-file-remove']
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
  const onDeployFile = function (row) {
    let list = []
    if (row) {
      list.push(row)
    } else {
      list = state.File_Selection
    }
    if (list.length == 0) {
      tool.message('请选择发布的服务', 'error')
      return
    }
    const url = APP_GLOBAL.API['BASIS']['process-repo-file-deploy']
    const params = {
      list: list,
    }
    http.request('post', url, params).then((response) => {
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
    state.File_Form.fileName = row['fileName']
    state.File_FormVisible = true
    const url = APP_GLOBAL.API['BASIS']['process-repo-file-read']
    const params = {
      path: row['filePath'],
    }
    http.request('post', url, params).then((response) => {
      if (response.success) {
        state.File_Form.script = tool.DecryptDES(response.data, '01234567')
        tool.message(response.message, 'success')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }

  const onSaveFile = function () {
    if (state.CurType == 'new') {
      const url = APP_GLOBAL.API['BASIS']['process-repo-file-upload']
      const params = {
        rootDir: state.formInline1.rootDir,
        relativeDir: state.formInline1.relativeDir,
        name: state.File_Form.fileName + '.' + state.File_Form.fileType,
        script: tool.EncryptDES(state.File_Form.script, '01234567'),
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
      const url = APP_GLOBAL.API['BASIS']['process-repo-file-save']
      const params = {
        path: state.CurFile['filePath'],
        script: tool.EncryptDES(state.File_Form.script, '01234567'),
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
