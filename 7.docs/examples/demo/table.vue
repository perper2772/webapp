<template>
  <vMain>
    <template #header>
      <el-form ref="formRef" :inline="true" :model="state.queryParams" @submit.prevent>
        <el-form-item label="名称" prop="name">
          <el-input v-model="state.queryParams.name" placeholder="请输入名称"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleFilter">查询</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </el-form-item>
      </el-form>
      <div> </div>
    </template>
    <template v-slot="{ tableHeight }">
      <div class="operate"> </div>
      <el-table :data="state.tableData" border :height="tableHeight" highlight-current-row>
        <el-table-column prop="name" label="职称"></el-table-column>
        <el-table-column prop="code" label="代码"></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="135">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        :page-sizes="pageSizes"
        background
        :layout="layout"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </template>
  </vMain>

  <baseDialog v-if="state.dialogVisible" v-model="state.dialogVisible" :form="state.rowItem" @done="handleFilter" />
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import baseDialog from './tableDialog.vue'

  const formRef = ref()

  // 初始化数据的方法
  const queryParamsData = () => ({
    name: '',
    code: '',
  })

  const state = reactive({
    queryParams: queryParamsData(),
    tableData: [],
    rowItem: {}, // 编辑新增数据
    dialogVisible: false,
  })

  // 分页的参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange } = usePagin(handleFilter)

  // 请求后端的数据的方法
  function handleFilter() {
    const params = {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      ...state.queryParams,
    }
    console.log(params)
  }

  // 查询条件重置
  const reset = () => {
    formRef.value.resetFields()
  }

  // 弹框表格数据
  const dialogData = () => ({
    name: '',
    code: '',
  })

  // 新增
  const onAdd = function () {
    state.rowItem = dialogData()
    state.dialogVisible = true
  }

  // 编辑数据
  const onEdit = function (row) {
    state.dialogVisible = true
    state.rowItem = JSON.parse(JSON.stringify(row))
  }
</script>

<style lang="scss" scoped></style>
