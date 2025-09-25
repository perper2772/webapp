<template>
  <div class="app-title flex-row">
    <div class="left-row">
      <div class="app-logo flex-column">
        <el-image style="width: 32px" :src="state.logo.url" :fit="state.logo.fit" />
      </div>
      <div class="app-name flex-column">
        <div>{{ state.vname }}</div>
        <div> {{ state.vname_sub }}</div>
      </div>
    </div>
    <div class="toggle-btn">
      <el-icon><Menu /></el-icon>
    </div>
  </div>
</template>

<script setup>
  import { reactive, onMounted } from 'vue'
  const state = reactive({
    logo: { url: APP_GLOBAL.CONFIG.APP_LOGO, fit: 'fill' },
    vname: APP_GLOBAL.CONFIG.APP_NAME,
    vname_sub: APP_GLOBAL.CONFIG.APP_NAME_EN,
  })

  onMounted(() => {})
</script>

<style lang="scss" scoped>
  .left-row {
    display: flex;
    .app-logo {
      height: 100%;
      justify-content: center;
      align-items: center;
      margin-right: 10px;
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
</style>
