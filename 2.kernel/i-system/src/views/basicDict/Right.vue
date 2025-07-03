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
      <el-table :data="tableData" rowKey="id" stripe border highlight-current-row v-loading="tableLoading">
        <el-table-column label="序号" type="index" align="center" width="55" />
        <el-table-column label="字典项编码" prop="code" show-overflow-tooltip />
        <el-table-column label="字典项名称" prop="name" show-overflow-tooltip />
        <el-table-column label="标准码" prop="standardCode" show-overflow-tooltip />
        <el-table-column label="三方编码" prop="tripSysCode" show-overflow-tooltip />
        <el-table-column label="状态" prop="status" width="60">
          <template v-slot="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'info'">{{ scope.row.status == 1 ? '已生效' : '未生效' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="125">
          <template #default="{ row }">
            <el-button type="primary" link @click="addModal(row)">新增</el-button>
            <el-button type="primary" link @click="openModal(row)">编辑</el-button>
            <el-button type="danger" link @click="onDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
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
    :dictType="dictType"
  />
</template>
<script setup lang="ts">
  import { reactive, ref, onMounted, onActivated, onDeactivated, onUnmounted } from 'vue'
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
  const dictType: any = ref(null)
  const parentData: any = reactive({
    parentCode: null,
  })
  const tableData: any = ref([])
  const tableLoading: any = ref(false)
  function getData(): void {
    tableLoading.value = true
    dictSubclassPage({
      ...formData,
    })
      .then((res: any): void => {
        let data = res.data
        console.log(data)
        tableData.value = data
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
  //新增、修改弹窗
  const openModal = (row: any): void => {
    if (!dictType.value) {
      ElMessage({ message: `请先选择字典大类`, type: 'warning' })
      return
    }
    console.log(row)
    rowData.value = row
    parentId.value = formData.pubTopId
    parentName.value = knowName.value
    parentCode.value = parentData.parentCode
    dictType.value = dictType.value
    formModal.value = true
  }

  // 新增字典项子类的子类
  const addModal = (row: any): void => {
    console.log(row)
    rowData.value = null
    parentId.value = row.id
    parentName.value = row.name
    parentCode.value = row.code
    dictType.value = dictType.value
    formModal.value = true
  }

  // 编辑
  const editModal = (row: any): void => {
    rowData.value = row
    formModal.value = true
  }

  //查询
  const onQuery = () => {
    getData()
  }
  let executeBusFun = () => {
    setTimeout(() => {
      //监听兄弟组件传过来的值
      Bus.on('getPage', (data: any): void => {
        console.log(data)
        if (data.id) {
          knowName.value = data.name
          formData.pubTopId = data.id
          parentData.parentCode = data.code
          dictType.value = data.dictType
          onQuery()
        } else {
          tableData.value = []
          dictType.value = null
        }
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
