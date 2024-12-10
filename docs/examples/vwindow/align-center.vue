<template>
  <el-button @click="centerDialogVisible = true"> 点击打开弹框 </el-button>

  <v-window v-model="centerDialogVisible" title="警告" width="30%" height="20%" align-center>
    <span>从屏幕中心打开弹框</span>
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
