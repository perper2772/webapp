<template>
  <div class="node-main flex-column" :id="state.id" @mouseover="handleMouseOver" @mouseleave="handleMouseLeave">
    <!-- 组件标题 -->
    <div class="node-title flex-row" @click.stop="handleHeaderClick">
      <div class="node-icon flex-row flex-center">
        <el-image :style="{ width: state.size, height: state.size }" :src="state.data.icon" fit="fill" />
      </div>
      <div class="node-type flex-row">
        {{ state.data.type }}
      </div>
    </div>
    <!-- 浮动到DIV之外的按钮区 -->
    <div class="node-btn flex-row" v-if="!state.readonly">
      <el-button icon="Edit" link @click="onEdit()" style="font-size: 14px; color: #fff" />
      <el-button icon="Delete" link @click="onRomve()" style="font-size: 14px; color: #fff" />
    </div>
    <!-- 显示区 -->
    <div class="node-desc flex-row">
      {{ state.data.node.data.script }}
    </div>
    <!-- 表单区 -->
    <el-dialog
      ref="myDialog"
      title="组件编辑"
      header-class="custom-dialog-header"
      body-class="custom-dialog-body"
      v-model="state.FormVisible"
      draggable
      append-to-body
      width="70%"
    >
      <!-- 代码编辑器 -->
      <div style="width: 100%; height: 500px">
        <v-code-mirror
          v-model:code="state.data.node.data.script"
          dark
          :codeStyle="{ width: '100%', height: '100%', fontSize: '16px' }"
          @ready="onReady"
          @change="onChange"
          @focus="onFocus"
          @blur="onBlur"
        />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="state.FormVisible = false">取消</el-button>
          <el-button type="primary" @click="onSave">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
  import { ref, reactive, watch, nextTick, onMounted, inject, readonly } from 'vue'
  import { VWindow, VIcon, VTitle, VCard, VForm, VFormItem, VCodeMirror } from '@e-hit/shared--modules'
  import { default as config } from './config'
  const { type, label, icon, option, node } = config

  const myDialog = ref(null)

  const state = reactive({
    id: '',
    data: {
      type: type,
      label: label,
      icon: icon,
      node: node,
      option: option,
    },
    FormVisible: false,
    size: '18px',
    readonly: false,
  })
  const getNode = inject('getNode', null)
  const getGraph = inject('getGraph', null)
  let _node = null
  let _graph = null
  const initEvent = () => {
    //监听节点选中事件
    _graph.on('node:selected', ({ node }) => {
      if (node.id == _node.id) state.readonly = false
    })
    //监听节点取消选中事件
    _graph.on('node:unselected', ({ node }) => {
      if (node.id == _node.id) {
        state.readonly = true
      }
    })
  }
  //为当前组件添加 mouseover mouseleave 事件
  const handleMouseOver = () => {
    //state.readonly = false
  }
  const handleMouseLeave = () => {
    //state.readonly = true
  }
  const handleHeaderClick = () => {}
  const onEdit = () => {
    state.FormVisible = true

    nextTick(function () {})
  }
  const onRomve = () => {
    _graph.removeCell(_node.id)
  }
  const onSave = () => {
    state.FormVisible = false
    //更新@antv/x6 node数据
    if (_node) {
      console.log(state.data.node.data.script)
      _node.setData(state.data.node.data)
    }
  }
  function onReady(payload) {
    //console.log('ready:', payload)
  }
  function onChange(value, viewUpdate) {
    //console.log('change:', value)
    //console.log('change:', viewUpdate)
  }
  function onFocus(viewUpdate) {
    //console.log('focus:', viewUpdate)
  }
  function onBlur(viewUpdate) {
    //console.log('blur:', viewUpdate)
  }
  onMounted(() => {
    //删除节点
    _node = getNode()
    _graph = getGraph()
    state.id = _node.id
    initEvent()
    //获取节点数据更新
    //state.data = _node.getData()
    state.data.node.data = _node.getData()
    //console.log(_node.getData())
  })
</script>
<style lang="scss" scoped>
  @import '../../styles/node.scss';
</style>
