<template>
  <PopoverContent>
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
    <template #footer>
      <el-button @click="props.confirm?.({ name: '', code: '' })">清除</el-button>
    </template>
  </PopoverContent>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { areaInfoQuery } from '../../../api/eventAttribute.ts'
  import PopoverContent from '../PopoverContent.vue'
  import Editor from '../../../core/Editor'
  const props = withDefaults(
    defineProps<{
      confirm: (data: { name: string; code: string }) => void
      eventAttr: 'province' | 'city' | 'area'
      editor: Editor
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

  // 获取地区数据
  const getData = () => {
    let parentId: number | null = null
    const { gcElement }: any = props.editor.getCursorRecordData()

    if (props.eventAttr === 'province') parentId = 100000

    if (props.eventAttr === 'city') {
      // 查找省份的 code 作为父级 id
      const item = gcElement.find((i: any) => i.eventAttr === 'province')
      if (item?.valueAttr) parentId = item.valueAttr.code
    }
    if (props.eventAttr === 'area') {
      // 查找城市的 code 作为父级 id
      const item = gcElement.find((i: any) => i.eventAttr === 'city')
      if (item?.valueAttr) parentId = item.valueAttr.code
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
    props.confirm?.({ name: row.name, code: row.code })
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .table {
    height: 100%;
  }
</style>
