<template>
  <v-window title="设置事件" v-model="dialogVisible" width="880px">
    <div style="margin-bottom: 12px">
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          添加事件
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="item in module.options.eventList"
              :key="item.type"
              :command="item"
              divided
              :disabled="state.settconfig.filter((it) => it.type === item.type).length > 0"
            >
              {{ item.type }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div class="event-container">
      <div class="event-list">
        <div
          v-for="(item, index) in state.settconfig"
          :key="index"
          class="event-list-item"
          :style="{
            border: state.eventName == item.type ? '1px solid var(--theme-color)' : '1px solid #ccc',
          }"
          @click="changeCurrentEvent(item.type, index)"
        >
          <div>
            <span style="color: #770088">function</span> <span style="color: black">{{ item.type }}</span>
            <div> {{ item.description }} </div>
          </div>
          <div><SvgIcon iconClass="delete" @click.stop="clearEvent(item.type)" /></div>
        </div>
      </div>
      <div class="code-function-editor" v-show="state.settconfig.length">
        function ({{ state.activeIndex !== null ? state.settconfig[state.activeIndex].params : '' }}) {
        <v-codemirror :codeStyle="{ width: '100%', height: '310px' }" v-model="editEventFunction" dark language="json" />
        }
      </div>
    </div>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="onSaveM" :loading="state.loading">保存</el-button>
    </template>
  </v-window>
</template>

<script setup>
  import { reactive, computed, getCurrentInstance } from 'vue'
  import SvgIcon from './SvgIcon.vue'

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
  })

  const state = reactive({
    menuForm: { ...props.form },
    loading: false,
    eventName: '',
    activeIndex: null,
    dialogVisible: false,
    loading: false,
    settconfig: [],
  })

  // 业务操作
  const onSaveM = function (data) {
    const envetObj = {}

    state.settconfig.forEach((item) => {
      envetObj[item.type] = item.function
    })
    // 数据处理后，调用父组件刷新页面
    emits('done', envetObj)
    dialogVisible.value = false
  }

  const editEventFunction = computed({
    get: () => {
      return state.settconfig[state.activeIndex]?.function || ''
    },
    set: (val) => {
      state.settconfig[state.activeIndex].function = val
    },
  })

  const handleCommand = (command) => {
    state.eventName = command.type
    state.settconfig.push({ function: '', params: '', ...command })

    state.activeIndex = state.settconfig.findIndex((item) => item.type == command.type)
  }

  const clearEvent = (name) => {
    const index = state.settconfig.findIndex((item) => item.type == name)
    state.settconfig.splice(index, 1)

    if (state.settconfig.length > 0) {
      state.activeIndex = 0
      state.eventName = state.settconfig[state.activeIndex].type
    } else {
      state.activeIndex = null
      state.eventName = ''
    }
  }

  const changeCurrentEvent = (type, index) => {
    state.eventName = type
    state.activeIndex = index
  }

  const eventInt = () => {
    Object.keys(props.module.options.event).forEach((item) => {
      state.settconfig.push({ function: props.module.options.event[item], type: item })
    })

    if (state.settconfig.length > 0) {
      state.activeIndex = 0
      state.eventName = state.settconfig[state.activeIndex].type
    }
  }

  eventInt()
</script>

<style lang="scss" scoped>
  .event-container {
    display: flex;
    height: 360px;

    .event-list {
      width: 210px;
      border-right: 1px solid var(--el-border-color);
      margin-right: 12px;

      .event-list-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 8px;
        border: 1px solid #ccc;
        border-radius: 4px;
        margin-bottom: 10px;
        cursor: pointer;
        &:hover {
          background-color: #f5f7fa;
        }

        cursor: pointer;
        &:hover {
          background-color: #f5f7fa;
        }
      }
    }
  }
</style>
