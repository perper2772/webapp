import type { Graph, Node } from '@antv/x6'
import ELBuilder from '../model/builder'
import ELNode from '../model/node'

type ExprNode =
  | { type: 'task'; label: string; nodeId: string }
  | { type: 'then'; from: ExprNode; to: ExprNode }
  | { type: 'and'; nodes: ExprNode[] }
  | { type: string; id: string }

export function useLiteflowExpression(graph: Graph) {
  function convertX6ToLiteFlow(x6Data) {
    const nodes = new Map()
    const edges = []

    for (const cell of x6Data.cells) {
      if (cell.shape === 'edge') {
        edges.push({
          source: cell.source.cell,
          target: cell.target.cell,
        })
      } else {
        nodes.set(cell.id, {
          id: cell.id,
          name: cell.data?.name || cell.id,
          shape: cell.shape,
          children: cell.children || [],
          parent: cell.parent,
        })
      }
    }

    // 构建邻接表（出边）
    const adj = new Map()
    for (const edge of edges) {
      if (!adj.has(edge.source)) adj.set(edge.source, [])
      adj.get(edge.source).push(edge.target)
    }

    // 找到入口节点（没有入边的）
    const allTargets = new Set(edges.map((e) => e.target))
    const rootIds = [...nodes.keys()].filter((id) => !allTargets.has(id))

    const visited = new Set()

    function buildAST(nodeId: string) {
      if (visited.has(nodeId)) return null
      visited.add(nodeId)

      const node = nodes.get(nodeId)
      if (!node) return null

      // 容器型节点（如 WHEN）
      if (node.children && node.children.length > 0) {
        const type = node.shape.toLowerCase().replace('component', '') // whencomponent → when
        const children = node.children.map((childId) => buildAST(childId)).filter(Boolean)
        return { type, children }
      }

      // 普通节点
      const childIds = adj.get(nodeId) || []
      const current = { type: node.shape, id: node.id }

      if (childIds.length === 0) return current
      const sequence = [current]

      for (const childId of childIds) {
        const ast = buildAST(childId)
        if (ast) sequence.push(ast)
      }

      return { type: node.shape, id: nodeId, children: sequence }
    }

    // 多个 root，拼成 sequence
    const all = rootIds.map(buildAST).filter(Boolean)
    console.log(`output->all`, all)
    return all
  }

  function astToEL(ast) {
    if (!ast) return ''

    if (ast.type === 'node') return ast.value
    if (ast.type === 'sequence') {
      return ast.children.map(astToEL).join(', ')
    }
    if (ast.type === 'when' || ast.type === 'switch') {
      return `${ast.type.toUpperCase()}(${ast.children.map(astToEL).join(', ')})`
    }

    return ''
  }

  const generateExpression = () => {
    const graphJson = graph.toJSON()

    const treedata = convertX6ToLiteFlow(graphJson)
    console.log(`output->convertX6ToLiteFlow`, treedata)

    const nodebuilder = ELBuilder.build(treedata)
    console.log(`output->nodebuilder`, nodebuilder.toEL())
    graphJson.cells.forEach((cell) => {})
  }

  const generateExpression1 = () => {
    const nodes = graph.getNodes()
    const edges = graph.getEdges()

    const adjacencyMap: Record<string, string[]> = {}
    const inDegreeMap: Record<string, number> = {}
    const nodeMap: Record<string, string> = {}

    edges.forEach((edge) => {
      const from = edge.getSourceCellId()
      const to = edge.getTargetCellId()
      if (!adjacencyMap[from]) adjacencyMap[from] = []
      adjacencyMap[from].push(to)
      inDegreeMap[to] = (inDegreeMap[to] || 0) + 1
    })

    nodes.forEach((node) => {
      const id = node.id
      nodeMap[id] = node
    })

    const startNodes = nodes.filter((n) => !inDegreeMap[n.id]).map((n) => n.id)
    const visited = new Set<string>()

    const dfs = (nodeId: string): ExprNode | null => {
      if (visited.has(nodeId)) return null
      visited.add(nodeId)

      const nodeIds = nodeMap[nodeId] || nodeId
      const current: ExprNode = {
        type: 'task',
        id: nodeIds,
        nodeId,
      }

      const children = adjacencyMap[nodeId] || []
      const childExprs = children.map(dfs).filter(Boolean) as ExprNode[]

      if (childExprs.length === 0) return current

      const next: ExprNode = childExprs.length === 1 ? childExprs[0] : { type: 'and', nodes: childExprs }

      return {
        type: 'then',
        from: current,
        to: next,
      }
    }

    console.log(`output->nodeMap`, nodeMap)
    const rootExprs = startNodes.map(dfs).filter(Boolean) as ExprNode[]

    const fullAST: ExprNode = rootExprs.length === 1 ? rootExprs[0] : { type: 'and', nodes: rootExprs }

    const stringify = (node: ExprNode): string => {
      console.log('node', node)
      switch (node.type) {
        case 'task':
          return node.id
        case 'then':
          return `${stringify(node.from)} THEN ${stringify(node.to)}`
        case 'and':
          return `(${node.nodes.map(stringify).join(' AND ')})`
      }
    }

    const expression = stringify(fullAST)
    const graphData = graph.toJSON()

    return {
      elExpression: expression,
      ast: fullAST,
      graphData,
      nodeMap,
    }
  }

  return {
    generateExpression,
  }
}
