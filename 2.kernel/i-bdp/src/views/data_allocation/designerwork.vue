<template>
  <vMain>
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
      <designForm ref="designFormRef" />
    </template>
  </vMain>
</template>

<script setup>
  import { reactive, ref, getCurrentInstance, onMounted, nextTick } from 'vue'
  import { designForm } from '@e-hit/shared--i-designer'

  import { GET_LOGON, message } from '@e-hit/shared--utils'

  const designFormRef = ref()

  const orgId = GET_LOGON()['ORG.ID']

  const { proxy } = getCurrentInstance()
  const props = defineProps({
    form: {
      type: Object,
      default: () => ({
        id: 128,
      }),
    },
  })

  const emits = defineEmits(['back'])

  const state = reactive({
    data: [],
    rowItem: {}, // 编辑新增数据
    dialogVisible: false,
    loading: false,
    formConfig: {
      config: {},
      list: [],
    },
  })

  const queryById = () => {
    const dynamicFormsMetaDataParam = {
      formsId: props.form.id,
      pageSize: 10000,
      pageNum: 1,
    }
    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataGetDynamicComponentsMetadataPage']
    proxy.$http
      .requestJSON('post', url, dynamicFormsMetaDataParam)
      .then((res) => {
        if (res.code === 200) {
          state.data = res.data.records
          generateFormConfig(state.data)
        }
      })
      .finally(() => {
        state.viewRemoveLoading = false
      })
  }

  queryById()

  const generateFormConfig = (data) => {
    const list = {
      config: {},
      list: [],
      moduleList: [],
    }

    data.forEach((element) => {
      if (element.type == 'form_config') {
        list.config = JSON.parse(element.extension)
      } else if (element.type == 'v_dialogue') {
        list.moduleList.push({ ...JSON.parse(element.extension) })
      } else{
        list.list.push({ ...JSON.parse(element.extension) })
      }
    })
    state.formConfig = list
    designFormRef.value.setJson(list)
  }

  // 弹框表格数据
  const saveData = () => {
    // console.log(designFormRef.value)
    const Json = designFormRef.value.getJson()
    const list = formData(Json)

    state.loading = true

    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataSaveComponentsBatch']
    proxy.$http
      .requestJSON('post', url, list)
      .then((res) => {
        if (res.code === 200) {
          //
          message(res.message, 'success')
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
        type: element.type,
        status: 1,
        formsId: props.form.id,
        extension: JSON.stringify(element),
        orgId,
      })
    })

    data.moduleList.forEach((element) => {
      arr.push({
        name: element.label,
        type: element.type,
        status: 1,
        formsId: props.form.id,
        extension: JSON.stringify(element),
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
