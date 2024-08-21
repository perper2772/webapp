<template>
  <v-form :fields="fields" :model="state.formIn" inline />
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'

  const fields = [
    {
      subassembly: 'ElInput',
      label: '名称:',
      prop: 'name',
    },
    {
      subassembly: 'ElInput',
      label: '年龄:',
      prop: 'age',
      subOptions: {},
    },
    {
      subassembly: 'ElInput',
      label: '地区:',
      prop: 'locations.nation',
      subOptions: {},
    },
    { custom: true, prop: 'btnSlot' },
  ]

  const state = ref({
    formIn: {
      name: '',
      age: '',
      locations: {
        nation: 'nation',
      },
    },
  })
</script>
