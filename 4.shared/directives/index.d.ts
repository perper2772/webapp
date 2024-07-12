/// <reference path="../../shared/typings/vite-env.d.ts" />
/// <reference path="../../shared/typings/vue-shim.d.ts" />
import { directives } from './index'
declare module '@vue/runtime-core' {
  export interface directives {
    vSizeChange: typeof directives.vSizeChange
    vSetColor: typeof directives.vSetColor
  }
}
export {}
