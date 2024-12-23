<template>
  <div>
    <h3>自动选中第一项示例</h3>
    <v-dictionary
      v-model="autoSelectedValue"
      v-model:inputlabel="autoDisplayLabel"
      :options="autoOptions"
      code="dictItemCode"
      label="dictItemName"
      placeholder="自动选择第一项"
      :autoSelect="true"
    />
    <p>自动选中值：{{ autoSelectedValue }}</p>
    <p>自动显示标签：{{ autoDisplayLabel }}</p>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  // 自动选中值和显示标签
  const autoSelectedValue = ref(null)
  const autoDisplayLabel = ref('')

  // 自动选项
  const autoOptions = [
    { dictItemCode: 'FH0005.01', dictItemName: '医生' },
    { dictItemCode: 'FH0005.02', dictItemName: '护士' },
    { dictItemCode: 'FH0005.03', dictItemName: '技师' },
    { dictItemCode: 'FH0005.04', dictItemName: '其他' },
    { dictItemCode: 'FH0005.05', dictItemName: '药师' },
    { dictItemCode: 'FH0005.06', dictItemName: '收费员' },
    { dictItemCode: 'FH0005.07', dictItemName: '行政' },
    { dictItemCode: 'FH0005.08', dictItemName: '会计' },
  ]
</script>
