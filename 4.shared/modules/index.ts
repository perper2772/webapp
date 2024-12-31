import { App } from 'vue'
import type { Plugin } from 'vue'
import { vue } from '@e-hit/shared--utils'
import _VCard from './src/v-card/v-card.vue'
import _VSplitPane from './src/v-pane/v-split-pane.vue'
import _VPane from './src/v-pane/v-pane.vue'
import _VScrollPane from './src/v-pane/v-scroll-pane.vue'
import _VFollower from './src/v-follower/index.vue'
import _VComboGrid from './src/v-combo-grid/index.vue'
import _VIcon from './src/v-icon/v-icon.vue'
import _VIconOption from './src/v-icon/v-icon-option.vue'
import _VWindow from './src/v-window/index.vue'
import _VTabs from './src/v-tabs/v-tabs.vue'
import _VTabsPane from './src/v-tabs/v-tabs-pane.vue'

import _VTitle from './src/v-title/index.vue'
import _VForm from './src/v-form/v-form.vue'
import _VFormItem from './src/v-form/v-form-item.vue'
import _FigureCard from './src/v-chart/FigureCard.vue'
import _HexagonA from './src/v-chart/HexagonA.vue'
import _HexagonB from './src/v-chart/HexagonB.vue'
import _Hydrograph from './src/v-chart/Hydrograph.vue'
import _RectangleA from './src/v-chart/RectangleA.vue'

import _VCodeMirror from './src/v-codemirror/CodeMirror.vue'

//提供全局注册
const VCard = vue.withInstall(_VCard)
const VSplitPane = vue.withInstall(_VSplitPane)
const VPane = vue.withInstall(_VPane)
const VScrollPane = vue.withInstall(_VScrollPane)
const VIcon = vue.withInstall(_VIcon)
const VIconOption = vue.withInstall(_VIconOption)
const VFollower = vue.withInstall(_VFollower)
const VComboGrid = vue.withInstall(_VComboGrid)
const VWindow = vue.withInstall(_VWindow)
const VTabs = vue.withInstall(_VTabs)
const VTabsPane = vue.withInstall(_VTabsPane)
const VTitle = vue.withInstall(_VTitle)
const VForm = vue.withInstall(_VForm)
const VFormItem = vue.withInstall(_VFormItem)
const FigureCard = vue.withInstall(_FigureCard)
const HexagonA = vue.withInstall(_HexagonA)
const HexagonB = vue.withInstall(_HexagonB)
const Hydrograph = vue.withInstall(_Hydrograph)
const RectangleA = vue.withInstall(_RectangleA)

const VCodeMirror = vue.withInstall(_VCodeMirror)

//提供单个导入
export {
  VCard,
  VSplitPane,
  VPane,
  VScrollPane,
  VIcon,
  VIconOption,
  VTabs,
  VTabsPane,
  VFollower,
  VComboGrid,
  VWindow,
  VTitle,
  VForm,
  VFormItem,
  FigureCard,
  HexagonA,
  HexagonB,
  Hydrograph,
  RectangleA,
  VCodeMirror
}

//提供全局注册
const modules: any = {
  VCard,
  VSplitPane,
  VPane,
  VScrollPane,
  VIcon,
  VIconOption,
  VTabs,
  VTabsPane,
  VFollower,
  VComboGrid,
  VWindow,
  VTitle,
  VForm,
  VFormItem,
  FigureCard,
  HexagonA,
  HexagonB,
  Hydrograph,
  RectangleA,
  VCodeMirror
}

export default {
  install: (app: App) => {
    for (let c in modules) {
      app.use(modules[c])
    }
  }
}
