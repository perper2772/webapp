<template>
  <PopoverContent>
    <el-form ref="formRef" :model="formData" :rules="rules" label-width="70" class="form">
      <el-form-item label="医生账号" prop="account">
        <el-input v-model="formData.account" @blur="handlebBlur">
          <template #suffix>
            <span style="font-weight: bold">{{ formData.empName }}</span>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item label="账号密码" prop="password">
        <el-input v-model="formData.password" type="text" autocomplete="off" style="-webkit-text-security: disc" />
      </el-form-item>
    </el-form>
    <div v-if="signedList.length">
      <el-divider border-style="dashed" style="margin: 0" />
      <div class="auditor-content">
        <div v-for="(item, idx) in signedList" :key="idx" class="auditor-li">
          <div class="avatar-content">
            <div class="avatar">
              <img src="../../../assets/image/doctor.png" class="img" />
              <el-icon class="close" title="撤销签名" @click="handleCancel(item.id)"><CircleCloseFilled /></el-icon>
            </div>
            <div style="color: #606266"> {{ item.signUserName }}</div>
          </div>
          <el-icon style="margin: 10px 7px 0" color="#A8ABB2" v-if="idx < signedList.length - 1"><ArrowRightBold /></el-icon>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="handleSign(formRef)">签名</el-button>
    </template>
  </PopoverContent>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  import type { FormInstance } from 'element-plus'
  import { ElMessage } from 'element-plus'
  import PopoverContent from '../PopoverContent.vue'
  import { GET_LOGON, tool } from '@e-hit/shared--utils'
  import {
    saveSign,
    querySignList,
    beforeLoginGetUserName,
    beforeLoginGetRoleList,
    deleteSign,
  } from '../../../api/eventAttribute.ts'

  // 组件 props 类型定义
  const props = withDefaults(
    defineProps<{
      confirm: (data: string) => void
      code: string
    }>(),
    {
      code: '',
    }
  )

  const LOGIN_INFO = GET_LOGON(), //登录信息
    formRef = ref<FormInstance>() // 表单引用

  // 表单数据
  const formData = reactive({
    account: '',
    empName: '',
    password: '',
  })

  //已签名列表
  const signedList = ref<any>([])

  // 表单校验规则
  const rules = {
    account: { required: true, message: '账号不能为空', trigger: 'blur' },
    password: { required: true, message: '密码不能为空', trigger: 'blur' },
  }

  // 账号输入框失焦时，获取用户名
  const handlebBlur = async () => {
    if (!formData.account) return
    const res: any = await beforeLoginGetUserName({ loginName: formData.account })
    formData.empName = res.data
  }

  //签名操作
  const handleSign = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        // 用户校验
        const userRes: any = await beforeLoginGetRoleList({
          loginName: formData.account,
          loginPassword: tool.EncryptB64(formData.password),
        })

        if (userRes.code == 'KZ0001') {
          ElMessage({ message: userRes.message, type: 'error' })
          return
        }

        // 保存签名
        const signRes: any = await saveSign({
          visitRecordNo: 'H241216141043',
          deptId: LOGIN_INFO['DEP.ID'],
          medicalRecordId: 408,
          docTempCode: 'EMR090001',
          signUserId: userRes.data[0].empId,
          signDoctorPos: props.code,
        })

        if (signRes.data) {
          // 已签名列表中提取签名人的姓名
          const userNameList = signedList.value.map((i: any) => i.signUserName)
          //新增签名姓名到列表中
          userNameList.push(formData.empName)
          //替换编辑器签名
          props.confirm(userNameList.join(','))
          ElMessage({ message: `签名成功`, type: 'success' })
        }
      }
    })
  }

  // 取消签名
  const handleCancel = (id: number) => {
    deleteSign(id).then((res: any) => {
      const data = res.data
      if (data) {
        //已签名列表中过滤掉已取消签名,再提取签名人的姓名
        const userNameList = signedList.value.filter((i: any) => i.id != id).map((i: any) => i.signUserName)
        //替换编辑器签名
        props.confirm(userNameList.join(','))
        ElMessage({ message: `取消成功`, type: 'success' })
      }
    })
  }

  //获取已签名数据
  const getSignList = () => {
    querySignList({ visitRecordNo: 'H241216141043', medicalRecordId: 408 }).then((res: any) => {
      const data = res.data
      if (data) signedList.value = data
    })
  }

  // 初始化加载签名列表
  getSignList()
</script>

<style scoped lang="scss">
  .form {
    margin-top: 10px;
  }
  .auditor-content {
    display: flex;
    flex-wrap: wrap;
    .auditor-li {
      display: flex;
      justify-content: center;
      margin-top: 10px;
      .avatar-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 42px;
        .avatar {
          width: 30px;
          height: 30px;
          position: relative;
          margin-bottom: 3px;
          .img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
          }
          .close {
            position: absolute;
            top: -3px;
            right: -3px;
            color: #f56c6c;
            border-radius: 50%;
            cursor: pointer;
          }
        }
      }
    }
  }
</style>
