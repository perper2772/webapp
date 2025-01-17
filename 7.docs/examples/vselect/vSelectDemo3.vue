<template>
  <div>
    <el-form-item label="字典类型" prop="dictType">
      <v-select
        v-model="state.selected"
        :options="state.options"
        label="dictItemName"
        value="dictItemCode"
        code="dictItemCode"
        placeholder="请输入字典类型"
        :filterable="true"
      />
    </el-form-item>
  </div>
</template>

<script setup>
  import { reactive } from 'vue'

  const state = reactive({
    selected: '',
    options: [
      { dictItemCode: 'FH0005.01', dictItemName: '医生' },
      { dictItemCode: 'FH0005.02', dictItemName: '护士' },
      { dictItemCode: 'FH0005.03', dictItemName: '技师' },
      { dictItemCode: 'FH0005.04', dictItemName: '其他' },
      { dictItemCode: 'FH0005.05', dictItemName: '药师' },
      { dictItemCode: 'FH0005.06', dictItemName: '收费员' },
      { dictItemCode: 'FH0005.07', dictItemName: '行政' },
      { dictItemCode: 'FH0005.08', dictItemName: '会计' },
    ],
  })
</script>
