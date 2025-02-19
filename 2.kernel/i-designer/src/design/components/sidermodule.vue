<template>
  <div>
    <h4>模块管理</h4>
    <div>设计表单中的子弹窗，通过事件触发弹窗显示，便于在表单中动态展示信息或进行交互操作。</div>
  </div>
  <div class="module-list">
    <div
      v-for="item in moduleList"
      :key="item.type"
      :class="['module-item', item.default ? 'active-tab' : '']"
      @click="handleClick(item)"
    >
      <div>
        {{ item.name }}
      </div>
      <div> <v-icon v-if="item.type !== 'main'" value="el#delete" @click.stop="clearEvent(item.type)" /></div>
    </div>
  </div>
  <div>
    <el-dropdown @command="handleCommand" placement="bottom">
      <div class="el-dropdown-link">
        添加模块
        <el-icon class="el-icon--right">
          <arrow-down />
        </el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item v-for="item in state.settconfig" :key="item.type" :command="item">
            <div class="drop-item-li"> {{ item.name }} </div>
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup>
  import { reactive } from 'vue'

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
    moduleList: {
      type: Array,
      default: () => [],
    },
  })

  const state = reactive({
    activeIndex: 0,
    eventName: '',
    settconfig: [{ type: 'v_dialogue', name: '弹出框' }],
  })

  const emit = defineEmits(['update:modelValue', 'update:moduleList'])

  const handleCommand = (command) => {
    state.eventName = command.type

    const modules = [...props.moduleList]
    modules.map((it) => {
      it.default = false
    })

    console.log(`output->moduleList`, modules)
    modules.push({ ...command, default: true })

    emit('update:moduleList', modules)
  }

  const handleClick = (item) => {
    const modules = [...props.moduleList]
    modules.map((it) => {
      it.default = false
    })
    item.default = true
    emit('update:moduleList', modules)
  }

  const clearEvent = (type) => {
    const modules = [...props.moduleList]
    const index = modules.findIndex((it) => it.type === type)
    modules.splice(index, 1)
    emit('update:moduleList', modules)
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
</style>
