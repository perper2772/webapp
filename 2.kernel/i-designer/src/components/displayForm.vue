<template>
  <v-main>
    <template v-slot="{ tableHeight }">
      <div id="displayGenerate">
        <generateForm ref="generateFormRef" v-model="valueForm" :data="state.formConfig" style="flex: 1" />
      </div>
    </template>
    <template #pageFooter>
      <div style="margin: 12px 0; text-align: center; width: 100%">
        <el-button v-if="saveBtn" type="primary" :loading="state.loading" @click="saveData">保存</el-button>
        <el-button v-if="printBtn" type="primary" @click="print">打印</el-button>
        <el-button v-if="printPdfBtn" type="primary" @click="print('pdf')">导出PDF</el-button>
      </div>
    </template>
  </v-main>
</template>

<script setup>
  import { reactive, ref, getCurrentInstance, onMounted, computed } from 'vue'
  import generateForm from '../design/generateForm.vue'
  import { VMain } from '@e-hit/shared--modules'

  const generateFormRef = ref()

  const print = (type = '') => {
    const documentElement = document.documentElement
    const head = documentElement.children[0].outerHTML
    const printContentElement = document.getElementById('displayGenerate').outerHTML

    const printContentElementHtml = printContentElement.replaceAll('aria-valuenow', `value`)
    const html = `<!doctype html>
                  <html lang="en">${head}<body>${printContentElementHtml}</body></html>`

    fetch('http://localhost:3001/print', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        html: html,
        config: {
          fileName: 'test', // 文件名
        },
        content: html,
      }),
    })
      .then((response) => response.json())
      .then((data) => console.log('data', JSON.parse(data.data)))
  }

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
    saveBtn: {
      type: Boolean,
      default: () => true,
    },
    printBtn: {
      type: Boolean,
      default: () => true,
    },
    printPdfBtn: {
      type: Boolean,
      default: () => true,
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

    // 自定义获取数据的方法
    if (state.formConfig.config.getDataApi) {
      userCustomGetApi()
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
          if (state.formConfig.config.setInitDataFun) {
            const code = `${state.formConfig.config.setInitDataFun} ;return list`
            const dynamicFun = new Function('formValue', 'list', 'data', code)
            const result = dynamicFun(valueForm.value, state.formConfig.list, res.data)
            state.formConfig.list = result
          } else {
            valueForm.value = res.data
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
      const code = `${state.formConfig.config.setDataFun} ;return params`

      const dynamicFun = new Function('params', 'list', code)
      params = dynamicFun(params, state.formConfig.list)
    }

    proxy.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if (res.code == 'KZ0000') {
          proxy.$message.success(res.message)
        } else {
          proxy.$message.error(res.message)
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
