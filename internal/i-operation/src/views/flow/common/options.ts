import { Shape } from '@antv/x6'

export const flowOptions = (container: HTMLDivElement) => {
  return {
    container: container,
    autoResize: true,
    panning: true,
    background: {
      color: '#FAFCFF',
    },
    embedding: true,
    mousewheel: {
      enabled: true,
      zoomAtMousePosition: true,
      modifiers: 'ctrl',
      minScale: 0.5,
      maxScale: 3,
    },

    interacting: {},
    grid: {
      visible: true,
      type: 'mesh',
      args: {
        color: '#eee', // 网点颜色
        thickness: 1, // 网点大小
      },
    },
    connecting: {
      router: 'manhattan', // 智能正交路由
      connector: {
        name: 'rounded', // normal smooth rounded jumpover
        args: {
          radius: 8,
        },
      },
      magnet: {},
      anchor: 'center',
      connectionPoint: 'anchor',
      allowMulti: false, // 是否允许连接到多个节点
      allowBlank: false, // 禁止连接到空白画布
      snap: {
        radius: 20, //自动吸附半径
      },
      createEdge() {
        return new Shape.Edge({
          attrs: {
            line: {
              stroke: '#409EFF',
              strokeWidth: 2,
              targetMarker: {
                name: 'block',
                width: 12,
                height: 8,
              },
            },
          },
        })
      },
      validateMagnet({ cell, magnet }) {
        console.log(`thisthisthis`, cell)
        console.log(`thisthisthis`, magnet)
        console.log(`getNodes->getNodes`, this.getIncomingEdges(cell))
        // getOutgoingEdges
        console.log(`magnet->magnet`, magnet)
        return true
      },
      validateConnection({
        edge,
        edgeView,
        sourceView,
        targetView,
        sourcePort,
        targetPort,
        sourceMagnet,
        targetMagnet,
        sourceCell,
        targetCell,
        type,
      }) {
        console.log('type', type, 'validateConnection', sourceView, targetView)

        // 不能自己连自己
        if (sourceView.cell.id === targetView.cell.id) return false
        return !!targetMagnet
      },
    },
    highlighting: {
      magnetAdsorbed: {
        name: 'stroke',
        args: {
          attrs: {
            fill: '#00FF00',
            stroke: '#00FF00',
          },
        },
      },
    },
  }
}
