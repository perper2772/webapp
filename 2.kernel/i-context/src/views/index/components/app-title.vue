<template>
  <div class="app-title flex-row lay-sider-default">
    <div class="app-logo flex-column">
      <el-image style="width: 36px; height: 36px" :src="state.logo.url" :fit="state.logo.fit" />
    </div>
    <div class="app-name flex-column">
      <div>{{ state.vname }}</div>
      <div> {{ state.vname_sub }}</div>
    </div>
  </div>
</template>

<script setup>
  import { reactive, onMounted } from 'vue'
  import useTheme from '@e-hci/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    vname: APP_GLOBAL.CONFIG.APP_NAME,
    vname_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
  })

  onMounted(() => {})
</script>

<style lang="scss" scoped>
  .flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
  }

  .flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
  }
  .app-logo {
    height: 100%;
    padding-left: 4px;
    padding-right: 4px;
    justify-content: center;
    align-items: center;
  }
  .app-title {
    height: 100%;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: nowrap;
    overflow: hidden;
    box-sizing: border-box;
    background-color: var(--theme-color);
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
    // margin-left: 12px;

    & > div:nth-child(1) {
      display: inline-block;
      overflow: hidden;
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
</style>
