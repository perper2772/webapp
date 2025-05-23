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
    const incomingMap = new Map() // key: nodeId, value: list of incoming sourceIds

    x6Data.cells.forEach((cell) => {
      if (cell.shape === 'edge') {
        const { source, target } = cell
        if (!incomingMap.has(target.cell)) incomingMap.set(target.cell, [])
        incomingMap.get(target.cell).push(source.cell)

        edges.push({
          source: source.cell,
          target: target.cell,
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
    })

    const adj = new Map()
    for (const edge of edges) {
      if (!adj.has(edge.source)) adj.set(edge.source, [])
      adj.get(edge.source).push(edge.target)
    }

    const allTargets = new Set(edges.map((e) => e.target))
    const rootIds = [...nodes.keys()].filter((id) => !allTargets.has(id))

    const visited = new Set()

    function buildAST(nodeId: string) {
      if (visited.has(nodeId)) return null
      visited.add(nodeId)

      const node = nodes.get(nodeId)
      if (!node) return null

      const shapeType = node.shape?.toLowerCase() ?? ''

      if (node.children && node.children.length > 0) {
        const type = shapeType.replace('component-', '')

        // ✅ 获取所有指向这个容器的节点
        const incoming = incomingMap.get(nodeId) || []

        // ✅ 筛选出这些节点中，哪些在当前 node.children 中
        const orderedChildren = incoming.filter((id) => node.children.includes(id))

        const children = orderedChildren.map((childId) => buildAST(childId)).filter(Boolean)

        return { type, id: nodeId, children }
      }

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

    const all = rootIds.map(buildAST).filter(Boolean)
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

  const astJSON = () => {
    const originNodes = graph.getNodes()
    const nodes = graph.getNodes()
    const edges = graph.getEdges()
    const graphJson = graph.toJSON()

    console.log(`graphJson`, graphJson)
    if (edges.length === 0) return console.log(`output->未连线`)

    // 生成链式结构
    const generateChain = (rootEdgesIndex: number) => {
      const thenChain: Record<string, any> = {
        type: 'THEN',
        children: [],
      }

      const edgesNodes = edges[rootEdgesIndex]

      // 根据节点信息生成 链式结构
      // 寻找跟节点的边，然后再生成顺序节点

      let startId: string | number | null = edgesNodes.getSourceCellId()
      let EndId: string | number | null = edgesNodes.getTargetCellId()

      // 当连接线有父节点时，则是子节点
      if (edgesNodes.parent) thenChain.parent = edgesNodes.parent.id

      if (startId) {
        const startNodeIndex = nodes.findIndex((node) => node.id === startId)
        if (startNodeIndex !== -1) {
          const startNode = nodes[startNodeIndex]

          thenChain.children.push(startNode.toJSON())
          nodes.splice(startNodeIndex, 1)
        }
      }
      if (EndId) {
        const endNodeIndex = nodes.findIndex((node) => node.id === EndId)
        if (endNodeIndex !== -1) {
          const endNode = nodes[endNodeIndex]
          thenChain.children.push(endNode.toJSON())
          nodes.splice(endNodeIndex, 1)
        }
      }
      edges.splice(rootEdgesIndex, 1)

      while (startId !== null && EndId !== null) {
        // console.log(`output->`,name)
        const beforIndex = edges.findIndex((edge) => edge.getTargetCellId() === startId)
        if (beforIndex !== -1) {
          startId = edges[beforIndex].getSourceCellId()
          const startNodeIndex = nodes.findIndex((node) => node.id === startId)
          if (startNodeIndex !== -1) {
            const startNode = nodes[startNodeIndex]

            const indexD = thenChain.children.findIndex((node) => node.id === startId)
            thenChain.children.splice(indexD, 0, startNode.toJSON())

            nodes.splice(startNodeIndex, 1)
          }

          edges.splice(beforIndex, 1)
        } else {
          startId = null
        }

        const afterIndex = edges.findIndex((edge) => edge.getSourceCellId() === EndId)
        if (afterIndex !== -1) {
          EndId = edges[afterIndex].getTargetCellId()
          const endNodeIndex = nodes.findIndex((node) => node.id === EndId)
          if (endNodeIndex !== -1) {
            const endNode = nodes[endNodeIndex]
            thenChain.children.push(endNode.toJSON())
            nodes.splice(endNodeIndex, 1)
          }
          edges.splice(afterIndex, 1)
        } else {
          EndId = null
        }
      }

      return thenChain
    }

    const listArr: any[] = []
    while (edges.length > 0) {
      const chains = generateChain(0)
      listArr.push(chains)
    }

    const recursiveNodeMap = (list: any = [], parent?: any) => {
      list.map((child: any) => {
        const children = []
        if (child.children) {
          child.children.map((cld: any) => {
            const index = nodes.findIndex((node) => node.id === cld)
            if (index !== -1) {
              const node = nodes[index].toJSON()
              children.push(node)
              nodes.splice(index, 1)
            }
          })
        }

        if (child.id) {
          const childrenNodesIndex = listArr.findIndex((node) => node.parent === child.id)
          if (childrenNodesIndex !== -1) {
            const nodes = listArr[childrenNodesIndex]
            children.push(nodes)
            listArr.splice(childrenNodesIndex, 1)
          }
        }

        if (children.length > 0) {
          child.children = children
        }

        recursiveNodeMap(child.children, child)
      })
    }

    recursiveNodeMap(listArr)

    return listArr
  }

  const generateExpression = () => {
    return astJSON()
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
