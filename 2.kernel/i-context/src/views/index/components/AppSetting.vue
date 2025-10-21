<template>
  <div class="app-setting">
    <el-drawer v-model="drawer_change_theme" direction="rtl" :size="350" title="应用设置">
       <div class="settings-group">
          <div class="group-title"> 布局方案 </div>
          <div class="group-content">
            <div class="segment-control">
              <button
                :class="['segment-btn ', { active: state.layout.menuVertical }]"
                @click="state.layout.menuVertical = !state.layout.menuVertical"
                >左侧</button
              >
              <button
                :class="['segment-btn ', { active: !state.layout.menuVertical }]"
                @click="state.layout.menuVertical = !state.layout.menuVertical"
                >顶部</button
              >
            </div>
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
        <div class="settings-group">
          <div class="group-title"> 字体大小 </div>
          <div class="group-content">
            <div class="segment-control">
              <button
                :class="['segment-btn ', { active: state.theme.fontSize == '12px' }]"
                @click="state.theme.fontSize = '12px'"
              >
                小
              </button>
              <button :class="['segment-btn ', { active: state.theme.fontSize == '14px' }]" @click="state.theme.fontSize = '14px'"
                >中</button
              >
              <button :class="['segment-btn ', { active: state.theme.fontSize == '16px' }]" @click="state.theme.fontSize = '16px'"
                >大</button
              >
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
  const predefineColors = ref(['#7460ee', '#6F36B4', '#4a90e2', '#4ac959', '#23d3d6', '#1e90ff'])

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

  const marks = reactive({
    1: '标准',
    1.3: '50%',
    1.6: '100%',
  })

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

  .switch-container {
    display: flex;
    justify-content: space-between;
  }

  .segment-btn .footer-btn {
    margin-top: 50px;
    text-align: center;
  }


</style>
