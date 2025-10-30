<template>
  <div class="app-setting">
    <el-drawer v-model="drawer_change_theme" direction="rtl" :size="320" title="应用设置">
      <div class="settings-group">
        <div class="group-title"> 布局方案 </div>
        <div class="group-content">
          <div class="settings-layout">
            <el-tooltip content="顶部菜单布局">
              <div class="setting-side-dark setting-layout-top" @click="state.layout.menuVertical = !state.layout.menuVertical">
                <el-icon v-if="!state.layout.menuVertical"><Check /></el-icon>
              </div>
            </el-tooltip>
            <el-tooltip content="左侧菜单布局">
              <div class="setting-side-dark setting-layout-left" @click="state.layout.menuVertical = !state.layout.menuVertical">
                <el-icon v-if="state.layout.menuVertical"><Check /></el-icon>
              </div>
            </el-tooltip>
          </div>
        </div>
      </div>
      <div class="settings-group">
        <div class="group-title"> 字体大小 </div>
        <div class="group-content">
          <div class="segment-control">
            <button :class="['segment-btn ', { active: state.theme.fontSize == '12px' }]" @click="state.theme.fontSize = '12px'">
              小
            </button>
            <button :class="['segment-btn ', { active: state.theme.fontSize == '14px' }]" @click="state.theme.fontSize = '14px'">
              中
            </button>
            <button :class="['segment-btn ', { active: state.theme.fontSize == '16px' }]" @click="state.theme.fontSize = '16px'">
              大
            </button>
          </div>
        </div>
      </div>
      <div class="settings-group">
        <div class="group-title"> 主题方案 </div>
        <div class="group-content">
          <div class="setting-colors">
            <el-tooltip v-for="(item, index) in colors" :key="index" :content="item.title">
              <div class="setting-color-item" :style="{ 'background-color': item.color }" @click="state.theme.color = item.color">
                <el-icon v-if="state.theme.color == item.color" color="#fff"><Check /></el-icon>
              </div>
            </el-tooltip>
          </div>
        </div>
      </div>
      <div class="settings-group">
        <div class="group-title"> 更多配置 </div>
        <div class="group-content">
          <div class="switch-content">
            <div class="switch-container">
              <div class="label">菜单展开</div>
              <el-switch
                v-model="state.layout.asideShow"
                size="default"
                active-text="是"
                inactive-text="否"
                inline-prompt
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              />
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="item-title">
          <span>主题方案</span>
        </div>
        <div class="theme-title-box">
          <el-form :model="state.theme" label-width="80px" class="" onsubmit="return false;">
            <el-form-item label="主题颜色" prop="color">
              <el-color-picker v-model="state.theme.color" show-alpha :predefine="predefineColors" />
            </el-form-item>
          </el-form>
        </div> -->
      <!-- <div class="item-title">
          <span>页面大小</span>
        </div>
        <div class="theme-title-box">
          <div class="slider-demo-block">
            <el-slider v-model="state.zoom" :show-tooltip="false" :step="0.1" :min="1" :max="1.6" :marks="marks" />
          </div>
        </div> -->

      <template #footer>
        <el-button type="primary" :loading="state.loading" @click="SetAppConfig">保存</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
  import { ref, reactive, getCurrentInstance, computed } from 'vue'
  // import { removeLoadEvent } from '@/Initializer.js'
  import { useAppStore } from '@e-hit/shared--stores'
  import { themeConfigSet } from '../index'
  import { func, GET_LOGON, message } from '@e-hit/shared--utils'
  const AppStore = useAppStore()

  const emits = defineEmits(['update:modelValue'])
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({
    modelValue: Boolean,
    width: [String, Number],
    height: [String, Number],
  })

  const drawer_change_theme = computed({
    get: () => props.modelValue,
    set: (val) => emits('update:modelValue', val),
  })

  //const {global,item,index} = toRefs(props)
  const theme = AppStore.GET_THEME()
  const layout = AppStore.GET_LAYOUT()
  const state = reactive({
    USER_ID: '',
    ROLE_ID: '',
    theme: theme,
    layout: {
      menuVertical: false,
    },
    zoom: AppStore.zoom,
    loading: false,
  })

  const colors = [
  { color: '#455fa1', title: '深蓝' },
  { color: '#243B55', title: '夜空蓝' },
  { color: '#00A096', title: '青绿' },
  { color: '#0360FA', title: '亮蓝' },
  { color: '#1989FA', title: '活力蓝' },
  { color: '#E48A00', title: '橙黄' },

  ]

  const GetAppConfig = function () {
    const url = APP_GLOBAL.API['BASIS']['app-config-query']
    const params = {}
    _this.$http.requestJSON('post', url, params).then((response) => {
      if (response.data) {
        const config = JSON.parse(response.data.sdata)
        state.theme = { ...state.theme, ...config.theme }
        state.layout = { ...JSON.parse(JSON.stringify(layout)), ...config.layout }
      }
    })
  }

  // 设置保存系统主题配置
  const SetAppConfig = function () {
    const config = {
      theme: state.theme,
      layout: state.layout,
      zoom: state.zoom,
    }
    const url = APP_GLOBAL.API['BASE']['app-config-save']
    const params = {
      sdata: JSON.stringify(config),
    }

    state.loading = true
    // 保存
    _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        func.SET_APP_CONFIG(state.USER_ID, state.ROLE_ID, JSON.parse(JSON.stringify(config)))
        message(response.message, 'success')

        if (config.theme) {
          themeConfigSet(config.theme)

          const fontSize = config.theme.fontSize
          if (fontSize) {
            sessionStorage.setItem('fontSize', fontSize)
            removeLoadEvent()
            window.location.reload()
          }
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  const Initializer = function () {
    const LOGON = GET_LOGON()
    state.USER_ID = LOGON['USER.ID']
    state.ROLE_ID = LOGON['ROLE.ID']
    //console.log(props.width,props.height)
    GetAppConfig()
  }

  Initializer()
</script>

<style lang="scss" scoped>
  .app-setting {
    color: #303133;
    font-size: 14px;
    .settings-group {
      .group-title {
        font-weight: 600;
        margin-bottom: 12px;
        color: #7f8c8d;
      }
      .group-content {
        margin-bottom: 30px;
      }
    }
  }
  .settings-layout {
    .setting-side-dark {
      width: 52px;
      height: 36px;
      line-height: 1;
      font-size: 16px;
      margin: 0 18px 18px 0;
      padding: 14px 0 0 24px;
      background: #fff;
      box-shadow: 0 1px 4px #0003;
      border-radius: 5px;
      transition: background-color 0.2s;
      box-sizing: border-box;
      display: inline-block;
      vertical-align: top;
      position: relative;
      overflow: hidden;
      cursor: pointer;
    }
    .setting-layout-top {
      &::after {
        content: '';
        width: 100%;
        height: 10px;
        background: var(--theme-color);
        transition: background-color 0.2s;
        position: absolute;
        left: 0;
        top: 0;
      }
    }
    .setting-layout-left {
      &::after {
        content: '';
        width: 10px;
        height: 100%;
        background: var(--theme-color);
        transition: background-color 0.2s;
        position: absolute;
        left: 0;
        top: 0;
      }
    }
  }

  .setting-colors {
    display: flex;
    .setting-color-item {
      width: 20px;
      height: 20px;
      line-height: 20px;
      border-radius: var(--el-border-radius-small);
      margin: 8px 8px 0 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: top;
      position: relative;
      text-align: center;
      cursor: pointer;
    }
  }

  .segment-control {
    display: flex;
    background: #ecf0f1;
    border-radius: 8px;
    padding: 4px;
    margin-bottom: 20px;
    .segment-btn {
      flex: 1;
      padding: 6px 12px;
      text-align: center;
      background: transparent;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      color: #303133;
      transition: all 0.2s ease;
    }
    .active {
      background: white;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }
  }

  .switch-content {
    display: flex;
    flex-direction: column;
    .switch-container {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }
  }

  .segment-btn .footer-btn {
    margin-top: 50px;
    text-align: center;
  }
</style>
