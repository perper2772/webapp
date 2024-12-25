//import type { App } from "vue";
import { useDraggable } from './src/use-draggable'
import { useSameTarget } from './src/use-same-target'
import useFocus from './src/use-focus'
import useStorage from './src/use-storage'
import useTheme from './src/use-storage'
import useEventBus from './src/use-eventbus'
import useMicroApp from './src/use-microapp' // 文档打包存在问题
import useApp from './src/use-app'
import { useKeydown } from './src/use-keydown'
import { usePagin } from './src/use-pagin'
// import { usePopper } from './src/use-popper'

export * from './src/use-microapp/index.ts' // 文档打包存在问题
export * from './src/use-namespace'
export * from './src/use-z-index'
export * from './src/use-id'
export * from './src/use-locale'
export * from './src/use-escape-keydown'
export * from './src/use-pagin'
export * from './src/use-app'
export * from './src/use-keydown'
export * from './src/use-pagin'
export * from './src/use-size'
// export * from './src/use-popper'

// export { useDraggable, useFocus, useStorage, useTheme, useEventBus, useSameTarget, useApp, usePopper }
export { useDraggable, useFocus, useStorage, useTheme, useEventBus, useMicroApp, useSameTarget, useKeydown, useApp, usePagin }
