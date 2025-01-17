<template>
  <div>
    <h3>远程搜索示例</h3>
    <v-dictionary
      v-model="remoteSelectedValue"
      v-model:inputlabel="remoteDisplayLabel"
      :url="remoteUrl"
      :params="searchParams"
      code="itemCode"
      label="itemName"
      placeholder="请输入搜索关键词"
      :remote="true"
      :filterable="false"
      @update:remoteQuery="handleRemoteQuery"
      @loadComplete="handleLoadComplete"
    />
    <p>远程选中值：{{ remoteSelectedValue }}</p>
    <p>远程显示标签：{{ remoteDisplayLabel }}</p>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  // 远程选中值和显示标签
  const remoteSelectedValue = ref(null)
  const remoteDisplayLabel = ref('')

  // 远程搜索 URL 和参数
  const remoteUrl = 'https://example.com/api/dictionary'
  const searchParams = {
    dictCode: 'remoteCode',
    orgId: '123',
  }

  // 处理远程查询
  function handleRemoteQuery(query) {
    console.log('远程查询关键词:', query)
  }

  // 数据加载完成处理
  function handleLoadComplete() {
    console.log('远程数据加载完成')
  }
</script>
