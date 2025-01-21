<template>
  <v-main>
    <template v-slot="{ tableHeight }">
      <generateForm ref="generateFormRef" v-model="valueForm" :data="state.formConfig" style="flex: 1" />
    </template>
    <template #pageFooter>
      <div style="margin: 12px 0; text-align: center; width: 100%">
        <el-button type="primary" :loading="state.loading" @click="saveData">保存</el-button>
      </div>
    </template>
  </v-main>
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
    loading: false,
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

    if (state.formConfig.config.getDataApi) {
      // userCustomGetApi()
    }
  }

  // 表单验证
  const validate = () => {
    return generateFormRef.value.getData()
  }

  // userGet Data
  const userCustomGetApi = () => {
    const url = APP_GLOBAL.CONFIG.BASE_URL + state.formConfig.config.getDataApi
    proxy.$http
      .requestJSON('post', url, {})
      .then((res) => {
        if (res.code == 'KZ0000') {
          valueForm.value = res.data

          if (state.formConfig.config.setInitDataFun) {
            //
          }
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  const saveData = () => {
    state.loading = true
    const url = APP_GLOBAL.CONFIG.BASE_URL + state.formConfig.config.saveApi
    let params = { ...valueForm.value }

    if (state.formConfig.config.setDataFun) {
      eval(state.formConfig.config.setDataFun)
    }

    proxy.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.code == 'KZ0000') {
          // valueForm.value = res.data
        }
      })
      .finally(() => {
        state.loading = false
      })
  }

  defineExpose({
    validate,
  })
</script>
