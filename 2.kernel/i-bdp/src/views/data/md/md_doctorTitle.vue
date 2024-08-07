<template>
  <div class="content flex-column" style="height: 100%; width: 100%">
    <vMain>
      <template #header>
        <el-form :inline="true" :model="state.doctorTitleFormInline" @submit.prevent>
          <el-form-item label="职称名称">
            <el-input
              v-model="state.doctorTitleFormInline.docTitleName"
              placeholder="请输入职称名称"
              @keyup.enter.prevent="onQuery()"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="onAdd">新增</el-button>
            <el-button type="primary" @click="onDelete(1)">批量删除</el-button>
          </el-form-item>
        </el-form>
        <div> </div>
      </template>
      <template v-slot="{ tableHeight }">
        <div class="operate"> </div>
        <el-table
          :data="state.titleAry"
          border
          :height="tableHeight - 40"
          style="width: 100%"
          @selection-change="C_SelectionChange"
          highlight-current-row
          @row-click="rowClick"
        >
          <el-table-column type="index" fixed width="45"></el-table-column>
          <el-table-column type="selection" width="45"></el-table-column>
          <el-table-column prop="docTitleCode" label="职称代码" width="100" :show-overflow-tooltip="true"></el-table-column>
          <el-table-column prop="docTitleName" label="职称名称" width="150" :show-overflow-tooltip="true"></el-table-column>
          <el-table-column
            prop="docTitleType"
            label="职称类型"
            width="100"
            :formatter="formatterTitleType"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleRotateFlag"
            label="轮转标志"
            width="100"
            :formatter="formatterRotateFlag"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleEngageFlag"
            label="进修标志"
            width="100"
            :formatter="formatterEngageFlag"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleStatus"
            label="状态"
            width="80"
            :formatter="formatterStatus"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleNationalCode"
            label="国家标准编码"
            width="100"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleNationalName"
            label="国家标准名称"
            width="150"
            :show-overflow-tooltip="true"
          ></el-table-column>
          <el-table-column
            prop="docTitleStartDatetime"
            label="开始时间"
            :formatter="formatterStartDatetime"
            :show-overflow-tooltip="true"
            width="130"
          ></el-table-column>
          <el-table-column
            prop="docTitleStopDatetime"
            label="结束时间"
            :formatter="formatterStopDatetime"
            :show-overflow-tooltip="true"
            width="130"
          ></el-table-column>
          <el-table-column prop="docTitleRemark" label="备注" :show-overflow-tooltip="true"></el-table-column>
          <el-table-column align="center" label="操作" fixed="right" width="135" :show-overflow-tooltip="true">
            <template #default="scope">
              <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
              <el-button v-if="scope.row.docTitleStatus == 1" @click="onDisable(scope.row)" link type="danger">禁用 </el-button>
              <el-button v-else-if="scope.row.docTitleStatus == 0" @click="onEffect(scope.row)" link type="success"
                >启用
              </el-button>
              <el-button @click="onDelete(scope.row)" link type="danger">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #pageFooter>
        <el-pagination
          small
          background
          @size-change="SizeChange"
          @current-change="CurChange"
          :current-page="state.CurPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="state.PageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="state.Total"
        >
        </el-pagination>
      </template>
    </vMain>

    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" :height="'400px'" :width="'600px'" title="职称维护">
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.doctorTitleForm"
            ref="doctorTitleForm"
            :rules="state.rules"
            label-position="right"
            label-width="90px"
            onsubmit="return false;"
          >
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="职称代码" prop="docTitleCode">
                    <el-input v-model="state.doctorTitleForm.docTitleCode"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="职称名称" prop="docTitleName">
                    <el-input v-model="state.doctorTitleForm.docTitleName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="国家标准编码" prop="docTitleNationalCode">
                    <el-input v-model="state.doctorTitleForm.docTitleNationalCode"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="国家标准名称" prop="docTitleNationalName">
                    <el-input v-model="state.doctorTitleForm.docTitleNationalName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="开始时间" prop="docTitleStartDatetime">
                    <el-date-picker
                      v-model="state.doctorTitleForm.docTitleStartDatetime"
                      type="datetime"
                      placeholder="选择时间"
                      style="width: 100%"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="结束时间" prop="docTitleStopDatetime">
                    <el-date-picker
                      v-model="state.doctorTitleForm.docTitleStopDatetime"
                      type="datetime"
                      placeholder="选择时间"
                      style="width: 100%"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="职称类型" prop="docTitleType">
                    <el-select
                      v-model="state.doctorTitleForm.docTitleType"
                      clearable
                      filterable
                      @change="changeType"
                      placeholder="请选择"
                      style="width: 200px"
                    >
                      <el-option
                        v-for="item in state.typeAry"
                        :key="item.docTitleId"
                        :label="item.dictItemName"
                        :value="item.dictItemCode + ''"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="轮转标志" prop="docTitleRotateFlag">
                    <el-select
                      v-model="state.doctorTitleForm.docTitleRotateFlag"
                      clearable
                      filterable
                      @change="changeRotate"
                      placeholder="请选择"
                      style="width: 200px"
                    >
                      <el-option
                        v-for="item in state.selectAry"
                        :key="item.docTitleId"
                        :label="item.name"
                        :value="item.code + ''"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="进修标志" prop="docTitleEngageFlag">
                    <el-select
                      v-model="state.doctorTitleForm.docTitleEngageFlag"
                      clearable
                      filterable
                      @change="changeEngage"
                      placeholder="请选择"
                      style="width: 200px"
                    >
                      <el-option
                        v-for="item in state.selectAry"
                        :key="item.docTitleId"
                        :label="item.name"
                        :value="item.code + ''"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="状态" prop="docTitleStatus">
                    <el-switch
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      :active-value="1"
                      :inactive-value="0"
                      v-model="state.doctorTitleForm.docTitleStatus"
                    >
                    </el-switch>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label="备注" prop="docTitleRemark" label-width="90px">
              <el-input
                type="textarea"
                v-model="state.doctorTitleForm.docTitleRemark"
                :autosize="{ minRows: 3, maxRows: 3 }"
                maxlength="255"
                show-word-limit
              ></el-input>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row just-center">
          <el-button @click="state.FormVisible = false">取消</el-button>
          <el-button
            v-if="state.doctorTitleForm.docTitleId"
            type="primary"
            @click="onUpdate"
            :loading="state.doctorTitleSaveLoading"
            >修改
          </el-button>
          <el-button v-else type="primary" @click="onSave(state.doctorTitleForm)" :loading="state.doctorTitleUpdateLoading"
            >保存
          </el-button>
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
  import { func, tool } from '@e-hci/shared--utils'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',
    doctorTitleSaveLoading: false,
    doctorTitleUpdateLoading: false,
    doctorTitleFormInline: {
      orgId: '',
      docTitleName: '',
    },
    doctorTitleForm: {
      docTitleId: '',
      orgId: '',
      docTitleCode: '',
      docTitleName: '',
      docTitleType: '', //职称类型(在公共字典维护)
      docTitleRotateFlag: 0, //轮转标志  1是  0否
      docTitleEngageFlag: 0, //进修标志  1是  0否
      docTitleStartDatetime: '',
      docTitleStopDatetime: '',
      docTitleNationalCode: '',
      docTitleNationalName: '',
      docTitleStatus: 1, //启用状态 0 未启用 1启用
      docTitleRemark: '',
    },
    docTitleStatus: 1,
    rules: {
      docTitleCode: [
        { required: true, message: '请输入编码', trigger: 'blur' },
        { max: 20, message: '编码的长度不能超过20', trigger: 'blur' },
      ],
      docTitleName: [
        { required: true, message: '请输入名称', trigger: 'blur' },
        { max: 40, message: '名称的长度不能超过40', trigger: 'blur' },
      ],
      docTitleType: [{ required: true, message: '请选择类型', trigger: 'blur' }],
      docTitleNationalCode: [
        //{ required: true, message: '请输入编码', trigger: 'blur' },
        { max: 40, message: '编码的长度不能超40', trigger: 'blur' },
      ],
      docTitleNationalName: [
        //{ required: true, message: '请输入名称', trigger: 'blur' },
        { max: 50, message: '名称的长度不能超过50', trigger: 'blur' },
      ],
      docTitleRotateFlag: [{ required: true, message: '请选择轮转标志', trigger: 'blur' }],
      docTitleEngageFlag: [{ required: true, message: '请选择进修标志', trigger: 'blur' }],
      docTitleStartDatetime: [{ required: true, message: '请选择开始时间', trigger: 'blur' }],
      docTitleStopDatetime: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
      docTitleRemark: [{ max: 255, message: '备注说明的长度不能超过255', trigger: 'blur' }],
    },
    selection: [],
    selectionName: [],
    selectionId: [],
    selectionNum: 0,
    FormVisible: false,
    titleAry: [],
    typeAry: [], //职称类型，从公共字典取值
    typeMap: new Map(),
    Total: 0,
    PageSize: 20,
    CurPage: 1,
    selectAry: [
      { docTitleId: 1, code: 1, name: '是' },
      { docTitleId: 0, code: 0, name: '否' },
    ],
  })
  //初始化类型下拉框
  const initTypeAry = function () {
    return new Promise((resolve, reject) => {
      const url = APP_GLOBAL.API['BASE']['dict-query']
      const params = { dictCode: 'FH0010', dictName: '职称维护类型' }
      _this.$http
        .requestJSON('post', url, params)
        .then((response) => {
          state.typeAry = response.data
          //构造map
          for (let item of state.typeAry) {
            state.typeMap.set(item.dictItemCode, item.dictItemName)
          }
          resolve()
        })
        .catch((err) => {
          message('网络异常', 'error')
        })
    })
  }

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

  const formatterTitleType = (row, column) => state.typeMap.get(row.docTitleType)

  const formatterStatus = (row, column) => (row.docTitleStatus == 1 ? '有效' : '无效')

  const formatterEngageFlag = (row, column) => (row.docTitleEngageFlag == 1 ? '是' : '否')

  const formatterRotateFlag = (row, column) => (row.docTitleRotateFlag == 1 ? '是' : '否')

  const formatterStartDatetime = (row, column) =>
    row.docTitleStartDatetime != '' && row.docTitleStartDatetime != undefined
      ? tool.dateformat(new Date(row.docTitleStopDatetime), 'yyyy-mm-dd hh:mm:ss')
      : ''

  const formatterStopDatetime = (row, column) =>
    row.docTitleStopDatetime != '' && row.docTitleStopDatetime != undefined
      ? tool.dateformat(new Date(row.docTitleStopDatetime), 'yyyy-mm-dd hh:mm:ss')
      : ''

  //数据表格选择框变化
  const C_SelectionChange = function (selection) {
    state.selection = []
    state.selectionId = []
    state.selectionName = []
    state.selection = selection
    for (const title of selection) {
      state.selectionId.push(title.docTitleId)
      state.selectionName.push(title.docTitleName)
    }
    state.selectionNum = selection.length
  }
  const rowClick = function (row, event, column) {}

  //重置
  const reset = () => {
    state.doctorTitleFormInline.docTitleName = ''
    onQuery()
  }

  //分页查询
  const onQuery = function (start, PageSize) {
    const url = APP_GLOBAL.API['BASE']['title-query']
    const params = {
      docTitleName: state.doctorTitleFormInline.docTitleName,
      orgId: state.doctorTitleFormInline.orgId,
      pageNum: state.CurPage || 0,
      pageSize: PageSize || state.PageSize,
    }
    return _this.$http.requestJSON('post', url, params).then((response) => {
      state.titleAry = response.data.records
      state.Total = response.data.total
      state.CurPage = response.data.pageNum
    })
  }
  //分页页码变化函数
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery(0, state.PageSize)
  }
  //当前页变化函数
  const CurChange = function (page) {
    state.CurPage = page
    onQuery((page - 1) * state.PageSize, state.PageSize)
  }
  //打开新增表单
  const onAdd = function () {
    for (var k in state.doctorTitleForm) {
      state.doctorTitleForm[k] = ''
    }
    state.FormVisible = true
    state.doctorTitleForm['docTitleStartDatetime'] = tool.dateformat(new Date(), 'yyyy-mm-dd hh:mm:ss')
    state.doctorTitleForm['orgId'] = state.doctorTitleFormInline.orgId
    state.doctorTitleForm['docTitleStatus'] = state.docTitleStatus
  }
  //删除
  const onDelete = function (row) {
    const url = APP_GLOBAL.API['BASE']['title-delete']
    if (row == 1) {
      //批量删除
      console.log(state.selection)
      if (state.selection.length <= 0) {
        message('请选择至少一条数据', 'warning')
        return
      }
      let docTitleName = ''
      const params = []
      for (const title of state.selectionName) {
        docTitleName += '、' + title
      }
      for (const title of state.selectionId) {
        params.push(title)
      }
      docTitleName = docTitleName.substring(1)
      _this
        .$confirm('此操作将永久删除【' + docTitleName + '】的职称，是否继续？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        .then(() => {
          _this.$http
            .requestJSON('post', url, params)
            .then((res) => {
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery(0, state.PageSize)
              } else {
              }
            })
            .catch((err) => {
              console.log(err)
              message('网络异常', 'error')
            })
        })
        .catch(() => {
          _this.$message({
            type: 'info',
            message: '取消删除',
          })
        })
    } else {
      const params = [row.docTitleId]
      _this
        .$confirm('此操作将永久删除【' + row.docTitleName + '】的职称，是否继续？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        .then(() => {
          _this.$http
            .requestJSON('post', url, params)
            .then((res) => {
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery(0, state.PageSize)
              } else {
              }
            })
            .catch((err) => {
              console.log(err)
              message('网络异常', 'error')
            })
        })
        .catch(() => {
          _this.$message({
            type: 'info',
            message: '取消删除',
          })
        })
    }
  }
  //打开编辑表单
  const onEdit = function (row) {
    state.doctorTitleForm.docTitleId = row.docTitleId
    state.FormVisible = true
    for (var k in state.doctorTitleForm) {
      state.doctorTitleForm[k] = ''
      if (row[k]) {
        state.doctorTitleForm[k] = row[k] + ''
      }
    }
    state.doctorTitleForm['docTitleStatus'] = row.docTitleStatus //状态特殊，特殊赋值
  }
  //新增
  const onSave = function () {
    const url = APP_GLOBAL.API['BASE']['title-save']
    let docTitleStartDatetime = tool.dateformat(new Date(state.doctorTitleForm.docTitleStartDatetime), 'yyyy-mm-dd hh:mm:ss')
    let docTitleStopDatetime = tool.dateformat(new Date(state.doctorTitleForm.docTitleStopDatetime), 'yyyy-mm-dd hh:mm:ss')
    const params = {
      docTitleId: state.doctorTitleForm.docTitleId,
      orgId: state.doctorTitleForm.orgId,
      docTitleCode: state.doctorTitleForm.docTitleCode,
      docTitleName: state.doctorTitleForm.docTitleName,
      docTitleType: state.doctorTitleForm.docTitleType, //职称类型(在公共字典维护)
      docTitleRotateFlag: state.doctorTitleForm.docTitleRotateFlag, //轮转标志  1是  0否
      docTitleEngageFlag: state.doctorTitleForm.docTitleEngageFlag, //进修标志  1是  0否
      docTitleStartDatetime: docTitleStartDatetime,
      docTitleStopDatetime: docTitleStopDatetime,
      docTitleNationalCode: state.doctorTitleForm.docTitleNationalCode,
      docTitleNationalName: state.doctorTitleForm.docTitleNationalName,
      docTitleStatus: state.doctorTitleForm.docTitleStatus, //启用状态 0 未启用 1启用
      docTitleRemark: state.doctorTitleForm.docTitleRemark,
    }
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['doctorTitleForm'].validate((valid) => {
      if (valid) {
        state.doctorTitleSaveLoading = true
        _this.$http
          .requestJSON('post', url, params)
          .then((res) => {
            if (res.code == 'KZ0000') {
              message(res.message, 'success')
              state.FormVisible = false
              onQuery(0, state.PageSize)
            } else {
            }
            state.doctorTitleSaveLoading = false
          })
          .catch((err) => {
            console.log(err)
            message('网络异常', 'error')
          })
        state.doctorTitleSaveLoading = false
      }
    })
  }
  //修改
  const onUpdate = function () {
    const url = APP_GLOBAL.API['BASE']['title-update']
    let docTitleStartDatetime = tool.dateformat(new Date(state.doctorTitleForm.docTitleStartDatetime), 'yyyy-mm-dd hh:mm:ss')
    let docTitleStopDatetime = tool.dateformat(new Date(state.doctorTitleForm.docTitleStopDatetime), 'yyyy-mm-dd hh:mm:ss')
    const params = {
      docTitleId: state.doctorTitleForm.docTitleId,
      orgId: state.doctorTitleForm.orgId,
      docTitleCode: state.doctorTitleForm.docTitleCode,
      docTitleName: state.doctorTitleForm.docTitleName,
      docTitleType: state.doctorTitleForm.docTitleType, //职称类型(在公共字典维护)
      docTitleRotateFlag: state.doctorTitleForm.docTitleRotateFlag, //轮转标志  1是  0否
      docTitleEngageFlag: state.doctorTitleForm.docTitleEngageFlag, //进修标志  1是  0否
      docTitleStartDatetime: docTitleStartDatetime,
      docTitleStopDatetime: docTitleStopDatetime,
      docTitleNationalCode: state.doctorTitleForm.docTitleNationalCode,
      docTitleNationalName: state.doctorTitleForm.docTitleNationalName,
      docTitleStatus: state.doctorTitleForm.docTitleStatus, //启用状态 0 未启用 1启用
      docTitleRemark: state.doctorTitleForm.docTitleRemark,
    }
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['doctorTitleForm'].validate((valid) => {
      if (valid) {
        state.doctorTitleUpdateLoading = true
        _this.$http
          .requestJSON('post', url, params)
          .then((res) => {
            if (res.code == 'KZ0000') {
              message(res.message, 'success')
              state.FormVisible = false
              onQuery(0, state.PageSize)
            } else {
            }
            state.doctorTitleUpdateLoading = false
          })
          .catch((err) => {
            console.log(err)
            message('网络异常', 'error')
          })
        state.doctorTitleUpdateLoading = false
      }
    })
  }
  //禁用
  const onDisable = function (row) {
    _this.$confirm('确定停用【' + row.docTitleName + '】的职称？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          const url = APP_GLOBAL.API['BASE']['title-update']
          const params = {
            docTitleId: row.docTitleId,
            orgId: row.orgId,
            docTitleCode: row.docTitleCode,
            docTitleName: row.docTitleName,
            docTitleType: row.docTitleType, //职称类型(在公共字典维护)
            docTitleRotateFlag: row.docTitleRotateFlag, //轮转标志  1是  0否
            docTitleEngageFlag: row.docTitleEngageFlag, //进修标志  1是  0否
            docTitleStartDatetime: row.docTitleStartDatetime,
            docTitleStopDatetime: row.docTitleStopDatetime,
            docTitleNationalCode: row.docTitleNationalCode,
            docTitleNationalName: row.docTitleNationalName,
            docTitleStatus: 0, //启用状态 0 未启用 1启用
            docTitleRemark: row.docTitleRemark,
          }
          proxy.$http.requestJSON('post', url, params).then((response) => {
            if (response.code == 'KZ0000') {
              message(response.message, 'success')
              onQuery(state.CurPage, state.PageSize)
            } else {
              message(response.message, 'error')
            }
          })
        }
      },
    })
  }
  //启用
  const onEffect = function (row) {
    _this.$confirm('确定启用【' + row.docTitleName + '】的职称？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {
        if (action == 'confirm') {
          const url = APP_GLOBAL.API['BASE']['title-update']
          const params = {
            docTitleId: row.docTitleId,
            orgId: row.orgId,
            docTitleCode: row.docTitleCode,
            docTitleName: row.docTitleName,
            docTitleType: row.docTitleType, //职称类型(在公共字典维护)
            docTitleRotateFlag: row.docTitleRotateFlag, //轮转标志  1是  0否
            docTitleEngageFlag: row.docTitleEngageFlag, //进修标志  1是  0否
            docTitleStartDatetime: row.docTitleStartDatetime,
            docTitleStopDatetime: row.docTitleStopDatetime,
            docTitleNationalCode: row.docTitleNationalCode,
            docTitleNationalName: row.docTitleNationalName,
            docTitleStatus: 1, //启用状态 0 未启用 1启用
            docTitleRemark: row.docTitleRemark,
          }
          proxy.$http.requestJSON('post', url, params).then((response) => {
            if (response.code == 'KZ0000') {
              message(response.message, 'success')
              onQuery(state.CurPage, state.PageSize)
            } else {
              message(response.message, 'error')
            }
          })
        }
      },
    })
  }

  const resize = function () {
    //设置表格和表单高度
    //获取窗口高度
    var wh = window.innerHeight - 70
    var wW = window.innerWidth - 70
    state.tableH = wh - 100
    var height = window.innerHeight * 0.6
    var width = window.innerWidth * 0.6
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    nextTick(function () {
      window.addEventListener('resize', function () {
        resize()
      })
      resize()
      //初始化类型下拉框
      initTypeAry()
      //自动设置当前登录机构的orgId
      state.doctorTitleFormInline.orgId = state.LOGON['ORG.ID']
      onQuery(0, state.PageSize)
    })
  }
  onMounted(() => {
    Initializer()
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }

  .just-center {
    justify-content: center;
  }
</style>
