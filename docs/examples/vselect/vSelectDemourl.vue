<template>
  <el-form-item label="字典类型" prop="dictType">
    <v-select
      v-model="state.selected"
      url="/json/dept.json"
      label="dictItemName"
      value="dictItemCode"
      code="dictItemCode"
      :clearable="true"
      placeholder="请选择字典类型"
    />
  </el-form-item>
</template>

<script setup>
  import { reactive } from 'vue'

  const state = reactive({
    selected: '',
  })
</script>
