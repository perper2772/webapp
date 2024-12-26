import type { VNode, EmitsOptions } from 'vue'
export declare type Slots = {
  [header: string]: Function | null | VNode
  default: Function | null | VNode
  footer: Function | null | VNode
}

interface Emit {
  EmitsOptions: EmitsOptions
  string: Function
}
