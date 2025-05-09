<!--
 * @Author: fangxia
 * @Description: 站内消息的模板配置
-->
<template>
  <v-main>
    <template #header>
      <v-form :model="state.formData" :fields="fields" ref="formDataRef" inline>
        <template #btnGroup>
          <el-form-item>
            <el-button type="primary" @click="onQuery">查询</el-button>
            <el-button @click="onRest">重置</el-button>
            <el-button type="primary" @click="openModal(null)">新增</el-button>
          </el-form-item>
        </template>
      </v-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="模板编码" prop="innerMessageCode" />
        <el-table-column label="模板名称" prop="innerMessageName" />
        <el-table-column label="模板类型" prop="messageType" />
        <el-table-column label="业务类型" prop="businessType" />
        <el-table-column label="应用类型" prop="applyType" />
        <el-table-column label="模板标题" prop="messageTitle" />
        <el-table-column label="模板内容" prop="messageTemplateContent" />
        <el-table-column label="状态" prop="status" />
        <el-table-column label="跳转地址" prop="linkAddress" />
        <el-table-column label="链接类型" prop="linkType" />
        <el-table-column label="提示显示" prop="tipShow" />
        <el-table-column label="提示时间" prop="tipTime" />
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
  <FormModal v-model="state.formModal" @getPage="onQuery" v-if="state.formModal" :rowData="state.rowData" />
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import FormModal from './FormModal.vue'
  import { findInnerMessageTemplatePage, removeInnerMessageTemplate } from '../../api/inManage'

  const formDataRef = ref<FormInstance>() //查询表单实例
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    rowData: null,
    formData: {
      code: '',
      name: '',
      pinyin: '',
    },
  })
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)

  // 搜索数据初始化
  const fields: any = [
    {
      subassembly: 'elInput',
      label: '编码',
      prop: 'code',
      subOptions: {
        placeholder: '请输入编码',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '名称',
      prop: 'name',
      subOptions: {
        placeholder: '请输入名称',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '拼音码',
      prop: 'pinyin',
      subOptions: {
        placeholder: '请输入拼音码',
        clearable: true,
        style: 'width:180px',
      },
    },
  ]

  function getData(): void {
    state.tableLoading = true
    findInnerMessageTemplatePage({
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
      removeInnerMessageTemplate({
        ids: [row.id],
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

<style scoped lang="scss"></style>
