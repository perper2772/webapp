<template>
  <div>
    <el-form
      ref="generateFormRef"
      label-suffix=":"
      :model="formModel"
      :rules="rules"
      :size="widgetForm.config.size"
      :label-position="widgetForm.config.labelPosition"
      :label-width="`${widgetForm.config.labelWidth}px`"
      :hide-required-asterisk="widgetForm.config.hideRequiredAsterisk"
    >
      <renderForm :widgetForm="widgetForm" :model="formModel" />
    </el-form>

    <v-window
      v-if="dialogueConfig.visible"
      v-model="dialogueConfig.visible"
      :title="dialogueConfig.label"
      @opened="beforeOpen"
      @close="beforeClose"
      :width="dialogueConfig.config?.floatWidth || 800"
    >
      <el-form
        ref="generateFormRef"
        label-suffix=":"
        :model="formModel"
        :rules="rules"
        :size="dialogueConfig.config?.size"
        :label-position="dialogueConfig.config?.labelPosition || 'right'"
        :label-width="`${dialogueConfig.config?.labelWidth}px`"
        :hide-required-asterisk="dialogueConfig.config?.hideRequiredAsterisk"
      >
        <renderForm :widgetForm="dialogueConfig" :model="dialogueConfig.form" />
      </el-form>
      <template #footer v-if="dialogueConfig.config?.isShowSubmitBtn">
        <el-button type="primary" :size="dialogueConfig.config.size" @click="onsubmit">确定</el-button>
        <el-button :size="dialogueConfig.config.size" @click="dialogueConfig.visible = false">取消</el-button>
      </template>
    </v-window>
  </div>
</template>

<script lang="ts">
  import { computed, defineComponent, onMounted, reactive, toRefs, watch, nextTick, provide } from 'vue'
  import { ElMessage } from 'element-plus'
  import generateFormItem from './generateFormItem.vue'
  import widgetFormItem from './generateFormItem.vue'
  import * as element from '../config'
  import '../styles/index.scss'
  import renderForm from './renderForm.vue'
  import { generateDialogue } from './components/generateDialogue'

  export default defineComponent({
    name: 'generateForm',
    components: {
      generateFormItem,
      widgetFormItem,
      renderForm,
    },
    props: {
      data: {
        type: Object,
        default: element.widgetForm,
      },
      value: {
        type: Object,
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      modelValue: {
        type: Object as any,
      },
    },
    emits: ['update:modelValue'],
    setup(props, { emit }) {
      const state = reactive({
        generateFormRef: null as any,
        model: {} as any,
        rules: {} as any,
        widgetForm: (props.data && props.data) ?? element.widgetForm,
        dialogueConfig: { visible: false, list: [], options: { title: '' } } as any,
      })

      const formModel = computed({
        get: () => props.modelValue,
        set: (val) => {
          emit('update:modelValue', val)
        },
      })

      const formatModel = (list: any[]) => {
        const baseModel = {} as any

        for (let index = 0; index < list.length; index++) {
          const model = list[index].model
          if (!model) return

          if (list[index].type === 'grid') {
            baseModel[model] = formatModel(list[index].columns)
          } else if (list[index].type === 'v_dialogue') {
            baseModel[model] = formatModel(list[index].list)
          } else {
            baseModel[model] = list[index].options?.defaultValue || ''
          }
        }

        return baseModel
      }

      const generateModel = (list: any[]) => {
        for (let index = 0; index < list.length; index++) {
          const model = list[index].model
          if (!model) return

          if (['grid'].includes(list[index].type)) {
            list[index].columns.forEach((col: any) => generateModel(col.list))
          } else if (list[index].type === 'v_dialogue') {
            list[index].form = formatModel(list[index].list)
          } else if (list[index].type === 'v_tabs') {
            list[index].options.columns.forEach((col: any) => {
              generateModel(col.list)
            })
          } else {
            //   // 将默认值赋给formModel
            //   // 将默认值赋给配置对象      优先使用表单传入的数据，如果没有则使用配置对象中的默认值

            if (!formModel.value.hasOwnProperty(model)) {
              formModel.value[model] = list[index].options.defaultValue || null
            }

            if (list[index].options.rules) {
              state.rules[model] = [] as any
              state.rules[model].push(JSON.parse(JSON.stringify(list[index].options.rules)))
              if (state.rules[model][0].enum) {
                // eslint-disable-next-line no-eval
                state.rules[model][0].enum = eval(state.rules[model].enum)
              }
              if (state.rules[model][0].pattern) {
                // eslint-disable-next-line no-eval
                state.rules[model][0].pattern = eval(state.rules[model].pattern)
                state.rules[model][0].type = 'string'
              }
            }
          }
        }
      }

      const generateOptions = (list: any[]) => {
        list.forEach((item) => {
          if (item.type === 'grid') {
            item.columns.forEach((col: any) => generateOptions(col.list))
          } else if (item.type === 'tabs') {
          } else {
            if (item.options?.remote && item.options?.remoteFunc) {
              fetch(item.options.remoteFunc)
                .then((resp) => resp.json())
                .then((json) => {
                  if (json instanceof Array) {
                    item.options.remoteOptions = json.map((data) => ({
                      label: data[item.options.props.label],
                      value: data[item.options.props.value],
                      children: data[item.options.props.children],
                    }))
                  }
                })
            }
          }
        })
      }
      const locationAttribute = (options: any) => {
        return {
          width: options.width,
          minHeight: options.height,
          top: options.top,
          left: options.left,
        }
      }
      const reset = () => {
        nextTick(() => {
          state.generateFormRef.resetFields()
        })
      }

      // 初始化 onMounted
      const initializeMounted = () => {
        if (state.widgetForm.config?.event) {
          eval(state.widgetForm.config.event['onMounted'])
        }
      }

      onMounted(() => {
        initializeMounted()
      })

      // 初始化
      const initialize = () => {
        state.widgetForm = (props.data && props.data) ?? element.widgetForm
        generateModel(state.widgetForm?.list ?? [])
        generateOptions(state.widgetForm?.list ?? [])
      }

      watch(
        () => props.data,
        () => {
          initialize()
        },
        {
          immediate: true,
        }
      )

      const getData = () => {
        return new Promise((resolve, reject) => {
          state.generateFormRef
            .validate((valid: boolean, fields: object) => {
              resolve({ valid, fields })
              if (valid) {
              } else {
                ElMessage.error('验证失败')
              }
            })
            .catch((error: Error) => {
              console.log(error)
            })
        })
      }

      // 弹框配置
      const { beforeOpen, beforeClose, onsubmit } = generateDialogue(state, formModel)

      const openDialogue = (model: any) => {
        const item = state.widgetForm?.list.find((item: any) => item.model === model)
        console.log(`output->dialogueConfig`, item)
        if (item) {
          state.dialogueConfig = item
          state.dialogueConfig.visible = true
        }
      }

      // 组件
      const Modules = import.meta.glob('../v_modules/**/**.vue')
      const $api = computed(() => ({
        openDialogue,
      }))

      provide('Modules', Modules)
      provide('formModel', formModel)
      provide('$api', $api.value)

      const patchValue = (model: any, value: any) => {
        formModel.value[model] = value

        const index = state.widgetForm?.list.findIndex((item: any) => item.model === model)
        if (index !== -1) {
          state.widgetForm.list[index].options.defaultValue = value
        }
      }

      provide('patchValue', patchValue)
      provide('mode', 'preview')

      return {
        ...toRefs(state),
        formModel,
        getData,
        reset,
        locationAttribute,
        beforeOpen,
        beforeClose,
        onsubmit,
      }
    },
  })
</script>
