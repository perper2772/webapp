<template>
  <div class="node-main flex-column" :id="state.id" @mouseover="handleMouseOver" @mouseleave="handleMouseLeave">
    <div class="node-title flex-row" @click.stop="handleHeaderClick">
      <div class="node-icon flex-row flex-center">
        <el-image :style="{ width: state.size, height: state.size }" :src="state.data.icon" fit="fill" />
      </div>
      <div class="node-type flex-row">
        {{ state.data.type }}
      </div>
    </div>
    <!-- 浮动到DIV之外的按钮区 -->
    <div class="node-btn flex-row" v-if="!state.readonly">
      <el-button type="success" icon="Edit" link @click="onEdit()" style="font-size: 14px" />
      <el-button type="danger" icon="Delete" link @click="onRomve()" style="font-size: 14px" />
    </div>
    <!-- 显示区 -->
    <div class="node-desc flex-row">
      <v-form>
        <v-form-item label="地址" width="100%" label-width="40px">
          {{ state.data.node.data.path }}
        </v-form-item>
        <v-form-item label="超时" width="100%" label-width="40px">
          {{ state.data.node.data.timeout }}
        </v-form-item>
      </v-form>
    </div>
    <!-- 表单区 -->
  </div>
</template>
<script setup>
  import { reactive, watch, nextTick, onMounted, inject, readonly } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { default as gateway } from './config'
  import { init } from 'echarts'
  const { type, label, icon, option, node } = gateway

  const props = defineProps({
    data: Object,
  })
  const state = reactive({
    id: '',
    data: {
      type: type,
      label: label,
      icon: icon,
      node: node,
      option: option,
    },
    size: '18px',
    readonly: false,
  })
  const getNode = inject('getNode', null)
  const getGraph = inject('getGraph', null)
  let _node = null
  let _graph = null
  const initEvent = () => {
    //监听节点选中事件
    _graph.on('node:selected', ({ node }) => {
      if (node.id == _node.id) state.readonly = false
    })
    //监听节点取消选中事件
    _graph.on('node:unselected', ({ node }) => {
      if (node.id == _node.id) {
        state.readonly = true
      }
    })
  }
  //为当前组件添加 mouseover mouseleave 事件
  const handleMouseOver = () => {
    //state.readonly = false
  }
  const handleMouseLeave = () => {
    //state.readonly = true
  }
  const handleHeaderClick = () => {}
  const onEdit = () => {}
  const onRomve = () => {
    _graph.removeCell(_node.id)
  }
  watch(
    () => props,
    (newVal) => {
      if (newVal.data) {
        state.data = newVal.data
      }
    },
    { deep: true }
  )
  onMounted(() => {
    //删除节点
    _node = getNode()
    _graph = getGraph()
    if (props.data) {
      state.data = props.data
    }
    state.id = _node.id
    initEvent()
  })
</script>
<style lang="scss" scoped>
  .node-main {
    position: relative;
    min-width: 140px;
    min-height: 64px;
    width: 100%;
    height: 100%;
    font-size: 12px;
    border: 1px solid #409eff;
    border-radius: 2px;
  }

  .node-title {
    height: 25px;
    width: 100%;
    justify-content: flex-start;
    align-items: center;
    border-bottom: 1px solid #409eff;
    background-color: #409eff;
  }

  .node-icon {
    width: 24px;
    height: 24px;
    background-color: #fff;
  }

  .node-type {
    width: calc(100% - 24px);
    height: 24px;
    justify-content: space-between;
    align-items: center;
    color: #fff;
  }

  .node-btn {
    height: 24px;
    width: auto;
    position: absolute;
    /* 脱离文档流，相对于父元素定位 */
    top: 0px;
    /* 定位到父容器顶部 */
    right: 0px;
    /* 定位到父容器左侧 */
    z-index: 999;
    /* 确保显示在父容器内容之上 */
    box-sizing: border-box;
    justify-content: flex-end;
    align-items: center;
    background-color: #fff;
  }

  .el-button + .el-button {
    margin-left: 2px;
  }

  .node-desc {
    width: 100%;
    height: 100%;
    justify-content: flex-start;
    align-items: flex-start;
    background: #fff;
    overflow: auto;
  }

  .node-children {
    width: 100%;
    height: 100%;
    justify-content: flex-start;
    align-items: center;
    background: #fff;
    border-top: 1px solid #409eff;
  }
</style>
