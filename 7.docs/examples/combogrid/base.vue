<template>
  <div class="demo-conbogrid">
    <div> v-model: {{ state.value }} </div>
    <div> v-model:inputlabel: {{ state.label }} </div>

    <v-combogrid
      v-model="state.value"
      v-model:inputlabel="state.label"
      :fields="['id', 'name']"
      :data="state.tableData"
      :columns="[
        { prop: 'name', label: '名称' },
        { prop: 'id', label: '值' },
        { prop: 'phone', label: '值' },
      ]"
    />
  </div>
</template>

<script setup>
  import { reactive } from 'vue'
  const state = reactive({
    value: '',
    label: '',
    tableData: new Array(30).fill(30).map((it, index) => {
      return { id: `id${index}`, name: `name${index}`, phone: `1358${index}` }
    }),
  })
</script>

<style lang="scss" scoped>
  .demo-conbogrid {
    :deep(.el-input) {
      width: 350px;
    }

    div {
      padding: 4px 0;
    }
  }
</style>
