import type { App } from 'vue'
/*------------------dom-----------------*/
import { hasClass, addClass, removeClass, getStyle, setStyle, addUnit, getMaxZIndex } from './src/dom/style.ts'
import { getTop, getLeft } from './src/dom/index.ts'
export const dom = {
  hasClass,
  addClass,
  removeClass,
  getStyle,
  setStyle,
  addUnit,
  getTop,
  getLeft,
  getMaxZIndex
}
/*------------------tool-----------------*/
import { md5, EncryptB64, DecryptB64, EncryptDES, DecryptDES } from './src/tool/encrypt.ts'
import { guid } from './src/tool/generate.ts'
import { dateformat } from './src/tool/format.ts'
import { message, confirm } from './src/tool/feedback.ts'
import { conv2Tree, filterTree, tree2List } from './src/tool/tree.ts'
import { setCookie, getCookie, delCookie } from './src/tool/cookie.ts'

export const tool = {
  md5,
  EncryptB64,
  DecryptB64,
  EncryptDES,
  DecryptDES,
  guid,
  dateformat,
  message,
  confirm,
  conv2Tree,
  filterTree,
  tree2List,
  setCookie,
  getCookie,
  delCookie
}
/*------------------func-----------------*/
import {
  GET_TOKEN_KEY,
  GET_TOKEN,
  SET_TOKEN,
  REMOVE_TOKEN,
  SET_LOGON,
  GET_LOGON,
  SET_APP_CONFIG,
  GET_APP_CONFIG,
  SET_LOCK,
  GET_LOCK,
  SET_NOTE,
  GET_NOTE,
  SET_NOTE_KEY,
  GET_NOTE_KEY
} from './src/func/storage.ts'
export const func = {
  GET_TOKEN_KEY,
  GET_TOKEN,
  SET_TOKEN,
  REMOVE_TOKEN,
  SET_LOGON,
  GET_LOGON,
  SET_APP_CONFIG,
  GET_APP_CONFIG,
  SET_LOCK,
  GET_LOCK,
  SET_NOTE,
  GET_NOTE,
  SET_NOTE_KEY,
  GET_NOTE_KEY
}
/*------------------http-----------------*/
import _http from './src/http/index.ts'
export const http = _http

/*------------------vue-----------------*/
import { withInstall } from './src/vue/install.ts'
export const vue = {
  withInstall
}

//提供自动注册
export default {
  install: (app: App) => {
    //app.config.globalProperties['$utils'] =utils;
    app.config.globalProperties['$tool'] = tool
    app.config.globalProperties['$func'] = func
    app.config.globalProperties['$dom'] = dom
    app.config.globalProperties['$http'] = http
    app.config.globalProperties['$vue'] = vue
  }
}
