<template>
  <div style="width: 300px; padding: 12px 8px">
    <el-button type="primary" @click="getCells">
      <div>发发发发发发</div>
    </el-button>
    <el-button type="primary" @click="toEl">toEl</el-button>
    <el-button @click="exportGraph">导出流程图</el-button>
    <el-form ref="form" :model="state.getSelected" label-width="70" style="margin: 25px 12px">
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
</template>

<script lang="ts" setup>
  import { reactive, toRefs } from 'vue'
  import { useLiteflowExpression } from '../../utils/useLiteflowExpression'
  import ELBuilder from '../../model/builder'
  import { Graph } from '@antv/x6'

  const props = defineProps({
    flowGraph: Graph | null,
  })

  const state = reactive({
    getSelected: {} as any,
    exper: '',
  })

  const toEl = () => {
    const { generateExpression } = useLiteflowExpression(props.flowGraph)
    state.exper = generateExpression()
  }

  const exportGraph = () => {
    const json = props.flowGraph.toJSON()
    console.log('流程图数据:', json)
    console.log('toString', json.toString())
  }

  const setGraph = () => {
    props.flowGraph.createNode(state.getSelected)
  }

  const getCells = () => {
    console.log(`state.flowGraph->`, props.flowGraph)
    const cells = props.flowGraph.getSelectedCells()
    console.log(`cells->`, cells)
    state.getSelected = cells[0]

    props.flowGraph.addNode({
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
  //
</script>
