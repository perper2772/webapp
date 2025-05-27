import { Dom, Graph, Rectangle } from '@antv/x6'
import { getSelectedEdges } from '../utils/flowChartUtils'

export function findViewsFromPoint(flowGraph: Graph, x: number, y: number) {
  return flowGraph
    .getCells()
    .map((cell) => flowGraph.findViewByCell(cell))
    .filter((view) => {
      if (view != null) {
        let bBox = Dom.getBBox(view.container as any, {
          target: flowGraph.view.stage,
        })
        if (bBox.height < 16) {
          bBox = Rectangle.create({
            x: bBox.x,
            y: bBox.y - 8 + bBox.height / 2,
            width: bBox.width,
            height: 16,
          })
        }
        return bBox.containsPoint({ x, y })
      }
      return false
    }) as any[]
}

// 控制连接桩显示/隐藏
const showPorts = (ports: any[], show: boolean) => {
  for (let i = 0, len = ports.length; i < len; i += 1) {
    ports[i].style.visibility = show ? 'visible' : 'hidden'
  }
}

const registerEvents = (flowGraph: Graph): void => {
  flowGraph.on('node:selected', (edge) => {
    console.log(`output->selected`, edge)

    // state.getSelected = edge.node.toJSON()
  })
  flowGraph.on('node:mouseenter', (edge) => {
    // const container = document.getElementById('graph-container') as HTMLDivElement
    // const ports = container.querySelectorAll('.x6-port-body')
    // showPorts(ports, true)
  })

  flowGraph.on('node:mouseleave', () => {
    // const container = document.getElementById('graph-container') as HTMLDivElement
    // const ports = container.querySelectorAll('.x6-port-body')
    // showPorts(ports, false)
  })

  // 监听连线选中事件
  flowGraph.on('edge:selected', ({ edge }) => {
    console.log(`output->edge`, edge)

    edge.attr('line/stroke', '#00FF00') // 选中时颜色
  })

  // 监听取消选中事件
  flowGraph.on('edge:unselected', ({ edge }) => {
    edge.attr('line/stroke', '#409EFF') // 恢复默认
  })

  // 监听连线连接事件
  flowGraph.on('edge:connected', ({ edge }) => {
    console.log(`output->connected`, edge)
    const source = edge.getSourceNode()
    const target = edge.getTargetNode()
    //不允许连接到自己
    if (source.id == target.id) {
      //删除边
      edge.remove()
    }
  })

  flowGraph.on('edge:click', ({ edge, e }) => {
    console.log(`output->click`, edge)
    const { clientX, clientY } = e

    const source = edge.getSourceNode()
    const target = edge.getTargetNode()
    //不允许连接到自己
    if (source.id == target.id) {
      //删除边
      edge.remove()
    }
  })

  flowGraph.on('selection:changed', () => {
    flowGraph.trigger('toolBar:forceUpdate')
    flowGraph.trigger('settingBar:forceUpdate')
  })

  flowGraph.on('edge:unselected', (args) => {
    args.edge.attr('line/stroke', '#c1c1c1', { ignore: true })
  })
  flowGraph.on('edge:mouseover', (args) => {
    args.edge.attr('line/stroke', '#feb663', { ignore: true })
  })
  flowGraph.on('edge:mouseleave', (args) => {
    const { edge } = args
    const selectedEdges = getSelectedEdges(flowGraph)
    if (selectedEdges[0] !== edge) {
      args.edge.attr('line/stroke', '#c1c1c1', { ignore: true })
    }
  })
  flowGraph.on('node:dblclick', (e) => {
    console.log(`output->eeeee`, e)
    flowGraph.trigger('graph:editNode')
  })
  flowGraph.on('blank:contextmenu', (args) => {
    const {
      e: { clientX, clientY },
    } = args
    flowGraph.cleanSelection()
    flowGraph.trigger('graph:showContextMenu', {
      x: clientX,
      y: clientY,
      scene: 'blank',
    })
  })
  flowGraph.on('node:contextmenu', (args) => {
    const {
      e: { clientX, clientY },
      node,
    } = args
    // NOTE: if the clicked node is not in the selected nodes, then clear selection
    if (!flowGraph.getSelectedCells().includes(node)) {
      flowGraph.cleanSelection()
      flowGraph.select(node)
    }
    flowGraph.trigger('graph:showContextMenu', {
      x: clientX,
      y: clientY,
      scene: 'node',
    })
  })
  flowGraph.on('blank:mousedown', () => {
    flowGraph.cleanSelection()
  })

  //当新节点被拖拽到已有连线上时，自动将原连线拆分为两条新连线
  /*
  flowGraph.on('node:added', ({ node }) => {
    const intersectedEdge = findIntersectsEdge(flowGraph, node); // 查找与节点相交的边
    if (intersectedEdge) {
      const sourceNode = intersectedEdge.getSourceNode();
      const targetNode = intersectedEdge.getTargetNode();
      // 创建两条新连线
      intersectedEdge.clone().setSource(sourceNode).setTarget(node).addTo(graph);
      intersectedEdge.clone().setSource(node).setTarget(targetNode).addTo(graph);
      intersectedEdge.remove(); // 移除原边
    }
  });
  */
  /*
    //使用 graph.startBatch() 和 graph.stopBatch() 减少频繁更新导致的性能损耗
    let timer;
    state.flowGraph.on('node:moved', ({ node }) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        updateConnectedEdges(state.flowGraph,node);
      }, 100); // 防抖 100ms
    });
  */
  /*
  const findIntersectsEdge = (graph, node) => {
    const edges = graph.getEdges();
    const bbox = node.getBBox();
    // 提取节点的四条边界线
    const lines = [
      bbox.leftLine,    // 左边界线
      bbox.rightLine,   // 右边界线
      bbox.topLine,     // 上边界线
      bbox.bottomLine   // 下边界线
    ];
    let intersectedEdge = null;

    edges.forEach((edge) => {
      const view = graph.findViewByCell(edge); // 获取边的视图
      if (view && view.path) {
        // 遍历节点的四条边，检测与当前边是否相交
        lines.forEach((line) => {
          if (view.path.intersectsWithLine(line)) {
            intersectedEdge = edge; // 记录相交的边
          }
        });
      }
    });

    return intersectedEdge; // 返回第一个相交的边（或 null）
  };
  // 更新所有关联边的核心方法
  const updateConnectedEdges = (graph,node) => {
    const edges = graph.getConnectedEdges(node);
    graph.startBatch();
    edges.forEach(edge => {
      const sourcePort = edge.getSourcePort();
      const targetPort = edge.getTargetPort();
      // 重新绑定源和目标（强制路径更新）
      edge.setSource({ cell: node.id, port: sourcePort });
      edge.setTarget({ cell: edge.getTargetCell().id, port: targetPort });
      edge.update(); // 触发路径重绘
    });
    graph.stopBatch();
  };
  */
}

export default registerEvents
