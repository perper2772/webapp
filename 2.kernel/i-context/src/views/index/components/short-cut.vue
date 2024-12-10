<template>
  <div class="flex-column" style="width: 100%; justify-content: flex-start">
    <div class="flex-row" style="width: 100%; justify-content: flex-start; flex-wrap: wrap">
      <div
        v-for="(item, index) in state.shortAry"
        :key="index"
        class="flex-row shortcut inner"
        :routkey="item.MENU_CODE"
        @click="ShortcutClick(item.MENU_CODE)"
        @mouseover="hoverCut($event, item)"
        @mouseleave="leaveCut($event, item)"
        :style="[
          {
            width: '195px',
            height: '34px',
            justifyContent: 'flex-start',
            color: state.hoverKey == item.MENU_CODE ? state.hoverStyle.color : state.leaveStyle.color,
            background: state.hoverKey == item.MENU_CODE ? state.hoverStyle.background : state.leaveStyle.background
          }
        ]"
      >
        <div style="width: 30px; height: 100%; justify-content: center; align-items: center" class="flex-row">
          <v-icon
            :value="item.MENU_ICON"
            :size="'12px'"
            :color="state.hoverKey == item.MENU_CODE ? state.hoverStyle.color : state.leaveStyle.color"
          />
        </div>
        <div style="width: (100% - 30px); height: 100%; justify-content: flex-start; align-items: center" class="flex-row">
          <span :style="[{ fontSize: '12px' }]" class="inner">{{ item.MENU_NAME }}</span>
        </div>
      </div>
      <div
        class="morecut flex-column flex-center"
        @click="MoreClick()"
        @mouseover="hoverMore($event)"
        @mouseleave="leaveMore($event)"
        :style="[
          {
            color: state.hoverKey == 'more' ? state.hoverStyle.color : state.leaveStyle.color,
            background: state.hoverKey == 'more' ? state.hoverStyle.background : state.leaveStyle.background
          }
        ]"
      >
        <v-icon
          :value="'el#More'"
          size="'12px'"
          :color="state.hoverKey == 'more' ? state.hoverStyle.color : state.leaveStyle.color"
        />
      </div>
    </div>
    <!-- 快捷菜单维护 -->
    <VWindow v-if="state.PFormVisible" v-model="state.PFormVisible" modal :init-height="state.wheight" :init-width="state.wwidth">
      <template #head>
        <div>快捷菜单</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%; justify-content: space-between">
        <el-scrollbar style="width: 100%; height: calc(100% - 10px)">
          <el-tree
            id="service_tree"
            ref="menutree"
            height="300"
            :data="state.menudata"
            show-checkbox
            :expand-on-click-node="false"
            v-loading="state.loading"
            element-loading-text="loading"
            element-loading-spinner="el-icon-loading"
            element-loading-background="rgba(0, 0, 0, 0.8)"
            node-key="MENU_ID"
            :default-expanded-keys="state.exkeys"
            :default-checked-keys="state.ckkeys"
          >
            <template v-slot="node">
              <div
                style="
                  display: flex;
                  display: inline-flex;
                  display: -webkit-flex;
                  flex-direction: row;
                  justify-content: flex-start;
                  align-items: center;
                "
              >
                <v-icon :value="node.data.MENU_ICON" />
                <span
                  style="
                    display: inline-block;
                    cursor: default;
                    margin-left: 2px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >{{ node.data.MENU_NAME }}</span
                >
              </div>
            </template>
          </el-tree>
        </el-scrollbar>
        <div
          class="flex-row"
          style="width: 100%; height: 40px; justify-content: center; align-items: center; padding-right: 20px"
        >
          <el-button @click="state.PFormVisible = false" size="small">取 消</el-button>
          <el-button @click="onSave" type="primary" size="small">保 存</el-button>
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import {
    ref,
    reactive,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated
  } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { VWindow, VIcon } from '@e-hit/shared--modules'
  import { generateRoute } from '../index.ts'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const router = useRouter()

  const props = defineProps({
    width: [String, Number],
    height: [String, Number],
    title: [String]
  })
  //const {global,item,index} = toRefs(props)

  const state = reactive({
    title: props.title,
    LOGON: null,
    hoverKey: '',
    shortAry: [],

    PFormVisible: false,
    service_list: { height: '500px' },
    loading: false,
    ds_menu: null,
    ds_permenu: null,
    menudata: [],
    defaultProps: {
      key: 'MENU_ID',
      children: 'children',
      label: 'MENU_NAME'
    },
    ckkeys: [],
    exkeys: [],
    wheight: '400px',
    wwidth: '400px',
    hoverStyle: {
      background: theme.value.color,
      color: '#FFF'
    },
    leaveStyle: {
      background: 'linear-gradient(#f3f6fb, #f3f6fb)',
      color: '#000'
    }
  })

  const menutree = ref(null)

  const hoverCut = function ($event, item) {
    state.hoverKey = item.MENU_CODE
    //state.hoverStyle.background=theme.value.color
    //state.hoverStyle.color="#FFF"
  }
  const leaveCut = function ($event, item) {
    state.hoverKey = null
    //state.hoverStyle.background='linear-gradient(#f3f6fb, #f3f6fb)'
    //state.hoverStyle.color="#000"
  }
  const hoverMore = function ($event) {
    state.hoverKey = 'more'
  }
  const leaveMore = function ($event) {
    state.hoverKey = null
  }

  const MoreClick = function () {
    state.PFormVisible = true
    initShortCutMenu()
  }
  const InitShortAry = function () {
    const url = APP_GLOBAL.API['BASE']['app-role-menu-shortcut-query']
    const params = { role_id: state.LOGON['ROLE.ID'], user_id: state.LOGON['USER.ID'] }
    http
      .request('post', url, params)
      .then((response) => {
        state.shortAry = response.root
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }

  const ShortcutClick = function (routkey) {
    generateRoute(router, routkey)
  }

  const onSave = function () {
    let data = []
    var Nodes = menutree.value.getCheckedNodes(false, true)
    for (var i = 0, l = Nodes.length; i < l; i++) {
      data.push({
        MENU_ID: Nodes[i].MENU_ID,
        ROLE_ID: state.LOGON['ROLE.ID'],
        USER_ID: state.LOGON['USER.ID']
      })
    }
    const url = APP_GLOBAL.API['BASE']['app-role-menu-shortcut-save']
    const params = {
      role_id: state.LOGON['ROLE.ID'],
      user_id: state.LOGON['USER.ID'],
      data: JSON.stringify(data)
    }
    http
      .request('post', url, params)
      .then((res) => {
        if (res.success == true) {
          tool.message(res.message, 'success')
          InitShortAry()
        } else {
          tool.message(res.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const initShortCutMenu = function () {
    //应用菜单
    state.loading = true
    state.exkeys = []
    state.ckkeys = []
    const url = APP_GLOBAL.API['BASE']['app-role-menu-dicquery'] // 有权限的菜单字典
    const params = {
      user_id: state.LOGON['USER.ID'],
      role_id: state.LOGON['ROLE.ID'],
      wf_id: state.LOGON['ROLE.WF']
    }
    http
      .request('post', url, params)
      .then((response) => {
        console.log(response.root)
        initTree(response.root)
        state.loading = false
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const initTree = function (menuAry) {
    let ckkeys = []
    let exkeys = []
    function fn(data, pid) {
      var result = [],
        temp
      for (var i = 0; i < data.length; i++) {
        if (data[i]['CHECKED'] == '1' && ckkeys.indexOf(data[i]['MENU_ID']) == '-1') {
          ckkeys.push(data[i]['MENU_ID'])
        }
        if (data[i].MENU_PID == pid) {
          var obj = JSON.parse(JSON.stringify(data[i]))
          temp = fn(data, data[i].MENU_ID)
          if (temp.length > 0) {
            obj.children = temp
            exkeys.push(obj.MENU_ID)
            //有子节点则不设置选中
            ckkeys.splice(ckkeys.indexOf(obj.MENU_ID), 1)
          }
          result.push(obj)
        }
      }
      return result
    }
    state.menudata = fn(menuAry, '')
    console.log(state.menudata)

    state.exkeys = exkeys
    state.ckkeys = ckkeys
  }
  // 关闭菜单
  const closeMenu = function () {
    state.menuConfig.visible = false
  }
  const resize = function () {
    //设置表格和表单高度
    var height = window.innerHeight * 0.6
    var width = window.innerWidth * 0.6
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    //console.log(props.width,props.height)
    nextTick(function () {
      window.addEventListener('resize', function () {
        resize()
      })
      resize()
      InitShortAry()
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

<style lang="scss" scoped>
  .shortcut {
    cursor: pointer;
    border: 1px dashed #dcdfe6;
    background-color: #f3f6fb;
    margin-left: 10px;
    margin-top: 10px;
  }

  .morecut {
    cursor: pointer;
    width: 34px;
    height: 34px;
    background: linear-gradient(#f3f6fb, #f3f6fb);
    margin-left: 10px;
    margin-top: 10px;
  }
</style>
