import { App } from 'vue'
import Http from './utils/baseHttp'

console.log('HttpHttp', Http)

export default function install(app: App) {
  app.config.globalProperties.$http = Http
}
