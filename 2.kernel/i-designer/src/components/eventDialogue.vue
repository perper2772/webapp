<template>
  <v-window title="设置事件" v-model="dialogVisible" width="1080px">
    <div class="event-dialogue-menu">
      <el-dropdown @command="handleCommand" placement="top-end">
        <div class="el-dropdown-link">
          添加事件
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="item in eventlists"
              :key="item.type"
              :command="item"
              :disabled="state.settconfig.filter((it) => it.type === item.type).length > 0"
            >
              <div class="drop-item-li"> {{ item.type }} </div>
            </el-dropdown-item>
            <el-dropdown-item :command="{ customEvent: true, cached: true, type: '', function: '' }" divided>
              <div class="drop-item-li">自定义事件</div>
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
          <div v-if="item.cached">
            <el-input v-model="item.type" placeholder="自定义事件的名称，如click"></el-input>
          </div>
          <div v-else>
            <span style="color: #770088">function</span> <span style="color: black">{{ item.type }}</span>
            <div> {{ item.description }} </div>
          </div>

          <div style="display: flex">
            <v-icon v-if="item.cached" @click.stop="saveEvent(item)" style="margin-right: 8px" value="el#Select"></v-icon>

            <el-tooltip content="添加动作" placement="top">
              <v-icon v-if="!item.cached" value="el#Plus" style="margin-right: 8px"></v-icon>
            </el-tooltip>
            <v-icon value="el#delete" @click.stop="clearEvent(item.type)"></v-icon>
          </div>
        </div>
      </div>
      <div class="code-function-editor" v-show="state.settconfig.length">
        <!-- <template v-if=""> -->
        function ({{ state.activeIndex !== null ? state.settconfig[state.activeIndex].params : '' }}) {
        <v-codemirror :codeStyle="{ width: '100%', height: '310px' }" v-model="editEventFunction" dark language="json" />
        }
        <!-- </template> -->
        <template> </template>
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
  import { eventList } from '../config'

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
    cacheEvent: null,
    eventName: '',
    activeIndex: null,
    dialogVisible: false,
    loading: false,
    settconfig: [],
  })

  // 配置的组件对应事件
  const eventlists = eventList[props.module.type] || []

  // 业务操作
  const onSaveM = function (data) {
    const envetObj = {}

    state.settconfig.forEach((item) => {
      if (item.function) {
        envetObj[item.type] = item.function
      }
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

  const saveEvent = (item) => {
    if (!item.type) return
    delete item.cached
  }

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
    props.module.options.event &&
      Object.keys(props.module.options.event).forEach((item) => {
        const ite = eventlists.find((i) => i.type == item)
        state.settconfig.push({ ...ite, function: props.module.options.event[item] })
      })

    if (state.settconfig.length > 0) {
      state.activeIndex = 0
      state.eventName = state.settconfig[state.activeIndex].type
    }
  }

  eventInt()
</script>

<style lang="scss" scoped>
  .event-dialogue-menu {
    font-size: 1.4rem;
    .el-dropdown-link {
      width: 310px;
      padding: 8px 0 8px 12px;
    }
    border-bottom: 1px solid var(--el-border-color);
  }
  .event-container {
    display: flex;
    height: 360px;

    .event-list {
      width: 310px;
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
        font-size: 1.4rem;
        &:hover {
          background-color: #f5f7fa;
        }

        .el-input {
          border: none;
        }

        cursor: pointer;
        &:hover {
          background-color: #f5f7fa;
        }
      }
    }
  }

  .drop-item-li {
    width: 180px;
    padding: 12px 0;
  }
</style>
