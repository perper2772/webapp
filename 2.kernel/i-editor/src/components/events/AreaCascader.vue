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
  </div>
</template>

<script setup lang="ts">
  import { ref, PropType } from 'vue'
  import { areaInfoQuery } from '../../api/eventAttribute.ts'

  const props = defineProps({
    confirm: {
      type: Function,
    },
    eventData: {
      type: Object,
    },
    eventAttr: {
      type: String as PropType<'province' | 'city' | 'area'>,
      default: 'province',
    },
  })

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
    if (props.eventAttr == 'city') {
      parentId = props.eventData?.province.code
    } else if (props.eventAttr == 'area') {
      parentId = props.eventData?.city.code
    }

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
    let area: any = JSON.parse(JSON.stringify(props.eventData))
    area[props.eventAttr] = {
      name: row.name,
      code: row.code,
    }
    props.confirm?.(area)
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
  }
</style>
