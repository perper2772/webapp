<template>
  <el-select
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
    <slot :options="options">
      <el-option v-for="item in options" :value="item[code]" :label="item[label]" :key="item[code]">
        <span style="float: left">{{ item[label] }}</span>
        <span style="float: right; color: var(--el-text-color-secondary); font-size: 13px">
          {{ codeName ? item[codeName] : '' }}
        </span>
      </el-option>
    </slot>
  </el-select>
</template>

<script lang="ts" setup>
  import { getCurrentInstance, reactive, computed, watch, nextTick, ref } from 'vue'
  import { baseProps } from './baseProps'

  defineOptions({ name: 'VSelect' })

  const { proxy } = getCurrentInstance()!
  const props = defineProps(baseProps)

  const state = reactive<{
    loading: boolean
  }>({
    loading: false,
  })

  const emits = defineEmits([
    'update:modelValue',
    'update:inputlabel',
    'update:remoteQuery',
    'focus',
    'input',
    'change',
    'blur',
    'loadComplete',
    'options',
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
      if (JSON.stringify(n) === JSON.stringify(o)) return
      if (JSON.stringify(n) === JSON.stringify(o)) return //仅用于远程搜索，避免重复请求
      initData()
    }
  )

  const options = ref([{ label: 'optionsoptions', code: '' }])

  watch(
    () => props.options,
    (n, o) => {
      options.value = []
      nextTick(() => {
        options.value = n
      })
    }
  )

  //初始化请求
  function initData() {
    options.value = props.options || []

    if (props.options && props.url)
      console.warn(`dictSelect组件只需传一种数据展示的方法,  url: ${props.url} 和 options 只有一种可以使用`)
    if (!props.url || options.value.length) return

    proxy.$http.requestJSON(props.type, props.url, props.params, props.requestConfig).then((res) => {
      if (res.data) {
        options.value = Array.isArray(res.data) ? res.data : res.data.records

        // 当选择数据为空时，自动选中第一条数据
        if (props.autoSelect && options.value.length && !props.modelValue) {
          const firstItem = options.value[0]
          modelinput.value = firstItem[props.code]
          emits('update:inputlabel', firstItem[props.label], firstItem)
        }

        emits('options', options.value)

        //加载成功回调方法
        emits('loadComplete')
      }
    })
  }

  // 首次加载是否查询   默认查询
  if (props.initFetch) initData()

  // 远程搜索
  async function remoteMethod(query: string) {
    // 值为空，返回所有选项，只用filterable
    // if (!props.remote && !query) return
    if (props.remote) {
      emits('update:remoteQuery', query)
      if (props.url) {
        options.value = []
        //用于远程搜索
        const { data } = await proxy.$http.requestJSON(props.type, props.url, { ...props.params, [props.remoteName]: query })
        if (data) {
          options.value = Array.isArray(data) ? data : data.records
        }
      }
    } else {
      // const list = options.value.filter((item) => {
      //   return item[props.label].toLowerCase().includes(query.toLowerCase())
      // })
    }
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

  const change = (oldvalue: string | Number) => {
    const item = (props.code && options.value.find((it) => it[props.code] === oldvalue)) || {}
    props.label && emits('update:inputlabel', item[props.label])
    emits('change', oldvalue, item, options.value)
  }
  watch(
    () => props.modelValue,
    (newVal) => {
      if (!newVal) return
      const item = options.value.find((it) => it[props.code] === newVal)
      if (item) {
        emits('update:inputlabel', item[props.label])
      }
    },
    { immediate: true }
  )
</script>

<style lang="scss" scoped></style>
