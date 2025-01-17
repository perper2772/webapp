<template>
  <v-window title="配置" v-model="dialogVisible" width="880px">
    <h4>设置条件</h4>
    <div style="display: flex; width: 100%; align-items: center">
      <div style="width: 80px">
        <v-select
          v-model="state.mode"
          :options="[
            { label: 'AND', value: 'AND' },
            { label: 'OR', value: 'OR' },
          ]"
          :clearable="false"
        />
      </div>
      <div style="flex: 1">
        <el-row v-for="(item, index) in state.configOptions" :key="index" style="margin-bottom: 12px">
          <el-col :span="4">
            <v-select v-model="item.type" :options="[{ label: '字段', value: 'field' }]" :clearable="false"
          /></el-col>
          <el-col :span="4" v-if="item.type">
            <v-select v-model="item.field" :options="state.componentsList" code="model"
          /></el-col>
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
            />
          </el-col>
          <el-col :span="4" v-if="item.condition && configType !== '$data'"><el-input v-model="item.value" /></el-col>
          <el-col :span="4" v-if="item.condition && configType === '$data'"
            ><el-input :rows="3" type="textarea" v-model="item.value" placeholder="请输入JSON数组"
          /></el-col>
        </el-row>
      </div>
    </div>

    <el-button type="primary" @click="handleInsert"> +添加条件 </el-button>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.loading">保存</el-button>
    </template>
  </v-window>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance, watch } from 'vue'

  const { proxy } = getCurrentInstance()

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
    configType: String,
    list: Array,
  })

  const baseRules = () => ({ type: 'field', field: '', condition: '', value: '' })
  const state = reactive({
    ruleArr: [baseRules()],
    configOptions: [],
    mode: 'OR',
    loading: false,
    componentsList: [],
  })

  const init = () => {
    console.log(`props.configType`, props.module.options[props.configType])
    state.configOptions = props.module.options[props.configType]?.group || [baseRules()]
    state.mode = props.module.options[props.configType]?.mode || 'OR'
  }

  init()

  const handleInsert = function () {
    state.configOptions.push(baseRules())
  }

  const listA = (list) => {
    state.componentsList = []
    const recurse = (arr) => {
      arr.forEach((item) => {
        if (item.span) {
          recurse(item.list)
        } else {
          if (item.columns) {
            recurse(item.columns)
          } else {
            if (item.type !== 'grid' && item.type !== 'position') state.componentsList.push(item)
          }
        }
      })
    }
    recurse(list)
  }

  watch(
    () => props.list,
    (val) => {
      listA(props.list)
    },
    {
      immediate: true,
    }
  )

  // 业务操作
  const onSaveM = function (data) {
    // 数据处理后，调用父组件刷新页面
    state.loading = false
    props.module.options[props.configType] = {
      mode: state.mode,
      group: state.ruleArr,
    }

    dialogVisible.value = false
  }
</script>
