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
          <!-- <el-form-item style="min-width: 50px">
            <el-button icon="download" type="success" @click="download">导出</el-button>
          </el-form-item> -->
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
        <el-table-column label="模板名称" prop="templateName" show-overflow-tooltip />
        <el-table-column label="模板内容" prop="templateContent" show-overflow-tooltip />
        <el-table-column label="默认模板" prop="isDefault" show-overflow-tooltip>
          <template #default="scope">
            <el-tag v-if="scope.row.isDefault == true" type="primary">是</el-tag>
            <el-tag v-else type="info">否</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="短信类型" prop="smsType" show-overflow-tooltip>
          <template #default="scope">
            <span>{{ getValueByCode(smsTypeOptions, scope.row.smsType, 'name') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" prop="status">
          <template #default="scope">
            <el-tag v-if="scope.row.status == 1" type="primary">启用</el-tag>
            <el-tag v-else-if="scope.row.status == 0" type="info">禁用</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark" show-overflow-tooltip />
        <el-table-column label="API模板编号" prop="apiTemplateId" show-overflow-tooltip />
        <el-table-column prop="channelId" label="渠道" :formatter="getChangeType"></el-table-column>
        <el-table-column label="创建人ID" prop="createBy" show-overflow-tooltip :formatter="getCreatBy" />
        <el-table-column label="创建时间" prop="createTime" show-overflow-tooltip />
        <el-table-column label="操作" width="125">
          <template #default="{ row }">
            <el-button type="primary" text @click="openModal(row)">编辑</el-button>
            <!-- <el-button type="primary" text @click="onTest(row)">测试</el-button> -->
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
  <sampleForm
    v-model="state.formModal"
    @getPage="onQuery"
    v-if="state.formModal"
    :rowData="state.rowData"
    :smsTypeOptions="smsTypeOptions"
  />
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted, getCurrentInstance, nextTick } from 'vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import type { FormInstance } from 'element-plus'
  // 搜索框组件引入
  import { usePagin } from '@e-hit/shared--hooks'
  import sampleForm from './components/sampleForm.vue'
  import { findMessageTemplatePage, removeMessageTemplateById, findMessageChannelList } from '../../api/textMessage'
  import { GlobalDictCode, getValueByCode } from '../../utils/enum/enumApi'
  import { dictQueryDictionaryList } from '../../api/inManage'
  const { proxy }: any = getCurrentInstance()
  const _this: any = proxy
  const formDataRef = ref<FormInstance>() //查询表单实例
  let state: any = reactive({
    tableData: [],
    tableLoading: false,
    formModal: false,
    rowData: null,
    messageList: [],
    channelList: [],
    U_Ary: [],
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
  const fields: any = ref([
    {
      subassembly: 'elInput',
      label: '模板名称',
      prop: 'templateName',
      subOptions: {
        placeholder: '请选择模板名称',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'VSelect',
      label: '模板状态',
      prop: 'status',
      subOptions: {
        placeholder: '请选择模板状态',
        clearable: true,
        style: 'width:180px',
        options: [
          { label: '启用', value: true },
          { label: '禁用', value: false },
        ],
      },
    },
    {
      subassembly: 'elInput',
      label: '模板内容',
      prop: 'templateContent',
      subOptions: {
        placeholder: '请输入模板内容',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'elInput',
      label: '短信API模板编码',
      prop: 'apiTemplateId',
      subOptions: {
        placeholder: '请输入短信API模板编码',
        clearable: true,
        style: 'width:180px',
      },
    },
    {
      subassembly: 'VSelect',
      label: '短信渠道',
      prop: 'channelId',
      subOptions: {
        placeholder: '请选择短信渠道',
        clearable: true,
        style: 'width:180px',
        options: state.channelList,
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
  ])
  const smsTypeOptions: any = ref([])
  function getData(): void {
    state.tableLoading = true
    findMessageTemplatePage({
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

  function getChangeType(item: any): void {
    for (let i = 0; i < state.messageList.length; i++) {
      if (state.messageList[i].id == item.channelId) {
        //value，label保持和上面定义一致
        return state.messageList[i].name
      }
    }
  }

  // 人员
  const getCreatBy = (item: any): void => {
    for (let i = 0; i < state.U_Ary.length; i++) {
      if (state.U_Ary[i].userId == item.createBy) {
        //value，label保持和上面定义一致
        return state.U_Ary[i].userDisplayName
      }
    }
  }

  //新增、修改弹窗
  let openModal = (row: any): void => {
    state.rowData = row
    state.formModal = true
  }

  //   导出
  const download = (): void => {}

  //  测试
  const onTest = (row: any): void => {
    ElMessageBox.confirm(`确定测试？`, '提示', {
      type: 'warning',
    }).then((): void => {})
  }

  //删除
  let onDelete = (row: any): void => {
    ElMessageBox.confirm(`确定删除？`, '提示', {
      type: 'warning',
    }).then((): void => {
      removeMessageTemplateById({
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

  // 获取短信类型
  const getSmsType = (): void => {
    dictQueryDictionaryList({ parentCode: GlobalDictCode.TEXT_MESSAGE_TYPE }).then((res: any) => {
      let data = res.data
      smsTypeOptions.value = data
    })
  }

  onMounted((): void => {
    //初始化请求
    getSmsType()
    onQuery()
    nextTick((): void => {
      findMessageChannelList({})
        .then((res: any): void => {
          let data = res.data
          if (data) {
            state.messageList = data
            state.channelList = data.map((item: any) => ({
              label: item.name,
              value: item.id,
            }))
            fields.value[4].subOptions.options = state.channelList
          }
        })
        .finally((): void => {
          state.tableLoading = false
        })
      // 查用户
      const url = APP_GLOBAL.API['BASE']['user-config-query']
      const params = {
        deptId: '',
        roleId: '',
        keyword: '',
        pageNum: 1,
        pageSize: 1000,
      }

      return _this.$http
        .requestJSON('post', url, params)
        .then((response: any) => {
          state.U_Ary = response.data.records
        })
        .finally(() => {})
    })
  })
</script>

<style scoped lang="scss">
  :deep(.el-form-item) {
    margin-right: 15px;
  }
</style>
