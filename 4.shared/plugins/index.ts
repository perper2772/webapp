import type { App } from 'vue'

export * as JsonStore from './src/JsonStore/index.ts'

//提供自动注册
export default {
  install: (app: App) => {
    //app.config.globalProperties['$utils'] =utils;
  },
}
