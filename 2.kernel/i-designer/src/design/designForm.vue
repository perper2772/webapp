<template>
  <div class="v-hit-designer">
    <el-container class="fc-container">
      <el-main class="fc-main">
        <el-container>
          <el-aside width="40px">
            <div class="fc-menu">
              <div class="fc-menu-item" v-for="it in siderBar" @click="activeBar = it.type">
                <el-tooltip effect="dark" placement="right" trigger="hover" :content="it.name">
                  <v-icon :value="it.icon" :color="activeBar === it.type ? '' : 'black'" />
                </el-tooltip>
              </div>
            </div>
          </el-aside>
          <el-aside width="250px">
            <div class="v-sider" v-if="activeBar === 'components'">
              <ComponentGroup title="基础字段" :fields="basicFields" :list="basicComponents" />
              <ComponentGroup title="高级字段" :fields="advanceFields" :list="advanceComponents" />
              <ComponentGroup title="布局字段" :fields="layoutFields" :list="layoutComponents" />
            </div>

            <Sidermodule
              v-if="activeBar === 'module'"
              :activeModule="activeModule"
              :widgetForm="widgetForm"
              @changeModule="changeModule"
            />
          </el-aside>
          <el-main class="center-container">
            <customHeaderRef
              v-bind="$props"
              @preview="() => (previewVisible = true)"
              @uploadJson="() => (uploadJsonVisible = true)"
              @generateJson="handleGenerateJson"
              @generateCode="handleGenerateCode"
              @clearable="handleClearable"
            >
              <slot name="header"> </slot>
            </customHeaderRef>
            <el-main :class="{ 'widget-empty': widgetForm.list }" :style="widgetForm.config.styleSize">
              <widgetFormRef
                v-if="activeModule.type === 'main'"
                ref="widgetFormRef"
                v-model:widgetForm="widgetForm"
                v-model:widgetFormSelect="widgetFormSelect"
              />
              <dilagueModule
                v-if="activeModule.type === 'v_dialogue'"
                ref="dilagueModuleRef"
                :model="activeModule.form"
                :widgetForm="widgetForm.list[activeDialogueIndex]"
                v-model:list="widgetForm.list[activeDialogueIndex].list"
                v-model:widgetFormSelect="widgetFormSelect"
                @selectModule="selectModule"
                :isActive="widgetFormSelect?.model === activeModule.model"
              />
            </el-main>
          </el-main>
          <el-aside class="widget-config-container" width="300px">
            <el-container>
              <el-header>
                <div class="config-tab" :class="{ active: configTab === 'widget' }" @click="configTab = 'widget'"> 字段属性 </div>
                <div class="config-tab" :class="{ active: configTab === 'form' }" @click="configTab = 'form'"> 表单属性 </div>
              </el-header>
              <el-main class="config-content">
                <widgetConfigRef v-show="configTab === 'widget'" v-model:select="widgetFormSelect" :list="widgetForm.list" />
                <formConfig v-show="configTab === 'form'" v-model:config="widgetForm.config" />
              </el-main>
            </el-container>
          </el-aside>
        </el-container>
      </el-main>

      <v-window v-model="uploadJsonVisible" title="导入JSON" :width="800">
        <el-alert type="info" title="JSON格式如下，直接复制生成的json覆盖此处代码点击确定即可" style="margin-bottom: 10px" />
        <CodeEditor :modelValue="jsonEg" language="json" />
        <template #footer>
          <el-button @click="() => (uploadJsonVisible = false)">取消</el-button>
          <el-button type="primary" @click="handleUploadJson">导入</el-button>
        </template>
      </v-window>

      <v-window v-model="previewVisible" title="预览" :width="800">
        <generateForm ref="generateFormRef" v-if="previewVisible" v-model="form" :data="widgetForm" />
        <template #footer>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="primary" @click="handleGetData">获取数据</el-button>
        </template>

        <v-window v-model="dataJsonVisible" title="获取数据" :width="800">
          <CodeEditor :modelValue="dataJsonTemplate" v-if="dataJsonVisible" language="json" readonly />

          <template #footer>
            <el-button @click="() => (dataJsonVisible = false)">取消</el-button>
            <el-button type="primary" @click="handleCopyClick(dataJsonTemplate)">Copy</el-button>
          </template>
        </v-window>
      </v-window>

      <v-window v-model="generateJsonVisible" title="生成JSON" :width="800" height="80vh">
        <CodeEditor :modelValue="generateJsonTemplate" v-if="generateJsonVisible" language="json" readonly />

        <template #footer>
          <el-button @click="() => (generateJsonVisible = false)">取消</el-button>
          <el-button type="primary" @click="handleCopyClick(generateJsonTemplate)">Copy</el-button>
        </template>
      </v-window>

      <v-window v-model="dataCodeVisible" title="生产代码" :width="800" height="80vh">
        <CodeEditor :modelValue="dataCodeTemplate" v-if="dataCodeVisible" language="json" readonly />

        <template #footer>
          <el-button @click="() => (dataCodeVisible = false)">取消</el-button>
          <el-button type="primary" @click="handleCopyClick(dataCodeTemplate)">Copy</el-button>
        </template>
      </v-window>
    </el-container>
  </div>
