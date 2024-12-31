<template>
  <generateForm ref="generateFormRef" v-model="valueForm" :data="state.formConfig" />
</template>

<script setup>
  import { reactive, ref, getCurrentInstance, onMounted, computed } from 'vue'
  import generateForm from '../design/GenerateForm.vue'

  const generateFormRef = ref()

  const { proxy } = getCurrentInstance()
  const props = defineProps({
    formId: {
      type: String,
      default: () => null,
    },
    formConfig: {
      type: Object,
      default: () => ({}),
    },
    modelValue: {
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

  // 绑定值
  const valueForm = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  const queryById = () => {
    if (!props.formId) {
      state.formConfig = props.formConfig
      return
    }

    // 根据接口获取表单配置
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

  // 表单验证
  const validate = () => {
    return generateFormRef.value.getData()
  }

  defineExpose({
    validate,
  })
</script>
