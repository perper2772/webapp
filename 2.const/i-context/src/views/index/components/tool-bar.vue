<template>
  <div class="tool-bar flex-row">
    <div class="tool-bar-box">
      <el-popover placement="bottom" :width="600" trigger="hover">
        <template #reference>
          <el-badge is-dot>
            <el-button :style="{ background: theme.color, color: '#fff' }">
              <v-icon value="el#Message" :size="'12px'" :color="'#fff'" />
            </el-button>
          </el-badge>
        </template>
        <div>
          <MsgCard/>
        </div>
      </el-popover>
    </div>
    <div class="tool-bar-box">
      <el-popover placement="bottom" :width="600" trigger="hover">
        <template #reference>
          <el-button :style="{ background: theme.color, color: '#fff' }">
            <v-icon value="el#UserFilled" :size="'12px'" :color="'#fff'" />
          </el-button>
        </template>
        <div>
          <LogonCard/>
        </div>
      </el-popover>
    </div>
    <div class="tool-bar-box">
      <el-tooltip content="应用设置" placement="bottom">
        <el-button
          @click="state.drawer_change_theme = true"
          :style="{ background: theme.color, color: '#fff' }"
        >
          <v-icon value="el#Setting" :size="'12px'" :color="'#fff'" />
        </el-button>
      </el-tooltip>
    </div>
    <div class="tool-bar-box">
      <el-tooltip content="用户锁屏" placement="bottom">
        <el-button
          v-if="state.isLock == false"
          @click="lockwindow"
          :style="{ background: theme.color, color: '#fff' }"
        >
          <v-icon value="el#Unlock" :size="'12px'" :color="'#fff'" />
        </el-button>
        <el-button
          v-if="state.isLock == true"
          @click="lockwindow"
          :style="{ background: theme.color, color: '#fff' }"
        >
          <v-icon value="el#Lock" :size="'12px'" :color="'#fff'" />
        </el-button>
      </el-tooltip>
    </div>
    <div class="tool-bar-box">
      <el-tooltip content="退出系统" placement="bottom">
        <el-button @click="logout" :style="{ background: theme.color, color: '#fff' }">
          <v-icon value="el#SwitchButton" :size="'12px'" :color="'#fff'" />
        </el-button>
      </el-tooltip>
    </div>

    <!-- 应用设置窗口 -->
    <el-drawer
      :with-header="false"
      v-model="state.drawer_change_theme"
      direction="rtl"
      size="400px"
    >
      <!--<AppSetting :height="state.vh"></AppSetting>-->
    </el-drawer>
    <!-- 切换角色窗口 -->
    <v-window
      v-if="state.UaVisible"
      v-model="state.UaVisible"
      modal
      :init-height="state.wheight"
      :init-width="state.wwidth"
    >
      <template #head>
        <div>角色切换</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <RoleCard />
      </div>
    </v-window>
  </div>
</template>

<script setup>
  import { reactive,onMounted, nextTick } from 'vue';
  import { useViewStore,useSessionStore } from '@e-hci/shared--stores';
  import { VIcon,VWindow } from '@e-hci/shared--modules';
  import {http,tool,func} from "@e-hci/shared--utils"
  import useTheme from '@e-hci/shared--hooks/src/use-theme';
  const { theme } = useTheme();
  import { useRouter, useRoute } from 'vue-router';

  import LogonCard from './logon-card.vue'
  import MsgCard from './msg-card.vue'
  import RoleCard from './role-card.vue'
 
  const router = useRouter();
  const curRoute = useRoute();
  const ViewStore = useViewStore();
  const SessionStore=useSessionStore();
  
  const state = reactive({
    drawer_change_theme: false,
    UaVisible: false,
    isFullscreen: false,
    isLock: false,
    vh: 600,
    wheight: '400px',
    wwidth: '400px',
})

//锁屏
const lockwindow = function () {
    let LOGON = func.GET_LOGON();
    func.SET_LOCK(LOGON['USER.ID'], true);
    SessionStore.SET_LOCK(true);
}

const logout = function () {
    tool.confirm('确认登出?')
    .then(() => {
        func.REMOVE_TOKEN();
        ViewStore.CLEAR_VIEWS().then(()=>{
            tool.message('登出成功!','success')
            //跳转到登录
            router.replace({ name: 'login' });
        });
    }).catch(() => {
        tool.message('已取消!','info')
    });
}
const resize = function () {//设置表格和表单高度
    //获取窗口高度
    var height = window.innerHeight * 0.6;
    var width = window.innerWidth * 0.5;
    state.wheight = height + 'px';
    state.wwidth = width + 'px';
    state.vh = '100%';//window.innerHeight;
}
onMounted(() => {
    nextTick(function () {
        resize();
    });
});
</script>
<style scoped src="../../../styles/index.scss" lang="scss"></style>
<style rel="stylesheet/scss" lang="scss" scoped>
  .tool-bar {
    width: 100%;
    height: 100%;
    justify-content: flex-end;
    align-items: center;
  }
  .tool-bar-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin-right: 5px;
    margin-left: 5px;
}

.el-drawer__body {
    height: 100vh !important;
    overflow: hidden;
}
</style>
