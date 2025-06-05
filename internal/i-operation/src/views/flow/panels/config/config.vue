<template>
  <div style="width: 300px; padding: 12px 8px">
    <el-button type="primary" @click="getCells">
      <div>发发发发发发</div>
    </el-button>
    <el-button type="primary" @click="toEl">toEl</el-button>
    <el-button @click="exportGraph">导出流程图</el-button>
    <el-form ref="form" :model="state.getSelected" label-width="60" style="margin: 25px 12px">
      <el-form-item label="节点ID">
        <el-input v-model="state.selectedId" placeholder="请输入节点ID" />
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

    <h3>EL 表达式</h3>
    <div>
      {{ state.exper }}
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, toRefs, onMounted, nextTick } from 'vue'
  import { useLiteflowExpression } from '../../utils/useLiteflowExpression'
  import ELBuilder from '../../model/builder'
  import { Graph } from '@antv/x6'

  const props = defineProps({
    flowGraph: Graph | null,
  })

  const { flowGraph } = toRefs(props)

  const state = reactive({
    getSelected: {} as any,
    exper: '',
    selectedNode: null,
    selectedId: '',
  })

  const toEl = () => {
    const { generateExpression } = useLiteflowExpression(flowGraph.value)
    state.exper = generateExpression()
  }

  const exportGraph = () => {
    const json = flowGraph.value.toJSON()
    console.log('流程图数据:', json)
    console.log('toString', json.toString())
  }

  const setGraph = () => {
    // flowGraph.value.createNode(state.getSelected)

    state.selectedNode.setData(state.getSelected)

    console.log(`output->`, name)

    flowGraph.value.updateCellId(state.selectedNode, state.selectedId)
  }

  const getCells = () => {
    console.log(`state.flowGraph->`, flowGraph.value)
    const cells = flowGraph.value.getSelectedCells()
    console.log(`cells->`, cells)
    state.getSelected = cells[0]

    flowGraph.value.addNode({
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

  const active = () => {
    flowGraph.value.on('node:click', ({ node }) => {
      const data = node.getData()
      console.log('node', node)
      console.log('data', data)
      const getCellById = flowGraph.value.getRootNodes(node.id)
      console.log('getCellById', getCellById)
      state.selectedId = node.id
      state.getSelected = { data }
      state.selectedNode = node
    })
  }

  onMounted(() => {
    nextTick(() => {
      active()
    })
  })
  //
</script>
