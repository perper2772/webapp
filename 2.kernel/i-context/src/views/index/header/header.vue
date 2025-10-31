<template>
  <div class="headers">
    <div class="headers-left">
      <app-title></app-title>
    </div>
    <div class="headers-right" :class="[menuVertical ? ' ' : 'header-tops']">
      <div class="headers-content">
        <tabs-bar v-if="menuVertical" />
        <topMenu v-else />
      </div>
      <!-- 消息记录 -->
      <div class="headers-right-box"> <tool-bar></tool-bar> </div>
    </div>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import AppTitle from '../components/app-title.vue'
  import NavigationBar from '../components/navigation-bar.vue'
  import ToolBar from '../components/tool-bar.vue'
  import topMenu from './components/topMenu.vue'
  import TabsBar from '../components/tabs-bar.vue'
  import { useAppStore } from '@e-hit/shared--stores'

  const AppStore = useAppStore()
  const menuVertical = computed(() => AppStore.GET_CONFIG()?.layout.menuVertical)
</script>

<style lang="scss" scoped>
  .headers {
    width: 100%;
    height: var(--header-height);
    display: flex;
    align-content: center;
    background: var(--theme-color);
    box-shadow:
      rgba(0, 0, 0, 0.04) 0px 0.8px 0.8px,
      rgba(0, 0, 0, 0.03) 0px 2.3px 2px;
    position: relative;
  }

  .headers-left {
    display: flex;
    flex-direction: row;
    align-items: end;
    border-right: 1px solid rgba(255, 255, 255, 0.2);
    .flex-vertical {
      flex: 1 1 0%;
      height: 100%;
      display: flex;
    }

    .flex-line {
      flex: 1 1 0%;
      height: 100%;
    }

    .top-bar {
      display: flex;
      align-items: center;
    }
  }
  .headers-content {
    flex: 1;
    overflow: hidden;
    border-right: 1px solid rgba(255, 255, 255, 0.2);
    height: 100%;
    padding: 5px 10px;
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

  .headers-right {
    flex: 1;
    width: 0;
    height: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    z-index: 9;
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
  .header-tops {
    background: var(--theme-color);
    color: #fff;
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
