<template>
  <el-button @click="dialogVisible = true"> 点击打开弹框 </el-button>
  <v-window v-model="dialogVisible" title="标题" width="30%">
    <span>这是一段信息</span>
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
  import { ElOverlay, ElMessageBox } from 'element-plus'

  const dialogVisible = ref(false)

  const handleClose = (done: () => void) => {
    ElMessageBox.confirm('Are you sure to close this dialog?')
      .then(() => {
        done()
      })
      .catch(() => {
        // catch error
      })
  }
</script>
<style scoped>
  .dialog-footer button:first-child {
    margin-right: 10px;
  }
</style>
