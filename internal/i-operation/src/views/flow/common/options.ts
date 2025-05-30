import { Graph, Shape } from '@antv/x6'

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
    allowLoop: false, // 是否允许创建循环连线，即边的起始节点和终止节点为同一节点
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
          radius: 10,
        },
      },
      magnet: {},
      anchor: 'center',
      connectionPoint: 'anchor',
      allowBlank: false, // 禁止连接到空白画布
      snap: {
        radius: 30, //自动吸附半径
      },
      createEdge({ sourceCell }) {
        console.log(`output->arg`, sourceCell)

        let labels: any = []
        if (sourceCell.shape === 'NodeIfComponent') {
          // labels
        }
        return new Shape.Edge({
          attrs: {
            line: {
              stroke: '#409EFF',
              strokeWidth: 1,
              targetMarker: {
                name: 'block',
                width: 12,
                height: 6,
              },
            },
          },
          labels,
        })
      },
      allowMulti({ targetView }) {
        // 是否允许连接到多个节点
        // console.log(`aargs`, targetView.cell.shape)
        // if (targetView.cell.shape === 'NodeIfComponent') return true
        return 'withPort'
      },
      validateMagnet({ e, magnet, view, cell }) {
        console.log(`thisthisthis`, arguments)
        // 一个节点是否可以连接多条线  IF 一个点可以连接多个线
        console.log(`outgoing->outgoing.`, this.getConnectedEdges(cell, { outgoing: true }))
        if (!['NodeIfComponent', 'NodeWhileComponent'].includes(cell.shape)) {
          const outs = this.getConnectedEdges(cell, { outgoing: true })
          if (outs && outs.length !== 0) {
            return false
            // const targetPortId = magnet.getAttribute('port')
            // const sourceport = outs[0].source.port
            // if (targetPortId === sourceport) return false
          }
        }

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
      }: any) {
        // 是否重复连接判断
        const edgesList = this.getEdges()
        const hasList = edgesList.filter((item) => item.source.cell === sourceCell.id)
        if (hasList.length) {
          for (let i in hasList) {
            if (hasList[i].target.cell === targetCell.id) {
              console.warn('不能重复连接')
              return false
            }
          }
        }
        // console.log('skywalking', this.getIncomingEdges(sourceCell))

        // 不能自己连自己
        if (sourceView.cell.id === targetView.cell.id) {
          console.warn('不能自己连自己')
          return false
        }
        return !!targetMagnet
      },
      validateEdge({ edge, type, previous }) {
        console.log(`output->e`, edge, type, previous)
        return true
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
