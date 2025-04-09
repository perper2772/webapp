import type { App } from 'vue'
/*------------------dom-----------------*/
import * as dom from './src/dom'
export * from './src/dom'

/*------------------tool-----------------*/
import * as tool from './src/tool'
export * from './src/tool'

/*------------------util-----------------*/
import * as util from './src/utils'
export * from './src/utils'

/*------------------func-----------------*/
import * as func from './src/func'
export * from './src/func'

/*------------------http-----------------*/
import http from './src/http'
export * from './src/http'
import _request from './src/http/request'
export const request = _request

/*------------------vue-----------------*/
import { withInstall } from './src/vue/install'

// micro

export * from './src/microEnv'

export { dom, tool, util, func, http, withInstall }

export * from './src/http/http.d'

export * from './src/vue'
export * from './src/types'
export * from './src/error'

//提供自动注册
export default {
  install: (app: App) => {
    //app.config.globalProperties['$utils'] =utils;
    app.config.globalProperties['$tool'] = tool
    app.config.globalProperties['$func'] = func
    app.config.globalProperties['$dom'] = dom
    app.config.globalProperties['$util'] = util
  },
}
