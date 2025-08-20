<!--
 * @Author: fangxia
 * @Description: 左侧业务消息列表
-->
<template>
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item label="消息类型" prop="messageType">
          <el-select v-model="formData.messageType" filterable clearable placeholder="请选择模板类型" @change="onQuery">
            <el-option v-for="item in messageTypeOptions" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item label="发送开始日期" prop="startTime">
          <el-date-picker
            v-model="formData.startTime"
            type="datetime"
            placeholder="发送开始日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable="false"
            @change="onQuery"
          />
        </el-form-item>
        <el-form-item label="发送结束日期" prop="endTime">
          <el-date-picker
            v-model="formData.endTime"
            type="datetime"
            placeholder="发送结束日期"
            value-format="YYYY-MM-DD HH:mm:ss"
            clearable="false"
            @change="onQuery"
          />
        </el-form-item>
        <el-form-item label="状态" prop="readStatus">
          <el-select v-model="formData.readStatus" filterable clearable placeholder="请选择状态" @change="onQuery">
            <el-option v-for="item in ReadState" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="onRest">重置</el-button>
          <el-button type="primary" :disabled="multipleSelection.length ? false : true" @click="oneClick">一键阅读</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table
        ref="tableRef"
        :data="state.tableData"
        stripe
        border
        highlight-current-row
        v-loading="state.tableLoading"
        @row-click="rowClick"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="25" />
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="状态" prop="readStatus" width="60">
          <template v-slot="scope">
            <el-tag :type="scope.row.readStatus == 1 ? 'success' : 'info'">{{
              getEnumName(ReadState, scope.row.readStatus)
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="消息标题" prop="messageTitle" show-overflow-tooltip />
        <el-table-column label="消息类型" prop="messageType" width="65">
          <template v-slot="scope">
            {{ getValueByCode(messageTypeOptions, scope.row.messageType, 'name') }}
          </template>
        </el-table-column>
        <el-table-column label="内容" prop="messageContent" show-overflow-tooltip />
        <el-table-column label="发送时间" prop="createTime" width="125" />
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
</template>

<script setup lang="ts">
  import { reactive, ref, Ref, onMounted, toRaw, onActivated, onDeactivated, onUnmounted, watch } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance, TableInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import { func } from '@e-hit/shared--utils'
  import { findInnerMessageRecordPage, updateBatchReadStatus, dictQueryDictionaryList } from '../../../api/inManage'
  import { ReadState, getEnumName, GlobalDictCode, getValueByCode } from '../../../utils/enum/enumApi.ts'
  import { useWebSocketStore } from '../../../stores/webSocketStore'
  import Bus from '../../../utils/eventBus.ts'
  const emits = defineEmits(['select'])
  const tableRef = ref<TableInstance>() //表格实例
  const formDataRef = ref<FormInstance>() //查询表单实例
  const defaultCurrentRow = ref<any>(null)
  const formData: any = reactive({
    readStatus: 0,
    receiveUserId: func.GET_LOGON()['EMP.ID'],
    startTime: '',
    endTime: '',
  })
  const multipleSelection: Ref<any[]> = ref([])
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    busModal: false,
    rowData: null,
  })
  const messageTypeOptions: Ref<any[]> = ref([])
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  function getData(): void {
    state.tableLoading = true
    findInnerMessageRecordPage({
      ...formData,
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
  const onQuery = (): void => {
    pageNum.value = 1
    getData()
  }
  const onRest = (): void => {
    formDataRef.value!.resetFields()
    onQuery()
  }

  // 打开右侧消息详情
  const rowClick = (row: any) => {
    emits('select', row)
  }
  //勾选
  const handleSelectionChange = (selection: any): void => {
    // 使用 toRaw 获取原始对象数据
    const rawSelection = selection.map((item: any) => {
      return toRaw(item)
    })
    multipleSelection.value = rawSelection
  }
  // 一键阅读
  const oneClick = () => {
    const ids = multipleSelection.value.map((item) => item.id)
    updateBatchReadStatus({
      ids: ids,
    }).then((res: any): void => {
      let data = res.data
      if (data) {
        debugger
        useWebSocketStore().updateMessageNum()
        ElMessage({ message: `操作成功`, type: 'success' })
        onQuery()
      }
    })
  }

  // 监听 tableFormData 的变化
  watch(
    () => state.tableData,
    (newVal, oldVal) => {
      console.log('tableFormData changed:', newVal, oldVal)
      defaultCurrentRow.value = null
      if (newVal?.length) {
        console.log('ddddddddddddddddd')
        if (defaultCurrentRow.value) {
          tableRef.value!.setCurrentRow(defaultCurrentRow.value)
        }
      }
    },
    { deep: true }
  )

  // 消息类型
  const getMessageTypeOptions = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.MESSAGE_TEMPLATE_TYPE }).then((res: any) => {
      let data = res.data
      messageTypeOptions.value = data
    })
  }

  onMounted((): void => {
    //初始化请求
    onQuery()
    getMessageTypeOptions()
    executeBusFun()
    //缓存激活
    onActivated(() => {
      executeBusFun()
    })

    //缓存卸载
    onDeactivated(() => {
      Bus.off('businessMessageLeftPage')
    })
  })

  let executeBusFun = () => {
    setTimeout(() => {
      //监听兄弟组件传过来的值
      Bus.on('businessMessageLeftPage', (data: any): void => {
        console.log(data)
        defaultCurrentRow.value = data
        onQuery()
      })
    })
  }

  // 组件卸载时，移除监听器
  onUnmounted(() => {
    Bus.off('businessMessageLeftPage')
  })
</script>

<style scoped lang="scss">
  .formData {
    .el-form-item {
      width: initial;
    }
    .is-self {
      min-width: 45px !important;
    }
    .query-btn {
      min-width: 100px !important;
    }
  }
  .el-form--inline .el-form-item {
    margin-right: 5px;
  }
</style>
