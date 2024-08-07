<template>
  <div class="content flex-column">
    <vMain>
      <template #header>
        <el-form :inline="true" :model="state.formInline" @submit.prevent>
          <el-form-item label="科室名称">
            <el-select
              v-model="state.formInline.deptId"
              clearable
              filterable
              :filter-method="filterDeptListMethod"
              @change="ChangeDept"
              placeholder="请选择科室"
            >
              <el-option v-for="item in state.Dept_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="组织人员">
            <el-input placeholder="根据名称模糊匹配" v-model="state.formInline.keyword" @keyup.enter.prevent="onQuery"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="state.viewQueryLoading" @click="onQuery">查询</el-button>
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="onAdd">新增</el-button>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot="{ tableHeight }">
        <el-table :data="state.D_Ary" border @selection-change="C_SelectionChange" highlight-current-row @row-click="rowClick">
          <el-table-column type="index" width="45"></el-table-column>
          <el-table-column prop="empType" label="人员类型" :formatter="formatter_wtype"></el-table-column>
          <el-table-column prop="empCode" label="人员编码"></el-table-column>
          <el-table-column prop="empName" label="人员名称"></el-table-column>
          <el-table-column prop="empProfessionalTitle" label="人员职称"></el-table-column>
          <el-table-column prop="empSex" label="人员性别" :formatter="formatter_sex"></el-table-column>
          <el-table-column prop="empStatus" label="生效状态" :formatter="formatter_status"></el-table-column>
          <el-table-column align="center" label="操作" fixed="right" width="100">
            <template #default="scope">
              <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
              <el-button :loading="state.viewRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除 </el-button>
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
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight" :init-width="state.wwidth">
      <template #head>
        <div>人员信息</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.WForm"
            ref="Data_Form"
            :rules="state.rules"
            label-position="right"
            label-width="120px"
            onsubmit="return false;"
          >
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="人员编码" prop="empCode">
                    <el-input v-model="state.WForm.empCode"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="人员名称" prop="empName">
                    <el-input v-model="state.WForm.empName"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="人员类型" prop="empType">
                    <el-select v-model="state.WForm.empType" placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in state.Type_Ary" :key="item.code" :label="item.name" :value="item.code">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="人员性别" prop="empSex">
                    <el-select v-model="state.WForm.empSex" placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in state.Sex_Ary" :key="item.code" :label="item.name" :value="item.code">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="人员职称" prop="empTitle">
                    <el-select
                      v-model="state.WForm.empProfessionalId"
                      @change="changeTitleName"
                      filterable
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in state.title_Ary"
                        :key="item.docTitleId"
                        :label="item.docTitleName"
                        :value="item.docTitleId"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="科室/部门" prop="deptId">
                    <el-select
                      v-model="state.WForm.deptIdList"
                      clearable
                      filterable
                      :filter-method="filterMethod"
                      placeholder="请选择"
                      multiple
                      collapse-tags
                      collapse-tags-tooltip
                      :max-collapse-tags="5"
                      style="width: 100%"
                      @change="
                        () => {
                          state.WForm.empMainDeptId = null
                        }
                      "
                    >
                      <el-option
                        v-for="item in state.DepFilterAry"
                        :key="item.deptId"
                        :label="item.deptName"
                        :value="item.deptId"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="24"></el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="主科室" prop="empMainDeptId">
                    <el-select v-model="state.WForm.empMainDeptId" clearable placeholder="请选择" style="width: 100%">
                      <el-option v-for="item in mainDepAry" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="手术级别" prop="empSurgeryLevel">
                    <dictSelect
                      v-model="state.WForm.empSurgeryLevel"
                      url="basic/dictDictionary/getItemList"
                      code="dictItemCode"
                      label="dictItemName"
                      :params="{ dictCode: 'FH0065', pageSize: 99, orgId: state.orgId, pageNum: 0 }"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="24"></el-col>
              </el-row>
            </el-form-item>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="抗菌药物等级" prop="empAntimicrobialGrade">
                    <dictSelect
                      v-model="state.WForm.empAntimicrobialGrade"
                      url="basic/dictDictionary/getItemList"
                      code="dictItemCode"
                      label="dictItemName"
                      :params="{ dictCode: 'FH0031', pageSize: 99, orgId: state.orgId, pageNum: 0 }"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="24"></el-col>
              </el-row>
            </el-form-item>
            <el-form-item label="处方权">
              <el-row style="width: 100%">
                <el-col :span="6">
                  <el-form-item prop="empIsMedicinalHerbPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsMedicinalHerbPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsMedicinalHerbPrescription == '1' ? true : false"
                      class="remember"
                      >中药
                    </el-checkbox>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item prop="empIsWesternPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsWesternPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsWesternPrescription == '1' ? true : false"
                      class="remember"
                      >西药
                    </el-checkbox>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item prop="empIsToxicityPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsToxicityPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsToxicityPrescription == '1' ? true : false"
                      class="remember"
                      >毒性
                    </el-checkbox>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item prop="empIsAnaesthesiaPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsAnaesthesiaPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsAnaesthesiaPrescription == '1' ? true : false"
                      class="remember"
                      >麻醉
                    </el-checkbox>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item prop="empIsPsychiatricFirstPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsPsychiatricFirstPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsPsychiatricFirstPrescription == '1' ? true : false"
                      class="remember"
                      >精一
                    </el-checkbox>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item prop="empIsPsychiatricSecondPrescription">
                    <el-checkbox
                      v-model="state.WForm.empIsPsychiatricSecondPrescription"
                      true-value="1"
                      false-value="0"
                      :checked="state.WForm.empIsPsychiatricSecondPrescription == '1' ? true : false"
                      class="remember"
                      >精二
                    </el-checkbox>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-row style="width: 100%">
              <el-form-item label="医嘱模版权限" prop="templateAuthority">
                <dictRadio
                  v-model="state.WForm.templateAuthority"
                  :options="[
                    { label: '科室', value: 1 },
                    { label: '全院', value: 2 },
                    { label: '全部', value: 3 },
                  ]"
                />
              </el-form-item>
            </el-row>

            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="职工头像" prop="empIco">
                    <el-tooltip effect="dark" content="只能上传一张jpg/png文件" placement="top">
                      <el-upload
                        list-type="picture"
                        action=""
                        accept=".jpg, .png"
                        :limit="1"
                        :auto-upload="false"
                        :show-file-list="false"
                        :file-list="state.fileList"
                        :on-change="getFile"
                      >
                        <el-image
                          v-if="state.WForm.empIco != ''"
                          class="userIcon"
                          :src="'data:image/png;base64,' + state.WForm.empIco"
                        ></el-image>
                        <div v-else class="userIcon">点击上传</div>
                      </el-upload>
                    </el-tooltip>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="职工简介" prop="empSynopsis">
                    <el-input
                      v-model="state.WForm.empSynopsis"
                      :autosize="{ minRows: 3, maxRows: 3 }"
                      maxlength="600"
                      show-word-limit
                      type="textarea"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="职工擅长" prop="empForte">
                    <el-input
                      v-model="state.WForm.empForte"
                      :autosize="{ minRows: 3, maxRows: 3 }"
                      maxlength="600"
                      show-word-limit
                      type="textarea"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-row style="width: 100%">
              <el-col :span="24">
                <el-form-item label="是否虚拟人员" prop="empIsFictitious">
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#ff4949"
                    :active-value="1"
                    :inactive-value="0"
                    v-model="state.WForm.empIsFictitious"
                  >
                  </el-switch>
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="生效状态" prop="W_STATE">
                    <el-switch
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      active-value="1"
                      inactive-value="0"
                      v-model="state.WForm.empStatus"
                    >
                    </el-switch>
                  </el-form-item>
                </el-col>
                <el-col :span="24"></el-col>
              </el-row>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.FormVisible = false" style="width: 80px">取消</el-button>
          <el-button
            type="primary"
            :loading="state.WForm.empId ? state.viewUpdateLoading : state.viewSaveLoading"
            @click="onSave"
            style="width: 80px"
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

  import DictSelect from './compoents/dictSelect.vue'
  import { func } from '@e-hci/shared--utils'

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const LOGON = func.GET_LOGON()
  const state = reactive({
    orgId: LOGON['ORG.ID'],
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',
    Org_Ary: [],
    Dept_Ary: [],
    viewQueryLoading: false,
    viewSaveLoading: false,
    viewUpdateLoading: false,
    viewRemoveLoading: false,
    formInline: {
      orgId: '',
      deptId: '',
      keyword: '',
    },
    WForm: {
      empId: '',
      orgId: '',
      empCode: '',
      empName: '',
      empType: '',
      empProfessionalId: '',
      empProfessionalTitle: '',
      empSex: '',
      empStatus: '',
      empIsFictitious: 0,
      deptId: '',
      deptIdList: [],
      empMainDeptId: null,
      empSurgeryLevel: '',
      empAntimicrobialGrade: '',
      empIsMedicinalHerbPrescription: '',
      empIsWesternPrescription: '',
      empIsToxicityPrescription: '',
      empIsAnaesthesiaPrescription: '',
      empIsPsychiatricFirstPrescription: '',
      empIsPsychiatricSecondPrescription: '',
      templateAuthority: '',
      empIco: '',
      empSynopsis: '',
      empForte: '',
    },
    rules: {
      deptIdList: [
        {
          required: true,
          message: '请选择科室',
          trigger: 'blur',
        },
      ],
      empCode: [
        {
          required: true,
          message: '请输入编码',
          trigger: 'blur',
        },
        { max: 100, message: '编码的长度不能超过100', trigger: 'blur' },
      ],
      empName: [
        {
          required: true,
          message: '请输入名称',
          trigger: 'blur',
        },
        { max: 100, message: '名称的长度不能超过100', trigger: 'blur' },
      ],
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    DepAry: [],
    defaultDeptList: [],
    DepFilterAry: [],
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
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
    Sex_Ary: [
      {
        code: 'FH0001.00',
        name: '未知性别',
      },
      {
        code: 'FH0001.01',
        name: '男',
      },
      {
        code: 'FH0001.02',
        name: '女',
      },
      {
        code: 'FH0001.09',
        name: '未说明性别',
      },
    ],
    Type_Ary: [
      {
        code: 'FH0005.01',
        name: '医生',
      },
      {
        code: 'FH0005.02',
        name: '护士',
      },
      {
        code: '3',
        name: '技师',
      },
      {
        code: '0',
        name: '其他',
      },
    ],
    title_Ary: [],

    fileList: [],
    message_img: '',
  })

  const mainDepAry = computed(() => {
    let arry = []
    state.WForm.deptIdList.forEach((i) => {
      let depItem = state.DepAry.find((k) => i === k.deptId)
      if (depItem) {
        arry.push(depItem)
      }
    })
    return arry
  })

  const message = function (msg, type) {
    _this.$message({
      showClose: true,
      message: msg || '消息',
      type: type || 'success',
      duration: type === 'error' ? 5000 : 3000,
    })
  }
  //重置
  const reset = () => {
    state.formInline.keyword = ''
    state.formInline.deptId = ''
    onQuery()
  }
  const notify = function (msg, type) {
    _this.$notify({
      title: '提示',
      message: msg || '消息',
      type: type || 'success',
    })
  }
  const formatter_wtype = function (row, column) {
    row.empType = row.empType + ''
    if (state.Type_Ary && row.empType) {
      return (state.Type_Ary.filter((data) => data.code == row.empType)[0] || { name: '' }).name
    }
    return ''
  }
  const formatter_status = function (row, column) {
    row.empStatus = row.empStatus + ''
    if (state.statusAry && row.empStatus) {
      return state.statusAry.filter((data) => data.code == row.empStatus)[0].name
    }
    return ''
  }
  const formatter_sex = function (row, column) {
    if (state.Sex_Ary && row.empSex) {
      return state.Sex_Ary.filter((data) => data.code == row.empSex)[0].name
    }
    return ''
  }
  const formatter_Org = function (row, column) {
    if (state.Org_Ary && row.orgId) {
      return state.Org_Ary.filter((data) => data.orgId == row.orgId)[0].name
    }
    return ''
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {}
  const initDictSex = function (row, event, column) {
    const url = APP_GLOBAL.API['BASE']['dict-query']
    const params = {
      orgId: func.GET_LOGON()['ORG.ID'],
      pageNo: 1,
      pageSize: 100,
      dictCode: 'FH0001',
      dictName: '性别编码',
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((res) => {
        if ((res.code = 'KZ0000')) {
          var records = res.data
          if (records !== undefined && records.length > 0) {
            state.Sex_Ary = records.map((item) => {
              return {
                code: item.dictItemCode,
                name: item.dictItemName,
              }
            })
          }
        } else {
          message(res.message, 'error')
        }
      })
      .finally(() => {})
  }
  function filterDeptListMethod(val) {
    if (val) {
      //过滤检索  拼音、汉字
      state.Dept_Ary = state.defaultDeptList.filter((item) => item.deptPinyin.includes(val) || item.deptName.includes(val))
    } else {
      //val为空时，还原数组
      state.Dept_Ary = state.defaultDeptList
    }
  }
  function filterMethod(val) {
    if (val) {
      //过滤检索  拼音、汉字
      state.DepFilterAry = state.DepAry.filter((item) => item.deptPinyin.includes(val) || item.deptName.includes(val))
    } else {
      //val为空时，还原数组
      state.DepFilterAry = state.DepAry
    }
  }
  const initDictWorkerType = function (row, event, column) {
    const url = APP_GLOBAL.API['BASE']['dict-query']
    const params = {
      orgId: func.GET_LOGON()['ORG.ID'],
      pageNo: 1,
      pageSize: 100,
      dictCode: 'FH0005',
      dictName: '人员类型',
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        if ((response.data.code = 'KZ0000')) {
          var records = response.data
          if (records !== undefined && records.length > 0) {
            state.Type_Ary = records.map((item) => {
              return {
                code: item.dictItemCode,
                name: item.dictItemName,
              }
            })
          }
        } else {
          message(response.data.message, 'error')
        }
      })
      .finally(() => {})
  }
  const initDicttitleAry = function (start, PageSize) {
    const url = APP_GLOBAL.API['BASE']['title-query']
    const params = {
      docTitleName: '',
      orgId: func.GET_LOGON()['ORG.ID'],
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http.requestJSON('post', url, params).then((response) => {
      state.title_Ary = response.data.records
    })
  }
  const changeTitleName = function (val) {
    let opt = {}
    for (const i in state.title_Ary) {
      var item = state.title_Ary[i]
      if (item.docTitleId === val) {
        opt = item
        break
      }
    }
    if (typeof opt.docTitleName == 'undefined') {
      state.WForm.empProfessionalTitle = ''
    } else {
      state.WForm.empProfessionalTitle = opt.docTitleName
    }
  }
  const initOrgAry = function () {
    const url = APP_GLOBAL.API['BASE']['organiz-query']
    const params = {
      pageNum: 0,
      pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        if (response.data.code == 'KZ0000') {
          state.Org_Ary = response.data.records
          if (state.Org_Ary.length > 0) {
            initDep(state.Org_Ary[0].orgId)
          }
        }
      })
      .finally(() => {})
  }
  const ChangeOrg = function (val) {
    //onQuery(0, state.PageSize)
    initDep(val)
  }
  const initDep = function (orgId) {
    const url = APP_GLOBAL.API['BASE']['department-list']
    const keyword = ''
    const params = {
      // code: keyword,
      // name: keyword,
      // orgId: state.formInline.orgId,
      // pageNum: 0,
      // pageSize: 1000,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.DepAry = response.data
        state.DepFilterAry = response.data
        state.defaultDeptList = response.data
        state.Dept_Ary = response.data
      })
      .finally(() => {})
  }
  const ChangeDept = function (val) {
    onQuery(0, state.PageSize)
  }
  const onQuery = function (start, PageSize) {
    if (!state.formInline.orgId) {
      message('请选择机构或医院！', 'error')
      return
    }
    if (!PageSize) {
      PageSize = state.PageSize
    }
    state.viewQueryLoading = true
    const url = APP_GLOBAL.API['BASE']['worker-query']
    const params = {
      keyword: state.formInline.keyword,
      orgId: state.formInline.orgId,
      deptId: state.formInline.deptId,
      pageNum: state.CurPage,
      pageSize: PageSize,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.D_Ary = response.data.records
        state.D_Total = response.data.total
        state.CurPage = response.data.pageNum
        state.viewQueryLoading = false
      })
      .finally(() => {
        state.viewQueryLoading = false
      })
  }
  const SizeChange = function (val) {
    state.PageSize = val
    onQuery(0, state.PageSize)
  }
  const CurChange = function (page) {
    state.CurPage = page
    onQuery((page - 1) * state.PageSize, state.PageSize)
  }
  const onAdd = function () {
    state.FormVisible = true
    for (var k in state.WForm) {
      state.WForm[k] = ''
    }
    state.WForm['orgId'] = state.formInline.orgId
    state.WForm['deptId'] = state.formInline.deptId
    state.WForm['empStatus'] = '1'
  }
  const onSave = function () {
    state.WForm['orgId'] = state.formInline.orgId
    state.WForm['deptId'] = state.formInline.deptId
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['Data_Form'].validate((valid) => {
      if (valid) {
        if (state.WForm.empId != '') {
          updateFun()
        } else {
          saveFun()
        }
      }
    })
  }
  const updateFun = function () {
    state.viewUpdateLoading = true
    const url = APP_GLOBAL.API['BASE']['worker-update']
    _this.$http
      .requestJSON('post', url, state.WForm)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.FormVisible = false
          onQuery(0, state.PageSize)
        } else {
          message(res.message, 'error')
        }
        state.viewUpdateLoading = false
      })
      .finally(() => {
        state.viewUpdateLoading = false
      })
  }
  const saveFun = function () {
    state.viewSaveLoading = true
    const url = APP_GLOBAL.API['BASE']['worker-save']
    _this.$http
      .requestJSON('post', url, state.WForm)
      .then((res) => {
        if (res.code == 'KZ0000') {
          message(res.message, 'success')
          state.FormVisible = false
          onQuery(0, state.PageSize)
        } else {
          message(res.message, 'error')
        }
        state.viewSaveLoading = false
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
          state.viewRemoveLoading = true
          let data = [row]
          const url = APP_GLOBAL.API['BASE']['worker-delete'] //"/mdm/role/delete";
          const ids = []
          ids.push(row.empId)
          const params = {
            ids: ids,
          }
          _this.$http
            .requestJSON('post', url, params)
            .then((res) => {
              if (res.code == 'KZ0000') {
                message(res.message, 'success')
                onQuery(0, state.PageSize)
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
  const onEdit = function (row) {
    state.FormVisible = true
    for (var k in state.WForm) {
      state.WForm[k] = ''
      if (row[k]) {
        state.WForm[k] = row[k]
      }
    }
    // 是否虚拟人员重新赋值
    state.WForm.empIsFictitious = row.empIsFictitious ? 1 : 0
  }

  const getFile = function (file, fileList) {
    getBase64(file.raw).then((res) => {
      const params = res
      const index = params.lastIndexOf(',') + 1
      const empIco = params.substring(index, params.length)
      state.WForm.empIco = empIco
    })
  }
  const getBase64 = function (file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader()
      let imgResult = ''
      reader.readAsDataURL(file)
      reader.onload = function () {
        imgResult = reader.result
      }
      reader.onerror = function (error) {
        reject(error)
      }
      reader.onloadend = function () {
        resolve(imgResult)
      }
    })
  }

  const resize = function () {
    //设置表格和表单高度
    //获取窗口高度
    var wh = window.innerHeight - 70
    var wW = window.innerWidth - 70
    state.tableH = wh - 100
    var height = window.innerHeight * 0.6
    var width = window.innerWidth * 0.3
    state.wheight = height + 'px'
    state.wwidth = width + 'px'
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    state.formInline.orgId = state.LOGON['ORG.ID']
    nextTick(function () {
      window.addEventListener('resize', function () {
        resize()
      })
      resize()
      initDictSex().then(() => {
        initDictWorkerType().then(() => {
          initDep().then(() => {
            initDicttitleAry()
            onQuery(0, state.PageSize)
          })
        })
      })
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
  .userIcon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: 1px solid #d1d1d1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
