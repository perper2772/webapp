<template>
  <div class="content flex-row" style="height: 100%; width: 100%">
    <div style="padding: 2px; width: 100%">
      <v-title text="流程列表" size="12" icon="el#Menu" style="height: 32px">
        <template #right> </template>
      </v-title>
      <v-form>
        <v-form-item label="流程名称" width="30%" label-width="80px">
          <el-input v-model="state.formInline.keyword" style="width: 100%" placeholder="关键字" @keyup.enter="onQuery"></el-input>
        </v-form-item>
        <v-form-item label="激活状态" width="30%" label-width="80px">
          <el-radio-group v-model="state.formInline.enable" @change="onQuery">
            <el-radio :value="true">已发布</el-radio>
            <el-radio :value="false">未发布</el-radio>
          </el-radio-group>
        </v-form-item>
        <v-form-item label="" width="40%" label-width="0px">
          <el-button @click="onQuery" type="primary" icon="Search" style="margin-left: 10px"></el-button>
          <el-button @click="onAdd(null)" type="primary" icon="CirclePlus">新建</el-button>
          <el-button @click="onLoad(null)" type="primary" icon="Position">发布</el-button>
          <el-button @click="onUnload(null)" type="primary" icon="SwitchButton">卸载</el-button>
          <el-button @click="onRemove(null)" type="primary" icon="Delete">删除</el-button>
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
                <el-button @click="onEdit(scope.row)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="发布" placement="top">
                <el-button @click="onLoad(scope.row)" link type="primary" icon="Promotion" style="font-size: 14px"></el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="卸载" placement="top">
                <el-button
                  @click="onUnload(scope.row)"
                  link
                  type="danger"
                  icon="SwitchButton"
                  style="font-size: 14px"
                ></el-button>
              </el-tooltip>
              <el-tooltip class="box-item" effect="dark" content="删除" placement="top">
                <el-button @click="onRemove(scope.row)" link type="danger" icon="Delete" style="font-size: 14px"></el-button>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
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
      v-if="state.Flow_FormVisible"
      v-model="state.Flow_FormVisible"
      modal
      :init-height="state.wheight2"
      :init-width="state.wwidth2"
    >
      <template #head>
        <div>流程编辑</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <flow-editor :flow-name="state.CurFlow" :read-only="!state.Editable"></flow-editor>
      </div>
    </v-window>
  </div>
</template>

<script setup>
  import { ref, reactive, nextTick, onMounted } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { http, tool } from '@e-hit/shared--utils'
  import { Graph } from '@antv/x6'

  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()

  import flowEditor from './flowEditor.vue'

  const state = reactive({
    viewType: 'grid', //grid card
    wheight1: '180px',
    wwidth1: '300px',
    wheight2: '200px',
    wwidth2: '400px',
    total: 0,
    pageSize: 20,
    curPage: 1,
    Flow_FormVisible: false,
    formInline: {
      keyword: '',
      enable: true,
    },
    File_Original: [],
    File_Ary: [],
    CurFile: null,
    CurType: null, // new edit
    CurFlow: null,
    Editable: true,
    File_Selection: [],
  })

  const File_SelectionChange = function (selection) {
    state.File_Selection = selection
  }

  const changeView = function (val) {
    onQuery()
  }

  const clickEvent = function (row) {
    state.CurFile = row
  }
  const dblclickEvent = function (row) {}

  const onQuery = function () {
    const url = APP_GLOBAL.API['BASIS']['flow-repo-list']
    const params = {
      enable: state.formInline.enable,
      keyword: state.formInline.keyword,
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
    if (state.formInline.keyword) {
      //关键字查询显示下级目录
      let treeArr = JSON.parse(JSON.stringify(state.File_Original))
      let keyword = state.formInline.keyword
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

  const onAdd = function () {
    state.CurFlow = null
    state.Editable = true
    state.Flow_FormVisible = true
  }
  const onEdit = function (row) {
    state.CurFlow = row['flowName']
    state.Editable = true
    state.Flow_FormVisible = true
  }

  const onUnload = function (row) {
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
        const url = APP_GLOBAL.API['BASIS']['flow-repo-unload']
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

  const onRemove = function (row) {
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
        const url = APP_GLOBAL.API['BASIS']['flow-repo-remove']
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

  const onLoad = function (row) {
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
    const url = APP_GLOBAL.API['BASIS']['flow-repo-load']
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

  const resize = function () {
    state.wheight2 = window.innerHeight * 0.9 + 'px'
    state.wwidth2 = window.innerWidth * 0.9 + 'px'
  }

  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    resize()
    onQuery()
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
