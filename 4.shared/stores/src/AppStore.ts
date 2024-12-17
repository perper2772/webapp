import { defineStore } from 'pinia'
export const useAppStore = defineStore({
  // id 是必填的，并且所有 Store 中唯一。因为Pinia会将它在devtools显示
  id: 'AppStore',
  state: () => ({
    theme: {
      color: '#4a90e2',
    },
    layout: {
      asideShow: true,
      menuVertical: true,
    },
    zoom: 1,
    AppConfig: {
      asideShow: true,
      themeIndex: 0, //配色方案
      homelayout: {}, //首页布局
    },
    ThemeColor: [],
    cslinkUrl: 'C:/LWEMR/EMR3.0/LWEMR.exe', // 打开cs电子病历本地的路径地址
  }),
  /**
   * 用来封装计算属性 有缓存功能  类似于computed
   */
  getters: {},
  /**
   * 编辑业务逻辑  类似于methods
   */
  actions: {
    GET_DEFAULT: function () {
      return {
        theme: {
          color: '#4a90e2',
        },
        layout: {
          asideShow: false,
          menuVertical: true,
        },
      }
    },
    SET_THEME(theme: any) {
      this.theme = theme
    },
    GET_THEME: function () {
      return this.theme
    },
    SET_LAYOUT: function (layout: any) {
      this.layout = layout
    },
    GET_LAYOUT: function () {
      return this.layout
    },
    SET_CONFIG: function (config: any) {
      this.theme = config.theme || this.theme
      this.layout = config.layout || this.layout
      this.zoom = config.zoom || this.zoom
    },
    GET_CONFIG: function (): { [key: string]: string } {
      return { layout: this.layout, theme: this.theme }
    },
    GETCSURL: function (): string {
      return this.cslinkUrl
    },
    SETCSURL: function (url: string): void {
      this.cslinkUrl = url
    },
    GET_ZOOM: function (): number {
      return this.zoom
    },
    GET_MENU_VERTICAL: function (): boolean {
      return this.layout.menuVertical
    },
    SET_MENU_VERTICAL: function (menuVertical: boolean): void {
      this.layout.menuVertical = menuVertical
    },
  },
  persist: {
    enabled: true,
  },
})
