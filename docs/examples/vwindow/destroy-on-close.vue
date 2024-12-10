<template>
  <el-button @click="centerDialogVisible = true"> 点击打开弹框 </el-button>

  <v-window v-model="centerDialogVisible" title="提示" width="30%" destroy-on-close center>
    <span> 注意：在弹框首次打开之前，此节点以及下方的节点将不会被渲染 </span>
    <div>
      <strong>额外内容（未被渲染）</strong>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="centerDialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="centerDialogVisible = false"> 确认 </el-button>
      </span>
    </template>
  </v-window>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'

  const centerDialogVisible = ref(false)
</script>
<style scoped>
  .dialog-footer button:first-child {
    margin-right: 10px;
  }
</style>
