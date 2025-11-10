<template>
  <vMain>
    <template #header>
      <el-form :inline="true" :model="state.formInline" @submit.prevent>
        <el-form-item label="用户名称">
          <el-input placeholder="根据名称模糊匹配" v-model="state.formInline.keyword" @keyup.enter.prevent="onQuery()">
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
          <ImportButton name="导入" class="mgl10" url="/system/sysUser/importUser"/>
            <ExportButton
              class="mgl10"
              method="post"
              :params="{ pageSize: state.D_Ary?.length,pageNum:state.CurPage}"
              :total="state.D_Ary?.length"
              url="/system/sysUser/export"
            />
        </el-form-item>
      </el-form>
    </template>
    <template v-slot="{ tableHeight }">
      <el-table :data="state.D_Ary" border v-loading="state.viewQueryLoading" @selection-change="C_SelectionChange" highlight-current-row @row-click="rowClick">
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="userLoginName" label="帐号"></el-table-column>
        <el-table-column prop="userDisplayName" label="用户名称"></el-table-column>
        <el-table-column prop="userSex" label="用户性别" :formatter="formatter_sex"></el-table-column>
        <el-table-column prop="userPhoneNumber" label="手机号"></el-table-column>
        <el-table-column prop="userStatus" label="用户状态" :formatter="formatter_status"></el-table-column>
        <el-table-column prop="userIdentityCard" label="身份证号"></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="100">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary"> 编辑 </el-button>
            <el-button :loading="state.viewRemoveLoading" @click="onDelete(scope.row)" link type="danger"> 删除 </el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        background
        @size-change="SizeChange"
        @current-change="CurChange"
        :current-page="state.CurPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="state.PageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="state.D_Total"
      >
      </el-pagination>
    </template>
  </vMain>
  <!-- 表单窗口 -->
  <VWindow v-if="state.FormVisible" v-model="state.FormVisible" title="用户信息">
    <div class="flex-column" style="width: 100%; height: 100%">
      <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
        <el-form
          :model="state.Data_Form"
          ref="Data_Form"
          :rules="state.rules"
          label-user="right"
          label-width="70px"
          onsubmit="return false;"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="用户帐号" prop="userLoginName">
                <el-input v-model="state.Data_Form.userLoginName" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="用户名称" prop="userDisplayName">
                <el-input v-model="state.Data_Form.userDisplayName" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="用户密码" :prop="state.Data_Form.userId ? '' : 'userLoginPassword'">
                <el-input type="password" v-model="state.Data_Form.userLoginPassword" maxlength="256"> </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="用户性别" prop="userSex">
                <el-select v-model="state.Data_Form.userSex" placeholder="请选择" style="width: 100%">
                  <el-option v-for="item in state.sexAry" :key="item.code" :label="item.name" :value="item.code"> </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="手机号码" prop="userPhoneNumber">
                <el-input v-model="state.Data_Form.userPhoneNumber" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="身份证号" prop="userIdentityCard">
                <el-input v-model="state.Data_Form.userIdentityCard" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="用户邮箱" prop="userEmail">
                <el-input v-model="state.Data_Form.userEmail" maxlength="50"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="用户状态" prop="userStatus">
                <el-switch
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  active-value="1"
                  inactive-value="0"
                  v-model="state.Data_Form.userStatus"
                >
                </el-switch>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-scrollbar>
      <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
        <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
        <el-button type="primary" :loading="state.viewSaveLoading" @click="onSave" style="width: 80px">保存</el-button>
      </div>
    </div>
  </VWindow>
</template>

