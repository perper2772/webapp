<template>
  <div :class="['app-title', 'flex-row']">
    <div class="app-logo flex-column">
      <el-image style="width: 30px" :src="state.logo.url" :fit="state.logo.fit" />
    </div>
    <div class="app-name flex-column">
      <div>{{ state.vname }}</div>
      <div> {{ state.vname_sub }}</div>
    </div>
    <div class="icon-btn">
      <v-icon value="iconfont#icon-quanping" @click="targetIcon" color="#fff"/>
      <v-icon value="iconfont#icon-shuaxin"  color="#fff"/>
      <v-icon value="iconfont#icon-quanping"  color="#fff"/>
      <v-icon value="iconfont#icon-shouye2"  color="#fff"/>
    </div>
  </div>
</template>

<script setup>
  import { reactive, onMounted, computed } from 'vue'
  import { GET_LOGON, SET_APP_CONFIG } from '@e-hit/shared--utils'
  import { useAppStore } from '@e-hit/shared--stores'
  const LOGON = GET_LOGON()

  const AppStore = useAppStore()
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const isCollapse = computed(() => AppConfig.value.layout?.asideShow)
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    vname: APP_GLOBAL.CONFIG.APP_NAME,
    vname_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
  })

  const targetIcon = function () {
    let _new = { ...AppStore.GET_CONFIG() }
    _new.layout.asideShow = !AppConfig.value.layout?.asideShow
    SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], _new)
  }

  onMounted(() => {})
</script>

<style lang="scss" scoped>
  .app-logo {
    height: 100%;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
  .app-title {
    height: 100%;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    overflow: hidden;
    box-sizing: border-box;
    padding-left: 10px;
    transition: 0.3s;
    border-right: 1px solid rgba(255, 255, 255, 0.2);
    // border-right: solid 1px #e3e8f2;
  }

  .app-name {
    height: 100%;
    /*border-bottom: 1px solid #dcdfe6;*/
    color: #ffffff;
    text-align: center;
    font-size: 16px;
    justify-content: center;
    align-items: flex-start;
    overflow: hidden;
    text-align: left;
    margin: 0 30px 0 15px;
    & > div:nth-child(1) {
      display: inline-block;
      overflow: hidden;
      font-weight: bold;
      width: 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    & > div:nth-child(2) {
      display: inline-block;
      font-size: 0.8rem;
      margin-top: 2px;
      overflow: hidden;
      width: 100%;
      white-space: nowrap;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .icon-btn {
    color: #ffffff;
    font-size: 18px;
    display: flex;
    align-items: center;
    .v-icon {
      margin-right: 20px;
      cursor: pointer;
    }
  }
  .is-collapse {
    width: var(--side-collapse-width);
    justify-content: center;
    align-items: center;
    .app-name {
      display: none;
    }
    .toggle-btn {
      display: none;
    }

    .headers-left {
      justify-content: center;
    }
  }
</style>
