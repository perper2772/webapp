import { Graph, Node } from '@antv/x6'
import '@antv/x6-vue-shape'
/** AntV X6自定义节点 */
import { default as gateway } from './gateway/config'
import { default as flow } from './flow/config'
import { default as groovy } from './groovy/config'
import { default as dispatch } from './dispatch/config'
import { default as switchNode } from './switch/config'
import { default as ifNode } from './if/config'
import { default as http } from './http/config'

/*
接口组件
--http网关、子流程
消息处理
--groovy脚本、controller调用
路由组件
--多路路由、消息头路由、过滤器
协议适配
--http出站(单向)、http出站(双向)
*/

export { gateway, flow, groovy, dispatch, switchNode, ifNode, http }

export interface FlowNode {
  type: string
  label: string
  icon: string
  node?: any
  register?: (graph: Graph, node: FlowNode) => void
}

export interface NodeGroup {
  key: string
  name: string
  cellTypes: FlowNode[]
}
// 使用接口定义 NodeStore
export interface NodeStore extends Array<NodeGroup> {}

export const g_gateway: NodeGroup = {
  key: 'gateway',
  name: '接口组件',
  cellTypes: [{ ...gateway }, { ...flow }],
}
export const g_message: NodeGroup = {
  key: 'message',
  name: '消息处理',
  cellTypes: [{ ...groovy }, { ...dispatch }, { ...switchNode }, { ...ifNode }, { ...http }],
}
export const NodeStore: NodeStore = [g_gateway, g_message]

export const registerNode = (graph: Graph) => {
  ;[gateway, flow, groovy, dispatch, switchNode, ifNode, http].forEach((cell: FlowNode) => {
    // 注册AntV X6节点
    cell.register && cell.register(graph, cell)
  })
}
