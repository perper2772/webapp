<template>
  <div class="flex-column" style="height: 100%; width: 100%; justify-content: flex-start">
    <div style="padding: 2px; width: 100%">
      <v-form>
        <v-form-item label="关键字" width="50%" label-width="60px">
          <el-input v-model="state.formInline.keyword" style="width: 100%" placeholder="关键字" @keyup.enter="onQuery"></el-input>
        </v-form-item>
        <v-form-item label="" width="50%" label-width="0px">
          <el-button type="primary" @click="onQuery">查询</el-button>
        </v-form-item>
      </v-form>
    </div>
    <div class="flex-column" style="padding: 2px; width: 100%; height: calc(100% - 40px)">
      <el-table :data="state.UA_Ary" border :height="'100%'" highlight-current-row @current-change="CurrentChange">
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="ORG_NAME" label="组织/机构" width="150"></el-table-column>
        <el-table-column prop="DEP_NAME" label="科室/部门" width="150"></el-table-column>
        <el-table-column prop="ROLE_NAME" label="角色/权限"></el-table-column>
        <el-table-column label="操作" fixed="right" width="80">
          <template #default="scope">
            <el-button @click="checkUA(scope.row)" link type="primary" icon="Link" size="small"></el-button>
          </template>
        </el-table-column>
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
  </div>
</template>

<script setup>
  import {
    inject,
    reactive,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated
  } from 'vue'
  import { VForm, VFormItem } from '@e-hci/shared--modules'
  import { http, tool, func } from '@e-hci/shared--utils'
  import { useRouter, useRoute } from 'vue-router'
  import { UA_VERIFY, UA_FORMAT, GET_DEFAULT_UA } from '../../login/login.ts'
  const router = useRouter()
  const props = defineProps({})
  const state = reactive({
    LOGON: null,
    formInline: {
      keyword: ''
    },
    CurUA: null,
    UA_Ary: [],
    start: 0,
    Total: 1,
    PageSize: 20,
    CurPage: 1
  })

  const onQuery = function () {
    let LOGON = func.GET_LOGON()
    if (LOGON) {
      const url = APP_GLOBAL.API['BASE']['user-access-query']
      const params = {
        keyword: state.formInline.keyword,
        user_id: LOGON['USER.ID'],
        start: state.start,
        limit: state.PageSize
      }
      return http
        .request('post', url, params)
        .then((response) => {
          state.UA_Ary = response.root
        })
        .catch((err) => {
          console.log(err)
          tool.message('网络异常', 'error')
        })
    } else {
      state.UA_Ary = []
    }
  }

  const provideData = inject('provideData', null)
  const checkUA = function (row) {
    if (state.LOGON) {
      func.SET_LOGON(
        UA_FORMAT(
          {
            USER_ID: state.LOGON['USER.ID'],
            USER_CODE: state.LOGON['USER.CODE'],
            USER_NAME: state.LOGON['USER.NAME']
          },
          row
        )
      )
      //调用父组件方法关闭窗口
      if (typeof provideData === 'function') {
        provideData().close()
      }
      router.replace({ name: 'index' })
    }
  }

  const CurrentChange = (row) => {
    state.CurUA = row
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
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    nextTick(function () {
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
