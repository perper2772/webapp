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
      :requestConfig="{
        baseURL: 'https://mock.mengxuegu.com/mock/619f0b9d7f5a6d6b8e8b9d6b',
        headers: {
          Authorithion: 'Bearer 1234567890',
        },
      }"
    />
  </el-form-item>
</template>

<script setup>
  import { reactive } from 'vue'

  const state = reactive({
    selected: '',
  })
</script>
