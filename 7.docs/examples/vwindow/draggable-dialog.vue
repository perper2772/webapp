<template>
  <el-button @click="dialogVisible = true"> 点击打开弹框 </el-button>

  <v-window v-model="dialogVisible" title="提示" width="30%" draggable>
    <span>这是一个可拖动的弹框</span>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="dialogVisible = false"> 确认 </el-button>
      </span>
    </template>
  </v-window>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'

  const dialogVisible = ref(false)
</script>
