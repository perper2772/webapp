<template>
  <v-form ref="vFormRef" :fields="fields" :model="state.formIn" :showMessage="true">
    <template #btnGroup>
      <el-button type="primary" @click="onSubmit">Create</el-button>
      <el-button @click="reset">Reset</el-button>
    </template>
  </v-form>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'
  import customA from './A.vue'

  const vFormRef = ref()

  const fields = [
    {
      label: '自定义引入组件',
      subassembly: customA,
      prop: 'marked',
    },
    {
      subassembly: 'VSelect',
      label: 'Activity zone',
      prop: 'region',
      subOptions: {
        options: [
          { label: 'Zone one', value: 'shanghai' },
          { label: 'Zone two', value: 'beijing' },
        ],
      },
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
      marked: 2,
      region: '',
      locations: {
        nation: 'nation',
      },
    },
  })

  const onSubmit = async () => {
    const valid = await vFormRef.value.validate()
    console.log('valid', valid)
    if (!valid) return
  }

  const reset = () => {
    vFormRef.value.resetFields()
  }
</script>
