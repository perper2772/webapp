import { defineStore } from 'pinia'
interface GLOBAL {
  [key: string]: any
}

declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: {
      [key: string]: any
    }
  }
}

export const useGlobalStore = defineStore({
  id: 'GlobalStore',
  state: () => ({
    GLOBAL: {} as GLOBAL,
    messages: [],
    msgDialogueVisible: true, // 消息弹窗是否显示
  }),
  getters: {
    //返回一个函数
    VAL(state) {
      return function (key: string) {
        return state.GLOBAL[key]
      }
    },
  },
  actions: {
    INIT_GLOBAL: function () {
      let obj: { [key: string]: any } = {}
      this.GLOBAL = obj
    },
    SET_GLOBAL: function (obj: any) {
      this.GLOBAL = obj
    },
    GET_GLOBAL: function (): any {
      return this.GLOBAL
    },
    SET_GLOBAL_VAL: function (key: string, val: any) {
      this.GLOBAL[key] = val
    },
    GET_GLOBAL_VAL: function (key: string): any {
      let VAL = null
      const _GLOBAL: Record<string, any> = this.GLOBAL
      if (_GLOBAL[key]) {
        VAL = _GLOBAL[key]
      }
      return VAL
    },
    GETMSGINFO: function () {
      return this.messages
    },
    ADDMSGINFO: function (msg: any) {
      if (msg) {
        this.messages.splice(0, 0, msg)

        // 如果消息数量超过300条，则删除最后一条消息
        if (this.messages.length > 300) {
          this.messages.splice(300, this.messages.length - 300)
        }
      }
    },
    CLEARMSGINFO: function () {
      this.messages.splice(0, this.messages.length)
    },
    SET_MSG_DIALOGUE_VISIBLE: function (val: boolean) {
      this.msgDialogueVisible = val
    },
    GET_MSG_DIALOGUE_VISIBLE: function () {
      return this.msgDialogueVisible
    },
  },
  persist: {
    enabled: true,
    strategies: [
      { storage: sessionStorage, paths: ['GLOBAL'] },
      { storage: localStorage, paths: ['messages', 'msgDialogueVisible'] },
    ],
  },
})
