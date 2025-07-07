<template>
  <PopoverContent>
    <div class="common-dict">
      <el-form :model="formData" inline class="form-data" ref="formDataRef" @submit.prevent>
        <el-form-item label="关键字" prop="keyWord">
          <el-input v-model="formData.keyWord" @keyup.enter="getData" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
          <el-button @click="props.confirm?.({ name: '', code: '' })">清除</el-button>
        </el-form-item>
      </el-form>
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
      <div class="page-footer">
        <el-pagination
          v-model:current-page="pageNum"
          v-model:page-size="pageSize"
          :page-sizes="pageSizes"
          background
          layout="total, prev, pager, next, jumper"
          :total="total"
          :pager-count="5"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </PopoverContent>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import { getComKeyValue } from '../../../api/eventAttribute.ts'
  import PopoverContent from '../PopoverContent.vue'
  const props = withDefaults(
    defineProps<{
      confirm: (data: { name: string; code: string }) => void
      eventAttr: 'personnel' | 'dept' | 'diagnosis' | 'operation'
    }>(),
    {
      eventAttr: 'personnel',
    }
  )

  const tableData = ref<[]>([]) // 表格数据
  const tableLoading = ref<boolean>(false) // 表格加载状态

  // 分页 hook 初始化
  const { pageNum, pageSize, total, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)

  // 搜索表单数据
  const formData = reactive({
    keyWord: '',
  })

  // 表格列配置
  const columns = [
    { label: '编码', prop: 'key' },
    { label: '名称', prop: 'value' },
  ]

  // 事件类型与字典类型映射表
  const dictType: Record<string, { type: string; nameKey: string; codeKey: string }> = {
    personnel: { type: 'employment', nameKey: 'value', codeKey: 'key' },
    dept: { type: 'department', nameKey: 'value', codeKey: 'key' },
    diagnosis: { type: 'diagnosis', nameKey: 'value', codeKey: 'key' },
    operation: { type: 'surgery', nameKey: 'value', codeKey: 'key' },
  }

  //获取表格数据
  function getData() {
    tableLoading.value = true
    getComKeyValue({
      ...formData,
      type: dictType[props.eventAttr].type, // 根据 eventAttr 获取字典类型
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

  //处理表格双击事件并回调
  const rowDblclick = (row: any) => {
    props.confirm?.({ name: row[dictType[props.eventAttr].nameKey], code: row[dictType[props.eventAttr].codeKey] })
  }

  // 初始化加载数据
  getData()
</script>

<style scoped lang="scss">
  .common-dict {
    height: 100%;
    display: flex;
    flex-direction: column;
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