<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  import { func, tool } from '@e-hit/shared--utils'
   import ImportButton from './compoents/importButton.vue'
  import ExportButton from './compoents/exportButton.vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    LOGON: null,
    Org_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewRemoveLoading: false,
    formInline: {
      keyword: '',
    },
    Data_Form: {
      userId: '',
      userLoginName: '',
      userDisplayName: '',
      userSex: '1',
      userPhoneNumber: '',
      userLoginPassword: '',
      userStatus: '0',
      userIdentityCard: '',
      userEmail: '',
    },
    rules: {
      userLoginName: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      userLoginPassword: [{ required: true, message: '请输入密码', trigger: 'blur' }],
      userDisplayName: [{ required: true, message: '请输入用户名称', trigger: 'blur' }],
      userSex: [{ required: true, message: '请输入用户性别', trigger: 'change' }],
      userIdentityCard: [
        {
          pattern: /^[1-9]\d{5}(19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[Xx\d]$/,
          message: '请输入正确的身份证号',
          trigger: 'blur',
        },
      ],
      userEmail: [
        { pattern: /^([A-z0-9]{6,18})(\w|\-)+@[A-z0-9]+\.([A-z]{2,3})$/, message: '请输入合法的邮箱', trigger: 'blur' },
      ],
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
    sexAry: [
      {
        code: 'GB/T2261.1.0',
        name: '未知性别',
      },
      {
        code: 'GB/T2261.1.1',
        name: '男',
      },
      {
        code: 'GB/T2261.1.2',
        name: '女',
      },
      {
        code: 'GB/T2261.1.9',
        name: '未说明性别',
      },
    ],
    statusAry: [
      {
        code: '0',
        name: '不生效',
      },
      {
        code: '1',
        name: '生效',
      },
    ],
  })

  const message = function (msg, type) {
    _this.$message({
      showClose: true,
      message: msg || '消息',
      type: type || 'success',
      duration: type === 'error' ? 5000 : 3000,
    })
  }
  const notify = function (msg, type) {
    _this.$notify({
      title: '提示',
      message: msg || '消息',
      type: type || 'success',
    })
  }
  const reset = () => {
    state.formInline.keyword = ''
    onQuery()
  }
  const formatter_status = function (row, column) {
    row.userStatus = row.userStatus + ''
    if (state.statusAry && row.userStatus) {
      return state.statusAry.filter((data) => data.code == row.userStatus)[0].name
    }
    return ''
  }
  const formatter_sex = function (row, column) {
    if (state.sexAry && row.userSex) {
      return state.sexAry.filter((data) => data.code == row.userSex)[0].name
    }
    return ''
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {}
  const initDictInfo = function (row, event, column) {
    const url = APP_GLOBAL.API['BASIS']['dict-query']
    const params = {
      orgId: state.LOGON['ORG.ID'],
      dictCode: 'GB/T2261.1',
    }
    return _this.$http.requestJSON('post', url, params).then((response) => {
      if (response.data) {
        var records = response.data
        if (records !== undefined && records.length > 0) {
          state.sexAry = records.map((item) => {
            return {
              code: item.dictItemCode,
              name: item.dictItemName,
            }
          })
        }
      }
    })
  }

  const onQuery = function () {
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASIS']['user-query']
    const params = {
      keyword: state.formInline.keyword,
      // userLoginName: state.formInline.keyword,
      // userDisplayName: state.formInline.keyword,
      pageNum: state.CurPage,
      pageSize: state.PageSize,
    }
    return _this.$http.requestJSON('post', url, params).then((response) => {
      state.D_Ary = response.data.records
      state.D_Total = response.data.total
      state.CurPage = response.data.pageNum
      state.viewQueryLoading = false
    })
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery()
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery()
  }
  const onAdd = function () {
    state.FormVisible = true
    for (var k in state.Data_Form) {
      state.Data_Form[k] = ''
    }
    state.Data_Form.userStatus = '1'
  }
  const onSave = function () {
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        saveFunc()
      }
    })
  }

  const saveFunc = function () {
    state.viewSaveLoading = true
    // state.Data_Form.userId根据id判断新增还是修改
    const url = APP_GLOBAL.API['BASIS'][state.Data_Form.userId ? 'user-update' : 'user-save']

    // try {
    //   state.Data_Form.userLoginPassword = _this.$tool.DecryptB64(state.Data_Form.userLoginPassword)
    // } catch (err) {
    //   console.log(`catch`, err)
    // }
    // console.log(`userLoginPassword->`, state.Data_Form.userLoginPassword)
    _this.$http
      .requestJSON('post', url, {
        ...state.Data_Form,
        // 密码加密
        userLoginPassword: state.Data_Form.userLoginPassword
          ? tool.EncryptB64(state.Data_Form.userLoginPassword)
          : state.Data_Form.userLoginPassword,
      })
      .then((res) => {
        if (res.data) {
          message(res.message, 'success')
          state.FormVisible = false
          onQuery()
        }
      })
      .finally(() => {
        state.viewSaveLoading = false
      })
  }

  const onDelete = function (row) {
    _this.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          state.deptRemoveLoading = true
          let data = [row]
          const url = APP_GLOBAL.API['BASIS']['user-delete'] //"/mdm/user/delete";
          const ids = []
          ids.push(row.userId)
          const params = {
            ids: ids,
          }
          _this.$http.requestJSON('post', url, params).then((res) => {
            if (res.data) {
              message(res.message, 'success')
              onQuery()
            }
            state.deptRemoveLoading = false
          })
        }
      },
    })
  }
  const onEdit = function (row) {
    state.FormVisible = true
    for (var k in state.Data_Form) {
      state.Data_Form[k] = ''
      if (row[k]) {
        state.Data_Form[k] = row[k]
      }
    }
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    initDictInfo().then(() => {
      onQuery()
    })
  }
  Initializer()
</script>

<style rel="stylesheet/scss" lang="scss" scoped></style>
