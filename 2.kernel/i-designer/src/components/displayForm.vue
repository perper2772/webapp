<template>
  {{ formId }}
  <generateForm ref="generateFormRef" :data="state.formConfig" />
  <el-button type="primary" @click="checkFrom">checkFrom</el-button>
</template>

<script setup>
  import { reactive, ref, getCurrentInstance, onMounted, nextTick } from 'vue'
  import generateForm from '../design/GenerateForm.vue'

  const generateFormRef = ref()

  const { proxy } = getCurrentInstance()
  const props = defineProps({
    formId: {
      type: Object,
      default: () => '',
    },
    formConfig: {
      type: Object,
      default: () => ({}),
    },
  })

  const emits = defineEmits(['back'])

  const state = reactive({
    formConfig: {
      config: {},
      list: [],
    },
  })

  const queryById = () => {
    if (!props.formId) {
      state.formConfig = props.formConfig
      return
    }

    const dynamicFormsMetaDataParam = {
      formsId: props.formId,
      pageSize: 10000,
      pageNum: 1,
    }
    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataGetDynamicComponentsMetadataPage']
    proxy.$http
      .requestJSON('post', url, dynamicFormsMetaDataParam)
      .then((res) => {
        if (res.code == 'KZ0000') {
          state.data = res.data.records
          console.log('records', state.data)
          generateFormConfig(state.data)
        }
      })
      .finally(() => {
        state.viewRemoveLoading = false
      })
  }

  onMounted(() => {
    queryById()
  })

  const generateFormConfig = (data) => {
    const list = {
      config: {},
      list: [],
    }
    data.forEach((element) => {
      if (element.type == 'form_config') {
        list.config = JSON.parse(element.extension)
      } else {
        list.list.push({ ...JSON.parse(element.extension) })
      }
    })
    state.formConfig = list
    console.log('lisdesignFormRefdesignFormReftlistlist', list)
    // generateFormRef.value.setJson(list)
  }

  const checkFrom = () => {
    generateFormRef.value.getData().then((res) => {
      console.log('checkFromcheckFrom', res)
    })
  }
</script>
