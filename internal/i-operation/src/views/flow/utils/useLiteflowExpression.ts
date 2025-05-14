import type { Graph, Node } from '@antv/x6'

type ExprNode =
  | { type: 'task'; label: string; nodeId: string }
  | { type: 'then'; from: ExprNode; to: ExprNode }
  | { type: 'and'; nodes: ExprNode[] }
  | { type: string; id: string }

export function useLiteflowExpression(graph: Graph) {
  const generateExpression = () => {
    // TODO
    const graphJson = graph.toJSON()

    console.log(`output->graphJson`, graphJson)
    graphJson.cells.forEach((cell) => {
      console.log(`output->cell`, cell.shape, cell)
    })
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
