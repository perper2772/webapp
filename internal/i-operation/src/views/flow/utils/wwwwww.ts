// 将 X6 的 toJSON 数据转换为 LiteFlow AST 和 EL 表达式
export function buildLiteflowAstFromX6(graphJson: any): { ast: any; expression: string } {
  const nodes = Object.fromEntries(graphJson.cells.filter((c: any) => c.shape === 'node').map((c: any) => [c.id, c]))
  const edges = graphJson.cells.filter((c: any) => c.shape === 'edge')

  const outEdges: Record<string, any[]> = {}
  for (const edge of edges) {
    const source = edge.source.cell
    if (!outEdges[source]) outEdges[source] = []
    outEdges[source].push(edge)
  }

  function buildAst(nodeId: string): any {
    const node = nodes[nodeId]
    const type = node.data?.type
    const name = node.data?.name || nodeId
    const children = outEdges[nodeId] || []

    if (type === 'task' || type === 'start') {
      if (children.length > 0) {
        return {
          type: 'sequence',
          operator: 'THEN',
          nodes: [{ type: 'node', value: name }, buildAst(children[0].target.cell)],
        }
      }
      return { type: 'node', value: name }
    }

    if (type === 'if') {
      let trueBranch: any = { type: 'node', value: 'null' },
        falseBranch: any = { type: 'node', value: 'null' }
      for (const edge of children) {
        const label = edge.labels?.[0]?.attrs?.text?.text || ''
        if (label.toLowerCase() === 'true') trueBranch = buildAst(edge.target.cell)
        if (label.toLowerCase() === 'false') falseBranch = buildAst(edge.target.cell)
      }
      return {
        type: 'if',
        condition: name,
        trueBranch,
        falseBranch,
      }
    }

    if (type === 'when') {
      if (children.length > 0) {
        return {
          type: 'when',
          condition: name,
          action: buildAst(children[0].target.cell),
        }
      }
      return { type: 'when', condition: name, action: null }
    }

    if (type === 'while') {
      if (children.length > 0) {
        return {
          type: 'while',
          condition: name,
          action: buildAst(children[0].target.cell),
        }
      }
      return { type: 'while', condition: name, action: null }
    }

    return { type: 'node', value: name }
  }

  function buildExpression(ast: any): string {
    switch (ast.type) {
      case 'node':
        return ast.value
      case 'sequence':
        return ast.nodes.map(buildExpression).join(` ${ast.operator} `)
      case 'if':
        return `IF ${ast.condition} THEN ${buildExpression(ast.trueBranch)} ELSE ${buildExpression(ast.falseBranch)}`
      case 'when':
        return ast.action ? `WHEN ${ast.condition} THEN ${buildExpression(ast.action)}` : `WHEN ${ast.condition}`
      case 'while':
        return ast.action ? `WHILE ${ast.condition} DO ${buildExpression(ast.action)}` : `WHILE ${ast.condition}`
      default:
        return ''
    }
  }

  const startNode = Object.values(nodes).find((n) => n.data?.type === 'start')
  if (!startNode) throw new Error('No start node found')

  const ast = buildAst(startNode.id)
  const expression = buildExpression(ast)

  return { ast, expression }
}
