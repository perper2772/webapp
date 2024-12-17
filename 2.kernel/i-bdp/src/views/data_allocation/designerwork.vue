<template>
  <vMain>
    <!-- <template #header>
      <el-form ref="formRef" :inline="true" :model="state.queryParams" @submit.prevent>
        <el-form-item label="名称" prop="name">
          <el-input v-model="state.queryParams.name" placeholder="请输入名称"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleFilter">查询</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </template> -->
    <template v-slot="{ tableHeight }">
      <div
        calss="designerwork-header"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--small-padding);
          padding-bottom: var(--small-padding);
          border-bottom: 1px solid var(--theme-color);
        "
      >
        <div>编辑表单： {{ form.name }}</div>
        <div>
          <el-button @click="Back">返回</el-button>
          <el-button type="primary" :loading="state.loading" @click="saveData">保存</el-button>
        </div>
      </div>
      <DesignForm ref="designFormRef" />
    </template>
  </vMain>
</template>

<script setup>
  import { reactive, ref, getCurrentInstance } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import DesignForm from '../../../../i-designer/src/design/DesignForm.vue'
  import { GET_LOGON } from '@e-hit/shared--utils'

  const designFormRef = ref()

  const orgId = GET_LOGON()['ORG.ID']

  const { proxy } = getCurrentInstance()
  const props = defineProps({
    form: {
      type: Object,
      default: () => ({
        id: 31,
      }),
    },
  })

  const emits = defineEmits(['back'])

  const state = reactive({
    tableData: [],
    rowItem: {}, // 编辑新增数据
    dialogVisible: false,
    loading: false,
  })

  const queryById = () => {
    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataSaveForms']
    proxy.$http
      .requestJSON('post', url, ids)
      .then((res) => {
        if (res.code == 'KZ0000') {
          handleFilter()
        }
      })
      .finally(() => {
        state.viewRemoveLoading = false
      })
  }

  // 弹框表格数据
  const saveData = () => {
    console.log(designFormRef.value)
    const Json = designFormRef.value.getJson()
    const list = formData(Json)

    state.loading = true
    console.log('listlistlistlist', list)

    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataSaveComponentsBatch']
    proxy.$http
      .requestJSON('post', url, list)
      .then((res) => {
        if (res.code == 'KZ0000') {
          handleFilter()
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  const Back = function (row) {
    emits('back')
  }

  const formData = (data) => {
    const arr = []
    console.log('JsonJsonJson', data)
    data.config
    arr.push({
      name: 'form_config',
      type: 'form_config',
      status: 1,
      formsId: props.form.id,
      extension: JSON.stringify(data.config),
      orgId,
    })
    data.list.forEach((element) => {
      arr.push({
        name: element.label,
        type: element.modulePath,
        status: 1,
        formsId: props.form.id,
        extension: JSON.stringify(element.options),
        orgId,
      })
    })
    return arr
  }
</script>

<style lang="scss" scoped>
  .designerwork-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--theme-color);
  }
</style>
