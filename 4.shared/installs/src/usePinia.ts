import { App } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
export default function install(app: App) {
  const pinia = createPinia() //创建pinia实例
  /*
    pinia.use(createPersistedStatePlugin({
        storage: sessionStorage,
      })) //将插件添加到 pinia 实例上
    */
  pinia.use(piniaPluginPersistedstate)
  console.log(`333333333333333`, piniaPluginPersistedstate)
  console.log(`output->app`, pinia)
  app.use(pinia)
}
