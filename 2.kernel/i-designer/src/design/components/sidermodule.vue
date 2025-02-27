<template>
  <div>
    <h4>模块管理</h4>
    <div>设计表单中的子弹窗，通过事件触发弹窗显示，便于在表单中动态展示信息或进行交互操作。</div>
  </div>
  <div class="module-list">
    <div :class="['module-item', state.eventName === 'main' ? 'active-tab' : '']" @click="handleClick({ type: 'main' })">
      <div>
        <div> 主体 </div>
      </div>
    </div>
    <div
      v-for="item in moduleList"
      :key="item.type"
      :class="['module-item', item.model === state.eventName ? 'active-tab' : '']"
      @click="handleClick(item)"
    >
      <div>
        <div>
          {{ item.label }}
        </div>
        <div v-if="item.type !== 'main'" style="margin-top: 8px">ID: {{ item.model }}</div>
      </div>
      <div> <v-icon v-if="item.type !== 'main'" value="el#delete" @click.stop="clearEvent(item.type)" /></div>
    </div>
  </div>
  <div>
    <el-dropdown @command="handleCommand" placement="bottom-start">
      <div class="el-dropdown-link">
        添加模块
        <el-icon class="el-icon--right">
          <arrow-down />
        </el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item v-for="item in state.settconfig" :key="item.type" :command="item">
            <div class="drop-item-li"> {{ item.label }} </div>
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup>
  import { computed, reactive } from 'vue'
  import { guid } from '@e-hit/shared--utils'
  import { basicDialogue } from '../../config'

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
    widgetForm: {
      type: Object,
    },
    activeModule: {
      type: Object,
    },
  })

  const state = reactive({
    activeIndex: 0,
    eventName: 'main',
    settconfig: [basicDialogue()],
  })

  const moduleList = computed(() => props.widgetForm.list.filter((item) => item.type === 'v_dialogue'))

  // 设置默认选中模块
  state.eventName = props.activeModule.model || 'main'

  const emit = defineEmits(['update:modelValue', 'changeModule'])

  const handleCommand = () => {
    props.widgetForm.list.push({ ...basicDialogue(), model: guid(18) })
  }

  const handleClick = (item) => {
    state.eventName = item.type === 'main' ? 'main' : item.model
    emit('changeModule', item)
  }

  const clearEvent = (type) => {
    const index = modules.findIndex((it) => it.type === type)
    modules.splice(index, 1)
  }
</script>

<style lang="scss" scoped>
  .module-list {
    overflow-y: auto;
    padding: 10px 0;

    .module-item {
      padding: 12px;
      margin: 5px 0;
      border-radius: 5px;
      cursor: pointer;
      border: 1px solid;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .active-tab {
      border: 1px solid var(--theme-color);
      color: var(--theme-color);
    }

    .active-tab {
      border: 1px solid var(--theme-color);
      color: var(--theme-color);
    }
  }

  .drop-item-li {
    width: 130px;
    padding: 6px 0;
  }
</style>
