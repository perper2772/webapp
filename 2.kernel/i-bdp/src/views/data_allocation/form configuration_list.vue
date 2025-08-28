<template>
  <v-main v-if="!state.designerVisible">
    <template #header>
      <el-form ref="formRef" :inline="true" :model="state.formInline" @submit.prevent>
        <el-form-item label="表单名称">
          <el-input placeholder="根据表单名称匹配" v-model="state.formInline.name" @keyup.enter.prevent="handleFilter"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="state.viewQueryLoading" @click="handleFilter">查询</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template v-slot="{ tableHeight }">
      <el-table :data="state.D_Ary" border highlight-current-row v-loading="state.dataLoading">
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="name" label="表单名称"></el-table-column>
        <el-table-column prop="remark" label="备注"></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="150">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
            <el-button :loading="state.viewRemoveLoading" @click="designOperate(scope.row)" link type="primary">设计 </el-button>
            <el-button :loading="state.viewRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除 </el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>
    <template #pageFooter>
      <el-pagination
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        :page-sizes="pageSizes"
        background
        :layout="layout"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      >
      </el-pagination>
    </template>
  </v-main>

  <designerwork v-else @back="state.designerVisible = false" :form="state.WForm" />

  <!-- 表单窗口 -->
  <v-window v-if="state.FormVisible" v-model="state.FormVisible" title="动态表单" width="580px">
    <el-form :model="state.WForm" ref="Data_FormRef" label-position="right" label-width="90px">
      <el-form-item label="表单名称" prop="name" :rules="[{ required: true, message: '请输入表单名称', trigger: 'blur' }]">
        <el-input v-model="state.WForm.name"></el-input>
      </el-form-item>
      <el-form-item label="表单ID" prop="id">
        <el-input v-model="state.WForm.id" :disabled="true"></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="state.WForm.remark" :autosize="{ minRows: 3, maxRows: 5 }" type="textarea"></el-input>
      </el-form-item>
    </el-form>
    <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
      <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
      <el-button type="primary" style="width: 80px" @click="onSave(Data_FormRef)">保存 </el-button>
    </div>
  </v-window>
</template>
<script setup>
  import { ref, reactive, getCurrentInstance } from 'vue'
  import { usePagin } from '@e-hit/shared--hooks'
  import { message } from '@e-hit/shared--utils'
  import designerwork from './designerwork.vue'
  import { routeJump } from '@e-hit/kernel--i-context'

  const formRef = ref('')
  const Data_FormRef = ref('')
  const designFormRef = ref('')
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    FormVisible: false,
    dataLoading: false,
    viewRemoveLoading: false,
    formInline: {
      name: '',
    },
    WForm: {
      name: '',
      remark: '',
    },
    D_Ary: [],
    designerVisible: false,
  })

  const { pageNum, pageSize, total, layout, pageSizes, handleSizeChange, handleCurrentChange } = usePagin(handleFilter)

  //重置
  const reset = () => {
    state.formInline.name = ''
    handleFilter()
  }
  // 新增
  const onAdd = () => {
    state.FormVisible = true
    state.WForm = {
      name: '',
      remark: '',
    }
  }
  // 编辑
  const onEdit = function (row) {
    state.FormVisible = true
    state.WForm = { ...row }
  }

  const designOperate = (row) => {
    state.designerVisible = true
    state.WForm = { ...row }

    // routeJump()
  }

  // 删除
  const onDelete = function (row) {
    _this.$confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          state.viewRemoveLoading = true
          const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataRemoveForms'] //"/mdm/role/delete";
          const ids = []
          ids.push(row.id)
          _this.$http
            .requestJSON('post', url, ids)
            .then((res) => {
              if (res.code === 200) {
                message(res.message, 'success')
                handleFilter()
              } else {
                message(res.message, 'error')
              }
              state.viewRemoveLoading = false
            })
            .finally(() => {
              state.viewRemoveLoading = false
            })
        } else {
        }
      },
    })
  }

  const onSave = async (formEl) => {
    if (!formEl) return
    await formEl.validate((valid, fields) => {
      if (valid) {
        let url = ''
        if (state.WForm.id) {
          url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataSaveOrUpdateForms']
        } else {
          url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataSaveForms']
        }
        _this.$http
          .requestJSON('post', url, state.WForm)
          .then((response) => {
            state.FormVisible = false
            handleFilter()
          })
          .finally(() => {})
      } else {
        console.log('error submit!', fields)
      }
    })
  }
  // 查询
  function handleFilter() {
    state.dataLoading = true
    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataGetDynamicFormsMetadataPage']
    const params = {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      name: state.formInline.name,
    }
    _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.dataLoading = false
        if ((response.code = 200)) {
          state.D_Ary = response.data.records
          total.value = response.data.total
        }
      })
      .finally(() => {
        state.dataLoading = false
      })
  }

  handleFilter()
</script>

<style lang="scss" scoped></style>
