<!--
 * @Author: fangxia
 * @Description: 站内消息的模板配置
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="state.formData" ref="formDataRef" inline class="formData">
        <el-form-item label="模板编码" prop="innerMessageCode">
          <el-input v-model="state.formData.innerMessageCode" placeholder="请输入模板编码" />
        </el-form-item>
        <el-form-item label="模板名称" prop="innerMessageName">
          <el-input v-model="state.formData.innerMessageName" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板类型" prop="messageType">
          <el-select v-model="state.formData.messageType" filterable clearable placeholder="请选择模板类型" @change="onQuery">
            <el-option v-for="item in messageTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="应用类型" prop="applyType">
          <el-select
            v-model="state.formData.applyType"
            filterable
            clearable
            placeholder="请选择应用类型"
            @change="changeApplyType"
          >
            <el-option v-for="item in applyTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="业务类型" prop="businessType">
          <el-select v-model="state.formData.businessType" filterable clearable placeholder="请选择业务类型" @change="onQuery">
            <el-option v-for="item in businessTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="state.formData.status" filterable clearable placeholder="请选择状态" @change="onQuery">
            <el-option v-for="item in EffectiveState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
          <el-button type="primary" @click="openModal(null)">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.tableData" stripe border highlight-current-row v-loading="state.tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="模板编码" prop="innerMessageCode" show-overflow-tooltip />
        <el-table-column label="模板名称" prop="innerMessageName" show-overflow-tooltip />
        <el-table-column label="模板类型" prop="messageType" show-overflow-tooltip>
          <template v-slot="scope">
            {{ getEnumName(messageTypeOptions, scope.row.messageType) }}
          </template>
        </el-table-column>
        <el-table-column label="应用类型" prop="applyType" show-overflow-tooltip>
          <template v-slot="scope">
            {{ getEnumName(applyTypeOptions, scope.row.applyType) }}
          </template>
        </el-table-column>
        <el-table-column label="业务类型" prop="businessTypeName" show-overflow-tooltip> </el-table-column>
        <el-table-column label="模板标题" prop="messageTitle" show-overflow-tooltip />
        <el-table-column label="模板内容" prop="messageTemplateContent" show-overflow-tooltip />
        <el-table-column label="状态" prop="status">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{
              getEnumName(EffectiveState, scope.row.status)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="跳转地址" prop="linkAddress" width="200" show-overflow-tooltip />
        <el-table-column label="链接类型" prop="linkType" show-overflow-tooltip>
          <template v-slot="scope">
            {{ getEnumName(linkTypeOptions, scope.row.linkType) }}
          </template>
        </el-table-column>
        <el-table-column label="提示显示" prop="tipShow" show-overflow-tooltip>
          <template v-slot="scope">
            <el-tag :type="scope.row.tipShow == 1 ? 'success' : 'info'">{{
              getEnumName(EffectiveState, scope.row.tipShow)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="提示时间" prop="tipTime" show-overflow-tooltip />
        <el-table-column label="操作" width="100">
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
        :layout="layout"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </template>
  </v-main>
  <!-- 新增、修改 -->
  <FormModal
    v-model="state.formModal"
    @getPage="onQuery"
    v-if="state.formModal"
    :rowData="state.rowData"
    :messageTypeOptions="messageTypeOptions"
    :applyTypeOptions="applyTypeOptions"
    :linkTypeOptions="linkTypeOptions"
  />
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted, Ref } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import FormModal from './FormModal.vue'
  import { findInnerMessageTemplatePage, removeInnerMessageTemplate, dictQueryDictionaryList } from '../../api/inManage'
  import { EffectiveState, getEnumName, GlobalDictCode, recursiveAddNewKey } from '../../utils/enum/enumApi.ts'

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
  const messageTypeOptions: Ref<any[]> = ref([])
  const applyTypeOptions: Ref<any[]> = ref([])
  const businessTypeOptions: Ref<any[]> = ref([])
  const linkTypeOptions: Ref<any[]> = ref([])
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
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
          onQuery()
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
  const changeApplyType = (val: any) => {
    onQuery()
    if (!val) {
      businessTypeOptions.value = []
      state.formData.businessType = ''
      return
    }
    dictQueryDictionaryList({ parentCode: val }).then((res: any) => {
      let data = res.data
      for (let item of data) {
        recursiveAddNewKey(item, ['label', 'value'], ['name', 'code'])
      }
      businessTypeOptions.value = data
    })
  }

  // 消息类型
  const getMessageTypeOptions = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.MESSAGE_TEMPLATE_TYPE }).then((res: any) => {
      let data = res.data
      for (let item of data) {
        recursiveAddNewKey(item, ['label', 'value'], ['name', 'code'])
      }
      messageTypeOptions.value = data
    })
  }
  // 应用类型
  const getApplyTypeOptions = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.BUSINESS_TYPE }).then((res: any) => {
      let data = res.data
      for (let item of data) {
        recursiveAddNewKey(item, ['label', 'value'], ['name', 'code'])
      }
      applyTypeOptions.value = data
    })
  }
  // 链接类型
  const getLinkTypeOptions = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.IN_MESSAGE_LINK_TYPE }).then((res: any) => {
      let data = res.data
      for (let item of data) {
        recursiveAddNewKey(item, ['label', 'value'], ['name', 'code'])
      }
      linkTypeOptions.value = data
    })
  }
  onMounted((): void => {
    //初始化请求
    onQuery()
    getMessageTypeOptions()
    getApplyTypeOptions()
    getLinkTypeOptions()
  })
</script>

<style scoped lang="scss"></style>
