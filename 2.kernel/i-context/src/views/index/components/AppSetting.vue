<template>
  <div>
    <div class="item-title">
      <span>布局方案</span>
    </div>
    <div class="theme-title-box">
      <el-form :model="state.layout" label-width="80px" class="" onsubmit="return false;">
        <el-form-item label="菜单位置" prop="color">
          <el-radio-group v-model="state.layout.menuVertical">
            <el-radio :value="true" border>左侧</el-radio>
            <el-radio :value="false" border>顶部</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="菜单设置" prop="color">
          <el-radio-group v-model="state.layout.asideShow">
            <el-radio :value="true" border>展开</el-radio>
            <el-radio :value="false" border>折叠</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
    </div>
    <div class="item-title">
      <span>主题方案</span>
    </div>
    <div class="theme-title-box">
      <el-form :model="state.theme" label-width="80px" class="" onsubmit="return false;">
        <el-form-item label="主题颜色" prop="color">
          <el-color-picker v-model="state.theme.color" show-alpha :predefine="predefineColors" />
        </el-form-item>
      </el-form>
    </div>
    <div class="item-title">
      <span>页面大小</span>
    </div>
    <div class="theme-title-box">
      <div class="slider-demo-block">
        <el-slider v-model="state.zoom" :show-tooltip="false" :step="0.1" :min="1" :max="1.6" :marks="marks" />
      </div>
    </div>
    <div class="item-title">
      <span>字体大小</span>
    </div>
    <div class="theme-title-box">
      <el-radio-group v-model="state.theme.fontSize">
        <el-radio label="12px">小</el-radio>
        <el-radio label="14px">中</el-radio>
        <el-radio label="16px">大</el-radio>
      </el-radio-group>
    </div>
  </div>
  <div class="footer-btn">
    <el-button type="primary" :loading="state.loading" @click="SetAppConfig" style="width: 100px">保存</el-button>
  </div>
</template>

<script setup>
  import { ref, reactive, getCurrentInstance } from 'vue'
  // import { removeLoadEvent } from '@/Initializer.js'
  import { useAppStore } from '@e-hit/shared--stores'
  import { themeConfigSet } from '../index'
  import { func, GET_LOGON, message } from '@e-hit/shared--utils'
  const AppStore = useAppStore()
  const predefineColors = ref(['#7460ee', '#6F36B4', '#4a90e2', '#4ac959', '#23d3d6', '#1e90ff'])

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({
    width: [String, Number],
    height: [String, Number],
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

  .item-title {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    padding: var(--theme-list-margin);
    font-size: calc(var(--theme-font-size) * 1.1);
    font-weight: bold;
    border-bottom: 0.5px solid #409eff;
    margin-bottom: 5px;
  }

  .theme-title-box {
    margin: var(--theme-list-margin);
    padding: 12px 0;
    box-sizing: border-box;
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-content: flex-start;
    flex-wrap: wrap;
    -ms-overflow-style: none;
    overflow: '-moz-scrollbars-none';
    scrollbar-width: none;
    /*  火狐   */
    background: #f5f7f9;

    .slider-demo-block {
      width: 100%;
      padding: var(--theme-default-padding);
    }
  }

  .theme-title-box::-webkit-scrollbar {
    display: none;
    /*  Chrome  */
    width: 0 !important;
    /*  Chrome  */
  }

  .footer-btn {
    margin-top: 50px;
    text-align: center;
  }
</style>
