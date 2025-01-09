<template>
  <div calss="previewCase">
    <el-form
      ref="generateFormRef"
      label-suffix=":"
      :model="formModel"
      :rules="rules"
      :size="widgetForm.config.size"
      :label-position="widgetForm.config.labelPosition"
      :label-width="`${widgetForm.config.labelWidth}px`"
      style="height: 600px"
      :hide-required-asterisk="widgetForm.config.hideRequiredAsterisk"
    >
      <template v-for="(element, index) of widgetForm.list" :key="element.model">
        <template v-if="element.type === 'grid'">
          <el-row
            type="flex"
            v-if="element.key"
            :key="element.key"
            :gutter="element.options.gutter ?? 0"
            :justify="element.options.justify"
            :align="element.options.align"
          >
            <el-col v-for="(col, colIndex) of element.columns" :key="colIndex" :span="col.span ?? 0">
              <generateFormItem
                :model="formModel"
                :element="colItem"
                :config="widgetForm.config"
                v-for="colItem of col.list"
                :key="colItem.key"
                :disabled="disabled"
              />
            </el-col>
          </el-row>
        </template>
        <template v-if="element.type === 'position'">
          <div class="locationAttribute" :style="locationAttribute(element.options)">
            <template v-for="(col, colIndex) of element.columns" :key="colIndex">
              <generateFormItem
                :model="formModel"
                :element="colItem"
                :config="widgetForm.config"
                v-for="colItem of col.list"
                :key="colItem.key"
                :disabled="disabled"
              />
            </template>
          </div>
        </template>
        <generateFormItem
          v-if="element.type !== 'grid' && element.type !== 'position' && !element.hidden"
          :element="element"
          :model="formModel"
          :config="widgetForm.config"
          :disabled="disabled"
        />
      </template>
    </el-form>
  </div>
</template>

<script lang="ts">
  import { computed, defineComponent, onMounted, reactive, toRefs, watch, nextTick, provide } from 'vue'
  import { ElMessage } from 'element-plus'
  import generateFormItem from './GenerateFormItem.vue'
  import widgetFormItem from './GenerateFormItem.vue'
  import * as element from '../config'
  import '../styles/index.scss'
  export default defineComponent({
    name: 'generateForm',
    components: {
      generateFormItem,
      widgetFormItem,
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
      })

      const formModel = computed({
        get: () => props.modelValue,
        set: (val) => {
          emit('update:modelValue', val)
        },
      })

      const generateModel = (list: any[]) => {
        for (let index = 0; index < list.length; index++) {
          const model = list[index].model
          if (!model) return

          if (list[index].type === 'grid') {
            list[index].columns.forEach((col: any) => generateModel(col.list))
          } else {
            //   // 将默认值赋给formModel
            //   // 将默认值赋给配置对象
            list[index].options.defaultValue = formModel.value[model] || list[index].options.defaultValue
            // formModel.value[model] = list[index].options.defaultValue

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
          } else {
            if (item.options.remote && item.options.remoteFunc) {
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
        console.log(`formModelformModel->`, formModel.value)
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

      // 组件
      const Modules = import.meta.glob('../v_modules/**/**.vue')
      provide('Modules', Modules)

      const patchValue = (model: any, value: any) => {
        formModel.value[model] = value

        const index = state.widgetForm?.list.findIndex((item: any) => item.model === model)
        if (index !== -1) {
          state.widgetForm.list[index].options.defaultValue = value
        }
      }

      provide('patchValue', patchValue)

      return {
        ...toRefs(state),
        formModel,
        getData,
        reset,
        locationAttribute,
      }
    },
  })
</script>
