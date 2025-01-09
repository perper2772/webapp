<template>
  <v-window title="配置" v-model="dialogVisible" width="880px">
    <h4>设置条件</h4>

    <el-col :span="4"><el-input v-model="state.mode" /></el-col>
    <el-row v-for="(item, index) in state.ruleArr" :key="index" style="margin-bottom: 12px">
      <el-col :span="4">
        <v-select v-model="item.type" :options="[{ label: '字段', value: 'field' }]" :clearable="false"
      /></el-col>
      <el-col :span="4" v-if="item.type"> <v-select v-model="item.field" :options="list" code="model" /></el-col>
      <el-col :span="4" v-if="item.field">
        <v-select
          v-model="item.condition"
          :options="[
            { label: '等于', value: '==' },
            { label: '不等于', value: '!=' },
            { label: '大于', value: '>' },
            { label: '小于', value: '<' },
            { label: '大于等于', value: '>=' },
            { label: '小于等于', value: '<=' },
          ]"
      /></el-col>
      <el-col :span="4" v-if="item.condition"><el-input v-model="item.value" /></el-col>
    </el-row>
    <el-button link @click="handleInsert"> +添加条件 </el-button>
    <!-- <el-form :model="item" label-width="45" onsubmit="return false;">
      <el-form-item>
      </el-form-item>
    </el-form> -->
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.loading">保存</el-button>
    </template>
  </v-window>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 弹框开关
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    module: {
      type: Object,
      default: () => ({}),
    },
    list: Array,
  })

  const baseRules = () => ({ type: 'field', field: '', condition: '', value: '' })
  const state = reactive({
    ruleArr: [baseRules()],
    mode: 'and',
    loading: false,
  })

  const init = () => {
    if (props.module.options.hidden) {
      state.ruleArr = props.module.options.hidden.group
      state.mode = props.module.options.hidden.mode
    }
  }

  init()

  const handleInsert = function () {
    state.ruleArr.push(baseRules())
  }

  // 业务操作
  const onSaveM = function (data) {
    // 数据处理后，调用父组件刷新页面
    state.loading = false
    props.module.options.hidden = {
      mode: state.mode,
      group: state.ruleArr,
    }
  }
</script>
