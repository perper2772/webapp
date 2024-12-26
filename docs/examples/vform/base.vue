<template>
  <v-form :fields="fields" :model="state.formIn" />
</template>

<script lang="ts" setup>
  import { ref } from 'vue'

  const fields = [
    {
      subassembly: 'ElInput',
      label: '名称',
      prop: 'name',
    },
    {
      subassembly: 'ElInput',
      label: '年龄',
      prop: 'age',
      subOptions: {},
    },
    {
      subassembly: 'ElInput',
      label: '地点',
      prop: 'birthday',
      subOptions: {},
    },

    {
      subassembly: 'VSelect',
      label: '地区',
      prop: 'nation',
      subOptions: {
        options: [
          { label: 'Zone one', value: 'shanghai' },
          { label: 'Zone two', value: 'beijing' },
        ],
      },
    },
  ]

  const state = ref({
    formIn: {
      name: '',
      age: '',
      birthday: '',
      nation: '',
    },
  })
</script>

<style lang="scss" scoped>
  .el-form {
    width: 60%;
  }
</style>
