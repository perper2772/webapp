<template>
  <div class="diag-import">
    <el-table
      :data="tableData"
      border
      highlight-current-row
      v-loading="tableLoading"
      class="table"
      scrollbar-always-on
      @selection-change="selectionChange"
    >
      <el-table-column type="selection" width="30" />
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        show-overflow-tooltip
      />
    </el-table>
    <div class="footer">
      <el-button type="primary" @click="submit">确定</el-button>
      <el-button @click="clear">清除</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { selectDiagnoseRecordList } from '../../api/eventAttribute.ts'
  import { ElMessage } from 'element-plus'

  const props = withDefaults(
    defineProps<{
      confirm: (value: string) => void
    }>(),
    {}
  )

  const tableData = ref<any[]>([]), // 表格数据
    selectList = ref<any[]>([]), // 选中项
    tableLoading = ref<boolean>(false) // 表格加载状态

  // 表格列配置
  const columns = [
    { label: '诊断名称', prop: 'diagnoseName' },
    { label: '诊断编码', prop: 'diagnoseIcdCode' },
    { label: '诊断日期', prop: 'diagnoseDate' },
  ]

  //获取表格数据
  function getData() {
    tableLoading.value = true
    selectDiagnoseRecordList({ visitRecordNo: 'H241216141043' })
      .then((res: any) => {
        const data = res.data
        if (data) {
          tableData.value = data
        }
      })
      .finally(() => {
        tableLoading.value = false
      })
  }

  /**
   * 表格选中项变化回调
   * @param val 选中的诊断记录数组
   */
  const selectionChange = (val: []) => {
    selectList.value = val
  }

  //提交选中项
  const submit = () => {
    if (!selectList.value.length) {
      ElMessage({ message: `请勾选要引入的诊断`, type: 'error' })
      return
    }

    const str: string = selectList.value.map((i, idx) => `${idx + 1}.${i.diagnoseName}`).join('\n')
    props.confirm?.(str)
  }

  //清除
  const clear = () => {
    props.confirm?.('')
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .diag-import {
    width: 550px;
    display: flex;
    flex-direction: column;
    height: 450px;
    .table {
      flex: 1;
      height: 0;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 10px;
      padding-right: 10px;
    }
  }
</style>
