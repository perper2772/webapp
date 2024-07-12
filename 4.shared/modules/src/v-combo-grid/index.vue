<!--
 <v-combo-grid 
    v-model="state.MENU_Form.MENU_PID" 
    v-model:inputText="state.filterText"
    :text-field="'MENU_NAME'"
    :value-field="'MENU_ID'"
    :row-key="'MENU_ID'"
    :row-parent-key="'MENU_PID'"  
    :grid-data="state.Tree2_Ary"
    :grid-height="'300'" 
	  :grid-width="'400'" 
	  :grid-column="[
        { field: 'MENU_NAME', title: '名称' },
    ]" 
    :request-event="['change', 'enter']"
    :data-filter="filterMenu2"
    :before-change="checkPid" 
    >
 </v-combo-grid>
-->
<template>
  <div ref="combogrid" class="v-container">
    <el-input
      ref="input"
      :size="props.inputSize"
      v-model="state.inputText"
      style="width: 100%; height: 100%"
      :placeholder="props.placeholder"
      @keyup.enter.native="onQuery"
      @input="onInputChange"
      @focus="onInputFocus"
      @blur="onInputBlur"
      :row-class-name="tableRowClassName"
    >
      <template #prefix>
        <slot name="prefix"></slot>
      </template>
      <template #suffix>
        <v-icon
          :value="props.suffixIcon"
          :size="'14px'"
          @click="triggerIcon"
          :class="state.visible === false ? '' : 'arrow-up'"
        />
        <!--
          <el-icon @click="triggerIcon" :class="state.visible===false? '' : 'arrow-up'" >
            <ArrowDown />
          </el-icon>
          -->
      </template>
    </el-input>
    <v-follower ref="dialog" :target="combogrid" v-model="state.visible" :width="props.gridWidth" :height="props.gridHeight">
      <el-table
        ref="table"
        :data="state.TableData"
        :row-key="props.rowKey"
        :border="true"
        highlight-current-row
        @current-change="handleCurrentChange"
        @row-click="rowclick"
        @row-dblclick="rowdblclick"
        default-expand-all
        :style="{ width: '100%', height: props.pagination ? 'calc(100% - 28px)' : '100%' }"
        v-loading="state.loading"
        element-loading-text="loading"
        element-loading-spinner="el-icon-loading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
      >
        <el-table-column type="index" label="序号" width="45"></el-table-column>
        <el-table-column
          v-for="(item, index) in props.gridColumn"
          :key="index"
          :prop="item.field"
          :label="item.title"
          :width="item.width ? item.width : ''"
          show-overflow-tooltip
        ></el-table-column>
      </el-table>
      <div
        class="flex-row"
        v-if="props.pagination"
        style="
          width: 100%;
          height: 28px;
          border: 1px solid #e6e8eb;
          border-top: 0;
          justify-content: space-between;
          align-items: center;
        "
      >
        <el-pagination
          small
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.CurPage"
          :page-sizes="props.pageSizes"
          :page-size="state.PageSize"
          layout="sizes, prev, pager, next"
          :total="state.Total"
        >
        </el-pagination>
        <!--<el-button @click="state.visible=false" link type="danger" icon="CircleClose" size="small"></el-button>-->
      </div>
    </v-follower>
  </div>
</template>

