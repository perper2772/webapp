<template>
  <el-form ref="ruleFormRef" :model="ruleForm" status-icon :rules="rules" label-width="60px">
    <el-form-item label="旧密码" prop="oldPwd">
      <el-input v-model="ruleForm.oldPwd" type="password" show-password autocomplete="off" />
    </el-form-item>
    <el-form-item label="新密码" prop="newPwd">
      <el-input v-model="ruleForm.newPwd" type="password" show-password autocomplete="off" />
    </el-form-item>
    <el-form-item label="确认密码" prop="checkNewPwd">
      <el-input v-model="ruleForm.checkNewPwd" type="password" show-password autocomplete="off" />
    </el-form-item>
    <el-form-item style="padding-top: 15px">
      <el-button type="primary" @click="submitForm(ruleFormRef)">确认修改</el-button>
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
  import { reactive, ref, getCurrentInstance, ComponentInternalInstance } from 'vue'
  import type { FormInstance, FormRules } from 'element-plus'
  const { proxy } = getCurrentInstance() as ComponentInternalInstance
  const _this = proxy

  const emit = defineEmits(['hideChangePassword'])

  const ruleFormRef = ref<FormInstance>()
  // 验证新密码
  const validateNewPwd = (rule: any, value: any, callback: any) => {
    if (value === '') {
      callback(new Error('请输入密码'))
    } else {
      if (ruleForm.checkNewPwd !== '') {
        if (!ruleFormRef.value) return
        ruleFormRef.value.validateField('checkNewPwd', () => null)
      }
      callback()
    }
  }
  // 再次确认新密码
  const validateCheckNewPwd = (rule: any, value: any, callback: any) => {
    if (value === '') {
      callback(new Error('请再次输入密码'))
    } else if (value !== ruleForm.newPwd) {
      callback(new Error('两次密码不一致'))
    } else {
      callback()
    }
  }
  // 旧密码
  const validateOldPwd = (rule: any, value: any, callback: any) => {
    if (value === '') {
      callback(new Error('请输入旧密码'))
    } else {
      callback()
    }
  }

  const ruleForm = reactive({
    newPwd: '',
    checkNewPwd: '',
    oldPwd: '',
  })

  const rules = reactive<FormRules<typeof ruleForm>>({
    newPwd: [{ validator: validateNewPwd, trigger: 'blur' }],
    checkNewPwd: [{ validator: validateCheckNewPwd, trigger: 'blur' }],
    oldPwd: [{ validator: validateOldPwd, trigger: 'blur' }],
  })

  const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
      if (valid) {
        console.log('submit!')

        const url = APP_GLOBAL.API['BASE']['update-password']
        let params = {
          newPassword: _this?.$tool.EncryptB64(ruleForm.newPwd),
          oldPassword: _this?.$tool.EncryptB64(ruleForm.oldPwd),
        }
        _this?.$http.requestJSON('post', url, params).then((res: any) => {
          console.log(111, res)
          if (res.data) {
            _this.$util.message('修改成功', 'success')
            setTimeout(() => emit('hideChangePassword'), 500)
          } else {
            _this.$util.message(res.message, 'error')
          }
        })
      } else {
        console.log('error submit!')
        return false
      }
    })
  }
</script>

<style scoped lang="scss"></style>
