import type { Plugin } from 'vue'

// 在每个组件中注册时为了防止用户使用写组件完整路径而找不到组件的问题

import { VCard } from './src/v-card'
import { VSplitPane, VPane, VScrollPane } from './src/v-pane'
import { VCombogrid } from './src/v-combogrid/'
import { VTitle } from './src/v-title'
import { VTable } from './src/v-table'
import { VIcon, VIconOption } from './src/v-icon'
import { VMain } from './src/v-main'
import { VForm, VFormItem } from './src/v-form'
import { VWindow } from './src/v-window'
import { VSelect, VDictRadio, VDictionary } from './src/v-select'
import { VOverlay } from './src/overlay'
import { VCalc } from './src/v-calc'
import { VTabs, VTabsPane } from './src/v-tabs'
import { VunivForm, VunivFormItem } from './src/vunivForm'
import { VCodeMirror } from './src/v-codemirror'
import { vBoxTool } from './src/v-box'

export default [
  VCard,
  VSplitPane,
  VPane,
  VScrollPane,
  VIcon,
  VIconOption,
  VMain,
  VCombogrid,
  VTitle,
  VTable,
  VForm,
  VFormItem,
  VWindow,
  VSelect,
  VOverlay,
  VCalc,
  VTabs,
  VunivForm,
  VunivFormItem,
  VDictionary,
  VDictRadio,
  VDictionary,
  VCodeMirror,
  vBoxTool,
] as Plugin[]
