<template>
  <div class="node-main flex-column">
    <div class="node-title flex-row" @click.stop="handleHeaderClick">
      <div class="node-icon flex-row flex-center">
        <el-image :style="{ width: state.size, height: state.size }" :src="state.data.icon" fit="fill" />
      </div>
      <div class="node-type flex-row">
        {{ state.data.type }}
      </div>
    </div>
    <div class="node-view flex-row no-drag" @mousedown="onContentMouseDown" @contextmenu="onContentContextMenu">
      <!-- 根据节点类型动态显示 -->
      {{ state.data.label }}
    </div>
  </div>
</template>
<script setup>
  import { reactive, watch, nextTick, onMounted, inject } from 'vue'

  const props = defineProps({
    data: Object,
  })
  const state = reactive({
    data: {
      type: '',
      label: '',
      icon: '',
      shape: '',
      node: null,
      disabled: false,
    },
    size: '18px',
  })
  const getNode = inject('getNode', null)

  const handleHeaderClick = () => {
    //const node = getNode();
  }
  const onContentMouseDown = (e) => {
    e.stopPropagation()
  }
  const onContentContextMenu = (e) => {}
  watch(
    () => props,
    (newVal) => {
      if (newVal.data) {
        state.data = newVal.data
      }
    },
    { deep: true }
  )
  onMounted(() => {
    if (props.data) {
      state.data = props.data
    }
    /*
    if(getNode!=null){
      const node = getNode();
      state.data=node.data
    }
    */
  })
</script>
<style lang="scss" scoped>
  .node-main {
    min-width: 140px;
    min-height: 64px;
    width: 100%;
    height: 100%;
    font-size: 12px;
    border: 1px solid #409eff;
    border-radius: 2px;
  }
  .node-title {
    height: 24px;
    width: 100%;
    justify-content: flex-start;
    align-items: center;
    border-bottom: 1px solid #409eff;
  }
  .node-icon {
    width: 24px;
    height: 100%;
  }
  .node-type {
    width: calc(100% - 24px);
    height: 100%;
    justify-content: center;
    align-items: center;
    background-color: #409eff;
    color: #fff;
  }
  .node-desc {
    width: 100%;
    height: 100%;
    padding: 2px;
    justify-content: flex-start;
    align-items: center;
    background: #fff;
  }
  .node-children {
    width: 100%;
    height: 100%;
    padding: 2px;
    justify-content: flex-start;
    align-items: center;
    background: #fff;
    border-top: 1px solid #409eff;
  }
</style>
