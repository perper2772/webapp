<template>
  <VWindow v-model="dialogVisible" modal init-width="1000px" init-height="500px" :loading="loading" ref="VWind">
    <template #head>
      <div>{{ `${props.title}` }}</div>
    </template>
    <div class="flex-column" style="width: 100%; height: 100%; padding: 20px 0">
      <el-steps :active="active" finish-status="success" align-center style="margin-bottom: 10px">
        <el-step title="数据源信息" />
        <el-step title="连接信息" />
      </el-steps>
      <el-form v-if="active == 1" ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="仓库分类" prop="sourceCategory">
          <el-select v-model="form.sourceCategory">
            <el-option v-for="item in WarehouseTypes" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="数据源类型" prop="dbType">
          <el-select v-model="form.dbType">
            <el-option v-for="item in DataSourceTypes" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="数据源名称" prop="sourceName">
          <el-input v-model="form.sourceName" placeholder="请输入数据源名称" />
        </el-form-item>
        <el-form-item label="数据源编码" prop="sourceCode">
          <el-input v-model="form.sourceCode" placeholder="请输入数据源编码" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in DataSourceStatus" :key="dict.value" :value="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
      </el-form>
      <el-form v-if="active == 2" ref="form2Ref" :model="form2" :rules="rules2" label-width="80px">
        <el-form-item label="主机" prop="host">
          <el-input v-model="form2.host" placeholder="请输入主机" />
        </el-form-item>
        <el-form-item label="端口" prop="port">
          <el-input v-model="form2.port" placeholder="请输入端口" />
        </el-form-item>
        <el-form-item v-if="form.dbType === '3' || form.dbType === '4'" label="服务名" prop="sid">
          <el-input v-model="form2.sid" placeholder="请输入服务名" />
        </el-form-item>
        <el-form-item v-if="form.dbType !== '3' && form.dbType !== '4'" label="数据库" prop="dbName">
          <el-input v-model="form2.dbName" placeholder="请输入数据库" />
        </el-form-item>
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form2.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form2.password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loadingTestbtn" @click="handleCheckConnection(form2Ref)">连通性检测</el-button>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button v-if="active == 1" style="width: 80px" @click="handleNextStep(formRef)">下一步</el-button>
      <el-button v-if="active == 2" style="width: 80px" @click="handleLastStep()">上一步</el-button>
      <el-button @click="handleCancel()" style="width: 80px">取消</el-button>
      <el-button v-if="active == 2" type="primary" @click="submitForm(form2Ref)" style="width: 80px">保存</el-button>
    </template>
  </VWindow>
</template>

<script setup lang="ts">
  import { reactive, computed, ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { deepAssignObj } from '@e-hit/shared--utils'
  import { pinyin } from 'pinyin-pro'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { WarehouseTypes, DataSourceTypes, DataSourceStatus } from './enumApi'
  const props: any = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    rowData: null,
    title: null,
  })

  const emits = defineEmits(['update:modelValue', 'getPage'])
  const form2Ref = ref<Element>()
  const loading = ref<boolean>(false)
  const loadingTestbtn = ref<boolean>(false)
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
  // 数据源信息表单参数
  const form: any = reactive({
    id: undefined,
    sourceCategory: undefined,
    dbType: undefined,
    themeId: undefined,
    sourceName: undefined,
    sourceCode: undefined,
    dbSchema: {},
    status: '1',
    remark: undefined,
  })

  //表单校验
  const rules: any = reactive({
    sourceCategory: [{ required: true, message: '仓库分类不能为空', trigger: 'change' }],
    dbType: [{ required: true, message: '数据源类型不能为空', trigger: 'change' }],
    sourceName: [{ required: true, message: '数据源名称不能为空', trigger: 'blur' }],
    sourceCode: [{ required: true, message: '数据源编码不能为空', trigger: 'blur' }],
  })
  // 连接信息表单
  const form2: any = reactive({
    host: undefined,
    port: undefined,
    dbName: undefined,
    username: undefined,
    password: undefined,
    sid: undefined,
  })

  //表单校验
  const rules2: any = reactive({
    host: [{ required: true, message: '主机不能为空', trigger: 'blur' }],
    port: [{ required: true, message: '端口不能为空', trigger: 'blur' }],
    sid: [{ required: true, message: '服务名不能为空', trigger: 'blur' }],
    dbName: [{ required: true, message: '数据库不能为空', trigger: 'blur' }],
    username: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
    password: [{ required: true, message: '密码不能为空', trigger: 'blur' }],
  })
  const active: any = ref(1)
  const id: any = ref(null)

  const handleCancel = () => {
    active.value = 1
    emits('update:modelValue', false)
  }

  /** 获取详情 */
  const getDataSource = (id: any) => {
    const url: any = APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/selectMetadataSourceById?id=${id}`
    http.requestJSON('post', url, {}).then((res: any) => {
      if (res.data) {
        if (res.data) deepAssignObj(form, res.data)
        if (res.data.dbSchema) deepAssignObj(form2, JSON.parse(res.data.dbSchema))
      }
    })
  }

  /** 步骤条下一步 */
  const formRef = ref<Element>()
  const handleNextStep = (formRef: any) => {
    if (!formRef) return
    formRef.validate((vaild: any) => {
      if (vaild) {
        active.value++
      }
    })
  }
  /** 步骤条上一步 */
  const handleLastStep = () => {
    active.value--
  }
  /** 检测数据库连通性 */
  const handleCheckConnection = (form2Ref: any) => {
    if (!form2Ref) return
    loadingTestbtn.value = true
    form2Ref.validate((vaild: any) => {
      if (vaild) {
        form.dbSchema = form2
        const url: any = APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/checkConnection`
        http
          .requestJSON('post', url, form)
          .then((res: any) => {
            if (res.data) {
              tool.message('连接成功', 'success')
            } else {
              tool.message('连接失败', 'error')
            }
          })
          .finally(() => {
            loadingTestbtn.value = false
          })
      }
    })
  }

  const submitForm = async (formEl: any): Promise<unknown> => {
    if (!formEl) return
    await formEl.validate((valid: Boolean): void => {
      if (valid) {
        form.dbSchema = JSON.stringify(form2)
        loading.value = true
        let requestUrl = props.rowData
          ? APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/updateMetadataSource`
          : APP_GLOBAL.CONFIG.BASE_URL + `/swiftdp/metadata/metadata_source/saveMetadataSource`
        http
          .requestJSON('post', requestUrl, {
            ...form,
          })
          .then((res: any): void => {
            let data = res.data
            if (data) {
              emits('getPage')
              emits('update:modelValue', false)
              ElMessage({ message: `${text.value}成功`, type: 'success' })
            } else {
              ElMessage({ message: `${text.value}失败`, type: 'error' })
            }
          })
          .finally((): void => {
            loading.value = false
          })
      }
    })
  }

  onMounted((): void => {
    //编辑赋值
    if (props.rowData) {
      //编辑
      id.value = props.rowData.id
      getDataSource(id.value)
    }
  })
</script>

<style lang="scss" scoped>
  .formData {
    .el-form-item {
      margin-bottom: 18px;
    }
  }
</style>
