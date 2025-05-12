<template>
  <v-main>
    <template #header>
      <v-form :model="state.formData" :fields="fields" ref="formDataRef" inline>
        <template #btnGroup>
          <el-form-item style="min-width: 50px">
            <el-button icon="search" type="primary" @click="onQuery">查询</el-button>
          </el-form-item>
          <el-form-item style="min-width: 50px">
            <el-button icon="refresh" @click="onRest">重置</el-button>
          </el-form-item>
          <el-form-item style="min-width: 50px">
            <el-button icon="plus" type="primary" @click="openModal(null)">新增</el-button>
          </el-form-item>
        </template>
      </v-form>
    </template>
    <template #default>
      <el-table
        :data="state.tableData"
        border
        highlight-current-row
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
        v-loading="state.tableLoading"
      >
        <el-table-column label="序号" type="index" width="50" />
        <el-table-column label="渠道名称" prop="name" show-overflow-tooltip />
        <el-table-column label="渠道编码" prop="code" show-overflow-tooltip />
        <el-table-column label="厂商编码" prop="vendorCode">
          <template #default="scope">
            <el-tag v-if="scope.row.vendorCode == 1" type="primary">阿里</el-tag>
            <el-tag v-else-if="scope.row.vendorCode == 2" type="success">腾讯</el-tag>
            <el-tag v-else-if="scope.row.vendorCode == 3" type="info">容联云</el-tag>
            <el-tag v-else-if="scope.row.vendorCode == 4" type="primary">七牛</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="启用状态" prop="status">
          <template #default="scope">
            <el-tag v-if="scope.row.status == true" type="primary">开启</el-tag>
            <el-tag v-else type="info">关闭</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark" show-overflow-tooltip />
        <el-table-column label="访问密钥 AccessKey" prop="accessKey" show-overflow-tooltip />
        <el-table-column label="访问密钥 SecretKey" prop="secretKey" show-overflow-tooltip />
        <el-table-column label="短信回调URL" prop="callbackUrl" show-overflow-tooltip />
        <el-table-column label="短信签名" prop="smsSign" show-overflow-tooltip />
        <el-table-column label="操作" width="125">
          <template #default="{ row }">
            <el-button type="primary" text @click="openModal(row)">编辑</el-button>
            <el-button type="danger" text @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        class="pageFooter"
        small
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
  <merchantForm v-model="state.formModal" @getPage="onQuery" v-if="state.formModal" :rowData="state.rowData" />
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import merchantForm from './components/merchantForm.vue'
  import { findMessageChannelPage, removeMessageChannelById } from '../../api/textMessage'

  const formDataRef = ref<FormInstance>() //查询表单实例
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    rowData: null,
    formData: {
      status: null,
      name: '',
      startTime: '',
      endTime: '',
    },
  })

  const shortcuts = [
    {
      text: '上周',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
        return [start, end]
      },
    },
    {
      text: '上月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
        return [start, end]
      },
    },
    {
      text: '前3月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
        return [start, end]
      },
    },
  ]
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)

  // 搜索数据初始化
  const fields: any = [
    {
      subassembly: 'elInput',
      label: '短信渠道名',
      prop: 'name',
      subOptions: {
        placeholder: '请输入短信渠道名',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '短信渠道编码',
      prop: 'code',
      subOptions: {
        placeholder: '请输入短信渠道编码',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'VSelect',
      label: '厂商编码',
      prop: 'vendorCode',
      subOptions: {
        placeholder: '请选择厂商编码',
        clearable: true,
        style: 'width:180px',
        options: [
          { label: '阿里', value: 1 },
          { label: '腾讯', value: 2 },
          { label: '容联云', value: 3 },
          { label: '七牛', value: 4 },
        ],
      },
    },
    {
      subassembly: 'VSelect',
      label: '开启状态',
      prop: 'status',
      subOptions: {
        placeholder: '请选择开启状态',
        clearable: true,
        style: 'width:180px',
        options: [
          { label: '开启', value: true },
          { label: '关闭', value: false },
        ],
      },
    },
    {
      subassembly: 'elInput',
      label: '访问密钥 AccessKey',
      prop: 'accessKey',
      subOptions: {
        placeholder: '请输入访问密钥 AccessKey',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '访问密钥 SecretKey',
      prop: 'secretKey',
      subOptions: {
        placeholder: '请输入访问密钥 SecretKey',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '短信回调URL',
      prop: 'callbackUrl',
      subOptions: {
        placeholder: '请输入短信回调URL',
        clearable: true,
        style: 'width:180px',
      },
    },
    // {
    //   subassembly: 'elDatePicker',
    //   label: '创建时间',
    //   prop: 'time',
    //   subOptions: {
    //     style: 'width:306px',
    //     type: 'datetimerange',
    //     format: 'YYYY-MM-DD HH:mm:ss',
    //     'value-format': 'YYYY-MM-DD HH:mm:ss',
    //     shortcuts: shortcuts,
    //     'range-separator': '至',
    //     'start-placeholder': '开始时间',
    //     'end-placeholder': '截止时间',
    //     event: {
    //       change: (val: Array<string>) => {
    //         console.log(val, 'datatatat')
    //         // dataSet.historyFormInfo.sendTimeStart = val[0] || ''
    //         // dataSet.historyFormInfo.sendTimeEnd = val[1] || ''
    //         // console.log(dataSet.historyFormInfo, 'datatatat')
    //       },
    //     },
    //   },
    // },
  ]

  function getData(): void {
    state.tableLoading = true
    findMessageChannelPage({
      ...state.formData,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
      .then((res: any): void => {
        let data = res.data
        if (data) {
          state.tableData = data.records
          total.value = data.total
        }
      })
      .finally((): void => {
        state.tableLoading = false
      })
  }

  //新增、修改弹窗
  let openModal = (row: any): void => {
    state.rowData = row
    state.formModal = true
  }

  //删除
  let onDelete = (row: any): void => {
    ElMessageBox.confirm(`确定删除？`, '提示', {
      type: 'warning',
    }).then((): void => {
      removeMessageChannelById({
        id: row.id,
      }).then((res: any): void => {
        let data = res.data
        if (data) {
          ElMessage({ message: `删除成功`, type: 'success' })
          onRest()
        }
      })
    })
  }

  let onQuery = (): void => {
    pageNum.value = 1
    getData()
  }

  let onRest = (): void => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
  })
</script>

<style scoped lang="scss">
  :deep(.el-form-item) {
    margin-right: 15px;
  }
</style>
