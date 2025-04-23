<template>
  <div class="content flex-row">
    <div class="flex-column border-right" style="width: 300px; height: 100%">
      <v-title text="组件列表" size="12" icon="el#Menu" style="height: 32px"> </v-title>
      <div class="comp-list" style="width: 100%; height: calc(100% - 32px); overflow-y: auto; flex: none">
        <el-collapse v-model="state.activeNames" @change="handleChange" style="width: 100%; flex: none">
          <el-collapse-item v-for="(item, index) in state.compAry" :name="item.key" :key="index">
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
                <NodeView :data="cell"></NodeView>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
    <div class="flex-column" style="width: calc(100% - 320px); height: 100%">
      <v-title text="流程编辑" size="12" icon="el#Menu" style="height: 32px"> </v-title>
      <div class="graph-context flex-row" style="width: 100%; height: calc(100% - 32px)">
        <div id="container"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive, nextTick, onMounted, watch } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { http, tool, func } from '@e-hit/shared--utils'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  import { Graph } from '@antv/x6'
  import { NodeTypeEnum, ConditionTypeEnum } from './constant'
  import { NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP, registerNode } from './cells'
  import NodeView from './components/node-view.vue'

  const state = reactive({
    activeNames: [],
    compAry: [NODE_GROUP, SEQUENCE_GROUP, BRANCH_GROUP, CONTROL_GROUP, OTHER_GROUP],
  })

  const initGraph = function () {
    const graph = new Graph({
      container: document.getElementById('container'),
      autoResize: true,
      panning: true,
      mousewheel: true,
      background: {
        color: '#FAFCFF',
      },
      grid: {
        visible: true,
        type: 'mesh',
        args: {
          color: '#eee', // 网点颜色
          thickness: 1, // 网点大小
        },
      },
    })
  }
  const handleChange = (val) => {}
  const resize = function () {}
  const Initializer = function () {
    window.addEventListener('resize', function () {
      resize()
    })
    resize()
  }
  onMounted(() => {
    registerNode()
    state.compAry.forEach((item) => {
      state.activeNames.push(item.key)
    })
    initGraph()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    width: 100%;
    height: 100%;
  }
  .comp-panel {
    width: 300px;
    height: 100%;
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
</style>
