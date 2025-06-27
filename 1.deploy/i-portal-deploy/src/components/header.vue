<template>
  <div class="header">
    <div style="display: flex; align-items: center">
      <img style="width: 10.15rem; height: 1.6rem" src="/image/logo/title_logo.png" alt="logo" />
    </div>
    <div class="menuBox">
      <div
        @click="setActive(item)"
        v-for="(item, index) in state.menuList"
        :key="index"
        :class="{ 'menu-item': true, active: state.activeId == item.id }"
        @mouseenter="childrenMenu(item)"
      >
        <div v-if="item.id == 2" style="display: flex; align-items: center">
          <div style="margin-right: 0.25rem">{{ item.name }}</div>
          <img style="width: 0.5rem; height: 0.25rem" src="/image/icon/pull_down.png" alt="logo" />
        </div>
        <div v-else>{{ item.name }}</div>
        <div :class="{ xhx: true, active: state.activeId == item.id }"></div>
      </div>
      <div class="childrenMenu" style="width: 13.125rem" v-if="state.childrenMenuId == 2" @mouseleave="sbyc(null)">
        <div
          @click="setChildrenActive(item)"
          v-for="(item, index) in state.childrenmenuList"
          :key="index"
          :class="{ 'childrenMenu-item': true, active: state.childrenActiveId == item.id }"
        >
          <div>{{ item.name }}</div>
        </div>
      </div>
    </div>
    <el-button class="login-button" @click="handleLogin">登录</el-button>
    <!-- 登录弹窗 -->
    <login v-if="state.loginWindow" v-model="state.loginWindow" @org="handleOrg"></login>
  </div>
</template>

<script setup>
  import {
    getCurrentInstance,
    defineEmits,
    reactive,
    ref,
    computed,
    watch,
    defineExpose,
    onBeforeMount,
    onBeforeUpdate,
    onMounted,
    onUpdated,
    onUnmounted,
    defineProps,
    nextTick,
  } from 'vue'
  import login from './login.vue'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({
    activeId: {
      type: String,
      default: 1,
    },
    childrenActiveId: {
      type: String,
      default: 0,
    },
  })
  const state = reactive({
    loginWindow: false, // 登录弹窗
    menuList: [
      { id: 1, name: '首页', url: 'index' },
      { id: 2, name: '产品解决方案' },
      { id: 3, name: '其他', url: 'aboutUs' },
      { id: 4, name: '加入我们', url: 'joinUs' },
    ],
    childrenmenuList: [
      { id: 1, name: '互联网+解决方案', url: 'internetSolution' },
      { id: 2, name: '智慧医院解决方案', url: 'smartHospital' },
      { id: 3, name: '医共体解决方案', url: 'medicalCommunity' },
      { id: 4, name: '区域医疗解决方案', url: 'regionalMedicaltreatment' },
    ],
    activeId: props.activeId,
    childrenActiveId: props.childrenActiveId,
    childrenMenuId: null,
  })
  const setActive = (item) => {
    _this.$router.push({ name: item.url, query: {} })
  }
  const setChildrenActive = (item) => {
    _this.$router.push({ name: item.url, query: {} })
  }
  const childrenMenu = (item) => {
    state.childrenMenuId = item.id
  }
  const sbyc = (item) => {
    state.childrenMenuId = null
  }

  // 点击登录
  const handleLogin = () => {
    console.log('登录')
    state.loginWindow = true
  }

  onMounted(() => {})

  const handleOrg = (e) => {
    _this.$emit('child-event', e)
  }
</script>
<style scoped>
  .header {
    width: 100vw;
    display: flex;
    align-items: center;
    padding: 1.2rem 23.83rem 1.2rem 9rem;
    background: rgba(255, 255, 255, 0.5);
    box-shadow: 0px 0.125rem 0.5rem 0px rgba(0, 4, 8, 0.18);
    position: fixed;
    top: 0px;
    z-index: 1;
    backdrop-filter: blur(0.4375rem);
  }

  .menuBox {
    display: flex;
    align-items: center;
    position: relative;
  }
  .menu-item {
    margin-left: 4.4rem;
    font-weight: 600;
    color: #000000;
    font-size: 0.9375rem;
    cursor: pointer;
    transition: background-color 0.3s;
    padding-bottom: 0.15rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top: 0.25rem;
  }

  .menu-item.active {
    color: #0177ff;
  }
  .menu-item:hover {
    color: #0177ff;
  }
  .childrenMenu-item {
    font-weight: 500;
    color: #000000;
    font-size: 0.875rem;
    cursor: pointer;
    transition: background-color 0.3s;
    padding-bottom: 0.3vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top: 0.45rem;
    letter-spacing: 0.1875rem;
    margin-bottom: 0.0625rem;
  }

  .childrenMenu-item.active {
    color: #0177ff;
    font-weight: bold;
  }
  .childrenMenu-item:hover {
    color: #0177ff;
  }
  .xhx {
    width: 1.25rem;
    height: 0.225rem;
    margin-top: 0.25rem;
    border-radius: 0.25rem;
  }
  .xhx.active {
    background-color: #0177ff;
  }
  .childrenMenu {
    position: absolute;
    left: 7.65rem;
    top: 2.75rem;
    background: rgba(255, 255, 255, 0.5);
    box-shadow: 0px 0.125rem 0.5rem 0px rgba(0, 4, 8, 0.18);
    border-radius: 0.5rem;
    backdrop-filter: blur(0.25rem);
    width: 9rem;
    padding: 1rem;
  }
  .login-button {
    position: absolute;
    right: 9rem;
    font-size: 0.9rem;
    color: #fff;
    background-color: #334d7a;
    padding: 0.45rem 1.65rem;
    height: auto;
    border-radius: 20px;
  }
</style>
