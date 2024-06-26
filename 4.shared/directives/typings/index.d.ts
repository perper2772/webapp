/// <reference path="../../typings/vite-env.d.ts" />
/// <reference path="../../typings/vue-shim.d.ts" />
import {directives} from '../index'
declare module "@vue/runtime-core" {
    export interface directives {
   
    }
}
export {}