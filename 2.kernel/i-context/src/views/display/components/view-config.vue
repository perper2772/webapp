<template>
  <div style="width: 100%; height: 100%">
    <el-scrollbar v-if="state.panel">
      <el-form :model="state.panel" label-width="80px" onsubmit="return false;">
        <el-form-item label="面板类型" label-width="80px">
          <el-radio-group v-model="state.panel.layout" size="small" :disabled="props.formType == 'edit'">
            <el-radio label="设计面板" value="drawpanel" border />
            <el-radio label="流式面板" value="gridpanel" border />
            <el-radio label="页签面板" value="tabpanel" border />
            <el-radio label="组件面板" value="singlepanel" border />
          </el-radio-group>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="编码" label-width="80px">
                <el-input v-model="state.panel.i" size="small" disabled style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="名称" label-width="80px">
                <el-input v-model="state.panel.label" size="small" style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="左边距" label-width="80px">
                <el-input v-model="state.panel.x" size="small" style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="上边距" label-width="80px">
                <el-input v-model="state.panel.y" size="small" style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="宽度" label-width="80px">
                <el-input v-model="state.panel.w" size="small" style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="高度" label-width="80px">
                <el-input v-model="state.panel.h" size="small" style="width: 100%"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>

        <template v-if="props.parentPanel && props.parentPanel.layout == 'tabpanel'">
          <el-form-item label="页签样式" label-width="80px">
            <el-radio-group v-model="state.panel.banner" size="small">
              <el-radio label="普通" value="normal" border />
              <el-radio label="箭头" value="arrows" border />
            </el-radio-group>
          </el-form-item> </template
        ><template
          v-if="props.parentPanel && (props.parentPanel.layout == 'drawpanel' || props.parentPanel.layout == 'gridpanel')"
        >
          <el-form-item label-width="0px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="标题显示" label-width="80px">
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#ff4949"
                    active-value="Y"
                    inactive-value="N"
                    v-model="state.panel.showLabel"
                  >
                  </el-switch>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="标题图标" label-width="80px">
                  <v-icon-option v-model="state.panel.labelIcon" size="16px" :color="theme.color"></v-icon-option>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </template>
        <template v-if="state.panel && state.panel.layout == 'singlepanel'">
          <el-form-item label="渲染组件">
            <v-combo-grid
              v-model="state.panel['modId']"
              v-model:inputText="state.panel['modName']"
              :text-field="'MOD_NAME'"
              :value-field="'MOD_ID'"
              :grid-height="'300'"
              :grid-width="'400'"
              :grid-column="[
                { field: 'MOD_NAME', title: '名称' },
                { field: 'MOD_PATH', title: '地址' }
              ]"
              :request-event="['change', 'enter']"
              :request-url="state.moduleRequestUrl"
              :request-args="{ keyword: state.panel['modName'] }"
              :pagination="true"
              :row-dblclick="selectModule"
            >
            </v-combo-grid>
          </el-form-item>
        </template>
      </el-form>
    </el-scrollbar>
  </div>
</template>

<script setup>
  import { ref, toRefs, reactive, nextTick, onMounted, watch } from 'vue'
  //import { tool, dom } from '@e-hci/shared--utils'
  import { VComboGrid, VIcon, VTitle, VIconOption } from '@e-hci/shared--modules'
  import { useTheme } from '@e-hci/shared--hooks/'
  import { numberProcessor } from '../scripts/view-gen.js'

  const { theme } = useTheme()
  const props = defineProps({
    modelValue: {
      type: Object,
      default: function () {
        return {}
      }
    },
    parentPanel: {
      type: [Object, null],
      default: function () {
        return null
      }
    },
    formType: {
      type: String,
      default: function () {
        return ''
      }
    }
  })
  const state = reactive({
    panel: {},
    moduleRequestUrl: APP_GLOBAL.API['BASE']['app-module-query']
  })

  watch(
    () => props.modelValue,
    (newVal, oldVal) => {
      //state.panel = newVal
    },
    { deep: true }
  )

  const selectModule = function (row) {
    state.panel['modPath'] = row['MOD_PATH']
    state.panel['appCode'] = row['APP_CODE']
  }
  const onCancel = () => {}
  const emit = defineEmits(['update:modelValue'])
  const onSubmit = () => {
    state.panel.x = numberProcessor(state.panel.x)
    state.panel.y = numberProcessor(state.panel.y)
    state.panel.w = numberProcessor(state.panel.w)
    state.panel.h = numberProcessor(state.panel.h)
    emit('update:modelValue', state.panel)
    return true
  }

  defineExpose({
    onCancel,
    onSubmit
  })
  onMounted(() => {
    nextTick(function () {
      state.panel = JSON.parse(JSON.stringify(props.modelValue))
    })
  })
</script>
<style lang="scss" scoped>
  .flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
  }
  .flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: column;
  }
  :deep(.el-form--label-top .el-form-item__label) {
    display: block;
    text-align: left;
    padding: 0 0 0px 0;
  }
  :deep(.el-form-item) {
    margin-bottom: 5px;
  }
</style>
