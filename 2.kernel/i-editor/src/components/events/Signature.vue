<template>
  <div class="signature">
    <el-form ref="formRef" :model="formData" :rules="rules" label-width="75" class="form">
      <el-form-item label="签名医生" prop="empCode">
        <v-Select
          placeholder="请选择签名医生"
          url="/hit-system/origin/system/sysWorker/pageList"
          v-model="formData.empCode"
          v-model:inputlabel="formData.empName"
          code="empCode"
          label="empName"
          filterable
          :params="{ pageNum: 1, pageSize: 100 }"
        />
      </el-form-item>
      <el-form-item label="账号密码" prop="password">
        <el-input v-model="formData.password" type="text" autocomplete="off" style="-webkit-text-security: disc" />
      </el-form-item>
    </el-form>
    <div class="footer">
      <el-button type="primary" @click="handleCancel">取消签名</el-button>
      <el-button type="primary" @click="handleSign(formRef)">签名</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  import type { FormInstance } from 'element-plus'

  const props = withDefaults(
    defineProps<{
      confirm: (data: string) => void
    }>(),
    {}
  )

  const formRef = ref<FormInstance>()

  // 表单数据
  const formData = reactive({
    empCode: '',
    empName: '',
    password: '',
  })

  // 表单校验规则
  const rules = {
    empCode: { required: true, message: '签名医生不能为空', trigger: 'blur' },
    password: { required: true, message: '账号密码不能为空', trigger: 'blur' },
  }

  // 签名
  const handleSign = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate((valid) => {
      if (valid) {
        props.confirm(formData.empName)
      }
    })
  }

  // 取消签名
  const handleCancel = () => {
    console.log('取消签名按钮被点击')
  }
</script>

<style scoped lang="scss">
  .signature {
    width: 280px;
    .form {
      padding: 20px 10px 10px 10px;
    }
    .footer {
      border-top: 1px solid #e4e7ed;
      padding: 10px 0;
      display: flex;
      justify-content: center;
    }
  }
</style>
