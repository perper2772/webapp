import type { App } from "vue";
import sizeChange from "./src/v-size-change";
import resizable from "./src/v-resizable";
import draggable from "./src/v-draggable";
import outsideClick from "./src/v-outside-click";


export const directives={ sizeChange,resizable,draggable,outsideClick }
//提供自动注册
export default {
    install: (app:App) =>{
        app.directive('sizeChange', sizeChange)
        app.directive('resizable', resizable)
        app.directive('draggable', draggable)
        app.directive('outsideClick', outsideClick)
    }
} 
