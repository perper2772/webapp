<template>
  <div class="content flex-row">
    <Tools :flowGraph="state.flowGraph" :flowDnd="state.flowDnd" />

    <div class="flex-column" style="width: calc(100% - 300px); height: 100%">
      <v-title text="流程编辑" size="12" icon="el#Menu" style="height: 32px"></v-title>
      <div class="graph-context flex-row" style="width: 100%; height: calc(100% - 32px)">
        <div ref="container" id="graph-container"></div>
        <TeleportContainer />
        <!-- 必须添加 -->
      </div>
    </div>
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
  import { getTeleport } from '@antv/x6-vue-shape'
  import { NODE_WIDTH, NODE_HEIGHT } from './constant/index'
  import ELBuilder from './model/builder'
  import { registerNode } from './cells'
  import { useLiteflowExpression } from './utils/useLiteflowExpression'
  import flowJSON from './json.json'
  import Tools from './panels/tool.vue'
  import { flowOptions } from './common/options'
  import registerEvents from './common/events'
  import { registerUse } from './common/registerUse'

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
    // 基础配置
    state.flowGraph = new Graph(flowOptions(container.value))
    //插件
    registerUse(state.flowGraph)

    //  注册事件
    registerEvents(state.flowGraph)

    registerNode()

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

    const nodebuilder = ELBuilder.build(state.exper)
    console.log(`nodebuilder->nodebuilder`, nodebuilder)
    console.log(`nodebuilder->nodebuilder`, nodebuilder.toJSON())
    // return state.flowGraph.createNode(node.toJSON())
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
    createFlowGraph()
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
