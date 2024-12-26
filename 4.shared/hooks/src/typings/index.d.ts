import { useDraggable, useFocus, useStorage } from '../../index'
declare module '@vue/runtime-core' {
  export interface hooks {
    useDraggable: typeof useDraggable
    useFocus: typeof useFocus
    useStorage: typeof useStorage
  }
}
export {}
