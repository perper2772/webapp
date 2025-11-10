<template>
  <vMain>
    <template #header>
      <el-form :inline="true" :model="state.formInline" @submit.prevent>
        <el-form-item :label="GP + '名称'">
          <el-input
            :placeholder="'根据' + GP + '名称模糊匹配'"
            v-model="state.formInline.keyword"
            @keyup.enter.prevent="onQuery()"
          >
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询 </el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template v-slot="{ tableHeight }">
      <el-table
        :data="state.Org_Ary"
        border
        v-loading="state.orgQueryLoading"
        @selection-change="C_SelectionChange"
        highlight-current-row
        @row-click="rowClick"
      >
        <el-table-column style="text-align: center" type="index" width="45"></el-table-column>
        <el-table-column type="expand">
          <template #default="props">
            <el-form label-position="right" label-width="150px">
              <el-form-item label-width="-50px">
                <el-row style="width: 100%">
                  <el-col :span="12">
                    <el-form-item :label="GP + '地址'">
                      <span>{{ props.row.orgAddress }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item :label="GP + '简介'">
                      <span>{{ props.row.orgDescription }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form-item>
            </el-form>
          </template>
        </el-table-column>
        <el-table-column prop="orgName" :label="GP + '名称'" min-width="150"></el-table-column>
        <el-table-column prop="orgCode" :label="GP + '编码'" min-width="150"></el-table-column>
        <el-table-column prop="orgForShor" :label="GP + '简称'" min-width="150"></el-table-column>
        <el-table-column prop="orgPhone" v-if="GP == '机构'" label="机构电话" min-width="100"></el-table-column>
        <el-table-column prop="orgType" :label="GP + '类型'" min-width="100" :formatter="formatter_OrgType"></el-table-column>
        <el-table-column prop="orgLongitude" v-if="GP == '机构'" min-label="经度坐标" width="80"></el-table-column>
        <el-table-column prop="orgLatitude" v-if="GP == '机构'" min-label="纬度坐标" width="80"></el-table-column>
        <el-table-column prop="orgIsActivate" label="生效状态" min-width="60" :formatter="formatter_active"></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="100">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
            <el-button :loading="state.orgRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除 </el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        background
        @size-change="OrgSizeChange"
        @current-change="OrgCurChange"
        :current-page="state.Org_CurPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="state.Org_PageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="state.Org_Total"
      >
      </el-pagination>
    </template>
  </vMain>
  <!-- 表单窗口 -->
  <VWindow v-if="state.FormVisible" v-model="state.FormVisible" :width="650">
    <template #head>
      <div>{{ GP }}信息</div>
    </template>
    <div class="flex-column" style="width: 100%; height: 100%">
      <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
        <el-form
          :model="state.OrgForm"
          ref="OrgForm"
          label-position="right"
          label-width="120px"
          onsubmit="return false;"
          :rules="state.rules"
        >
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item :label="GP + '类型'" prop="orgType" :required="true">
                  <el-radio-group v-model="state.OrgForm.orgType">
                    <el-radio v-for="item in state.Type_Ary" :key="item.CODE" :value="item.CODE">
                      {{ item.VALUE }}
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item :label="GP + '编码'" prop="orgCode" :required="true">
                  <el-input v-model="state.OrgForm.orgCode" maxlength="100"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item :label="GP + '名称'" prop="orgName" :required="true">
                  <el-input v-model="state.OrgForm.orgName" maxlength="100"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item :label="GP + '简称'" prop="orgForShor">
                  <el-input v-model="state.OrgForm.orgForShor" maxlength="100"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item v-if="GP == '机构'" label="机构电话" prop="orgPhone">
                  <el-input v-model="state.OrgForm.orgPhone"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item v-if="GP == '机构'" label="机构邮箱" prop="orgEmail">
                  <el-input v-model="state.OrgForm.orgEmail"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="24">
                <el-form-item v-if="GP == '机构'" label="机构地址" prop="orgAddress">
                  <el-input
                    type="textarea"
                    v-model="state.OrgForm.orgAddress"
                    maxlength="255"
                    show-word-limit
                    :autosize="{ minRows: 3, maxRows: 3 }"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="24">
                <el-form-item :label="GP + '简介'" prop="orgDescription">
                  <el-input
                    type="textarea"
                    v-model="state.OrgForm.orgDescription"
                    maxlength="255"
                    show-word-limit
                    :autosize="{ minRows: 3, maxRows: 3 }"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item v-if="GP == '机构'" label="经度坐标" prop="orgLongitude">
                  <el-input v-model="state.OrgForm.orgLongitude"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item v-if="GP == '机构'" label="纬度坐标" prop="orgLatitude">
                  <el-input v-model="state.OrgForm.orgLatitude"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label-width="-50px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="生效状态" prop="orgIsActivate">
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#ff4949"
                    :active-value="1"
                    :inactive-value="0"
                    v-model="state.OrgForm.orgIsActivate"
                  >
                  </el-switch>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </el-form>
      </el-scrollbar>
      <div class="flex-row" style="justify-content: center; align-items: center; height: 40px">
        <el-button @click="state.FormVisible = false" style="width: 80px; margin: 12px 4px"> 取消 </el-button>
        <el-button type="primary" :loading="state.orgSaveLoading" @click="onSave" style="width: 80px; margin: 12px 4px">
          保存
        </el-button>
      </div>
    </div>
  </VWindow>
</template>

<script setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    getCurrentInstance,
    computed,
    defineComponent,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
  } from 'vue'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const GP = APP_GLOBAL.CONFIG.PRODUCTORG && APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? '平台' : '机构'

  const state = reactive({
    tableH: 400,
    orgQueryLoading: false,
    orgSaveLoading: false,
    orgRemoveLoading: false,
    formInline: {
      keyword: '',
    },
    OrgForm: {
      orgId: '',
      orgCode: '',
      orgName: '',
      orgForShor: '',
      orgEmail: '',
      orgPhone: '',
      orgType: '',
      orgIsActivate: 1,
      orgLongitude: '',
      orgLatitude: '',
      orgAddress: '',
      orgDescription: '',
    },
    rules: {
      orgType: [{ required: true, message: '请选择机构类型', trigger: 'blur', max: 100 }],
      orgCode: [{ required: true, message: '请输入1-100个字符以内的编码', trigger: 'blur', max: 100 }],
      orgName: [{ required: true, message: '请输入1-100个字符以内的名称', trigger: 'blur', max: 100 }],
      orgForShor: [{ required: false, message: '请输入100个字符以内的简称', trigger: 'blur', max: 100 }],
      orgPhone: [{ required: false, message: '请输入11个字符以内的电话', trigger: 'blur', max: 11 }],
      orgEmail: [{ pattern: /^([A-z0-9]{6,18})(\w|\-)+@[A-z0-9]+\.([A-z]{2,3})$/, message: '请输入合法的邮箱', trigger: 'blur' }],
      orgAddress: [{ required: false, message: '请输入255个字符以内的地址', trigger: 'blur', max: 255 }],
      orgLongitude: [
        { pattern: /^[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/, message: '请输入合法的经度', trigger: 'blur' },
      ],
      orgLatitude: [{ pattern: /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)$/, message: '请输入合法的纬度', trigger: 'blur' }],
    },
    C_Selection: [],
    FormVisible: false,
    CurOrg: null,
    Org_Ary: [],
    Org_Total: 0,
    Org_PageSize: 20,
    Org_CurPage: 1,
    Type_Ary: [
      { CODE: 'MANAGE', VALUE: '管理机构' },
      { CODE: 'MEDICAL', VALUE: '医疗机构' },
      {
        CODE: 'RESTS',
        VALUE: '其他',
      },
    ],
    orgIsActivate: 1,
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
  const formatter_OrgType = function (row, column) {
    if (state.Type_Ary && row.orgType) {
      return state.Type_Ary.filter((data) => data.CODE == row.orgType)[0].VALUE
    }
    return ''
  }

  const formatter_active = function (row, column) {
    if (row.orgIsActivate === 1) {
      return '有效'
    }
    return '无效'
  }

  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {
    state.CurOrg = row
  }

  const reset = function () {
    state.formInline.keyword = ''
    onQuery(0, state.Org_PageSize)
  }

  const onQuery = function (start, PageSize) {
    state.orgQueryLoading = true
    const url = APP_GLOBAL.API['BASIS']['organization-query']
    const params = {
      orgName: state.formInline.keyword,
      pageNum: state.Org_CurPage || 0,
      pageSize: PageSize || state.Org_PageSize,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.Org_Ary = response.data.records
        state.Org_Total = response.data.total
        state.Org_CurPage = response.pageNum
      })
      .finally(() => {
        state.orgQueryLoading = false
      })
  }
  const OrgSizeChange = function (val) {
    state.Org_PageSize = val
    onQuery(0, state.Org_PageSize)
  }
  const OrgCurChange = function (page) {
    state.Org_CurPage = page
    onQuery((page - 1) * state.Org_PageSize, state.Org_PageSize)
  }
  const onAdd = function () {
    state.FormVisible = true
    for (let k in state.OrgForm) {
      state.OrgForm[k] = ''
    }
    state.OrgForm['orgIsActivate'] = state.orgIsActivate
  }
  const onSave = function () {
    let url = ''
    if (state.OrgForm.orgId) {
      //修改
      url = APP_GLOBAL.API['BASIS']['organization-update']
    } else {
      //新增
      url = APP_GLOBAL.API['BASIS']['organization-save']
    }
    _this.$refs['OrgForm'].validate((valid) => {
      if (valid) {
        state.orgSaveLoading = true
        _this.$http
          .requestJSON('post', url, state.OrgForm)
          .then((res) => {
            state.FormVisible = false
            onQuery(0, state.Org_PageSize)
          })
          .finally(() => {
            state.orgSaveLoading = false
          })
      }
    })
  }
  const onDelete = function (row) {
    proxy.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          state.orgRemoveLoading = true
          let data = [row.orgId]
          const url = APP_GLOBAL.API['BASIS']['organization-delete']
          _this.$http
            .requestJSON('post', url, data)
            .then((res) => {
              message(res.message, 'success')
              onQuery(0, state.Org_PageSize)
            })
            .finally(() => {
              state.orgRemoveLoading = false
            })
        }
      },
    })
  }
  const onEdit = function (row) {
    state.FormVisible = true
    for (var k in state.OrgForm) {
      state.OrgForm[k] = ''
      if (row[k]) {
        state.OrgForm[k] = row[k] + ''
      }
    }
    state.OrgForm['orgIsActivate'] = row.orgIsActivate
  }

  const Initializer = function () {
    onQuery(0, state.Org_PageSize)
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }
</style>
