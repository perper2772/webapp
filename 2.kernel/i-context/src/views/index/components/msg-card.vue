<template>
  <div class="flex-column" style="height: 100%; width: 100%; justify-content: flex-start">
    <div style="padding: 2px; width: 100%">
      <v-form>
        <v-form-item label="标题" width="40%" label-width="60px">
          <el-input v-model="state.formInline.title" style="width: 100%" placeholder="标题"></el-input>
        </v-form-item>
        <v-form-item label="日期" width="40%" label-width="60px">
          <el-date-picker v-model="state.formInline.date" type="date" placeholder="日期" style="width: 100%" />
        </v-form-item>
        <v-form-item label="" width="20%" label-width="0px">
          <el-button type="primary" @click="onQuery">查询</el-button>
        </v-form-item>
      </v-form>
    </div>
    <div class="flex-column" style="padding: 2px; width: 100%; height: calc(100% - 40px)">
      <el-table :data="state.msgAry" @current-change="CurrentChange" border :height="'100%'" highlight-current-row>
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="MSG_NAME" label="消息标题">
          <template #default="scope">
            <el-tooltip :content="scope.row['MSG_NAME']" placement="bottom">
              <span class="msg-title" @click="MsgDisplay(scope.row)">{{ scope.row['MSG_NAME'] }}</span>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="MSG_TYPE" label="消息类型" width="100"></el-table-column>
        <el-table-column prop="MSG_DATE" label="发布时间" width="140"></el-table-column>
      </el-table>
      <el-pagination
        small
        background
        @size-change="SizeChange"
        @current-change="CurChange"
        :current-page="state.CurPage"
        :page-sizes="[20, 50, 100]"
        :page-size="state.PageSize"
        layout="sizes, prev, pager, next,total"
        :total="state.Total"
      >
      </el-pagination>
    </div>
    <!-- 消息查看窗口 可能根据不同的类型 使用不同的组件 -->
    <VWindow
      v-if="state.WinVisible"
      v-model="state.WinVisible"
      modal
      closable
      resizable
      :init-height="state.wheight"
      :init-width="state.wwidth"
    >
      <template #head>
        <div>消息详情</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%"> </div>
    </VWindow>
  </div>
</template>

<script setup>
  import {
    reactive,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated
  } from 'vue'
  import { VWindow, VForm, VFormItem } from '@e-hit/shared--modules'
  import { func } from '@e-hit/shared--utils'

  const props = defineProps({})
  //const {global,item,index} = toRefs(props)

  const state = reactive({
    LOGON: null,
    formInline: {
      title: '',
      date: ''
    },
    msgAry: [
      //{ MSG_ID: '1', MSG_NAME: 'demo演示', MSG_DATE: '2023-03-16', MSG_CTX: '' }
    ],
    Total: 1,
    PageSize: 20,
    CurPage: 1,
    Selection: null,
    WinVisible: false,
    msgid: '',
    wheight: '400px',
    wwidth: '400px',
    wtop: '100px',
    wleft: '100px'
  })

  //消息列表
  const onQuery = function () {
    state.msgAry = [{ MSG_ID: '1', MSG_NAME: 'demo演示', MSG_TYPE: 'text', MSG_DATE: '2023-03-16 12:30:45', MSG_CTX: '' }]
  }

  const MsgDisplay = function (row) {
    state.WinVisible = true
    state.msgid = row.MSG_ID
  }
  const CurrentChange = (row) => {
    state.Selection = row
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery()
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery()
  }
  const resize = function () {
    //设置表格和表单高度
    var height = window.innerHeight * 0.7
    var width = window.innerWidth * 0.7
    var atop = (window.innerHeight - height) / 2
    var aleft = (window.innerWidth - width) / 2
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    nextTick(function () {
      window.addEventListener('resize', function () {
        resize()
      })
      resize()
      onQuery()
    })
  }
  onBeforeMount(() => {})
  onMounted(() => {
    Initializer()
  })
  onBeforeUpdate(() => {})
  onUpdated(() => {
    //console.log(props.width,props.height)
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .msg-title {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .msg-title:hover {
    border-bottom: 1px solid #000000;
    color: blue;
  }
</style>
