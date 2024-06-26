import type { App } from "vue";

import JsonStore from './src/JsonStore/index.ts'

export{
    JsonStore
}

//提供自动注册
export default {
    install: (app:App) =>{
        //app.config.globalProperties['$utils'] =utils;
    }
} 

