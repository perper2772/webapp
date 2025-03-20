<template>
  <div class="common-dict">
    <el-form :model="formData" inline class="form-data" ref="formDataRef" @submit.prevent>
      <el-form-item label="关键字" prop="keyWord">
        <el-input v-model="formData.keyWord" @keyup.enter="getData" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getData">查询</el-button>
        <el-button type="primary" @click="onConfirm">确定</el-button>
      </el-form-item>
    </el-form>
    <el-table
      :data="tableData"
      border
      highlight-current-row
      v-loading="tableLoading"
      class="table"
      @current-change="currentChange"
    >
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        show-overflow-tooltip
      />
    </el-table>
    <div class="page-footer">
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
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import { getComKeyValue } from '../../api/eventAttribute.ts'
  import { ElMessage } from 'element-plus'

  // 组件 Props 声明
  const props = defineProps({
    callback: {
      type: Function,
    },
    eventData: {
      type: Object,
    },
    eventType: {
      type: String,
    },
  })

  const tableData = ref<[]>([]) // 表格数据
  const tableLoading = ref<boolean>(false) // 表格加载状态
  const rowData = ref<any>(null) // 当前选中的行数据

  // 分页 hook 初始化
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)

  // 搜索表单数据
  const formData = reactive({
    keyWord: '',
  })

  // 表格列配置
  const columns: Array<{ label: string; prop: string }> = [
    { label: '编码', prop: 'key' },
    { label: '名称', prop: 'value' },
  ]

  // 事件类型与字典类型映射表
  const dictType: Record<string, string> = {
    personnel: 'employment',
    dept: 'department',
    diagnosis: 'diagnosis',
    operation: 'surgery',
  }

  //获取表格数据
  function getData(): void {
    tableLoading.value = true
    getComKeyValue({
      ...formData,
      type: dictType[props.eventType ?? ''], // 根据 eventType 获取字典类型
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
      .then((res: any) => {
        const data = res.data
        if (data) {
          tableData.value = data.records
          total.value = data.total
        }
      })
      .finally(() => {
        tableLoading.value = false
      })
  }

  //处理表格行选择事件
  function currentChange(row: any): void {
    rowData.value = row
  }

  //确认选择并回调
  function onConfirm(): void {
    if (!rowData.value) {
      ElMessage({ message: `请选择数据`, type: 'error' })
      return
    }
    props.callback?.(rowData.value)
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .common-dict {
    display: flex;
    flex-direction: column;
    height: 100%;
    .form-data {
      .el-form-item {
        width: initial;
      }
    }
    .table {
      flex: 1;
      height: 0;
    }
    .page-footer {
      margin: 15px 10px 10px 10px;
      display: flex;
      justify-content: flex-end;
      :deep(.el-select) {
        width: 90px;
      }
    }
  }
</style>
