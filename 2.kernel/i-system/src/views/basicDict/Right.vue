<template>
  <v-title class="mb-8" :text="'字典-' + knowName + '：字典子类列表'" size="12" icon="el#Tickets" />
  <v-main>
    <template #header>
      <el-form :model="formData" ref="formDataRef" inline class="formData">
        <el-form-item prop="key">
          <el-input
            class="w-200 mr-4"
            placeholder="请输入名称/拼音等"
            suffix-icon="Search"
            clearable
            v-model="formData.key"
            @keyup.enter="onQuery()"
            @input="onQuery()"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery()">查询</el-button>
          <el-button type="primary" @click="openModal(null)">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="tableData" stripe border highlight-current-row v-loading="tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="字典项编码" prop="code" />
        <el-table-column label="字典项名称" prop="name" />
        <el-table-column label="标准码" prop="standardCode" />
        <el-table-column label="三方编码" prop="tripSysCode" />
        <el-table-column label="状态" prop="status">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{ scope.row.status == 1 ? '已生效' : '未生效' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="125">
          <template #default="{ row }">
            <el-button type="primary" text @click="addModal(null)">新增</el-button>
            <el-button type="primary" text @click="openModal(row)">编辑</el-button>
            <el-button type="danger" text @click="onDelete(row)">删除</el-button>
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
  <!-- 字典大类 新增、修改 -->
  <SubclassFormModal
    v-model="formModal"
    @getPage="onQuery"
    v-if="formModal"
    :rowData="rowData"
    :pubTopId="formData.pubTopId"
    :parentName="parentName"
    :parentId="parentId"
    :parentCode="parentCode"
  />
</template>
<script setup lang="ts">
  import { reactive, ref, onMounted, onActivated, onDeactivated, onUnmounted } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import { ElMessageBox, ElMessage } from 'element-plus'
  import SubclassFormModal from './SubclassFormModal.vue'
  import { dictSubclassPage, dictCategoryDelete } from '../../api/dictManage'
  import Bus from '../../utils/eventBus.ts'
  const rowData = ref<any>(null)
  const formModal = ref<boolean>(false)
  const formData: any = reactive({
    type: 1,
    key: '',
    pubTopId: null,
  })
  const knowName: any = ref('')
  const parentId: any = ref(null)
  const parentName: any = ref('')
  const parentCode: any = ref('')
  const parentData: any = reactive({
    parentCode: null,
  })
  const tableData: any = ref([])
  const tableLoading: any = ref(false)
  //获取分页参数
  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange }: any = usePagin(getData)
  function getData(): void {
    tableLoading.value = true
    dictSubclassPage({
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
  //新增、修改弹窗
  const openModal = (row: any): void => {
    console.log(row)
    rowData.value = row
    parentId.value = formData.pubTopId
    parentName.value = knowName.value
    parentCode.value = parentData.parentCode
    formModal.value = true
  }

  // 新增字典项子类的子类
  const addModal = (row: any): void => {
    console.log(row)
    rowData.value = null
    parentId.value = row.id
    parentName.value = row.name
    parentCode.value = row.code
    formModal.value = true
  }

  // 编辑
  const editModal = (row: any): void => {
    rowData.value = row
    formModal.value = true
  }

  //查询
  const onQuery = () => {
    pageNum.value = 1
    getData()
  }
  let executeBusFun = () => {
    setTimeout(() => {
      //监听兄弟组件传过来的值
      Bus.on('getPage', (data: any): void => {
        console.log(data)
        knowName.value = data.name
        formData.pubTopId = data.id
        parentData.parentCode = data.code
        onQuery()
      })
    })
  }

  // 组件卸载时，移除监听器
  onUnmounted(() => {
    Bus.off('getPage')
  })
  // 组件挂载后，添加窗口大小变化的监听器
  onMounted(() => {
    executeBusFun()
    //缓存激活
    onActivated(() => {
      executeBusFun()
    })

    //缓存卸载
    onDeactivated(() => {
      Bus.off('getPage')
    })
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
</style>
