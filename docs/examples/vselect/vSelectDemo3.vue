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
        :remote="true"
        @search="onSearch"
      />
    </el-form-item>
  </div>
</template>

<script setup>
  import { reactive } from 'vue'

  const state = reactive({
    selected: '',
    options: [],
  })

  function onSearch(query) {
    // 模拟远程请求
    console.log('搜索查询:', query)
    setTimeout(() => {
      state.options = [
        { dictItemCode: 'FH0005.01', dictItemName: '医生' },
        { dictItemCode: 'FH0005.02', dictItemName: '护士' },
        { dictItemCode: 'FH0005.03', dictItemName: '技师' },
        // 根据查询返回的数据
      ]
    }, 500)
  }
</script>
