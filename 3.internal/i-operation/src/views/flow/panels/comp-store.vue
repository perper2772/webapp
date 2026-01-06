<template>
  <div class="flex-column comp-content">
    <v-title text="" size="12" icon="" style="height: 32px">
      <template #left>
        <div style="width: 100%; height: 100%">
          <el-input v-model="state.formInline.keyword" style="width: 100%" placeholder="关键字" @input="onFilter"></el-input>
        </div>
      </template>
    </v-title>
    <div class="comp-list">
      <el-collapse v-model="state.activeNames" @change="handleChange" style="width: 100%; flex: none">
        <template v-for="(item, index) in state.compAry" :key="index">
          <el-collapse-item :name="item.key" v-if="item.cellTypes.length > 0">
            <template #title>
              <div class="flex-row group-title">
                <el-icon size="14" color="#409EFF" style="display: block">
                  <Tools />
                </el-icon>
                <span style="margin-left: 2px">{{ item.name }}</span>
              </div>
            </template>
            <div class="flex-row" style="width: 100%; height: auto">
              <div v-for="cell in item.cellTypes" :key="cell.type">
                <div style="width: 140px; height: 64px; margin-left: 4px; margin-top: 4px">
                  <node-view :data="cell" @mousedown="startDrag($event, cell)"></node-view>
                </div>
              </div>
            </div>
          </el-collapse-item>
        </template>
      </el-collapse>
    </div>
  </div>
</template>

<script setup>
  import { reactive, watch, onMounted, inject } from 'vue'
  import { VTitle, VForm, VFormItem } from '@e-hit/shared--modules'
  import { NodeStore } from '../cells'
  import NodeView from '../components/node-view.vue'
  import { Graph, Node } from '@antv/x6'
  import { Dnd } from '@antv/x6-plugin-dnd'

  const props = defineProps({
    flowGraph: Graph | null,
    flowDnd: Dnd | null,
  })

  const state = reactive({
    formInline: {
      keyword: '',
    },
    flowGraph: props.flowGraph,
    flowDnd: props.flowDnd,
    activeNames: [],
    compAry: NodeStore,
  })
  const onFilter = function (event) {
    var keyword = state.formInline.keyword
    //克隆NodeStore
    var Temp_Ary = JSON.parse(JSON.stringify(NodeStore))
    //遍历NodeStore匹配FlowNode的label,重新构建compAry
    state.compAry = Temp_Ary.map((item) => {
      item.cellTypes = item.cellTypes.filter((cell) => {
        return cell.label.includes(keyword)
      })
      return item
    })
  }
  const handleChange = (val) => {
    // 处理折叠面板变化
  }

  /**
   * 自定义拖拽源事件
   * @param {*} e
   * @param {*} data 根据需要传入要添加的参数
   */
  const startDrag = (e, data) => {
    if (!state.flowGraph || !state.flowDnd) {
      console.warn('flowGraph or flowDnd is not initialized')
      return
    }

    //补充节点数据
    //将创建节点的配置全部放到data中
    //const options = JSON.parse(JSON.stringify(data.node))
    const node = state.flowGraph.createNode(data.node)

    //console.log(node)

    /*
    const node = state.flowGraph.createNode({
        shape: data.shape, // 必须与注册的 shape 一致
        data: { ...data }, // 传递业务数据
        ports: { ...ports },
    })
    */
    state.flowDnd.start(node, e)
  }

  onMounted(() => {
    state.compAry.forEach((item) => {
      state.activeNames.push(item.key)
    })
  })

  // 监听flowGraph和flowDnd的变化
  watch(
    () => props,
    (newVal) => {
      state.flowGraph = newVal.flowGraph
      state.flowDnd = newVal.flowDnd
    },
    { deep: true }
  )
</script>

<style scoped lang="scss">
  .comp-content {
    width: 100%;
    height: 100%;
  }
  .comp-list {
    width: 100%;
    height: calc(100% - 32px);
    overflow-y: auto;
    flex: none;
  }
  .group-title {
    height: 100%;
    width: 100%;
    padding-left: 2px;
    justify-content: flex-start;
    align-content: center;
    align-items: center;
    font-size: 12px;
  }
  .graph-panel {
    width: calc(100% - 300px);
    height: 100%;
  }
  :deep(.el-collapse-item__content) {
    padding-bottom: 8px;
  }
  :deep(.el-collapse-item__header) {
    height: 32px;
  }
</style>
