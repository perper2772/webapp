<!--
 * @Author: fangxia
 * @Description: 站内消息记录
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="state.formData" ref="formDataRef" inline class="formData">
        <el-form-item label="用户编码" prop="innerMessageCode">
          <el-input v-model="state.formData.innerMessageCode" placeholder="请输入用户编码" />
        </el-form-item>
        <el-form-item label="用户类型" prop="messageType">
          <el-select v-model="state.formData.messageType" filterable clearable placeholder="请选择用户类型" @change="onQuery">
            <el-option v-for="item in messageTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="模板编码" prop="innerMessageCode">
          <el-input v-model="state.formData.innerMessageCode" placeholder="请输入模板编码" />
        </el-form-item>
        <el-form-item label="模板类型" prop="messageType">
          <el-select v-model="state.formData.messageType" filterable clearable placeholder="请选择模板类型" @change="onQuery">
            <el-option v-for="item in messageTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="应用类型" prop="applyType">
          <el-select v-model="state.formData.applyType" filterable clearable placeholder="请选择应用类型" @change="onQuery">
            <el-option v-for="item in applyTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- his业务 -->
        <el-form-item label="业务类型" prop="businessType" v-if="state.formData.applyType === 'HIS'">
          <el-select v-model="state.formData.businessType" filterable clearable placeholder="请选择业务类型" @change="onQuery">
            <el-option v-for="item in businessHISTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <!-- 电子病历 -->
        <el-form-item label="业务类型" prop="businessType" v-if="state.formData.applyType === 'EMR'">
          <el-select v-model="state.formData.businessType" filterable clearable placeholder="请选择业务类型" @change="onQuery">
            <el-option v-for="item in businessEMRTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="阅读状态">
          <el-select v-model="state.formData.status" filterable clearable placeholder="请选择状态" @change="onQuery">
            <el-option v-for="item in EffectiveState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="用户类型" prop="sendUserType" />
        <el-table-column label="用户编码" prop="sendUserId" />
        <el-table-column label="发送人姓名" prop="sendUserName" />
        <el-table-column label="发送人科室" prop="sendDeptName" />
        <el-table-column label="模板编码" prop="innerMessageCode" />
        <el-table-column label="模板参数" prop="messageTemplateParam" />
        <el-table-column label="模板类型" prop="messageType">
          <template v-slot="scope">
            {{ getEnumName(messageTypeOptions, scope.row.messageType) }}
          </template>
        </el-table-column>
        <el-table-column label="应用类型" prop="applyType">
          <template v-slot="scope">
            {{ getEnumName(applyTypeOptions, scope.row.applyType) }}
          </template>
        </el-table-column>
        <el-table-column label="业务类型" prop="businessType">
          <template v-slot="scope">
            <span v-if="scope.row.applyType === 'HIS'"> {{ getEnumName(businessHISTypeOptions, scope.row.businessType) }}</span>
            <span v-if="scope.row.applyType === 'EMR'"> {{ getEnumName(businessEMRTypeOptions, scope.row.businessType) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="消息标题" prop="messageTitle" />
        <el-table-column label="消息内容" prop="messageContent" />
        <el-table-column label="跳转地址" prop="linkAddress" />
        <el-table-column label="跳转参数" prop="linkAddressParam" />
        <el-table-column label="阅读状态" prop="readStatus">
          <template v-slot="scope">
            {{ getEnumName(applyTypeOptions, scope.row.readStatus) }}
          </template>
        </el-table-column>
        <el-table-column label="阅读完成时间" prop="readTime" />
        <el-table-column label="操作" width="60">
          <template #default="{ row }">
            <el-button type="primary" text @click="openModal(row)">详情</el-button>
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
  import { findInnerMessageRecordPage, removeInnerMessageTemplate } from '../../api/inManage'
  import {
    messageTypeOptions,
    businessHISTypeOptions,
    businessEMRTypeOptions,
    applyTypeOptions,
    EffectiveState,
    linkTypeOptions,
    getEnumName,
  } from '../../utils/enum/enumApi.ts'

  const formDataRef = ref<FormInstance>() //查询表单实例
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    rowData: null,
    formData: {
      innerMessageCode: '',
      innerMessageName: '',
      messageType: '',
      businessType: '',
      status: null,
    },
  })
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  function getData(): void {
    state.tableLoading = true
    findInnerMessageRecordPage({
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
  const openModal = (row: any): void => {
    state.rowData = row
    state.formModal = true
  }

  //删除
  const onDelete = (row: any): void => {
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

  const onQuery = (): void => {
    pageNum.value = 1
    getData()
  }
  const onRest = (): void => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
  })
</script>

<style scoped lang="scss"></style>
