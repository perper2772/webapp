<template>
  <div>
    <h3>本地选项示例</h3>
    <v-dictionary
      v-model="selectedValue"
      v-model:inputlabel="displayLabel"
      code="FH0001"
      placeholder="请选择一个选项"
      :filterable="true"
      @change="handleChange"
    />
    <p>当前选中值：{{ selectedValue }}</p>
    <p>当前显示标签：{{ displayLabel }}</p>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  // 选中值和显示标签
  const selectedValue = ref(null)
  const displayLabel = ref('')

  // 选项改变处理
  function handleChange(value) {
    console.log('选项改变:', value)
  }
</script>
