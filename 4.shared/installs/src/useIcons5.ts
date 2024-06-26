
import { App } from 'vue';
import * as IconModules from '@vicons/ionicons5'
export default function install(app: App) {
    // 统一注册ionicons5图标
    const _IconModules:any=IconModules;
    for(let iconName in IconModules){
        app.component('icon5-'+iconName,_IconModules[iconName])
    }
}
