<template>
  <div class="flex-row" style="height: 100%; width: 100%; justify-content: flex-start">
    <div class="flex-column" style="width: 120px; height: 100%; padding: 4px">
      <div class="flex-column user-avatar">
        <el-avatar :size="80" :src="state.Avatar"></el-avatar>
      </div>
      <div class="flex-row user-action">
        <el-tooltip content="用户信息" placement="bottom">
          <el-button @click="initUser" :style="{ color: '#fff', width: '50px', 'margin-left': '0px' }">
            <v-icon value="el#Edit" />
          </el-button>
        </el-tooltip>
        <el-tooltip content="切换科室" placement="bottom">
          <el-button @click="initAccess" :style="{ color: '#fff', width: '50px', 'margin-left': '0px' }">
            <v-icon value="el#Expand" />
          </el-button>
        </el-tooltip>
      </div>
    </div>
    <div class="flex-column" style="width: calc(100% - 120px); padding: 4px">
      <vunivForm>
        <vunivFormItem :label="item.label" width="50%" label-width="80px" v-for="(item, index) in state.data">
          <el-tooltip :content="item.value" placement="bottom">
            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.value }}</span>
          </el-tooltip>
        </vunivFormItem>
      </vunivForm>
    </div>
    <!-- 切换角色窗口 -->
    <VWindow v-if="state.AccessVisible" v-model="state.AccessVisible" height="400px" width="888px" title="切换科室">
      <div class="flex-column" style="width: 100%; height: 100%">
        <RolesCard @reset="Initializer()" />
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, getCurrentInstance, computed, watch } from 'vue'
  import { http, tool, func } from '@e-hit/shared--utils'
  import RolesCard from './role-card.vue'
  import { useViewStore, useSessionStore } from '@e-hit/shared--stores'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({})
  const emits = defineEmits(['resetHeader'])
  //const {global,item,index} = toRefs(props)
  const SessionStore = useSessionStore()

  const state = reactive({
    Avatar: './image/avatar/Avatar.jpg',
    UserVisible: false,
    AccessVisible: false,
    data: [],
    LOGON: null,
  })
  const initUser = function () {
    state.UserVisible = true
  }
  const initAccess = function () {
    state.AccessVisible = true
  }

  const LOGON = computed(() => SessionStore.GET_LOGON())

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    if (state.LOGON) {
      if (APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC') {
        state.data = [
          { label: '平台编码', value: state.LOGON['ORG.CODE'] },
          { label: '平台名称', value: state.LOGON['ORG.NAME'] },
          { label: '用户账号', value: state.LOGON['business']['emplCode'] },
          { label: '用户名称', value: state.LOGON['business']['emplName'] },
          { label: '组织编码', value: state.LOGON['business']['orgCode'] },
          { label: '组织名称', value: state.LOGON['business']['orgName'] },
          { label: '科室编码', value: state.LOGON['business']['authorDepCode'] },
          { label: '科室名称', value: state.LOGON['business']['authorDepName'] },
          { label: '角色编码', value: state.LOGON['ROLE.CODE'] },
          { label: '角色名称', value: state.LOGON['ROLE.NAME'] },
        ]
      } else {
        state.data = [
          { label: '用户账号', value: state.LOGON['USER.CODE'] },
          { label: '用户名称', value: state.LOGON['USER.NAME'] },
          { label: '组织编码', value: state.LOGON['ORG.CODE'] },
          { label: '组织名称', value: state.LOGON['ORG.NAME'] },
          { label: '科室编码', value: state.LOGON['DEP.CODE'] },
          { label: '科室名称', value: state.LOGON['DEP.NAME'] },
          { label: '角色编码', value: state.LOGON['ROLE.CODE'] },
          { label: '角色名称', value: state.LOGON['ROLE.NAME'] },
        ]
      }
    }
  }
  watch(
    () => SessionStore.GET_LOGON(),
    () => {
      Initializer()
    }
  )
  Initializer()
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .user-avatar {
    width: 120px;
    justify-content: flex-start;
    align-items: center;
  }

  .user-action {
    width: 100%;
    padding-top: 16px;
    justify-content: space-around;
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .el-border {
    border: 1px solid var(--thene-color);
  }

  .el-border:hover {
    border: 1px solid var(--primary-color);
  }

  .el-border:active {
    border: 1px solid var(--primary-color);
  }

  .el-border:disabled {
    border: 1px solid var(--thene-color);
  }

  .el-border:disabled:hover {
    border: 1px solid var(--thene-color);
  }

  .el-border:disabled:active {
  }
</style>
