<template>
  <div>
    <el-select
      ref="select"
      v-model="modelinput"
      :placeholder="placeholder"
      v-bind="$attrs"
      :filterable="filterable"
      :remote="remote"
      :clearable="clearable"
      @focus="focus"
      @change="change"
      @input="inputChage"
      @blur="blur"
      :loading="state.loading"
      :remote-method="remoteMethod"
    >
      <!-- :automatic-dropdown="true" -->
      <div class="w-p100" v-if="isShowTable">
        <el-table :data="state.tableOpt" highlight-current-row @row-dblclick="handleRowDblclick">
          <el-table-column type="index" label="序号" width="60" align="center"></el-table-column>
          <el-table-column v-for="it in props.tabColumn" :prop="it.prop" :label="it.title" align="center"></el-table-column>
        </el-table>
      </div>

      <el-option
        v-show="!isShowTable"
        v-for="item in state.defaultOpt.length ? state.defaultOpt : state.tableOpt"
        :value="item[code]"
        :label="item[label]"
        :key="item[code]"
      />
    </el-select>
  </div>
</template>

<script lang="ts" setup>
  import { getCurrentInstance, reactive, computed, watch, ref } from 'vue'

  export interface Option {
    label: string
    code: string
  }

  export type modelValue = string | number | null | Array<any> | Boolean
  export type url = string
  export type inputlabel = Array<any>
  export type placeholder = string
  export type code = string
  export type label = string
  export type params = Record<string, unknown>
  export type type = string
  export type defaultOpt = Option[]
  export type filterable = true | false // 是否过滤搜索
  export type remote = true | false // 是否远程搜索
  export type autoSelect = true | false // 默认是否选中第一条
  export type initFetch = true | false //首次是否请求   默认请求
  export type clearable = true | false //是否可以清除
  export type isShowTable = true | false //是否以table形式显示（多选）
  export type tabColumn = Array<any> //是否以table形式显示（多选）
  export type filterCode = string //是否以table形式显示（多选）
  export type tableOpt = Option[] //是否以table形式显示（多选）

  /**
   * @typedef {string} autoSelect
   * @property {boolean} modelValue - 自动选择第一个数据
   * @property {string} inputlabel - 属性inputlabel的说明
   * @property {string} placeholder - placeholder
   * @property {string} url - url
   */
  export interface Props {
    modelValue?: modelValue
    inputlabel?: inputlabel
    placeholder?: placeholder
    url?: url
    code?: code
    label?: label
    params?: params
    type?: type
    defaultOpt?: defaultOpt
    filterable?: filterable
    remote?: remote
    autoSelect?: autoSelect
    initFetch?: initFetch
    clearable?: clearable
    isShowTable?: isShowTable
    tabColumn?: tabColumn
    filterCode?: filterCode
    tableOpt?: defaultOpt
  }

  const { proxy } = getCurrentInstance()

  const state = reactive<{
    loading: boolean
    defaultOpt: defaultOpt
    tableOpt: defaultOpt
  }>({
    loading: false,
    defaultOpt: [], //用于已选择数据和回显
    tableOpt: [], //实时查询结果
  })

  const props = withDefaults(defineProps<Props>(), {
    type: 'post',
    modelValue: '',
    placeholder: '请选择',
    label: 'label',
    code: 'value',
    filterable: true, // 默认都可以搜索
    remote: false,
    autoSelect: false,
    initFetch: true,
    clearable: true,
    isShowTable: false,
    filterCode: 'keyword',
  })

  const emits = defineEmits([
    'update:modelValue',
    'update:inputlabel',
    'focus',
    'input',
    'change',
    'blur',
    'loadComplete',
    'rowDblclick',
  ])

  // 默认值
  const modelinput = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  watch(
    () => props.params,
    (n, o) => {
      if (JSON.stringify(n) !== JSON.stringify(o)) {
        initData()
      }
    }
  )
  watch(
    () => props.inputlabel,
    (n, o) => {
      state.defaultOpt = []
      proxy.$nextTick(() => {
        state.defaultOpt = n || []
      })
    }
  )
  // watch(
  //   () => props.defaultOpt,
  //   (n, o) => {
  //     state.defaultOpt = []
  //     proxy.$nextTick(() => {
  //       state.defaultOpt = n || []
  //     })
  //   }
  // )
  const select = ref()
  const openOpt = () => {
    // select.value.toggleMenu(true)
  }
  //初始化请求
  function initData() {
    // 处理回显数据
    state.defaultOpt = props.inputlabel || []
    state.tableOpt = props.tableOpt || []
    proxy.$http.requestJSON(props.type, props.url, props.params).then((res: any) => {
      if (res.data) state.tableOpt = Array.isArray(res.data) ? res.data : res.data.records
      if (state.tableOpt.length) openOpt()
    })
  }

  // 首次加载是否查询   默认查询
  if (props.initFetch) initData()

  // 获取table列表
  const remoteMethod = (query: string) => {
    const paramsObj = {
      ...props.params,
      [props.filterCode]: query,
    }
    proxy.$http.requestJSON(props.type, props.url, paramsObj).then((res: any) => {
      const resData = Array.isArray(res.data) ? res.data : res.data.records
      if (res.data) state.tableOpt = resData || []
      if (!props.isShowTable) state.tableOpt = (resData || []).filter((it) => it[props.label].includes(query))
      if (state.tableOpt.length) openOpt()
    })
  }
  const handleRowDblclick = (row: any) => {
    let arr: any = props.modelValue || []
    const isAddFlag = (arr || []).some((it: any) => it == row[props.code])
    if (isAddFlag) return //已经存在
    state.defaultOpt.push(row)

    emits('update:inputlabel', state.defaultOpt)
    Array.isArray(props.modelValue) ? props.modelValue.push(row[props.code]) : ''
    emits('rowDblclick', row[props.code], row) //如需要其他参数可自行获取
  }
  // 弹框显示隐藏值
  const blur = () => {
    emits('blur')
  }

  const focus = () => {
    emits('focus')
  }

  const inputChage = (val: string | Number) => {
    emits('input', val)
  }

  const change = (oldvalue: Array<string | Number>) => {
    state.defaultOpt = state.defaultOpt.filter((it: any) => oldvalue.includes(it[props.code]))
    emits('update:inputlabel', state.defaultOpt)
    emits('change', oldvalue)
  }
</script>

<style lang="scss" scoped></style>
