<template>
  <div class="area-cascader">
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
    <div class="btn-group">
      <el-button type="primary" @click="onConfirm">确定</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, PropType } from 'vue'
  import { areaInfoQuery } from '../../api/eventAttribute.ts'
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
      type: String as PropType<'province' | 'city' | 'area'>,
      default: 'province',
    },
  })

  const tableData = ref<[]>([]) // 表格数据
  const tableLoading = ref<boolean>(false) // 表格加载状态
  const rowData = ref<any>(null) // 当前选中的行数据

  // 表格列配置
  const columns = [
    { label: '编码', prop: 'code' },
    { label: '名称', prop: 'name' },
  ]

  //获取表格数据
  const getData = () => {
    let parentId: number = 100000
    if (props.eventType == 'city') {
      parentId = props.eventData?.province.code
    } else if (props.eventType == 'area') {
      parentId = props.eventData?.city.code
    }

    tableLoading.value = true
    areaInfoQuery({
      parentId: parentId,
    })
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

  //处理表格行选择事件
  const currentChange = (row: any) => {
    rowData.value = row
  }

  //确认选择并回调
  const onConfirm = () => {
    if (!rowData.value) {
      ElMessage({ message: `请选择数据`, type: 'error' })
      return
    }
    let area: any = JSON.parse(JSON.stringify(props.eventData))
    area[props.eventType] = {
      name: rowData.value.name,
      code: rowData.value.code,
    }
    props.callback?.(area)
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .area-cascader {
    display: flex;
    flex-direction: column;
    height: 100%;

    .table {
      flex: 1;
      height: 0;
    }
    .pageFooter {
      margin: 15px 10px 10px 10px;
      display: flex;
      justify-content: flex-end;
      :deep(.el-select) {
        width: 90px;
      }
    }
    .btn-group {
      margin-top: 10px;
      display: flex;
      justify-content: center;
    }
  }
</style>
