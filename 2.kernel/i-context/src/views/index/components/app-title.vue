<template>
  <div :class="['app-title', 'flex-row', { 'is-collapse': !isCollapse }]">
    <div class="left-row">
      <div class="app-logo flex-column" @click="targetIcon">
        <el-image style="width: 32px" :src="state.logo.url" :fit="state.logo.fit" />
      </div>
      <div class="app-name flex-column">
        <div>{{ state.vname }}</div>
        <div> {{ state.vname_sub }}</div>
      </div>
    </div>
    <div class="toggle-btn" @click="targetIcon">
      <el-icon><Menu /></el-icon>
    </div>
  </div>
</template>

<script setup>
  import { reactive, onMounted, computed } from 'vue'
  import { GET_LOGON, SET_APP_CONFIG } from '@e-hit/shared--utils'
  import { useAppStore, useViewStore } from '@e-hit/shared--stores'
  const LOGON = GET_LOGON()

  const AppStore = useAppStore()
  const ViewStore = useViewStore()
  const AppConfig = computed(() => AppStore.GET_CONFIG())
  const isCollapse = computed(() => AppConfig.value.layout?.asideShow)
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    vname: APP_GLOBAL.CONFIG.APP_NAME,
    vname_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
  })

  const targetIcon = function () {
    ViewStore.SET_ACT(null)
    let _new = { ...AppStore.GET_CONFIG() }
    _new.layout.asideShow = !AppConfig.value.layout?.asideShow
    SET_APP_CONFIG(LOGON['USER.ID'], LOGON['ROLE.ID'], _new)
  }

  onMounted(() => {})
</script>

<style lang="scss" scoped>
  .left-row {
    display: flex;
    transition: 0.3s;
    .app-logo {
      height: 100%;
      justify-content: center;
      align-items: center;
      cursor: pointer;
    }
  }

  .app-title {
    height: 100%;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    overflow: hidden;
    box-sizing: border-box;
    background: var(--main-background);
    padding: 0 10px;
    transition: 0.3s;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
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
    font-family: cursive;
    margin-left: 10px;
    // margin-left: 12px;

    & > div:nth-child(1) {
      display: inline-block;
      overflow: hidden;
      font-weight: bold;
      width: 100%;
    }
    & > div:nth-child(2) {
      display: inline-block;
      font-size: 0.8rem;
      margin-top: 5px;
      overflow: hidden;
      width: 100%;
      white-space: nowrap;
      height: 12px;
    }
  }
  .toggle-btn {
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: #fff;
    width: 32px;
    height: 32px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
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
