<template>
  <div class="headers">
    <div class="headers-left">
      <app-title></app-title>
      <navigation-bar></navigation-bar>
    </div>
    <div class="headers-right">
      <!-- 消息记录 -->
      <div clclass="headers-right-box"> <tool-bar></tool-bar> </div>
    </div>
  </div>
</template>

<script setup>
  import { VSplitPane, VPane, VWindow } from '@e-hci/shared--modules'
  import AppTitle from '../components/app-title.vue'
  import NavigationBar from '../components/navigation-bar.vue'
  import ToolBar from '../components/tool-bar.vue'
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

  .headers {
    width: 100%;
    height: 40px;
    display: flex;
    justify-content: space-between;
    align-content: center;
    border-bottom: 1px solid var(--theme-color);
  }

  .headers-left {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  .icon-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin-right: 5px;
    margin-left: 5px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    font-size: 1.6rem;
  }

  .app-logo {
    height: 100%;
    padding-left: 4px;
    padding-right: 4px;
    justify-content: center;
    align-items: center;
    margin-left: 13px;
  }

  .app-title {
    height: 100%;
    justify-content: flex-start;
    align-items: center;
    background-color: var(--theme-color);
  }

  .app-name {
    height: 100%;
    /*border-bottom: 1px solid #dcdfe6;*/
    color: #ffffff;
    box-sizing: border-box;
    text-align: center;
    font-size: 16px;
    justify-content: center;
    align-items: flex-start;
    overflow: hidden;
    text-align: left;
    margin-left: 12px;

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

  .headers-right {
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
  }

  .headers-right-box {
    transition: all 0.5s;
    transform-origin: center center;
    margin: 5px;
  }

  .el-drawer__body {
    height: 100vh !important;
    overflow: hidden;
  }
  .headers-avatar {
    width: 32px;
    height: 32px;
    background-position: center -8px;
    background-repeat: no-repeat;
    background-size: 100px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    border-radius: 4px;
    margin-left: 10px;
  }
  .headers-avatar-info {
    font-size: var(--theme-font-size);
    display: flex;
    justify-content: center;
    align-items: center;
    p {
      margin: 0;
      padding: 0 10px;
      line-height: 1.4em;
      font-family: '思源黑体 CN Regular';
      color: #606266;
      span {
        &:nth-of-type(2) {
          display: block;
        }
      }
      &:nth-of-type(2) {
        border-left: 1px solid #d8d8d8;
        font-weight: bold;
        line-height: 30px;
        font-size: 1.4rem;
      }
    }
  }
  .headers-dropDown {
    position: fixed;
    top: 48px;
    right: 5px;
    height: 0;
    overflow: hidden;
    box-shadow: 0px 0px 6px rgb(0 0 0 / 30%);
    z-index: 999;
    background: #fff;
    border-radius: 2px;
    width: 95px;
    flex-direction: column;
    transition: all 0.2s;
    &::before {
      content: '';
      display: block;
      width: 10px;
      height: 10px;
      position: absolute;
      right: 10px;
      top: -5px;
      z-index: -13;
      background: #fff;
      transform: rotate(45deg);
      box-shadow: -2px -2px 2px hsl(0deg 0% 0% / 10%);
    }

    &::after {
      content: '';
      display: block;
      width: 60px;
      height: 50px;
      position: absolute;
      left: 0;
      top: -48px;
      z-index: -13;
      background: transparent;
    }
    &.active {
      height: auto;
      overflow: initial;
      padding: 5px;
    }
  }
  .headers-right-box-msg {
    color: #333 !important;
    padding-left: 5px;
  }
  :deep(.el-badge__content.is-dot) {
    right: auto;
    left: 10px;
    top: 8px;
  }
</style>
