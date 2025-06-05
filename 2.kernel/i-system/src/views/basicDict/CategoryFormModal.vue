<template>
  <VWindow
    v-model="dialogVisible"
    modal
    init-width="450px"
    :loading="loading"
    @confirm="submitForm(formDataRef)"
    footer
    ref="VWind"
  >
    <template #head>
      <div>{{ `${text}基础字典大类` }}</div>
    </template>
    <el-form :model="form" ref="formDataRef" :rules="rules" label-width="70" class="formData">
      <el-row>
        <el-form-item label="应用类型" prop="dictType">
          <el-select v-model="form.dictType" filterable clearable placeholder="请选择应用类型">
            <el-option v-for="item in ApplicationType" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="字典名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入字典名称" @change="translationWA($event)" />
        </el-form-item>
        <el-form-item label="字典编码" prop="code">
          <el-input v-model="form.code" placeholder="请输入字典编码" :disabled="!!rowData" />
        </el-form-item>
        <el-form-item label="拼音码" prop="pinyin">
          <el-input v-model="form.pinyin" placeholder="请输入拼音码" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch active-color="#13ce66" inactive-color="#ff4949" :active-value="1" :inactive-value="0" v-model="form.status">
          </el-switch>
        </el-form-item>
      </el-row>
    </el-form>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { pinyin } from 'pinyin-pro'
  import { dictCategoryAdd, dictCategoryEdit } from '../../api/dictManage'
  import { ApplicationType } from '../../utils/enumApi'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    dictType: null,
  })

  const emits = defineEmits(['update:modelValue', 'getPage'])
  const formDataRef = ref<Element>()
  const loading = ref<boolean>(false)
  //计算属性
  const dialogVisible = computed({
    get: (): void => props.modelValue,
    set: (val): void => {
      emits('update:modelValue', val)
    },
  })
  const text = computed((): string => {
    return props.rowData ? '修改' : '新增'
  })

  const form: any = reactive({
    id: null,
    code: '',
    name: '',
    status: 1,
    pinyin: '',
    type: 0,
    dictType: '',
  })

  //表单校验
  const rules: any = reactive({
    code: { required: true, message: '请输入字典编码', trigger: 'change' },
    name: { required: true, message: '请输入字典名称', trigger: 'change' },
    pinyin: { required: true, message: '请输入拼音码', trigger: 'change' },
  })

  const submitForm = async (formEl: any): Promise<unknown> => {
    if (!formEl) return
    await formEl.validate((valid: Boolean): void => {
      if (valid) {
        loading.value = true
        let requestUrl = props.rowData ? dictCategoryEdit : dictCategoryAdd
        requestUrl({
          ...form,
        })
          .then((res: any): void => {
            let data = res.data
            if (data) {
              emits('getPage')
              emits('update:modelValue', false)
              ElMessage({ message: `${text.value}成功`, type: 'success' })
            }
          })
          .finally((): void => {
            loading.value = false
          })
      }
    })
  }

  //名称转拼音
  const translationWA = function (e: any): void {
    form.pinyin = pinyin(e, { pattern: 'first' }).toUpperCase().replace(/\s*/g, '')
  }

  onMounted((): void => {
    //编辑赋值
    if (props.rowData) deepAssignObj(form, props.rowData)
    form.dictType = props.dictType
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
