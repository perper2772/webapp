<template>
  <v-title class="mb-8" text="字典大类" size="12" icon="el#Tickets" />
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item class="formData-item-se" label="应用类型" prop="dictType">
          <el-select v-model="formData.dictType" filterable clearable placeholder="请选择应用类型" @change="onQuery">
            <el-option v-for="item in ApplicationType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item prop="key" class="formData-item">
          <el-input
            class="w-200 mr-4"
            placeholder="请输入关键字"
            suffix-icon="Search"
            clearable
            v-model="formData.key"
            @keyup.enter="onQuery()"
            @input="onQuery()"
          />
        </el-form-item>
        <el-form-item class="formData-item-bu">
          <el-button type="primary" @click="onQuery()">查询</el-button>
          <el-button type="primary" @click="openModal(null)">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table
        ref="tableRef"
        :data="tableData"
        stripe
        border
        highlight-current-row
        v-loading="tableLoading"
        @row-click="rowClick"
      >
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="字典编码" prop="code" show-overflow-tooltip />
        <el-table-column label="字典名称" prop="name" show-overflow-tooltip width="100" />
        <el-table-column label="状态" prop="status" width="60">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{ scope.row.status == 1 ? '已生效' : '未生效' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="85">
          <template #default="{ row }">
            <el-button type="primary" link @click="openModal(row)">编辑</el-button>
            <el-button type="danger" link @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        class="pageFooter"
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        :page-sizes="pageSizes"
        background
        layout="total, sizes, prev, pager, next"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </template>
  </v-main>
  <!-- 字典大类 新增、修改 -->
  <CategoryFormModal v-model="formModal" @getPage="onQuery" v-if="formModal" :rowData="rowData" :dictType="formData.dictType" />
</template>
<script setup lang="ts">
  import { reactive, ref, watch, onMounted } from 'vue'
  import type { TableInstance, FormInstance } from 'element-plus'
  import { usePagin } from '@e-hit/shared--hooks'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import CategoryFormModal from './CategoryFormModal.vue'
  import { dictCategoryPage, dictCategoryDelete } from '../../api/dictManage'
  import Bus from '../../utils/eventBus.ts'
  import { ApplicationType } from '../../utils/enumApi'
  const rowData = ref<any>(null)
  const formModal = ref<boolean>(false)
  const formDataRef = ref<FormInstance>() //查询表单实例
  const defaultCurrentRow = ref<any>(null)
  const formData: any = reactive({
    key: '',
    type: 0,
    dictType: '',
  })
  const tableData: any = ref([])
  const tableLoading: any = ref(false)
  const tableRef = ref<TableInstance>() //表格实例
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  //新增、修改弹窗
  const openModal = (row: any): void => {
    rowData.value = row
    formModal.value = true
  }

  function getData(): void {
    tableLoading.value = true
    dictCategoryPage({
      ...formData,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
      .then((res: any): void => {
        let data = res.data
        if (data) {
          tableData.value = data.records
          total.value = data.total
        }
      })
      .finally((): void => {
        tableLoading.value = false
      })
  }
  //删除
  const onDelete = (row: any): void => {
    ElMessageBox.confirm(`确定删除？`, '提示', {
      type: 'warning',
    }).then((): void => {
      dictCategoryDelete({
        id: row.id,
      }).then((res: any): void => {
        let data = res.data
        if (data) {
          ElMessage({ message: `删除成功`, type: 'success' })
          onQuery()
        }
      })
    })
  }
  //查询
  const onQuery = () => {
    pageNum.value = 1
    getData()
  }
  // 点击某一行
  const rowClick = (row: any) => {
    Bus.emit('getPage', row) // 触发兄弟组件的方法
  }

  // 监听 tableData 的变化
  watch(
    () => tableData.value,
    (newVal, oldVal) => {
      console.log('tableData changed:', newVal, oldVal)
      defaultCurrentRow.value = null
      Bus.emit('getPage', {}) // 触发兄弟组件的方法
      if (newVal?.length) {
        defaultCurrentRow.value = newVal[0].id
        tableRef.value!.setCurrentRow(newVal[0])
        Bus.emit('getPage', newVal[0]) // 触发兄弟组件的方法
      }
    },
    { deep: true }
  )
  onMounted((): void => {
    //初始化请求
    onQuery()
  })
</script>
<style lang="scss" scoped>
  .main-content {
    padding: 0;
    height: calc(100% - 27px);
  }
  .v-title {
    margin-bottom: 6px;
  }
  .formData-item-se {
    width: 180px;
    min-width: 180px !important;
  }
  .formData-item {
    width: 140px;
    min-width: 140px !important;
  }
  .formData-item-bu {
    width: 120px;
    min-width: 120px !important;
  }
  .el-form--inline .el-form-item {
    margin-right: 10px;
  }
</style>
