/// <reference path="../../typings/vite-env.d.ts" />
/// <reference path="../../typings/vue-shim.d.ts" />

import * as utils from '../index.ts'
declare module '@vue/runtime-core' {
  export interface ComponentCustomProperties {
    $dom: typeof utils.dom
    $func: typeof utils.func
    $http: typeof utils.http
    $tool: typeof utils.tool
    $vue: typeof utils.vue
  }
}
export {}
