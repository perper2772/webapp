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
      <el-button icon="CirclePlus" link @click="onAdd()" style="font-size: 14px; color: #fff" />
      <el-button icon="Delete" link @click="onRemove()" style="font-size: 14px; color: #fff" />
    </div>
    <!-- 显示区 -->
    <div class="node-view flex-row no-drag" @mousedown="onContentMouseDown" @contextmenu="onContentContextMenu">
      <el-table
        :data="state.data.dispatchAry"
        border
        highlight-current-row
        :span-method="objectSpanMethod"
        :height="'100%'"
        :width="'100%'"
      >
        <el-table-column prop="expression" label="表达式" show-overflow-tooltip>
          <template #default="scope">
            {{ state.data.expression }}
          </template>
        </el-table-column>
        <el-table-column prop="value" label="值域" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" width="60">
          <template #default="scope">
            <el-button @click="onEditRow(scope.row)" link type="primary" icon="Edit" style="font-size: 14px"></el-button>
            <el-button @click="onDelete(scope.$index)" link type="danger" icon="Delete" style="font-size: 14px"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- 表单区 -->
    <el-dialog
      ref="myDialog"
      title="组件编辑"
      header-class="custom-dialog-header"
      body-class="custom-dialog-body"
      v-model="state.FormVisible"
      draggable
      append-to-body
      width="40%"
    >
      <el-form label-width="80px" @submit.prevent>
        <el-form-item label="表达式" v-if="state.EditType === 'expression'">
          <el-input v-model="state.data.expression" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea" />
        </el-form-item>
        <el-form-item label="值域" v-if="state.EditType === 'value'">
          <el-input v-model="state.CurRow.value" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea" />
        </el-form-item>
      </el-form>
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
    EditType: '',
    CurRow: {},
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
  const objectSpanMethod = ({ row, column, rowIndex, columnIndex }) => {
    // 判断是否为第一列（表达式列）
    if (columnIndex === 0) {
      // 第一行显示合并后的单元格
      if (rowIndex === 0) {
        return {
          rowspan: state.data.dispatchAry.length,
          colspan: 1,
        }
      } else {
        // 其他行不显示
        return {
          rowspan: 0,
          colspan: 0,
        }
      }
    }
  }
  const onEdit = function () {
    state.FormVisible = true
    state.EditType = 'expression'
  }
  //添加值域
  const onAdd = () => {
    state.FormVisible = true
    state.EditType = 'value'
    state.CurRow = {
      id: '',
      value: '',
      expression: '',
    }
  }
  const onRemove = () => {
    _graph.removeCell(_node.id)
  }
  const onSave = () => {
    state.FormVisible = false
    let data = state.CurRow
    //判断是否新增条件
    if (!data.id) {
      data.id = tool.guid()
      state.data.dispatchAry.push(data)
    } else {
      //更新数据
      for (let i = 0; i < state.data.dispatchAry.length; i++) {
        const route = state.data.dispatchAry[i]
        if (route.id == data.id) {
          state.data.dispatchAry[i] = data
          break
        }
      }
    }
    //更新连接桩数据
    updatePorts()
    //更新node数据
    _node.setData(state.data)
  }

  const onEditRow = function (row) {
    state.CurRow = row
    state.EditType = 'value'
    state.FormVisible = true
  }
  const onDelete = function (index) {
    tool
      .confirm('确定删除?')
      .then(() => {
        state.data.dispatchAry.splice(index, 1)
        updatePorts()
      })
      .catch((err) => {
        tool.message('取消操作', 'info')
      })
  }
  // 遍历dispatchAry更新连接桩数据
  const updatePorts = () => {
    // 获取当前所有出站连接桩
    const currentPorts = _node.getPorts().filter((port) => port.group === 'out')
    const currentPortIds = currentPorts.map((port) => port.id)

    // 获取需要保留的连接桩ID（从dispatchAry中）
    const neededPortIds = state.data.dispatchAry.map((route) => route.id)

    // 删除不再需要的连接桩
    currentPortIds.forEach((portId) => {
      if (!neededPortIds.includes(portId)) {
        _node.removePort(portId)
      }
    })

    // 更新或添加连接桩
    state.data.dispatchAry.forEach((route, index) => {
      const yPosition = 24 + 48 + 32 * index // 计算y坐标位置

      if (_node.hasPort(route.id)) {
        // 更新现有连接桩位置
        _node.setPortProp(route.id, 'args', {
          x: '100%',
          y: yPosition,
        })
        // 更新验证规则
        _node.setPortProp(route.id, 'validateConnection', ({ edge }) => {
          return !hasConnection(route.id)
        })
      } else {
        // 添加新的连接桩
        const portMetadata = {
          id: route.id,
          group: 'out',
          args: {
            x: '100%',
            y: yPosition,
          },
          attrs: {
            // 可根据需要添加样式属性
          },
        }
        _node.addPort(portMetadata)
      }
    })

    // 更新节
    _node.setData(state.data)
    updateNodeSize()
    // 触发图形重绘，确保连接桩位置正确显示
    nextTick(() => {
      _graph.trigger('node:ports:updated', { node: _node })
    })
  }

  // 检查连接桩是否已有连接
  const hasConnection = (portId) => {
    const edges = _graph.getEdges().filter((edge) => {
      return edge.getSourceCell() === _node && edge.getSourcePortId() === portId
    })
    return edges.length > 0
  }

  const updateNodeSize = () => {
    nextTick(() => {
      // 计算新高度
      const baseHeight = 60
      const rowHeight = 32
      const dataRows = Math.max(state.data.dispatchAry.length, 1)
      const newHeight = baseHeight + dataRows * rowHeight
      const minWidth = 260
      const newWidth = Math.max(minWidth, _node.getProp('size').width)
      //只修改最小高度
      _node.setProp('size', {
        width: newWidth,
        height: newHeight,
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
    updateNodeSize()
  })
</script>
<style lang="scss" scoped>
  @import '../../styles/node.scss';
</style>
