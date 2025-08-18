// 顶层对象
export interface MenuItem {
  wfId: number
  orgId: number | null
  viewId: number
  viewCode: string
  viewName: string
  menuId: number
  menuPid: number
  menuCode: string
  menuName: string
  menuNo: number
  menuIcon: string
  menuOpen: string
  menuState: string
  createTime: string | null
  createBy: number | null
  updateTime: string | null
  updateBy: number | null
  isDeleted: boolean | null
  createByName: string | null
  updateByName: string | null
  checked: boolean
  appView: AppView
  menuKeepAlive: boolean
  extensionFields: string
}

export interface AppView {
  viewId: number | null
  orgId: number | null
  appCode: string
  viewCode: string
  viewName: string
  viewLplan: string | null
  viewState: string | null
  createTime: string | null
  createBy: number | null
  updateTime: string | null
  updateBy: number | null
  isDeleted: boolean | null
  appViewUnits: AppViewUnit[]
  viewKeepAlive: boolean | null
}

export interface AppViewUnit {
  unitId: number
  orgId: number
  viewId: number
  modId: number
  modName: string
  modPath: string
  modCode: string | null
  modType: string
  unitBar: string
  unitNo: number | null
  unitI: string
  unitW: string
  unitH: string
  unitX: string
  unitY: string
  unitState: string | null
  createTime: string
  createBy: number
  updateTime: string
  updateBy: number
  isDeleted: boolean
  unitLabel: string
  unitLabelShow: string
  unitLabelIcon: string
  unitLayout: string
  unitPi: string
  appCode: string
}