</template>

<script lang="ts">
  import { defineComponent, reactive, PropType, toRefs, computed, watchEffect, provide, onMounted, getCurrentInstance } from 'vue'
  import { ElMessage } from 'element-plus'
  import { defaultsDeep } from 'lodash'
  import CodeEditor from '../components/CodeEditor.vue'
  import ComponentGroup from '../components/ComponentGroup.vue'
  import customHeaderRef from './customHeader.vue'
  import widgetFormRef from './widgetForm.vue'
  import generateForm from './generateForm.vue'
  import widgetConfigRef from './widgetConfig.vue'
  import formConfig from './formConfig.vue'
  import { widgetForm } from '../config'
  import { copy } from '../utils'
  import generateCode, { CodeType } from '../utils/generateCode'
  import { basicComponents, WidgetForm, advanceComponents, layoutComponents, siderBar } from '../config'
  import '../styles/index.scss'
  import SvgIcon from '../components/SvgIcon.vue'
  import Sidermodule from './components/sidermodule.vue'
  import dilagueModule from './components/dilagueModule.vue'

  export default defineComponent({
    name: 'designForm',
    components: {
      customHeaderRef,
      ComponentGroup,
      CodeEditor,
      widgetFormRef,
      generateForm,
      widgetConfigRef,
      formConfig,
      SvgIcon,
      Sidermodule,
      dilagueModule,
    },
    props: {
      preview: {
        type: Boolean,
        default: true,
      },
      generateCode: {
        type: Boolean,
        default: true,
      },
      generateJson: {
        type: Boolean,
        default: true,
      },
      uploadJson: {
        type: Boolean,
        default: true,
      },
      clearable: {
        type: Boolean,
        default: true,
      },
      basicFields: {
        type: Array as PropType<Array<string>>,
        default: () => [
          'v_input',
          'password',
          'textarea',
          'v_inputNumber',
          'v_radioGroup',
          'v_checkboxGroup',
          'time',
          'date',
          'v_datePicker',
          'v_rate',
          'v_select',
          'v_switch',
          'v_slider',
          'v_text',
          'v_combogrid',
          'v_table',
          'v_tabs',
          'v_button',
          'v_tree',
        ],
      },
      advanceFields: {
        type: Array as PropType<Array<string>>,
        default: () => ['img-upload', 'richtext-editor', 'v_cascader', 'v_editor'],
      },
      layoutFields: {
        type: Array as PropType<Array<string>>,
        default: () => ['grid', 'position'],
      },
    },
    setup() {
      const { proxy } = getCurrentInstance() as any
      const _this = proxy

      const state = reactive({
        codeType: CodeType,
        widgetForm: JSON.parse(JSON.stringify(widgetForm)),
        widgetFormSelect: undefined,
        generateFormRef: null as any,
        configTab: 'widget',
        previewVisible: false,
        uploadJsonVisible: false,
        dataJsonVisible: false,
        dataCodeVisible: false,
        generateJsonVisible: false,
        generateCodeVisible: false,
        generateJsonTemplate: JSON.stringify(widgetForm, null, 2),
        dataJsonTemplate: '',
        dataCodeTemplate: '',
        codeLanguage: CodeType.Vue,
        jsonEg: JSON.stringify(widgetForm, null, 2),
        form: {},
        activeBar: 'components',
        activeModule: { form: {}, list: [], type: 'main', model: '' },
        activeDialogueIndex: 0,
      })

      const handleUploadJson = () => {
        try {
          state.widgetForm.list = []
          defaultsDeep(state.widgetForm, JSON.parse(state.jsonEg))

          if (state.widgetForm.list) {
            state.widgetFormSelect = state.widgetForm.list[0]
          }

          state.uploadJsonVisible = false
          ElMessage.success('上传成功')
        } catch (error) {
          ElMessage.error('上传失败')
        }
      }

      const handleCopyClick = (text: string) => {
        copy(text)
        ElMessage.success('Copy成功')
      }

      const handleGetData = () => {
        state.generateFormRef.getData().then((res: any) => {
          state.dataJsonTemplate = JSON.stringify(state.form, null, 2)
          state.dataJsonVisible = true
        })
      }

      const handleGenerateJson = () =>
        (state.generateJsonTemplate = JSON.stringify(state.widgetForm, null, 2)) && (state.generateJsonVisible = true)

      const handleGenerateCode = () => {
        state.codeLanguage = CodeType.Vue
        state.dataCodeVisible = true
      }

      watchEffect(() => {
        if (state.dataCodeVisible) {
          state.dataCodeTemplate = generateCode(state.widgetForm, CodeType.Vue)!
        }
      })

      const handleClearable = () => {
        state.widgetForm.list = []
        defaultsDeep(state.widgetForm, JSON.parse(JSON.stringify(widgetForm)))
        state.widgetFormSelect = undefined
      }

      const handleReset = () => state.generateFormRef.reset()

      const getJson = () => state.widgetForm

      const setJson = (json: WidgetForm) => {
        state.widgetForm.list = []
        // defaultsDeep(state.widgetForm, json)
        state.widgetForm = JSON.parse(JSON.stringify(json))
        if (json.list.length) {
          // 默认选中不是弹框的组件
          state.widgetFormSelect = json.list.filter((it) => it.type !== 'v_dialogue')[0]
        }
      }

      const getTemplate = (codeType: CodeType) => generateCode(state.widgetForm, codeType, 'Element')

      const clear = () => handleClearable()

      // 设置弹框模块为选中状态
      const selectModule = () => {
        const index = state.widgetForm.list.findIndex((it: any) => it.model === state.activeModule.model)
        state.widgetFormSelect = state.widgetForm.list[index]
      }

      const changeModule = (item) => {
        state.activeModule = item
        state.activeDialogueIndex = state.widgetForm.list.findIndex((it: any) => it.model === item.model)

        state.widgetFormSelect = item
      }

      // 组件
      const Modules = import.meta.glob('../v_modules/**/**.vue')
      provide('Modules', Modules)
      // 配置
      const ModulesConfig = import.meta.glob('../widgetConfig/**/**.vue')
      provide('ModulesConfig', ModulesConfig)

      // 设置选中元素
      const setSelectWidget = (val: any) => {
        state.widgetFormSelect = val
      }

      const widgetSelect = computed(() => state.widgetFormSelect)

      provide('setSelectWidget', setSelectWidget)
      provide('widgetFormSelect', widgetSelect)
      provide('mode', 'design')
      provide('model', state.form)

      return {
        ...toRefs(state),
        handleUploadJson,
        handleCopyClick,
        handleGetData,
        handleGenerateJson,
        handleGenerateCode,
        handleClearable,
        handleReset,
        getJson,
        setJson,
        getTemplate,
        clear,
        changeModule,
        basicComponents,
        advanceComponents,
        layoutComponents,
        siderBar,
        selectModule,
      }
    },
  })
</script>
