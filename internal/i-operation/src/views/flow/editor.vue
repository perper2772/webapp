<template>
  <div class="content flex-row">
    <div class="flex-column border-right" style="width: 300px; height: 100%">
      <CompList :flowGraph="state.flowGraph" :flowDnd="state.flowDnd" />
    </div>
    <div class="flex-column" style="width: calc(100% - 600px); height: 100%">
      <v-title text="流程编辑" size="12" icon="el#Menu" style="height: 32px"></v-title>
      <div class="graph-context flex-row" style="width: 100%; height: calc(100% - 32px)">
        <div ref="container" id="graph-container"></div>
        <TeleportContainer />
        <!-- 必须添加 -->
      </div>
    </div>
    <Tools />
    <div style="width: 300px; padding: 12px 8px">
      <el-button type="primary" @click="getCells">
        <div>发发发发发发</div>
      </el-button>
      <el-button type="primary" @click="toEl">toEl</el-button>
      <el-button @click="exportGraph">导出流程图</el-button>
      <el-form ref="form" :model="state.getSelected" style="margin: 25px 12px">
        <el-form-item label="节点ID">
          <el-input v-model="state.getSelected.id" placeholder="请输入节点ID" />
        </el-form-item>
        <el-form-item label="节点名称">
          <el-input v-model="state.getSelected.name" placeholder="请输入节点名称" />
        </el-form-item>
        <el-form-item label="节点描述">
          <el-input v-model="state.getSelected.desc" placeholder="请输入节点描述" />
        </el-form-item>
        <el-form-item label="节点类型"> </el-form-item>
      </el-form>

      <el-button @click="setGraph">保存</el-button>
    </div>

    <el-select
      v-if="showDropdown"
      :style="{ position: 'fixed', width: '210px', top: `${dropdownPosition.y}px`, left: `${dropdownPosition.x}px` }"
      placeholder="选择要添加的节点"
      @change="handleNodeSelect"
    >
      <el-option v-for="item in nodeTemplates" :key="item.id" :label="item.label" :value="item.id" />
    </el-select>
  </div>
</template>

