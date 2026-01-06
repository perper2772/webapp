<template>
  <div class="node-main flex-column" :id="state.id" @mouseover="handleMouseOver" @mouseleave="handleMouseLeave">
    <!-- 组件标题 -->
    <div class="node-title flex-row" @click.stop="handleHeaderClick">
      <div class="node-icon flex-row flex-center">
        <el-image :style="{ width: state.size, height: state.size }" :src="state.icon" fit="fill" />
      </div>
      <div class="node-type flex-row">
        {{ state.type }}
      </div>
    </div>
    <!-- 浮动到DIV之外的按钮区 -->
    <div class="node-btn flex-row" v-if="!state.readonly">
      <el-button icon="Edit" link @click="onEdit()" style="font-size: 14px; color: #fff" />
      <el-button icon="Delete" link @click="onRemove()" style="font-size: 14px; color: #fff" />
    </div>
    <!-- 显示区 -->
    <div class="node-view flex-row no-drag" @mousedown="onContentMouseDown" @contextmenu="onContentContextMenu">
      <div class="flex-row flex-center" style="width: 100%; height: 100%">
        {{ state.data.expression }}
      </div>
    </div>
    <!-- 表单区 -->
    <el-dialog
      ref="myDialog"
      title="条件编辑"
      header-class="custom-dialog-header"
      body-class="custom-dialog-body"
      v-model="state.FormVisible"
      draggable
      append-to-body
      width="60%"
    >
      <SpELBuilder :expression-tree="state.expressionTree" ref="spelBuilderRef" />
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="state.FormVisible = false">取消</el-button>
          <el-button type="primary" @click="onSave">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
  import { ref, reactive, watch, nextTick, onMounted, inject, readonly } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { tool } from '@e-hit/shared--utils'
  import { default as config } from './config'
  import SpELBuilder from '../../components/SpELBuilder.vue'
  const { type, label, icon, node } = JSON.parse(JSON.stringify(config))
  const myDialog = ref(null)
  const state = reactive({
    id: '',
    type: type,
    label: label,
    icon: icon,
    data: {
      label: '',
      expression: '',
      dispatchAry: [],
    },
    expressionTree: {
      id: '',
      expression: '',
      valid: false,
      treeData: [],
    },
    FormVisible: false,
    size: '18px',
    autoSize: false,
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
    //监听大小改变事件
    _graph.on('node:change:size', ({ node }) => {
      //updateNodeSize();
      if (node.id == _node.id) {
      }
    })
    // 设置全局连接验证
    _graph.on('edge:connected', ({ edge }) => {
      const sourceCell = edge.getSourceCell()
      const sourcePortId = edge.getSourcePortId()
      if (sourceCell === _node) {
        // 获取该端口的所有连接
        const existingEdges = _graph.getEdges().filter((e) => {
          return e.getSourceCell() === _node && e.getSourcePortId() === sourcePortId
        })

        // 如果连接数超过1，保留第一个，删除后续的
        if (existingEdges.length > 1) {
          // 保留第一个连接（最早创建的）
          const firstEdge = existingEdges[0]
          // 删除当前新添加的连接（除非它就是第一个）
          if (edge.id !== firstEdge.id) {
            edge.remove()
            tool.message('每个条件分支只能有一个连接', 'warning')
          }
        }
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
  const onContentMouseDown = (e) => {
    e.stopPropagation()
  }
  const onContentContextMenu = (e) => {}
  const spelBuilderRef = ref()
  const onRemove = () => {
    _graph.removeCell(_node.id)
  }
  const onSave = () => {
    state.FormVisible = false
    state.expressionTree = spelBuilderRef.value.getExpressionTree()
    state.data.expression = state.expressionTree.expression
    //更新node数据
    _node.setData(state.data)
  }
  const initPorts = () => {
    if (state.data.dispatchAry != 0) {
      return
    }
    state.data.dispatchAry = [
      { id: tool.guid(), value: 'true', label: 'true', y: '50%' },
      { id: tool.guid(), value: 'false', label: 'false', y: '80%' },
    ]
    state.data.dispatchAry.forEach((dispatch, index) => {
      // 添加true 和 false 两个连接桩
      const portMetadata = {
        id: dispatch.id,
        group: dispatch.label,
        args: {
          x: '100%',
          y: dispatch.y,
        },
      }
      _node.addPort(portMetadata)
    })
  }

  const onEdit = function () {
    state.FormVisible = true
  }
  const updateNodeSize = () => {
    nextTick(() => {
      const minWidth = 200
      const minHeight = 60
      //只修改最小高度
      _node.setProp('size', {
        width: minWidth,
        height: minHeight,
      })
    })
  }

  onMounted(() => {
    //删除节点
    _node = getNode()
    _graph = getGraph()
    state.id = _node.id
    initEvent()
    state.data = _node.getData()
    initPorts()
    updateNodeSize()
  })
</script>
<style lang="scss" scoped>
  @import '../../styles/node.scss';
</style>
