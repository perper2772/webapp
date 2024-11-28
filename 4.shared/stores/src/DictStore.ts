import { defineStore } from 'pinia'

interface DictItem {
  dictCode: string
  dictItemCode: string
  dictItemName: string
  // Add other properties as needed
}

interface DictStoreState {
  baseDict: DictItem[]
  systemParams: Object
}

const DictStore = defineStore({
  id: 'DictStore',
  state: (): DictStoreState => {
    return {
      baseDict: [],
      systemParams: {},
    }
  },
  getters: {},
  actions: {
    SET_DICTS(list: DictItem[]) {
      this.baseDict = list
    },
    GET_DICTS(): DictItem[] {
      // 微前端调用
      if (window.__MICRO_APP_ENVIRONMENT__) {
        const { dict } = window.microApp.getData()
        this.baseDict = dict
        return dict
      }
      return this.baseDict
    },
    GET_NAME(code: string): string | undefined {
      if (!code) return
      const dictCodes = code.split('.')
      if (!dictCodes.length) return

      const item = this.baseDict
        .filter((it: DictItem) => it.dictCode === dictCodes[0])
        .find((it: DictItem) => it.dictItemCode === code)

      if (!item) {
        console.warn(`未查到${code}字典项数据`)
        return
      }

      return item.dictItemName
    },
    GET_ITEM(code: string): DictItem | undefined {
      if (!code) return
      const dictCodes = code.split('.')
      if (!dictCodes.length) return

      const item = this.baseDict
        .filter((it: DictItem) => it.dictCode === dictCodes[0])
        .find((it: DictItem) => it.dictItemCode === code)

      if (!item) return console.warn(`未查到${code}字典项数据`)
      return item
    },

    /**
     * @description 获取系统参数
     */
    GET_SYSTEM(type: string, parameterCode?: string): unknown {
      if (!type) return null

      // 传入参数时，自动过滤，并返回 parameterValue 值
      if (parameterCode) {
        return this.systemParams[type]?.find((it) => it.parameterCode === parameterCode)?.parameterValue
      }

      return this.systemParams[type] as []
    },
    /**
     * @description 设置系统参数
     */
    SET_SYSTEM(type: string, data: []) {
      this.systemParams[type] = data
    },
    /**
     * @description 清空全局系统参数
     */
    SYSTEM_CLEAR() {
      this.systemParams = {}
    },
  },
  persist: {
    enabled: true,
    strategies: [{ storage: sessionStorage }],
  },
})

export default DictStore
