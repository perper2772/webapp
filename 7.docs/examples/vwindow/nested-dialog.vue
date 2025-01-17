<template>
  <el-button @click="outerVisible = true"> 打开外部弹框 </el-button>

  <v-window v-model="outerVisible" title="外部弹框">
    <template #default>
      <v-window v-model="innerVisible" width="30%" title="内部弹框" append-to-body />
    </template>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="outerVisible = false">关闭</el-button>
        <el-button type="primary" @click="innerVisible = true"> 打开内部弹框 </el-button>
      </div>
    </template>
  </v-window>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'

  const outerVisible = ref(false)
  const innerVisible = ref(false)
</script>
<style scoped>
  .dialog-footer button:first-child {
    margin-right: 10px;
  }
</style>
