<template>
  <div class="content flex-column">
    <v-title size="12" style="height: 32px">
      <template #left>
        <el-tooltip
          v-if="!props.readOnly"
          class="box-item"
          effect="dark"
          :content="props.storeActive ? '折叠' : '展开'"
          placement="top"
        >
          <el-button v-if="!props.readOnly" type="primary" plain @click="targetIcon">
            <span class="arrow-left-box" :class="props.storeActive == true ? '' : 'arrow-left-active'">
              <el-icon :style="{ color: theme.color }">
                <Fold />
              </el-icon>
            </span>
          </el-button>
        </el-tooltip>
        <el-tooltip class="box-item" effect="dark" content="撤销" placement="top">
          <el-button icon="Back" type="primary" plain @click="onUndo" :disabled="!state.canUndo" />
        </el-tooltip>
        <el-tooltip class="box-item" effect="dark" content="重做" placement="top">
          <el-button icon="Right" type="primary" plain @click="onRedo" :disabled="!state.canRedo" />
        </el-tooltip>
      </template>
      <template #right>
        <div
          class="flex-row"
          style="width: 100%; height: 100%; flex-direction: row; flex-wrap: wrap; justify-content: flex-end; align-items: center"
        >
          <template v-if="!props.readOnly">
            <el-button type="primary" @click="onPreview" icon="Document" style="margin-left: 4px">预览</el-button>
            <el-button type="primary" @click="onSave" icon="UploadFilled" style="margin-left: 4px">保存</el-button>
          </template>
        </div>
      </template>
    </v-title>
    <div class="graph-context flex-row" style="width: 100%; height: calc(100% - 32px)">
      <div ref="container" id="graph-container"></div>
      <TeleportContainer />
      <!-- 必须添加 -->
    </div>

    <el-dialog
      ref="myDialog"
      header-class="custom-dialog-header"
      body-class="custom-dialog-body"
      v-model="state.FormVisible"
      draggable
      :show-close="false"
      append-to-body
      width="80%"
    >
      <!-- 代码编辑器 -->
      <div :style="{ width: '100%', height: state.wheight }">
        <v-code-mirror v-model:code="state.previewXML" dark :codeStyle="{ width: '100%', height: '100%', fontSize: '16px' }" />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="state.FormVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
  import { defineComponent, ref, reactive, onMounted, onUnmounted, nextTick, provide } from 'vue'
  import { VTitle, VForm, VFormItem, VIcon, VCodeMirror } from '@e-hit/shared--modules'
  import { http, tool } from '@e-hit/shared--utils'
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
  import { NODE_WIDTH, NODE_HEIGHT } from '../cells/constant'
  import NodeView from '../components/node-view.vue'
  import { registerNode } from '../cells'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'

  const { theme } = useTheme()

  const TeleportContainer = defineComponent(getTeleport())
  const container = ref(null)
  const props = defineProps({
    flowName: [String],
    modelValue: Object,
    readOnly: [String, Boolean],
    storeActive: [String, Boolean],
  })
  const flowGraph = ref(null)
  const flowDnd = ref(null)

  const state = reactive({
    canRedo: false,
    canUndo: false,
    FormVisible: false,
    wheight: '600px',
    wwidth: '100%',
  })

  const emit = defineEmits(['targetIcon', 'update:modelValue'])
  const targetIcon = function () {
    if (props.readOnly) {
      return
    }
    emit('targetIcon', !props.storeActive)
  }
  function updateValue() {
    emit('update:modelValue', flowGraph.value.toJSON().cells)
  }

  const getFlowData = function (flowName) {
    const url = APP_GLOBAL.API['BASIS']['flow-repo-read-json']
    const params = {
      flowName: flowName,
    }
    http.request('post', url, params).then((response) => {
      if (response.success == true) {
        //json数据放入flowGraph
        const flowData = JSON.parse(tool.DecryptDES(response.data, '01234567'))
        console.log(flowData)
        flowGraph.value.fromJSON(flowData)
        /*
        const nodes = flowGraph.value.getNodes()
        nodes.forEach(node => {
          console.log('Node Data After Load:', node.getData())
        })
        */
        tool.message(response.message, 'success')
      } else {
        tool.message(response.message, 'error')
      }
    })
  }
  const onPreview = function () {
    state.FormVisible = true
    const url = APP_GLOBAL.API['BASIS']['flow-repo-preview-xml']
    const params = {
      jsonText: tool.EncryptDES(JSON.stringify(flowGraph.value.toJSON().cells), '01234567'),
    }
    http.request('post', url, params).then((response) => {
      state.previewXML = response
    })
  }
  const onSave = function () {
    if (props.readOnly) {
      return
    }

    //校验数据
    //从flowGraph.value.toJSON().cells获取gateway节点数据data
    const gatewayNodes = flowGraph.value.getNodes().filter((node) => node.shape === 'gateway')
    //gatewayNodes必须且只允许存在一个
    if (gatewayNodes.length !== 1) {
      tool.message('流程图必须且只能存在一个网关节点', 'error')
      return
    }
    //获取开始节点数据data
    const gatewayNode = gatewayNodes[0]
    if (!gatewayNode.data.path) {
      tool.message('请填写网关地址', 'error')
      return
    }
    updateValue()

    //保存数据
    if (!props.flowName) {
      const url = APP_GLOBAL.API['BASIS']['flow-repo-create-flow']
      const params = {
        flowName: gatewayNode.data.path,
        jsonText: tool.EncryptDES(JSON.stringify(flowGraph.value.toJSON().cells), '01234567'),
      }
      http.request('post', url, params).then((response) => {
        if (response.success == true) {
          tool.message(response.message, 'success')
        } else {
          tool.message(response.message, 'error')
        }
      })
    } else {
      const url = APP_GLOBAL.API['BASIS']['flow-repo-update-flow']
      const params = {
        flowId: props.flowName,
        flowName: gatewayNode.data.path,
        jsonText: tool.EncryptDES(JSON.stringify(flowGraph.value.toJSON().cells), '01234567'),
      }
      http.request('post', url, params).then((response) => {
        if (response.success == true) {
          tool.message(response.message, 'success')
        } else {
          tool.message(response.message, 'error')
        }
      })
    }
  }
  //
  const createFlowGraph = () => {
    if (!container.value) {
      return
    }
    flowGraph.value = new Graph({
      container: container.value,
      autoResize: true,
      panning: true,
      mousewheel: true,
      interacting: true, // 确保画布整体可交互
      background: {
        color: '#FAFCFF',
      },
      mousewheel: {
        enabled: true,
        zoomAtMousePosition: true,
        modifiers: 'ctrl',
        minScale: 0.5,
        maxScale: 3,
      },
      grid: {
        visible: true,
        type: 'dot', // dot mesh fixedDot
        args: {
          color: '#a0a0a0', // 网点颜色
          thickness: 1, // 网点大小
        },
      },
      connecting: {
        router: {
          name: 'manhattan',
          args: {
            excludeTypes: ['node', 'edge'], // 同时规避节点和连接线
            // 启用障碍物避让
            //obstacleAvoidance: true,
            // 设置避让_padding
            //padding: 50,
            // 设置最大转弯次数
            //maxLoopCount: 200,
          },
        },
        //router: 'manhattan',// 智能正交路由 normal orth oneSide manhattan metroer
        connector: {
          name: 'rounded', // normal smooth rounded jumpover
          args: {
            radius: 8,
          },
        },
        anchor: 'center',
        connectionPoint: 'anchor',
        allowBlank: false,
        allowLoop: false,
        allowEdge: false,
        allowMulti: false,
        snap: {
          radius: 20, //自动吸附半径
        },

        createEdge() {
          return new Shape.Edge({
            attrs: {
              line: {
                obstacleAvoidance: true,
                stroke: '#409EFF',
                strokeWidth: 2,
                targetMarker: {
                  name: 'block',
                  width: 12,
                  height: 8,
                },
              },
            },
            zIndex: 0,
          })
        },
        validateConnection({ targetMagnet }) {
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
        embedding: {
          name: 'stroke',
          args: {
            padding: -1,
            attrs: {
              stroke: '#73d13d',
            },
          },
        },
      },
      embedding: {
        enabled: true,
        findParent({ node }) {
          const bbox = node.getBBox()
          return this.getNodes().filter((node) => {
            const data = node.getData()
            if (data && data.parent) {
              const targetBBox = node.getBBox()
              return bbox.isIntersectWithRect(targetBBox)
            }
            return false
          })
        },
      },
    })

    let graph = flowGraph.value
    let ctrlPressed = false
    const embedPadding = 24

    graph.on('node:embedding', ({ e }) => {
      ctrlPressed = e.metaKey || e.ctrlKey
    })
    graph.on('node:embedded', () => {
      ctrlPressed = false
    })
    graph.on('node:change:size', ({ node, options }) => {
      if (options.skipParentHandler) {
        return
      }
      const children = node.getChildren()
      if (children && children.length) {
        node.prop('originSize', node.getSize())
      }
    })

    graph.on('node:change:position', ({ node, options }) => {
      if (options.skipParentHandler || ctrlPressed) {
        return
      }

      const children = node.getChildren()
      if (children && children.length) {
        node.prop('originPosition', node.getPosition())
      }

      const parent = node.getParent()
      if (parent && parent.isNode()) {
        let originSize = parent.prop('originSize')
        if (originSize == null) {
          originSize = parent.getSize()
          parent.prop('originSize', originSize)
        }

        let originPosition = parent.prop('originPosition')
        if (originPosition == null) {
          originPosition = parent.getPosition()
          parent.prop('originPosition', originPosition)
        }

        let x = originPosition.x
        let y = originPosition.y
        let cornerX = originPosition.x + originSize.width
        let cornerY = originPosition.y + originSize.height
        let hasChange = false

        const children = parent.getChildren()
        if (children) {
          children.forEach((child) => {
            const bbox = child.getBBox().inflate(embedPadding)
            const corner = bbox.getCorner()

            if (bbox.x < x) {
              x = bbox.x
              hasChange = true
            }

            if (bbox.y < y) {
              y = bbox.y
              hasChange = true
            }

            if (corner.x > cornerX) {
              cornerX = corner.x
              hasChange = true
            }

            if (corner.y > cornerY) {
              cornerY = corner.y
              hasChange = true
            }
          })
        }

        if (hasChange) {
          parent.prop(
            {
              position: { x, y },
              size: { width: cornerX - x, height: cornerY - y },
            },
            { skipParentHandler: true }
          )
        }
      }
    })

    /*
      graph.on('node:contextmenu', ({ cell, x, y, e }) => {
        e.preventDefault(); // 防止其他默认行为干扰
        const node = cell;
        //showContextMenu(node, { x, y });
      });
      */

    graph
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
        new History({
          enabled: true,
        })
      )
      .use(
        new Selection({
          enabled: true, // 启用选择功能
          multiple: false, // 允许多选
          rubberband: false, // 启用框选
          movable: true, // 允许拖动被选中的节点
          // 排除节点内的按钮元素，使其不触发框选和拖拽
          filter: 'button, input,.no-drag,.resize-trigger,.node-view,.cm-editor',
          // 让选择框不拦截事件，确保节点内元素可交互
          pointerEvents: 'none',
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
      .use(
        new MiniMap({
          container: document.getElementById('minimap'),
        }),
      )
        */

    graph.on('history:change', () => {
      state.canRedo = graph.canRedo()
      state.canUndo = graph.canUndo()
    })

    graph.on('node:mouseenter', ({ node }) => {
      const container = document.getElementById('graph-container')
      const ports = container.querySelectorAll('.x6-port-body')
      showPorts(ports, true)
      // 更新节点数据，例如设置一个标志位
      node.setData(
        {
          ...node.getData(),
          isHovered: true, // 传递状态或数据
        },
        { silent: true }
      ) // 使用 silent: true 避免循环触发事件
    })
    graph.on('node:mouseleave', ({ node }) => {
      const container = document.getElementById('graph-container')
      const ports = container.querySelectorAll('.x6-port-body')
      showPorts(ports, false)
      node.setData(
        {
          ...node.getData(),
          isHovered: false,
        },
        { silent: true }
      )
    })
    //监听节点选中事件
    //graph.on('node:selected', ({ node }) => {
    /*
        const container = document.getElementById('graph-container')
        const ports = container.querySelectorAll(
          '.x6-port-body',
        )
         showPorts(ports, true)
         showContextMenu(node,true)
         */
    //});
    //监听节点取消选中事件
    //graph.on('node:unselected', ({ node }) => {
    /*
        const container = document.getElementById('graph-container')
        const ports = container.querySelectorAll(
          '.x6-port-body',
        )
         showPorts(ports, false)
         showContextMenu(node,false)
         */
    //});

    // 监听连线选中事件
    graph.on('edge:selected', ({ edge }) => {
      edge.attr('line/stroke', '#00FF00') // 选中时颜色
    })

    // 监听取消选中事件
    graph.on('edge:unselected', ({ edge }) => {
      edge.attr('line/stroke', '#409EFF') // 恢复默认
    })

    // 监听连线连接事件
    graph.on('edge:connected', ({ edge }) => {
      const source = edge.getSourceNode()
      const target = edge.getTargetNode()
      //不允许连接到自己
      if (source.id == target.id) {
        //删除边
        edge.remove()
      }
    })

    // #region 快捷键与事件
    graph.bindKey(['meta+c', 'ctrl+c'], () => {
      const cells = graph.getSelectedCells()
      if (cells.length) {
        graph.copy(cells)
      }
      return false
    })
    graph.bindKey(['meta+x', 'ctrl+x'], () => {
      const cells = graph.getSelectedCells()
      if (cells.length) {
        graph.cut(cells)
      }
      return false
    })
    graph.bindKey(['meta+v', 'ctrl+v'], () => {
      if (!graph.isClipboardEmpty()) {
        const cells = graph.paste({ offset: 32 })
        graph.cleanSelection()
        graph.select(cells)
      }
      return false
    })

    // undo redo
    graph.bindKey(['meta+z', 'ctrl+z'], () => {
      if (graph.canUndo()) {
        graph.undo()
      }
      return false
    })
    graph.bindKey(['meta+shift+z', 'ctrl+shift+z'], () => {
      if (graph.canRedo()) {
        graph.redo()
      }
      return false
    })

    // select all
    graph.bindKey(['meta+a', 'ctrl+a'], () => {
      const nodes = graph.getNodes()
      if (nodes) {
        graph.select(nodes)
      }
    })

    // delete
    graph.bindKey('backspace', () => {
      const cells = graph.getSelectedCells()
      if (cells.length) {
        graph.removeCells(cells)
      }
    })

    // zoom
    graph.bindKey(['ctrl+1', 'meta+1'], () => {
      const zoom = graph.zoom()
      if (zoom < 1.5) {
        graph.zoom(0.1)
      }
    })
    graph.bindKey(['ctrl+2', 'meta+2'], () => {
      const zoom = graph.zoom()
      if (zoom > 0.5) {
        graph.zoom(-0.1)
      }
    })

    registerNode(flowGraph)

    flowDnd.value = new Dnd({
      target: graph,
      scaled: false,
      animation: false, // 禁用动画
      decorator: null, // 禁用默认装饰器
      getDragNode: (node) => {
        return node.clone({ keepId: false }).attr({ body: { opacity: 1 } })
      }, // 克隆拖拽节点
      getDropNode: (node) => {
        // 创建放置节点
        return graph.createNode(node.toJSON())
      },
    })
  }

  // 控制连接桩显示/隐藏
  const showPorts = (ports, show) => {
    for (let i = 0, len = ports.length; i < len; i += 1) {
      ports[i].style.visibility = show ? 'visible' : 'hidden'
    }
  }

  const onUndo = () => {
    flowGraph.value.undo()
  }
  const onRedo = () => {
    flowGraph.value.redo()
  }

  const resize = () => {
    // 添加具体的resize逻辑
    //state.wheight = window.innerHeight * 0.8 + 'px'
    //state.wwidth = window.innerWidth * 0.8 + 'px'
  }

  const initializer = () => {
    window.addEventListener('resize', resize)
    resize()
  }

  const cleanup = () => {
    window.removeEventListener('resize', resize)
  }

  //暴露组件属性
  defineExpose({ flowGraph, flowDnd })

  onMounted(() => {
    nextTick(function () {
      createFlowGraph()
      if (props.flowName) {
        //获取流程数据
        getFlowData(props.flowName)
      }
    })
    initializer()
  })

  onUnmounted(() => {
    cleanup()
  })
</script>

<style scoped lang="scss">
  .v-title-icon {
    display: inline-block;
    font-size: 12px;
    color: #409eff;
    margin-right: 2px;
  }
  .trigger-icon {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    width: 16px;
    height: 100%;
  }
  .arrow-left-box {
    transition: all 0.5s;
    transform-origin: center center;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  .arrow-left-active {
    transform: rotate(180deg);
  }
  .content {
    width: 100%;
    height: 100%;
  }
  .comp-panel {
    width: 300px;
    height: 100%;
  }
  .custom-dialog-body {
    height: 400px;
  }
</style>
