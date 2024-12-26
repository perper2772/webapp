/// <reference path="../../shared/typings/vite-env.d.ts" />
/// <reference path="../../shared/typings/vue-shim.d.ts" />
/// <reference path="./http/http.d.ts" />

import * as utils from './index.ts'
export * from './index.ts'
import type { Message } from 'element-plus'

declare module '@vue/runtime-core' {
  export interface ComponentCustomProperties {
    $dom: typeof utils.dom
    $func: typeof utils.func
    $http: typeof utils.http
    $tool: typeof utils.tool
    $message: Message
  }
}

export {}
