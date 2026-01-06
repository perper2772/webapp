import { NODE_HEIGHT, NODE_WIDTH } from '../constant'
import icon from '../../assets/common-icon.svg'
import { Graph } from '@antv/x6'
import { FlowNode } from '../index'
import { register } from '@antv/x6-vue-shape'
import NodeView from './node.vue'
import { h } from 'vue'

const ports = {
  groups: {
    in: {
      position: 'left',
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#409EFF',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
    out: {
      position: {
        name: 'absolute',
        args: { x: '100%', y: '50%' },
      },
      attrs: {
        circle: {
          r: 5,
          magnet: true,
          stroke: '#67C23A',
          strokeWidth: 1,
          fill: '#fff',
          style: {
            visibility: 'hidden',
          },
        },
      },
    },
  },
  items: [
    {
      group: 'in',
    },
    {
      group: 'out',
    },
  ],
}
const config: FlowNode = {
  label: '子流程',
  type: 'flow',
  icon: icon,
  node: {
    shape: 'flow',
    ports: {
      ...ports,
    },
    data: {
      flowName: '',
      gateway: 'gateway',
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
      component: NodeView,
      ...node,
    })
  },
}

export default config
