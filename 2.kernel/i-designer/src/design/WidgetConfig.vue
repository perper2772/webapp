<template>
  <el-form label-position="top" v-if="data" :key="data.key">
    <el-collapse v-model="baseolapse">
      <el-collapse-item title="基础配置" name="base">
        <basicConfig :module="select" />
      </el-collapse-item>
    </el-collapse>

    <eventList v-if="hasKey('eventList')" :module="select" />

    <template v-if="data.type === 'time'">
      <el-form-item label="默认值">
        <el-time-picker
          style="width: 100%"
          v-model="data.options.defaultValue"
          :format="data.options.format"
          :placeholder="data.options.placeholder"
        />
      </el-form-item>
    </template>

    <template v-if="data.type === 'date'">
      <el-form-item label="默认值">
        <el-date-picker
          style="width: 100%"
          v-model="data.options.defaultValue"
          :format="data.options.format"
          :placeholder="data.options.placeholder"
        />
      </el-form-item>
    </template>

    <template v-if="data.type === 'time' || data.type === 'date'">
      <el-form-item label="格式">
        <el-input v-model="data.options.format" />
      </el-form-item>
    </template>

    <template v-if="data.type === 'img-upload'">
      <el-form-item label="模式">
        <el-radio-group v-model="data.options.listType">
          <el-radio-button value="text">text</el-radio-button>
          <el-radio-button value="picture">picture</el-radio-button>
          <el-radio-button value="picture-card">picture-card</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="文件参数名">
        <el-input v-model="data.options.name" />
      </el-form-item>

      <el-form-item label="上传地址">
        <el-input v-model="data.options.action" />
      </el-form-item>

      <el-form-item label="接受上传的文件类型(多个使用 , 隔开)">
        <el-input v-model="data.options.accept" />
      </el-form-item>

      <el-form-item label="最大上传数量">
        <el-input-number v-model.number="data.options.limit" :min="1" />
      </el-form-item>

      <el-form-item label="上传请求方法">
        <el-radio-group v-model="data.options.method">
          <el-radio-button value="post">POST</el-radio-button>
          <el-radio-button value="put">PUT</el-radio-button>
          <el-radio-button value="get">GET</el-radio-button>
          <el-radio-button value="delete">DELETE</el-radio-button>
        </el-radio-group>
      </el-form-item>
    </template>

    <el-form-item label="远端数据" v-if="data.type === 'cascader'">
      <el-space direction="vertical" alignment="start">
        <el-input v-model="data.options.remoteFunc">
          <template #prepend> 远端方法 </template>
        </el-input>
        <el-input v-model="data.options.props.label">
          <template #prepend> 标签 </template>
        </el-input>
        <el-input v-model="data.options.props.value">
          <template #prepend> 值 </template>
        </el-input>
        <el-input v-model="data.options.props.children">
          <template #prepend> 子选项 </template>
        </el-input>
      </el-space>
    </el-form-item>

    <template v-if="data.type === 'grid'">
      <el-form-item label="栅格间隔">
        <el-input-number v-model.number="data.options.gutter" :min="0" />
      </el-form-item>

      <el-form-item label="列配置项">
        <Draggable
          tag="ul"
          item-key="index"
          ghostClass="ghost"
          handle=".drag-item"
          :group="{ name: 'options' }"
          :list="data.columns"
        >
          <template #item="{ element, index }">
            <li style="margin-bottom: 5px">
              <SvgIcon iconClass="item" className="drag-item" />
              <el-input-number placeholder="栅格值" v-model.number="element.span" :min="0" :max="24" />
              <el-button type="primary" circle style="margin-left: 5px" @click="handleOptionsRemove(index)">
                <SvgIcon iconClass="delete" />
              </el-button>
            </li>
          </template>
        </Draggable>

        <div>
          <el-button link @click="handleInsertColumn"> 添加列 </el-button>
        </div>
      </el-form-item>

      <el-form-item label="垂直对齐方式">
        <el-radio-group v-model="data.options.align">
          <el-radio-button value="top">顶部对齐</el-radio-button>
          <el-radio-button value="middle">居中对齐</el-radio-button>
          <el-radio-button value="bottom">底部对齐</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="水平排列方式">
        <el-select v-model="data.options.justify">
          <el-option value="start" label="左对齐" />
          <el-option value="end" label="右对齐" />
          <el-option value="center" label="居中" />
          <el-option value="space-around" label="两侧间隔相等" />
          <el-option value="space-between" label="两端对齐" />
        </el-select>
      </el-form-item>
    </template>

    <advancedConfig :module="select" :list="list" />

    <widgetOptionsConfig v-if="hasKey('options') && data.type !== 'v_combogrid'" :module="select" />

    <!--  自定义配置项  -->
    <component :is="component" :module="select" v-if="data.type !== 'grid' && data.type !== 'position'"></component>

    <template v-if="data.type !== 'grid' && data.type !== 'position'">
      <el-form-item label="操作属性" v-if="hasKey('rules') || hasKey('readonly') || hasKey('disabled') || hasKey('allowClear')">
        <el-checkbox v-if="hasKey('rules')" v-model="data.options.rules.required">必填</el-checkbox>
        <el-checkbox v-if="hasKey('readonly')" v-model="data.options.readonly">只读</el-checkbox>
        <el-checkbox v-if="hasKey('disabled')" v-model="data.options.disabled">禁用</el-checkbox>
        <el-checkbox v-if="hasKey('clearable')" v-model="data.options.clearable">清除</el-checkbox>
      </el-form-item>

      <template v-if="hasKey('rules')">
        <h4>验证规则</h4>
        <!-- <el-form-item label="触发时机">
          <el-radio-group v-model="data.options.rules.trigger">
            <el-radio-button value="blur">Blur</el-radio-button>
            <el-radio-button value="change">Change</el-radio-button>
          </el-radio-group>
        </el-form-item> -->
        <el-form-item label="枚举类型">
          <el-input v-model="data.options.rules.enum" />
        </el-form-item>

        <el-form-item label="字段长度">
          <el-input v-model.number="data.options.rules.len" />
        </el-form-item>

        <el-form-item label="最大长度">
          <el-input v-model.number="data.options.rules.max" />
        </el-form-item>

        <el-form-item label="最小长度">
          <el-input v-model.number="data.options.rules.min" />
        </el-form-item>

        <el-form-item label="校验文案">
          <el-input v-model="data.options.rules.message" />
        </el-form-item>

        <el-form-item label="正则表达式">
          <el-input v-model="data.options.rules.pattern" />
        </el-form-item>

        <el-form-item label="校验类型">
          <el-select v-model="data.options.rules.type">
            <el-option value="string">字符串</el-option>
            <el-option value="number">数字</el-option>
            <el-option value="boolean">布尔值</el-option>
            <el-option value="method">方法</el-option>
            <el-option value="regexp">正则表达式</el-option>
            <el-option value="integer">整数</el-option>
            <el-option value="float">浮点数</el-option>
            <el-option value="array">数组</el-option>
            <el-option value="object">对象</el-option>
            <el-option value="enum">枚举</el-option>
            <el-option value="date">日期</el-option>
            <el-option value="url">URL地址</el-option>
            <el-option value="hex">十六进制</el-option>
            <el-option value="email">邮箱地址</el-option>
            <el-option value="">任意类型</el-option>
          </el-select>
        </el-form-item>
      </template>
    </template>
  </el-form>
