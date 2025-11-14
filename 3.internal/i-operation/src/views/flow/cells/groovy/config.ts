import { NODE_HEIGHT, NODE_WIDTH, ports } from '../constant'
import icon from '../../assets/common-icon.svg'
import { Graph } from '@antv/x6'
import { FlowNode } from '../index'
import { register } from '@antv/x6-vue-shape'
import NodeView from './/node.vue'
import { h } from 'vue'

const config: FlowNode = {
  label: 'groovy脚本',
  type: 'groovy',
  icon: icon,
  option: {
    disabled: false,
    resizable: false,
  },
  node: {
    shape: 'groovy',
    ports: {
      ...ports,
      items: [
        {
          group: 'left',
        },
        {
          group: 'right',
        },
      ],
    },
    data: {
      script: '',
    },
  },
  register: (graph: Graph, cell: FlowNode) => {
    //每个组件独立注册,方便自定义组件
    // 注册AntV X6节点
    const { type, label, icon, node } = cell
    register({
      shape: cell.node.shape,
      inherit: 'vue-shape',
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      component: {
        render: function () {
          return h(NodeView, { data: cell })
        },
      },
      ...node,
    })
  },
}

export default config
