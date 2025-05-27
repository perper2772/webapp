<template>
  <div class="area-cascader">
    <el-table
      :data="tableData"
      border
      highlight-current-row
      v-loading="tableLoading"
      class="table"
      @row-dblclick="rowDblclick"
      scrollbar-always-on
    >
      <el-table-column
        v-for="column in columns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        show-overflow-tooltip
      />
    </el-table>
    <div class="footer">
      <el-button @click="props.confirm?.({ name: '', code: '' })">清除</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { areaInfoQuery } from '../../api/eventAttribute.ts'

  const props = withDefaults(
    defineProps<{
      confirm: (data: { name: string; code: string }) => void
      eventAttr: 'province' | 'city' | 'area'
    }>(),
    {
      eventAttr: 'province',
    }
  )

  const tableData = ref<[]>([]) // 表格数据
  const tableLoading = ref<boolean>(false) // 表格加载状态

  // 表格列配置
  const columns = [
    { label: '编码', prop: 'code' },
    { label: '名称', prop: 'name' },
  ]

  //获取表格数据
  const getData = () => {
    let parentId: number = 100000

    tableLoading.value = true
    areaInfoQuery({ parentId: parentId })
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

  //处理表格双击事件并回调
  const rowDblclick = (row: any) => {
    props.confirm?.({ name: row.name, code: row.code })
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .area-cascader {
    width: 550px;
    height: 450px;
    display: flex;
    flex-direction: column;
    .table {
      flex: 1;
      height: 0;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 10px;
    }
  }
</style>
