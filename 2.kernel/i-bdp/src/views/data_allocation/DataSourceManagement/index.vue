<!--
 * @Description: 数据源管理
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item prop="sourceName">
          <el-input
            class="w-200 mr-4"
            placeholder="请输入数据源名称"
            suffix-icon="Search"
            clearable
            v-model="formData.sourceName"
            @keyup.enter="onQuery()"
            @input="onQuery()"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery()">查询</el-button>
          <el-button @click="resetQuery()">重置</el-button>
          <el-button type="primary" @click="openModal(null)">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="tableData" stripe border highlight-current-row v-loading="tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column prop="sourceName" label="数据源名称" show-overflow-tooltip></el-table-column>
        <el-table-column prop="isSync" label="同步状态" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.isSync == 0"><el-tag type="warning">未同步</el-tag></span>
            <span v-else-if="row.isSync == 2"><el-tag type="success">已同步</el-tag></span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.status == 1"
              ><el-tag type="success">{{ getEnumName(DataSourceStatus, row.status) }}</el-tag></span
            >
            <span v-else
              ><el-tag type="warning">{{ getEnumName(DataSourceStatus, row.status) }}</el-tag></span
            >
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleDetail(row)">详情</el-button>
            <el-button type="primary" link @click="openModal(row)">编辑</el-button>
            <el-button type="danger" link @click="onDelete(row)">删除</el-button>
            <el-button type="warning" link @click="handleCacheRefresh(row)">刷新缓存</el-button>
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
        :layout="layout"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </template>
  </v-main>
  <!-- 新增、修改 -->
  <FormModal v-model="formModal" @getPage="onQuery" v-if="formModal" :rowData="rowData" :title="title" />
</template>
<script setup lang="ts">
  import { reactive, ref, onMounted } from 'vue'
  import type { FormInstance } from 'element-plus'
  import { usePagin } from '@e-hit/shared--hooks'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import FormModal from './FormModal.vue'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { DataSourceStatus, getEnumName } from './enumApi'
  const title: any = ref<string>('新增')
  const rowData = ref<any>(null)
  const formModal = ref<boolean>(false)
  const formDataRef = ref<FormInstance>() //查询表单实例
  const formData: any = reactive({
    sourceName: '',
  })
  const tableData: any = ref([])
  const tableLoading: any = ref(false)
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  //新增、修改弹窗
  const openModal = (row: any): void => {
    rowData.value = row
    title.value = row ? '数据源编辑' : '数据源新增'
    formModal.value = true
  }
  // 详情
  const handleDetail = (row: any): void => {
    title.value = '数据源详情'
    rowData.value = row
    formModal.value = true
  }
  function getData(): void {
    const url: any = APP_GLOBAL.CONFIG.BASE_URL + '/swiftdp/metadata/metadata_source/queryMetadataSourcePage'
    tableLoading.value = true
    http
      .requestJSON('post', url, {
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
    const url: any = APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/deleteMetadataSourceById?id=${row.id}`
    ElMessageBox.confirm(`选中数据将被永久删除, 是否继续？`, '提示', {
      type: 'warning',
    }).then((): void => {
      http.requestJSON('post', url, {}).then((res: any): void => {
        let data = res.data
        if (data) {
          ElMessage({ message: `删除成功`, type: 'success' })
          onQuery()
        }
      })
    })
  }
  //查询
  const onQuery = (): void => {
    pageNum.value = 1
    getData()
  }
  // 重置
  const resetQuery = (): void => {
    formDataRef.value!.resetFields()
    onQuery()
  }
  // 刷新缓存
  const handleCacheRefresh = (row: any) => {
    tableLoading.value = true
    const url: any = APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/flushMetaTable?id=${row.id}`
    http
      .requestJSON('post', url, {})
      .then((response: any) => {
        if (response.data) {
          ElMessage({ message: `刷新缓存成功`, type: 'success' })
        }
      })
      .finally(() => {
        tableLoading.value = false
      })
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
  })
</script>
<style lang="scss" scoped></style>
