<template>
  <v-table :columns="columns" :data="state.Data" :isGroup="true" groupProp="name" groupMark="code" />
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'

  const columns = [
    { type: 'index', label: '序号', width: '50', align: 'center' },
    { label: 'name', prop: 'name' },
    { label: 'date', prop: 'date' },
    { label: 'address', prop: 'address' },
  ]

  const state = ref({
    Data: [
      { date: '2016-05-01', code: 1, name: 'Tom', address: 'No. 189, Grove St, Los Angeles' },
      { date: '2016-05-02', code: 2, name: 'Rollen', address: 'No. 189, Grove St, Los Angeles' },
      { date: '2016-05-03', code: 3, name: 'Joke', address: 'No. 189, Grove St, Los Angeles' },
      { date: '2016-05-04', code: 3, name: 'TIM', address: 'No. 189, Grove St, Los Angeles' },
      { date: '2016-05-04', code: 4, name: 'TIM', address: 'No. 189, Grove St, Los Angeles' },
    ],
  })
</script>
