import { App } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersist from 'pinia-plugin-persist'

export default function install(app: App) {
  const pinia = createPinia() //创建pinia实例
  /*
    pinia.use(createPersistedStatePlugin({
        storage: sessionStorage,
      })) //将插件添加到 pinia 实例上
    */
  pinia.use(piniaPluginPersist)
  app.use(pinia)
}
