// 注册 键盘事件

export const registerShortcuts = (flowGraph: any) => {
  flowGraph.bindKey(['meta+c', 'ctrl+c'], () => {
    const cells = flowGraph.getSelectedCells()
    if (cells.length) {
      flowGraph.copy(cells)
    }
    return false
  })
  flowGraph.bindKey(['meta+x', 'ctrl+x'], () => {
    const cells = flowGraph.getSelectedCells()
    if (cells.length) {
      flowGraph.cut(cells)
    }
    return false
  })
  flowGraph.bindKey(['meta+v', 'ctrl+v'], () => {
    if (!flowGraph.isClipboardEmpty()) {
      const cells = flowGraph.paste({ offset: 32 })
      flowGraph.cleanSelection()
      flowGraph.select(cells)
    }
    return false
  })

  // undo redo
  flowGraph.bindKey(['meta+z', 'ctrl+z'], () => {
    if (flowGraph.canUndo()) {
      flowGraph.undo()
    }
    return false
  })
  flowGraph.bindKey(['meta+shift+z', 'ctrl+shift+z'], () => {
    if (flowGraph.canRedo()) {
      flowGraph.redo()
    }
    return false
  })

  // select all
  flowGraph.bindKey(['meta+a', 'ctrl+a'], () => {
    const nodes = flowGraph.getNodes()
    if (nodes) {
      flowGraph.select(nodes)
    }
  })

  // delete
  flowGraph.bindKey('backspace', () => {
    const cells = flowGraph.getSelectedCells()
    if (cells.length) {
      flowGraph.removeCells(cells)
    }
  })

  // zoom
  flowGraph.bindKey(['ctrl+1', 'meta+1'], () => {
    const zoom = flowGraph.zoom()
    if (zoom < 1.5) {
      flowGraph.zoom(0.1)
    }
  })
  flowGraph.bindKey(['ctrl+2', 'meta+2'], () => {
    const zoom = flowGraph.zoom()
    if (zoom > 0.5) {
      flowGraph.zoom(-0.1)
    }
  })
}
