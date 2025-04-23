<!-- elmNode.vue -->
<template>
  <div class="node-main flex-column">
    <div class="node-title flex-row">
      <div class="node-icon flex-row flex-center">
        <el-image :style="{ width: state.size, height: state.size }" :src="state.node.icon" fit="fill" />
      </div>
      <div class="node-type flex-row">
        {{ state.node.type }}
      </div>
    </div>
    <div class="node-desc flex-row">
      {{ state.node.label }}
    </div>
  </div>
</template>
<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  const props = defineProps({
    data: Object,
  })

  const state = reactive({
    node: props.data,
    size: '18px',
  })
  onMounted(() => {
    //console.log(state.node)
  })
</script>
<style lang="scss" scoped>
  .node-main {
    margin-left: 4px;
    margin-top: 4px;
    width: 140px;
    height: 64px;
    font-size: 12px;
    border: 1px solid #409eff;
    border-radius: 4px;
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
  }
</style>
