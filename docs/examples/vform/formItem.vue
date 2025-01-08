<template>
  <v-form>
    <v-form-item label="标题"> 标题名称 </v-form-item>
    <v-form-item label="姓名">
      <el-input v-model="state.formIn.name" />
    </v-form-item>
  </v-form>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'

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