<script setup>
  import {
    ref,
    reactive,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    watch,
    nextTick,
  } from 'vue'
  defineOptions({ name: 'v-combo-grid' })
  import VFollower from '../v-follower/index.vue'
  import { http, tool } from '@e-hci/shared--utils'
  import { VIcon } from '@e-hci/shared--modules'
  const combogrid = ref(null)
  const dialog = ref(null)
  const table = ref(null)
  const input = ref(null)

  const props = defineProps({
    modelValue: [String, Number, null],
    inputText: [String, Number, null],
    textField: [String, null],
    valueField: [String, null],
    suffixIcon: {
      type: String,
      default: 'el#ArrowDown',
    },
    inputSize: {
      type: String,
      default: 'small',
    },
    placeholder: {
      type: String,
      default: '',
    },
    rowKey: [String, null],
    rowParentKey: [String, null],
    requestUrl: [String, null],
    requestEvent: {
      type: Array,
      default: ['change', 'enter'],
    },
    gridData: {
      type: Array,
      default: [],
    },
    requestArgs: {
      type: Object,
      default: {},
    },
    gridColumn: Array,
    gridWidth: {
      type: [String, Number],
      default: 300,
    },
    gridHeight: {
      type: [String, Number],
      default: 200,
    },
    pagination: {
      type: [Boolean],
      default: false,
    },
    pageSizes: {
      type: Array,
      default: [10, 20, 50, 100],
    },
    loading: {
      type: Boolean,
      default: () => false,
    },
    convTree: {
      type: Boolean,
      default: () => false,
    },
    dataFilter: {
      type: Function,
      default: undefined,
    },
    rowClick: {
      type: Function,
      default: undefined,
    },
    rowDblclick: {
      type: Function,
      default: undefined,
    },
    beforeChange: {
      type: Function,
      default: undefined,
    },
  })
  const state = reactive({
    modelValue: props.modelValue, // 值
    inputText: props.inputText,
    visible: false,
    Original: [], //原始数据
    TempData: [], //处理后的数据,比如tree
    TableData: [], //显示的数据
    Total: 0,
    PageSize: props.pageSizes[0],
    CurPage: 1,
    loading: props.loading,
    curRow: null,
    secectRow: null,
    index: 0,
    active: true, //控制是否执行查询
  })

  const emits = defineEmits(['update:modelValue', 'update:inputText'])
  const triggerIcon = () => {
    if (state.visible) {
      state.visible = false
    } else {
      onQuery()
    }
  }
  const tableRowClassName = ({ row, rowIndex }) => {
    console.log(rowIndex)
    //row.$index = rowIndex;
  }
  const rowclick = (row, column, event) => {
    state.index = state.TableData.indexOf(row)
    state.secectRow = row
    if (typeof props.rowClick === 'function') {
      props.rowClick(row)
    }
  }
  const rowdblclick = (row, column, event) => {
    state.active = false
    state.secectRow = row
    if (typeof props.beforeChange === 'function' && props.beforeChange(row) == false) {
      console.log('beforeChange ==> false')
      return
    }
    //默认设置值和显示
    if (props.textField && props.valueField) {
      emits('update:modelValue', row[props.valueField])
      //同步给父组件
      emits('update:inputText', row[props.textField])
      state.inputText = row[props.textField]
    }
    if (typeof props.rowDblclick === 'function') {
      props.rowDblclick(row)
    }
    state.visible = false
  }

  const handleCurrentChange = (row) => {
    state.curRow = row
  }

  //处理数据
  const handleData = () => {
    if (props.pagination) {
      //服务端处理分页
      if (props.requestUrl) {
        state.TempData = state.Original
      } else {
        //本地分页
        state.TempData = pagination(state.CurPage, state.PageSize, state.Original)
        state.Total = state.TempData.length
      }
    } else {
      state.TempData = state.Original
    }
    //再处理TableData
    if (props.rowKey && props.rowParentKey && props.convTree) {
      state.TableData = tool.conv2Tree(state.TempData, props.rowKey, props.rowParentKey)
    } else {
      state.TableData = JSON.parse(JSON.stringify(state.TempData))
    }
    //默认显示
    const row = state.Original.find((item, index) => {
      if (props.valueField && item[props.valueField] == props.modelValue) {
        return true
      }
    })

    if (row && props.textField) {
      //同步给父组件
      emits('update:inputText', row[props.textField])
    }
  }

  //本地数据监听
  watch(
    () => props.gridData,
    (value, prevValue) => {
      //监听静态数据
      state.Original = JSON.parse(JSON.stringify(value))
      handleData()
    }
  )

  watch(
    () => props.inputText,
    (value, prevValue) => {
      if (value == '') {
        state.modelValue = ''
        emits('update:modelValue', '')
      }
      //组件内无数据时候才可以接收外部传值
      if (state.inputText == '') {
        state.inputText = value
      }
    }
  )

  watch(
    () => state.visible,
    (value, prevValue) => {
      if (value == true) {
        document.addEventListener('keyup', togglekeyup)
        combogrid.value.__togglekeyup__ = togglekeyup
      } else {
        document.removeEventListener('keyup', combogrid.value.__togglekeyup__)
      }
    }
  )

  watch(
    () => props.loading,
    (value, prevValue) => {
      state.loading = value
    }
  )

  const pagination = (pageNo, pageSize, array) => {
    var offset = (pageNo - 1) * pageSize
    return offset + pageSize >= array.length ? array.slice(offset, array.length) : array.slice(offset, offset + pageSize)
  }

  const onQuery = () => {
    state.visible = true
    state.curRow = null
    state.index = 0

    //服务端查询
    if (props.requestUrl) {
      let params = { ...props.requestArgs }
      if (props.pagination) {
        let limit = state.PageSize
        let start = (state.CurPage - 1) * state.PageSize
        params = { start: start, limit: limit, ...params }
      }
      console.log('-------------combogrid query---------------')
      console.log(params)
      http
        .request('post', props.requestUrl, params)
        .then((res) => {
          state.Original = res.root
          state.Total = res.total
          handleData()
          if (res.message) {
            tool.message(res.message, 'error')
          }
        })
        .catch((err) => {
          console.log(err)
          tool.message('网络异常', 'error')
        })
    } else {
      //外部实现
      if (typeof props.dataFilter === 'function') {
        props.dataFilter(state.inputText)
      }
    }
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery()
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery()
  }
  const onInputChange = () => {
    state.active = true
    emits('update:inputText', state.inputText)
    if (props.requestEvent.indexOf('change') != '-1' && state.active == true) {
      nextTick(() => {
        onQuery()
      })
    }
  }
  //获取焦点
  const onInputFocus = () => {
    state.active = true
    state.secectRow = null
    state.curRow = null
    if (table.value) {
      table.value.setCurrentRow(null)
    }
  }
  //失去焦点
  const onInputBlur = () => {}

  //键盘选择
  const togglekeyup = (e) => {
    if (e.keyCode == 40) {
      if (table.value && state.TableData.length > 0) {
        //使输入框失去焦点
        input.value.blur()
        if (!state.curRow) {
          state.index = 0
        } else if (state.index == state.TableData.length - 1) {
          //state.index = 0;
          //输入框获取焦点
          input.value.focus()
          table.value.setCurrentRow(null)
          state.secectRow = null
          return
        } else {
          state.index++
        }
        table.value.setCurrentRow(state.TableData[state.index])
        state.secectRow = state.TableData[state.index]
      }
    }
    if (e.keyCode == 38) {
      //使输入框失去焦点
      input.value.blur()
      if (table.value && state.TableData.length > 0) {
        if (!state.curRow) {
          state.index = 0
        } else if (state.index == 0) {
          state.index = state.TableData.length - 1
          //输入框获取焦点
          input.value.focus()
          table.value.setCurrentRow(null)
          state.secectRow = null
          return
        } else {
          state.index--
        }
        table.value.setCurrentRow(state.TableData[state.index])
        state.secectRow = state.TableData[state.index]
      }
    }
    if (e.keyCode == 13) {
      if (table.value && state.TableData.length > 0 && state.secectRow) {
        rowdblclick(state.secectRow)
        input.value.focus()
      }
    }
  }

  function clickHandler(e) {
    if (dialog && dialog.value && dialog.value.$el.contains(e.target)) {
      return false
    }
    if (combogrid.value.contains(e.target)) {
      //.contains(e.target)
      return false
    }
    state.visible = false
  }
  function dbclickHandler(e) {
    if (dialog && dialog.value && dialog.value.$el.contains(e.target)) {
      return false
    }
    if (combogrid && combogrid.value.contains(e.target)) {
      if (!state.visible) {
        //双击输入框显示
        state.visible = true
      }
    }
  }
  onBeforeMount(() => {})
  onMounted(() => {
    // 给当前元素绑定个私有变量，方便在unbind中可以解除事件监听
    combogrid.value.__vueClickOutside__ = clickHandler
    combogrid.value.__vuedbClickOutside__ = dbclickHandler
    combogrid.value.__togglekeyup__ = togglekeyup
    document.addEventListener('keyup', togglekeyup)
    document.addEventListener('click', clickHandler)
    document.addEventListener('dblclick', dbclickHandler)
  })
  onBeforeUnmount(() => {
    state.visible = false
    //v-float-container
    let boxs = document.querySelectorAll('.v-float-container')
    for (var i = 0; i < boxs.length; i++) {
      boxs[i].parentNode.removeChild(boxs[i])
    }
    /*
    var box=document.getElementById("v-float-container");
    if(box){
      box.parentNode.removeChild(box);
    }
    */
    // 解除事件监听
    document.removeEventListener('click', combogrid.value.__vueClickOutside__)
    document.removeEventListener('dblclick', combogrid.value.__vuedbClickOutside__)
    document.removeEventListener('keyup', combogrid.value.__togglekeyup__)
    delete combogrid.value.__vueClickOutside__
    delete combogrid.value.__vuedbClickOutside__
    delete combogrid.value.__togglekeyup__
  })
  onBeforeUpdate(() => {})
  onUpdated(() => {
    //初始化处理一次数据
    if (props.gridData) {
      //state.Original=JSON.parse(JSON.stringify(props.gridData));
      //handleData()
    }
  })
</script>

<style scoped rel="stylesheet/scss" lang="scss">
  .v-container {
    height: 100%;
    width: 100%;
    position: relative;
  }
  .arrow-up {
    transform: rotate(180deg);
  }
</style>
