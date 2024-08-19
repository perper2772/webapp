//import type { App } from "vue";
import { useDraggable } from './src/use-draggable'
import { useSameTarget } from './src/use-same-target'
import useFocus from './src/use-focus'
import useStorage from './src/use-storage'
import useTheme from './src/use-storage'
import useEventBus from './src/use-eventbus'
import useMicroApp from './src/use-microapp'
import useApp from './src/use-app'

export * from './src/use-microapp/index.ts'
export * from './src/use-namespace'
export * from './src/use-z-index'
export * from './src/use-id'
export * from './src/use-escape-keydown'
export * from './src/use-pagin'
export * from './src/use-app'

export { useDraggable, useFocus, useStorage, useTheme, useEventBus, useMicroApp, useSameTarget, useApp }
