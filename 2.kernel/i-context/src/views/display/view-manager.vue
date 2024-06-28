<template>
  <div class="content flex-column" style="height: 100%; width: 100%">
    <div style="padding: 2px">
      <div class="v-table-toolbar border-bottom">
        <el-input
          v-model="state.formInline.keyword"
          style="width: 200px"
          size="small"
          placeholder="关键字"
          @keyup.enter="onQuery"
        >
        </el-input>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onQuery">查询</el-button>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onAdd">新增</el-button>
      </div>
    </div>
    <div class="flex-column" style="padding: 2px; height: calc(100% - 36px)">
      <el-table
        :data="state.VIEW_Ary"
        row-key="VIEW_ID"
        :height="'100%'"
        border
        default-expand-all
        @selection-change="VIEW_SelectionChange"
        highlight-current-row
        @row-click="VIEW_Click"
      >
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="VIEW_CODE" label="编码" width="220" show-overflow-tooltip></el-table-column>
        <el-table-column prop="VIEW_NAME" label="名称" width="300" show-overflow-tooltip>
          <template #default="scope">
            <span :style="{ color: scope.row['VIEW_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{
              scope.row['VIEW_NAME']
            }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="VIEW_DESC" label="说明" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" fixed="right" width="120">
          <template #default="scope">
            <el-button @click="onDel(scope.row)" link type="danger" icon="delete"></el-button>
            <el-button @click="onEdit(scope.row)" link type="primary" icon="edit"></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        small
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
    <!-- 表单窗口 -->
    <VWindow
      v-if="state.VIEW_FormVisible"
      v-model="state.VIEW_FormVisible"
      modal
      :init-height="state.wheight"
      :init-width="state.wwidth"
      maxable
      miniable
    >
      <template #head>
        <div>视图配置</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <view-designer v-model="state.VIEW_Form" @save="onSave"></view-designer>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, nextTick, onMounted, ref } from 'vue'
  import { http, tool, func } from '@e-hci/shared--utils'
  import { VWindow } from '@e-hci/shared--modules'
  import ViewDesigner from './components/view-designer.vue'
  const state = reactive({
    wheight: '400px',
    wwidth: '400px',
    Total: 0,
    start: 0,
    PageSize: 20,
    CurPage: 1,
    formInline: {
      keyword: ''
    },
    VIEW_ID: '',
    V_Selection: [],
    VIEW_Ary: [],
    VIEW_FormVisible: false,
    VIEW_Form: {
      VIEW_ID: '',
      VIEW_CODE: '',
      VIEW_NAME: '',
      VIEW_STATE: '',
      VIEW_DESC: '',
      VIEW_UNIT: []
    }
  })

  const VIEW_SelectionChange = function (selection) {
    state.V_Selection = selection
  }
  const VIEW_Click = function (row, event, column) {
    state.VIEW_ID = row['VIEW_ID']
  }

  const onQuery = function () {
    const url = APP_GLOBAL.API['BASE']['app-view-query']
    const params = { keyword: state.formInline.keyword, start: state.start, limit: state.PageSize }
    http.request('post', url, params).then((response) => {
      state.VIEW_Ary = response.root
      state.Total = response.total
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
  const onAdd = function (row) {
    for (var k in state.VIEW_Form) {
      state.VIEW_Form[k] = ''
    }
    state.VIEW_Form['VIEW_CODE'] = 'v_'+tool.guid(16)
    state.VIEW_Form['VIEW_UNIT'] = []
    state.VIEW_FormVisible = true
  }
  const onEdit = function (row) {
    for (var k in state.VIEW_Form) {
      state.VIEW_Form[k] = row[k]
    }
    state.VIEW_FormVisible = true
  }

  const onSave = function (data) {
    const url = APP_GLOBAL.API['BASE']['app-view-save']
    const params = { data: JSON.stringify([data]) }
    http
      .request('post', url, params)
      .then((res) => {
        if (res.success == true) {
          tool.message(res.message, 'success')
          state.VIEW_FormVisible = false
          onQuery()
        } else {
          tool.message(res.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }

  const onDel = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASE']['app-view-delete']
        const params = { data: JSON.stringify(data) }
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

  const resize = function () {
    //设置表格和表单高度
    state.wheight = window.innerHeight * 0.95 + 'px'
    state.wwidth = window.innerWidth * 0.95 + 'px'
  }
  const Initializer = function () {
    nextTick(function () {
      window.addEventListener('resize', function () {
        resize()
      })
      resize()
      onQuery();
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
  }
</style>
