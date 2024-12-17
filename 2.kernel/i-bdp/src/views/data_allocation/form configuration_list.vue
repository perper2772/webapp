<template>
  <div class="content flex-column" style="height: 100%; padding: 12px">
    <el-form :inline="true" :model="state.formInline" @submit.prevent>
      <el-form-item label="表单名称">
        <el-input placeholder="根据表单名称匹配" v-model="state.formInline.name" @keyup.enter.prevent="onQuery"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="state.viewQueryLoading" @click="onQuery">查询</el-button>
        <el-button @click="reset">重置</el-button>
        <el-button type="primary" @click="onAdd">新增</el-button>
      </el-form-item>
    </el-form>
    <div style="height: calc(100% - 80px)">
      <el-table
        :data="state.D_Ary"
        border
        :height="'100%'"
        highlight-current-row
        v-loading="state.dataLoading"
        style="width: 100%; margin-bottom: 6px"
        size="small"
      >
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="name" label="表单名称"></el-table-column>
        <el-table-column prop="remark" label="备注"></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="100">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
            <el-button :loading="state.viewRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除 </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-pagination
      background
      @size-change="SizeChange"
      @current-change="CurChange"
      :current-page="state.formInline.pageNum"
      :page-sizes="[10, 20, 50, 100]"
      :page-size="state.formInline.pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="state.formInline.total"
    >
    </el-pagination>
    <!-- <DesignForm ref="designFormRef" /> -->
    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" title="人员信息" height="400px" width="580px">
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.WForm"
            ref="Data_FormRef"
            :rules="state.rules"
            label-position="right"
            label-width="120px"
            onsubmit="return false;"
          >
            <el-form-item label="表单名称" prop="name">
              <el-input v-model="state.WForm.name"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input v-model="state.WForm.remark" :autosize="{ minRows: 3, maxRows: 5 }" type="textarea"></el-input>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" style="width: 80px" @click="onSave(Data_FormRef)">保存 </el-button>
        </div>
      </div>
    </VWindow>
  </div>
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
  // import { DesignForm } from '@e-hit/shared--i-designer'
  import { func } from '@e-hit/shared--utils'
  const Data_FormRef = ref('')
  const designFormRef = ref('')
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    FormVisible: false,
    dataLoading: false,
    viewRemoveLoading: false,
    wheight: '400px',
    wwidth: '400px',
    formInline: {
      pageNum: 1,
      pageSize: 10,
      total: 0,
      name: '',
    },
    WForm: {
      name: '',
      remark: '',
    },
    D_Ary: [],
  })
  const message = (msg, type) => {
    _this.$message({
      showClose: true,
      message: msg || '消息',
      type: type || 'success',
      duration: type === 'error' ? 5000 : 3000,
    })
  }
  // 页数
  const SizeChange = function (val) {
    state.formInline.pageSize = val
    onQuery()
  }
  // 页码
  const CurChange = function (page) {
    state.formInline.pageNum = page
    onQuery()
  }
  //重置
  const reset = () => {
    state.formInline.name = ''
    onQuery()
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
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery()
              } else {
                message(res.message, 'error')
              }
              state.viewRemoveLoading = false
            })
            .finally(() => {
              state.viewRemoveLoading = false
            })
        } else {
          message('已取消删除', 'error')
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
            onQuery()
          })
          .finally(() => {})
      } else {
        console.log('error submit!', fields)
      }
    })
  }
  // 查询
  const onQuery = () => {
    state.dataLoading = true
    const url = APP_GLOBAL.API['FORM_URL']['dynamicMetadataGetDynamicFormsMetadataPage']
    const params = {
      pageNum: state.formInline.pageNum,
      pageSize: state.formInline.pageSize,
      name: state.formInline.name,
    }
    _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.dataLoading = false
        if ((response.code = 'KZ0000')) {
          console.log(response)
          state.D_Ary = response.data.records
          state.formInline.total = response.data.total
        } else {
          message(response.data.message, 'error')
        }
      })
      .finally(() => {
        state.dataLoading = false
      })
  }

  const Initializer = () => {
    nextTick(() => {
      onQuery()
    })
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style lang="scss" scoped></style>