</template>

<script lang="ts">
  import { defineComponent, defineAsyncComponent, ref, watch, markRaw, inject, reactive, toRefs } from 'vue'
  import Draggable from 'vuedraggable'
  import SvgIcon from '../components/SvgIcon.vue'
  import eventList from '../components/eventList.vue'
  import basicConfig from '../components/widgetConfig/basicConfig.vue'
  import advancedConfig from '../components/widgetConfig/advancedConfig.vue'
  import widgetOptionsConfig from '../components/widgetOptionsConfig.vue'
  export default defineComponent({
    name: 'widgetConfig',
    components: {
      Draggable,
      SvgIcon,
      basicConfig,
      advancedConfig,
      eventList,
      widgetOptionsConfig,
    },
    props: {
      select: {
        type: Object,
      },
      list: Array,
    },
    emits: ['update:select'],
    setup(props, context) {
      const data = ref<any>(props.select)

      const baseCrap = reactive({
        baseolapse: 'base',
      })
      // 配置文件
      const ModulesConfig = inject('ModulesConfig')
      const component = ref()

      watch(
        () => props.select,
        (val) => {
          data.value = val
          if (props.select && typeof props.select.modulePath === 'string') {
            const fileName = props.select.modulePath?.split('.') || []
            const path = `../widgetConfig/${fileName[0]}_config.vue`
            // 开发环境直接本地动态引入
            if (import.meta.env.DEV) {
              component.value = markRaw(defineAsyncComponent(() => import(path)))
            } else {
              if (ModulesConfig[path]) {
                ModulesConfig[path]().then((mod) => {
                  component.value = markRaw(mod.default)
                })
              }
            }
          }
        }
      )

      watch(data, (val) => context.emit('update:select', val), { deep: true })

      const hasKey = (key: string) => Object.keys(data.value.options).includes(key)

      const handleInsertColumn = () => {
        data.value.columns.push({
          span: 0,
          list: [],
        })
      }

      const handleInsertOption = () => {
        const index = data.value.options.options.length + 1
        data.value.options.options.push({
          label: `label ${index}`,
          value: `value ${index}`,
        })
      }

      const handleOptionsRemove = (index: number) => {
        if (data.value.type === 'grid') {
          data.value.columns.splice(index, 1)
        } else {
          data.value.options.options.splice(index, 1)
        }
      }

      const handleSliderModeChange = (checked: boolean) => {
        checked ? (data.value.options.defaultValue = [10, 90]) : (data.value.options.defaultValue = 0)
      }

      const handleSelectModeChange = (val: boolean) => {
        if (data.value.type === 'img-upload') {
          return
        }
        if (val) {
          if (data.value.options.defaultValue) {
            if (!(data.value.options.defaultValue instanceof Array)) {
              data.value.options.defaultValue = [data.value.options.defaultValue]
            }
          } else {
            data.value.options.defaultValue = []
          }
        } else {
          data.value.options.defaultValue.length
            ? (data.value.options.defaultValue = data.value.options.defaultValue[0])
            : (data.value.options.defaultValue = null)
        }
      }

      return {
        data,
        hasKey,
        handleInsertColumn,
        handleInsertOption,
        handleOptionsRemove,
        handleSliderModeChange,
        handleSelectModeChange,
        component,
        ...toRefs(baseCrap),
      }
    },
  })
</script>
