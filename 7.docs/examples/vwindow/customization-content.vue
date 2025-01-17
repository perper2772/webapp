<template>
  <el-button @click="dialogTableVisible = true"> 打开嵌套表格的弹框 </el-button>

  <!-- Form -->
  <el-button @click="dialogFormVisible = true"> 打开嵌套表单的弹框 </el-button>

  <v-window v-model="dialogTableVisible" title="收货地址">
    <el-table :data="gridData">
      <el-table-column property="date" label="日期" width="150" />
      <el-table-column property="name" label="姓名" width="200" />
      <el-table-column property="address" label="地址" />
    </el-table>
  </v-window>

  <v-window v-model="dialogFormVisible" title="收货地址">
    <el-form :model="form">
      <el-form-item label="活动名称" :label-width="formLabelWidth">
        <el-input v-model="form.name" autocomplete="off" />
      </el-form-item>
      <el-form-item label="活动区域" :label-width="formLabelWidth">
        <el-select v-model="form.region" placeholder="请选择活动区域">
          <el-option label="区域一" value="shanghai" />
          <el-option label="区域二" value="beijing" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogFormVisible = false">关闭</el-button>
        <el-button type="primary" @click="dialogFormVisible = false"> 确认 </el-button>
      </span>
    </template>
  </v-window>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue'

  const dialogTableVisible = ref(false)
  const dialogFormVisible = ref(false)
  const formLabelWidth = '140px'

  const form = reactive({
    name: '',
    region: '',
    date1: '',
    date2: '',
    delivery: false,
    type: [],
    resource: '',
    desc: '',
  })

  const gridData = [
    {
      date: '2016-05-02',
      name: '胡图图',
      address: '翻斗大街翻斗花园二号楼1001室',
    },
    {
      date: '2016-05-04',
      name: '胡图图',
      address: '翻斗大街翻斗花园二号楼1001室',
    },
    {
      date: '2016-05-01',
      name: '胡图图',
      address: '翻斗大街翻斗花园二号楼1001室',
    },
    {
      date: '2016-05-03',
      name: '胡图图',
      address: '翻斗大街翻斗花园二号楼1001室',
    },
  ]
</script>
<style scoped>
  .el-button--text {
    margin-right: 15px;
  }
  .el-select {
    width: 300px;
  }
  .el-input {
    width: 300px;
  }
  .dialog-footer button:first-child {
    margin-right: 10px;
  }
  .el-button + .el-button {
    margin-left: 12px;
  }
</style>
