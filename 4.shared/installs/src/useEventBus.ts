import { App } from 'vue';
import mitt from 'mitt'
export default function install(app: App) {
    app.config.globalProperties.$EventBus = mitt();
}
