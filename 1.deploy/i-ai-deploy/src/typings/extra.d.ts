declare module 'vue-grid-layout'
declare module 'element-plus/es/locale/lang/zh-cn'

declare module '@e-hit/shared--installs' {
  const useEventBus: any
  const useMicroApp: any
  const usePinia: any
  const useElementPlus: any
  export { useEventBus, useMicroApp, usePinia, useElementPlus }
}

declare module '@e-hit/shared--modules' {
  const mod: any
  export = mod
}

declare module '@e-hit/shared--directives' {
  const mod: any
  export = mod
}

declare module '@e-hit/shared--utils' {
  const http: any
  export { http }
}
