<template>
  <el-button @click="dialogVisible = true"> 点击打开弹框 </el-button>

  <div>
    <p>关闭弹框后，输入框将获得焦点</p>
    <el-input ref="inputRef" placeholder="Please input" />
  </div>

  <v-window v-model="dialogVisible" destroy-on-close title="提示" width="30%" @close-auto-focus="handleCloseAutoFocus">
    <span>这是一段信息</span>
    <el-divider />
    <el-input placeholder="Initially focused" />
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
  import { ElInput } from 'element-plus'

  const dialogVisible = ref(false)
  const inputRef = ref<InstanceType<typeof ElInput>>()

  const handleCloseAutoFocus = () => {
    inputRef.value?.focus()
  }
</script>
<style scoped>
  .dialog-footer button:first-child {
    margin-right: 10px;
  }
</style>