<script setup>
  import { defineComponent, ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
  import { VTitle } from '@e-hit/shared--modules'
  import { Graph, Shape } from '@antv/x6'
  import { Dnd } from '@antv/x6-plugin-dnd'
  import { Snapline } from '@antv/x6-plugin-snapline'
  import { Clipboard } from '@antv/x6-plugin-clipboard'
  import { Transform } from '@antv/x6-plugin-transform'
  import { Keyboard } from '@antv/x6-plugin-keyboard'
  import { Selection } from '@antv/x6-plugin-selection'
  import { History } from '@antv/x6-plugin-history'
  import { MiniMap } from '@antv/x6-plugin-minimap'
  import { Scroller } from '@antv/x6-plugin-scroller'
  import { getTeleport } from '@antv/x6-vue-shape'
  import CompList from './panels/comp-list.vue'
  import { NODE_WIDTH, NODE_HEIGHT } from './constant/index'
  import ELBuilder from './model/builder'

  import { registerNode } from './cells'
  import { useLiteflowExpression } from './utils/useLiteflowExpression'
  import flowJSON from './json.json'
  import Tools from './panels/tool.vue'

  const TeleportContainer = defineComponent(getTeleport())
  const container = ref(null)

  const state = reactive({
    flowGraph: null,
    flowDnd: null,
    getSelected: { id: '', name: '', desc: '', type: '' },
    exper: null,
  })

  const nodeTemplates = [
    { label: '串行', value: 111111 },
    { label: '并行', value: 222222 },
  ]

  const showDropdown = ref(false)

  const dropdownPosition = ref({ x: 0, y: 0 })

  const selectedEdge = ref({})

  const createFlowGraph = () => {
    if (!container.value) {
      return
    }
    state.flowGraph = new Graph({
      container: container.value,
      autoResize: true,
      panning: true,
      mousewheel: true,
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
        validateMagnet: ({ cell, magnet }) => {
          console.log(`cellcellcell`, cell)
          console.log(`magnet->magnet`, magnet)
          return true
        },
        validateConnection({ targetMagnet }) {
          console.log('validateConnection', targetMagnet)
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
    })
    state.flowGraph
      .use(
        new Snapline({
          enabled: true,
          sharp: true,
        })
      )
      .use(new Keyboard())
      .use(
        new Clipboard({
          enabled: true,
        })
      )
      .use(
        new Selection({
          enabled: true,
          multiple: true,
          rubberband: false,
          movable: true,
          showNodeSelectionBox: false,
        })
      )
      .use(
        new History({
          enabled: true,
        })
      )
      .use(
        new Transform({
          resizing: {
            enabled: true,
            minWidth: NODE_WIDTH,
            minHeight: NODE_HEIGHT,
            orthogonal: false,
            restrict: true,
            preserveAspectRatio: false,
          },
        })
      )
    /*
        state.flowGraph.use(
          new Scroller({
            enabled: true,
            pageVisible: false,
            pageBreak: false,
            pannable: true,
          }),
        )
          */
    /*
        state.flowGraph.use(
          new MiniMap({
            container: document.getElementById('minimap'),
          }),
        )
          */
    state.flowGraph.on('node:selected', (edge) => {
      console.log(`output->selected`, edge)

      state.getSelected = edge.node.toJSON()
    })
    state.flowGraph.on('node:mouseenter', (edge) => {
      const container = document.getElementById('graph-container')
      const ports = container.querySelectorAll('.x6-port-body')
      showPorts(ports, true)
    })
    state.flowGraph.on('node:mouseleave', () => {
      const container = document.getElementById('graph-container')
      const ports = container.querySelectorAll('.x6-port-body')
      showPorts(ports, false)
    })
    // 监听连线选中事件
    state.flowGraph.on('edge:selected', ({ edge }) => {
      console.log(`output->edge`, edge)
      console.log('getProperties', edge._model)

      edge.attr('line/stroke', '#00FF00') // 选中时颜色
    })

    // 监听取消选中事件
    state.flowGraph.on('edge:unselected', ({ edge }) => {
      edge.attr('line/stroke', '#409EFF') // 恢复默认

      showDropdown.value = false
    })

    // 监听连线连接事件
    state.flowGraph.on('edge:connected', ({ edge }) => {
      console.log(`output->connected`, edge)
      const source = edge.getSourceNode()
      const target = edge.getTargetNode()
      //不允许连接到自己
      if (source.id == target.id) {
        //删除边
        edge.remove()
      }
    })

    state.flowGraph.on('edge:click', ({ edge, e }) => {
      console.log(`output->click`, edge)
      const { clientX, clientY } = e

      selectedEdge.value = edge
      dropdownPosition.value = { x: clientX, y: clientY }
      showDropdown.value = true

      const source = edge.getSourceNode()
      const target = edge.getTargetNode()
      //不允许连接到自己
      if (source.id == target.id) {
        //删除边
        edge.remove()
      }
    })

    //当新节点被拖拽到已有连线上时，自动将原连线拆分为两条新连线
    /*
        state.flowGraph.on('node:added', ({ node }) => {
          const intersectedEdge = findIntersectsEdge(state.flowGraph, node); // 查找与节点相交的边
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

    // #region 快捷键与事件
    state.flowGraph.bindKey(['meta+c', 'ctrl+c'], () => {
      const cells = state.flowGraph.getSelectedCells()
      if (cells.length) {
        state.flowGraph.copy(cells)
      }
      return false
    })
    state.flowGraph.bindKey(['meta+x', 'ctrl+x'], () => {
      const cells = state.flowGraph.getSelectedCells()
      if (cells.length) {
        state.flowGraph.cut(cells)
      }
      return false
    })
    state.flowGraph.bindKey(['meta+v', 'ctrl+v'], () => {
      if (!state.flowGraph.isClipboardEmpty()) {
        const cells = state.flowGraph.paste({ offset: 32 })
        state.flowGraph.cleanSelection()
        state.flowGraph.select(cells)
      }
      return false
    })

    // undo redo
    state.flowGraph.bindKey(['meta+z', 'ctrl+z'], () => {
      if (state.flowGraph.canUndo()) {
        state.flowGraph.undo()
      }
      return false
    })
    state.flowGraph.bindKey(['meta+shift+z', 'ctrl+shift+z'], () => {
      if (state.flowGraph.canRedo()) {
        state.flowGraph.redo()
      }
      return false
    })

    // select all
    state.flowGraph.bindKey(['meta+a', 'ctrl+a'], () => {
      const nodes = state.flowGraph.getNodes()
      if (nodes) {
        state.flowGraph.select(nodes)
      }
    })

    // delete
    state.flowGraph.bindKey('backspace', () => {
      const cells = state.flowGraph.getSelectedCells()
      if (cells.length) {
        state.flowGraph.removeCells(cells)
      }
    })

    // zoom
    state.flowGraph.bindKey(['ctrl+1', 'meta+1'], () => {
      const zoom = state.flowGraph.zoom()
      if (zoom < 1.5) {
        state.flowGraph.zoom(0.1)
      }
    })
    state.flowGraph.bindKey(['ctrl+2', 'meta+2'], () => {
      const zoom = state.flowGraph.zoom()
      if (zoom > 0.5) {
        state.flowGraph.zoom(-0.1)
      }
    })

    registerNode()

    state.flowDnd = new Dnd({
      target: state.flowGraph,
      scaled: false,
      animation: false, // 禁用动画
      decorator: null, // 禁用默认装饰器
      getDragNode: (node) => {
        // 这里返回一个新的节点作为拖拽节点
        /*
              return state.flowGraph.createNode({
                  width: 100,
                  height: 100,
                  shape: 'rect',
                  attrs: {
                      body: {
                          fill: '#ccc',
                          opacity: 1
                      },
                  },
              })
              */
        return node.clone({ keepId: true }).attr({ body: { opacity: 1 } })
      }, // 克隆拖拽节点
      getDropNode: (node) => {
        console.log(`getDropNodeoutput->node`, node)
        console.log(`toJSON->node`, node.toJSON())
        const nodebuilder = ELBuilder.createELNode(node.type)
        console.log(`nodebuilder->nodebuilder`, nodebuilder)
        return state.flowGraph.createNode(node.toJSON())
        return nodebuilder
      }, // 创建放置节点
    })

    console.log(`output->flowJSON`, flowJSON)
    state.flowGraph.fromJSON(flowJSON)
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
  }

  const handleNodeSelect = (nodeId) => {
    const edge = selectedEdge.value
    if (!edge) return

    const source = edge.getSource()
    const target = edge.getTarget()

    const newNodeData = nodeTemplates.find((n) => n.id === nodeId)
    const midPoint = edge.getPointAtRatio(0.5)

    const newNode = graph.addNode({
      x: midPoint.x - 40,
      y: midPoint.y - 20,
      width: 80,
      height: 40,
      label: newNodeData.label,
      data: newNodeData,
    })
  }

  // 控制连接桩显示/隐藏
  const showPorts = (ports, show) => {
    for (let i = 0, len = ports.length; i < len; i += 1) {
      ports[i].style.visibility = show ? 'visible' : 'hidden'
    }
  }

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

  const getCells = () => {
    console.log(` state.flowGraph->`, state.flowGraph)
    const cells = state.flowGraph.getSelectedCells()
    console.log(`cells->`, cells)
    state.getSelected = cells

    state.flowGraph.addNode({
      shape: 'polygon',
      x: 460,
      y: 40,
      width: 80,
      height: 80,
      label: 'polygon',
      // 使用 points 属性指定多边形的顶点数组
      points: [
        { x: 0, y: 10 },
        { x: 10, y: 0 },
        { x: 20, y: 10 },
        { x: 10, y: 20 },
      ],
      attrs: {
        body: {
          fill: '#efdbff',
          stroke: '#9254de',
        },
      },
    })
  }

  const toEl = () => {
    const { generateExpression } = useLiteflowExpression(state.flowGraph)
    state.exper = generateExpression()

    console.log(`output->elper`, state.exper)

    console.log(`output->state.flowGraph`, state.flowGraph)
  }

  const exportGraph = () => {
    const json = state.flowGraph.toJSON()
    console.log('流程图数据:', json)
    console.log('toString', json.toString())
  }

  const setGraph = () => {
    state.flowGraph.createNode(state.getSelected)
  }

  const resize = () => {
    // 添加具体的resize逻辑
  }

  const initializer = () => {
    window.addEventListener('resize', resize)
    resize()
  }

  const cleanup = () => {
    window.removeEventListener('resize', resize)
  }

  onMounted(() => {
    nextTick(function () {
      createFlowGraph()
    })
    initializer()
  })

  onUnmounted(() => {
    cleanup()
  })
</script>

<style scoped lang="scss">
  .content {
    width: 100%;
    height: 100%;
  }
  .comp-panel {
    width: 300px;
    height: 100%;
  }
</style>
