<template>
  <v-main>
    <template #header>
      <el-form :inline="true" :model="state.formInline" @submit.prevent>
        <el-form-item :label="DO+'名称'">
          <el-input
            placeholder="根据名称模糊匹配"
            v-model="state.formInline.deptName"
            @keyup.enter.prevent="onQuery()"
          ></el-input>
        </el-form-item>
        <el-form-item :label="'上级' + DO">
          <el-select v-model="state.formInline.deptParentId" clearable filterable :placeholder="'请选择' + DO">
            <el-option v-for="item in state.Dept_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId"> </el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="onAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template v-slot="{ tableHeight }">
      <div class="operate"></div>
      <el-table
        v-loading="state.deptQueryLoading"
        :data="state.Dep_Ary"
        border
        :height="tableHeight"
        @selection-change="C_SelectionChange"
        highlight-current-row
        @row-click="rowClick"
      >
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="deptCode" :label="DO + '编码'" width="100" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column prop="deptName" :label="DO + '名称'" width="130" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column prop="deptAddress" :label="DO + '地址'" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column prop="deptParentName" :label="'上级' + DO" width="130" :show-overflow-tooltip="true"></el-table-column>
        <el-table-column
          prop="deptType"
          :label="DO + '类型'"
          width="100"
          :formatter="formatter_DepType"
          :show-overflow-tooltip="true"
        ></el-table-column>
        <el-table-column
          prop="deptType"
          label="关联病区"
          width="120"
          :formatter="formatter_wardType"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="deptIsActivate"
          label="生效状态"
          width="80"
          :formatter="formatter_active"
          :show-overflow-tooltip="true"
        ></el-table-column>
        <el-table-column
          prop="deptActivateDate"
          label="生效日期"
          width="130"
          :show-overflow-tooltip="true"
          :formatter="formatter_activateDate"
        ></el-table-column>
        <el-table-column
          prop="deptNoActivateDate"
          label="失效日期"
          :formatter="formatter_noActivateDate"
          :show-overflow-tooltip="true"
        ></el-table-column>
        <el-table-column align="center" label="操作" fixed="right" width="90" :show-overflow-tooltip="true">
          <template #default="scope">
            <el-button @click="onEdit(scope.row)" link type="primary">编辑</el-button>
            <el-button :loading="state.deptRemoveLoading" @click="onDelete(scope.row)" link type="danger">删除 </el-button>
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
        :total="state.Dep_Total"
      >
      </el-pagination>
    </template>
  </v-main>
  <!-- 表单窗口 -->
  <VWindow v-if="state.FormVisible" v-model="state.FormVisible" width="500px" height="700px">
    <template #head>
      <div>{{ DO }}信息</div>
    </template>
    <div class="flex-column" style="width: 100%; height: 100%">
      <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
        <el-form
          :model="state.DepForm"
          ref="DepForm"
          :rules="state.rules"
          label-position="right"
          label-width="120px"
          onsubmit="return false;"
        >
          <el-form-item :label="DO + '编码'" prop="deptCode">
            <el-input v-model="state.DepForm.deptCode" maxlength="100"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '名称'" prop="deptName">
            <el-input v-model="state.DepForm.deptName" maxlength="50"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '地址'" prop="deptAddress">
            <el-input v-model="state.DepForm.deptAddress" maxlength="255"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '电话'" prop="deptTel">
            <el-input v-model="state.DepForm.deptTel" maxlength="15"></el-input>
          </el-form-item>
          <el-form-item :label="'上级' + DO" prop="deptParentId">
            <el-select v-model="state.DepForm.deptParentId" clearable filterable placeholder="请选择">
              <el-option v-for="item in state.SUP_Dep_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId + ''">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="DO + '类型'" :prop="DO == '科室' ? 'deptType' : ''">
            <el-select v-model="state.DepForm.deptType" placeholder="请选择" style="width: 100%">
              <el-option v-for="item in state.Type_Ary" :key="item.CODE" :label="item.NAME" :value="item.CODE"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="state.DepForm.deptType == 'FH0020.01'" label="对照病区" prop="deptType">
            <el-select v-model="state.DepForm.wardType" multiple filterable placeholder="请选择" style="width: 100%">
              <el-option v-for="item in state.Ward_Ary" :key="item.deptId" :label="item.deptName" :value="item.deptId">
              </el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="就诊类型限制">
            <el-row style="width: 100%">
              <el-col :span="6">
                <el-form-item prop="deptIsOutpatientService">
                  <el-checkbox
                    v-model="state.DepForm.deptIsOutpatientService"
                    true-value="true"
                    false-value="false"
                    :checked="state.DepForm.deptIsOutpatientService == 'true' ? true : false"
                    class="remember"
                    >门诊
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="deptIsEmergencyTreatment">
                  <el-checkbox
                    v-model="state.DepForm.deptIsEmergencyTreatment"
                    true-value="true"
                    false-value="false"
                    :checked="state.DepForm.deptIsEmergencyTreatment == 'true' ? true : false"
                    class="remember"
                    >急诊
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="deptIsPhysicalExamination">
                  <el-checkbox
                    v-model="state.DepForm.deptIsPhysicalExamination"
                    true-value="true"
                    false-value="false"
                    :checked="state.DepForm.deptIsPhysicalExamination == 'true' ? true : false"
                    class="remember"
                    >体检
                  </el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item prop="deptIsBeHospitalized">
                  <el-checkbox
                    v-model="state.DepForm.deptIsBeHospitalized"
                    true-value="true"
                    false-value="false"
                    :checked="state.DepForm.deptIsBeHospitalized == 'true' ? true : false"
                    class="remember"
                    >住院
                  </el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item> -->
          <el-form-item label="生效日期" prop="deptActivateDate">
            <el-date-picker
              v-model="state.DepForm.deptActivateDate"
              type="datetime"
              placeholder="选择日期"
              :disabled-date="disableActiveteDate"
              style="width: 100%"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item label="失效日期" prop="deptNoActivateDate">
            <el-date-picker v-model="state.DepForm.deptNoActivateDate" type="datetime" placeholder="选择日期" style="width: 100%">
            </el-date-picker>
          </el-form-item>
          <!-- <el-form-item label="全院权限">
            <el-row style="width: 100%">
              <el-col :span="6">
                <el-form-item prop="isAllLimitsAuthority">
                  <el-checkbox v-model="state.DepForm.isAllLimitsAuthority" :true-value="1" :false-value="0" class="remember">
                  </el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item> -->
          <el-form-item :label="DO == '科室' ? '科别' : '机构等级'" :prop="DO == '科室' ? 'caty' : ''">
            <el-input v-model="state.DepForm.caty" maxlength="6"></el-input>
          </el-form-item>
          <el-form-item v-if="DO == '科室'" label="医保医院科室名称" prop="hospDeptName">
            <el-input v-model="state.DepForm.hospDeptName" maxlength="100"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '负责人姓名'" prop="deptResperName">
            <el-input v-model="state.DepForm.deptResperName" maxlength="50"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '负责人电话'" prop="deptResperTel">
            <el-input v-model="state.DepForm.deptResperTel" maxlength="50"></el-input>
          </el-form-item>
          <el-form-item :label="DO + '成立日期'" prop="deptEstbdat">
            <el-date-picker
              v-model="state.DepForm.deptEstbdat"
              value-format="YYYY-MM-DD HH:mm:ss"
              type="datetime"
              placeholder="选择日期"
              style="width: 100%"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item label="属性" prop="propertyCode">
            <el-select v-model="state.DepForm.propertyCode" multiple filterable placeholder="请选择" style="width: 100%">
              <el-option
                v-for="item in state.propertyCode_Ary"
                :key="item.CODE"
                :label="item.NAME"
                :value="item.CODE"
              ></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="批准床位数量" prop="aprvBedCnt">
            <el-input v-model="state.DepForm.aprvBedCnt" maxlength="4"></el-input>
          </el-form-item>
          <el-form-item label="统筹区编号" prop="poolareaNo">
            <el-input v-model="state.DepForm.poolareaNo" maxlength="6"></el-input>
          </el-form-item>
          <el-form-item label="医师人数" prop="drPsncnt">
            <el-input v-model="state.DepForm.drPsncnt" maxlength="4"></el-input>
          </el-form-item>
          <el-form-item label="药师人数" prop="pharPsncnt">
            <el-input v-model="state.DepForm.pharPsncnt" maxlength="4"></el-input>
          </el-form-item>
          <el-form-item label="护士人数" prop="nursPsncnt">
            <el-input v-model="state.DepForm.nursPsncnt" maxlength="4"></el-input>
          </el-form-item>
          <el-form-item label="技师人数" prop="tecnPsncnt">
            <el-input v-model="state.DepForm.tecnPsncnt" maxlength="4"></el-input>
          </el-form-item> -->
          <el-form-item :label="DO + '图标'" prop="deptIco">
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
                  v-if="state.DepForm.deptIco != ''"
                  class="userIcon"
                  :src="'data:image/png;base64,' + state.DepForm.deptIco"
                ></el-image>
                <div v-else class="userIcon">点击上传</div>
              </el-upload>
            </el-tooltip>
          </el-form-item>
          <el-form-item label="描述" prop="deptDescription">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 3 }"
              maxlength="500"
              show-word-limit
              v-model="state.DepForm.deptDescription"
            ></el-input>
          </el-form-item>
          <el-form-item label="简介" prop="itro">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 3 }"
              maxlength="500"
              show-word-limit
              v-model="state.DepForm.itro"
            ></el-input>
          </el-form-item>
          <el-form-item label="生效状态" prop="deptIsActivate">
            <el-switch
              active-color="#13ce66"
              inactive-color="#ff4949"
              :active-value="1"
              :inactive-value="0"
              v-model="state.DepForm.deptIsActivate"
            >
            </el-switch>
          </el-form-item>
        </el-form>
      </el-scrollbar>
      <div class="flex-row just-center">
        <el-button @click="state.FormVisible = false">取消</el-button>
        <el-button v-if="state.DepForm.deptId" :loading="state.deptupdateLoading" type="primary" @click="onUpdate"
          >修改
        </el-button>
        <el-button v-else type="primary" :loading="state.deptSaveLoading" @click="onSave(state.DepForm)"> 保存 </el-button>
      </div>
    </div>
  </VWindow>
</template>

<script setup>
  import { reactive, getCurrentInstance } from 'vue'

  import { useRouter, useRoute } from 'vue-router'
  import { tool, func } from '@e-hit/shared--utils'

  const router = useRouter()
  const route = useRoute()

  console.log(`output->router`, router)
  console.log(`output->route`, route)

  const { proxy } = getCurrentInstance()
  const _this = proxy
  const isNum = (rule, value, callback) => {
    const price = /^[0-9]*$/
    if (!price.test(value)) {
      callback(new Error('金额只能为数字'))
    } else {
      callback()
    }
  }
  const DO = APP_GLOBAL.CONFIG.PRODUCTORG && APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? '机构' : '科室'
  const state = reactive({
    propertyCode_Ary: [],
    LOGON: null,
    Org_Ary: [],
    Dept_Ary: [],
    deptQueryLoading: false,
    deptSaveLoading: false,
    deptupdateLoading: false,
    deptRemoveLoading: false,
    formInline: {
      orgId: '',
      deptName: '',
    },
    DepForm: {
      deptId: '',
      orgId: '',
      deptParentId: '',
      deptCode: '',
      deptName: '',
      deptInternationalCode: '',
      deptInternationalName: '',
      deptAddress: '',
      deptType: '',
      wardType: [],
      deptIsActivate: 1,
      deptActivateDate: '',
      deptNoActivateDate: '',
      // deptIsOutpatientService: '',
      // isAllLimitsAuthority: 0,
      // deptIsEmergencyTreatment: '',
      // deptIsPhysicalExamination: '',
      // deptIsBeHospitalized: '',
      caty: '', //科别
      hospDeptName: '', //医保医院名称
      itro: '', //简介
      deptResperName: '', //负责人姓名
      deptResperTel: '', //负责人电话
      deptEstbdat: '', //成立日期
      propertyCode: [], //科室属性
      //aprvBedCnt: '', //批准床位数量
      //poolareaNo: '', //统筹区编号
      //drPsncnt: '', //医师人数
      //pharPsncnt: '', //药师人数
      //nursPsncnt: '', //护士人数
      //tecnPsncnt: '', //技师人数
      deptTel: '',
      deptIco: '',
      deptDescription: '',
    },
    fileList: [],
    rules: {
      deptCode: [{ required: true, message: `请输入${DO}编码`, trigger: 'change' }],
      deptName: [{ required: true, message: `请输入${DO}名称`, trigger: 'change' }],
      deptAddress: [{ required: true, message: `请输入${DO}地址`, trigger: 'change' }],
      hospDeptName: [{ required: true, message: `请输入医保医院${DO}名称`, trigger: 'change' }],
      aprvBedCnt: [{ pattern: /^([0-9][0-9]{0,2}|1000)$/, message: '请输入小于1000的批准床位数量', trigger: 'blur' }],
      drPsncnt: [{ pattern: /^([0-9][0-9]{0,2}|1000)$/, message: '请输入小于1000的正整数', trigger: 'blur' }],
      pharPsncnt: [{ pattern: /^([0-9][0-9]{0,2}|1000)$/, message: '请输入小于1000的正整数', trigger: 'blur' }],
      nursPsncnt: [{ pattern: /^([0-9][0-9]{0,2}|1000)$/, message: '请输入小于1000的正整数', trigger: 'blur' }],
      tecnPsncnt: [{ pattern: /^([0-9][0-9]{0,2}|1000)$/, message: '请输入小于1000的正整数', trigger: 'blur' }],

      caty: [{ required: true, message: '请输入科别', trigger: 'change' }],
      deptInternationalCode: [{ required: true, message: `请输入国际${DO}编码`, trigger: 'change' }],
      deptInternationalName: [{ required: true, message: `请输入国际${DO}名称`, trigger: 'change' }],
      deptType: [{ required: true, message: `请选择${DO}类型`, trigger: 'change' }],
      deptActivateDate: [{ required: true, message: '请选择生效日期', trigger: 'change' }],
    },
    C_Selection: [],
    FormVisible: false,
    Dep_Ary: [],
    SUP_Dep_Ary: [],
    Dep_Total: 0,
    PageSize: 20,
    CurPage: 1,
    Type_Ary: [],
    Ward_Ary: [],
    deptIsActivate: 1, //打开新增窗口时给状态默认属性为有效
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

  const disableActiveteDate = (time) => {
    return time.getTime() < Date.now() - 8.64e7
  }
  const formatter_wardType = (row, column) => {
    const strArr = (row.departmentWardList || []).map((item) => item.deptWardWardName)
    return strArr.join(',')
  }
  const formatter_DepType = function (row, column) {
    if (state.Type_Ary && row.deptType) {
      return state.Type_Ary.filter((data) => data.CODE == row.deptType)[0]
        ? state.Type_Ary.filter((data) => data.CODE == row.deptType)[0].NAME
        : ''
    }
    return ''
  }
  const formatter_active = function (row, column) {
    if (row.deptIsActivate === 1) {
      return '有效'
    }
    return '无效'
  }
  const formatter_activateDate = function (row, column) {
    if (row.deptActivateDate != '' && row.ChangeDept != undefined) {
      return tool.dateformat(new Date(row.deptActivateDate), 'yyyy-mm-dd hh:mm:ss')
    }
    return ''
  }
  const formatter_noActivateDate = function (row, column) {
    if (row.deptNoActivateDate != '' && row.deptNoActivateDate != undefined) {
      return tool.dateformat(new Date(row.deptNoActivateDate), 'yyyy-mm-dd hh:mm:ss')
    }
    return ''
  }
  const formatter_Org = function (row, column) {
    if (state.Org_Ary && row.orgId) {
      return state.Org_Ary.filter((data) => data.id == row.orgId)[0].orgName
    }
    return ''
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {}
  const initOrgAry = function () {
    return new Promise((resolve, reject) => {
      //查询机构列表
      const url = APP_GLOBAL.API['BASIS']['organiz-query2']
      const params = {}
      _this.$http.requestJSON('post', url, params).then((response) => {
        state.Org_Ary = response.data
        resolve()
      })
    })
  }
  const ChangeOrg = function () {
    onQuery(0, state.PageSize)
  }

  //重置
  const reset = () => {
    state.formInline.deptName = ''
    state.formInline.deptParentId = ''
    onQuery()
  }
  //分页查询
  const onQuery = function (start, PageSize) {
    state.deptQueryLoading = true
    const url = APP_GLOBAL.API['BASIS']['department-query']
    const params = {
      deptName: state.formInline.deptName,
      deptParentId: state.formInline.deptParentId,
      orgId: state.formInline.orgId,
      pageNum: state.CurPage || 0,
      pageSize: PageSize || state.PageSize,
      isQueryLastStage: false,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.Dep_Ary = response.data.records
        state.Dep_Total = response.data.total
        state.CurPage = response.data.pageNum
        state.deptQueryLoading = false
      })
      .catch((err) => {
        console.log(err)
        message('网络异常', 'error')
        state.deptQueryLoading = false
      })
  }

  //分页查询
  const queryAll = function () {
    const url = APP_GLOBAL.API['BASIS']['department-list']
    const params = {
      orgId: state.formInline.orgId,
      isQueryLastStage: false,
    }
    return _this.$http
      .requestJSON('post', url, params)
      .then((response) => {
        state.SUP_Dep_Ary = response.data.filter((item) => {
          //利用数组的filter方法过滤并改变原来数组
          return item.deptId != state.DepForm.deptId
        })
      })
      .catch((err) => {
        console.log(err)
        message('网络异常', 'error')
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
  //打开新增表单
  const onAdd = function () {
    // for (var k in state.DepForm) {
    //   if (k == 'isAllLimitsAuthority') state.DepForm[k] = 0
    //   else state.DepForm[k] = ''
    // }
    // state.DepForm[k] = ''
    for (let k in state.DepForm) {
      state.DepForm[k] = ''
    }
    if (!state.formInline.orgId) {
      message('请选择一个组织机构!', 'error')
      return
    }
    getDepartmentPropertyMappings()
    getWardList() //查询病区列表
    queryAll() //查询所有
    state.FormVisible = true
    state.DepForm['deptActivateDate'] = tool.dateformat(new Date(), 'yyyy-mm-dd hh:mm:ss')
    state.DepForm['orgId'] = state.formInline.orgId
    state.DepForm['deptIsActivate'] = state.deptIsActivate //打开新增表单时生效状态默认有效
  }
  const onSave = function () {
    const url = APP_GLOBAL.API['BASIS']['department-save']
    let deptActivateDate = tool.dateformat(new Date(state.DepForm.deptActivateDate), 'yyyy-mm-dd hh:mm:ss')
    let deptNoActivateDates = ''
    if (state.DepForm.deptNoActivateDate) {
      deptNoActivateDates = tool.dateformat(new Date(state.DepForm.deptNoActivateDate), 'yyyy-mm-dd hh:mm:ss')
    }
    const { wardType, propertyCode } = state.DepForm
    const departmentWardList = (wardType || []).map((item) => {
      return { deptWardWardId: item }
    })
    const departmentPropertyMappingParams = (propertyCode || []).map((item) => {
      return {
        propertyCode: item, //科室属性
      }
    })
    const params = {
      orgId: state.DepForm.orgId,
      deptParentId: state.DepForm.deptParentId,
      deptCode: state.DepForm.deptCode,
      deptName: state.DepForm.deptName,
      deptInternationalCode: state.DepForm.deptInternationalCode,
      deptInternationalName: state.DepForm.deptInternationalName,
      deptAddress: state.DepForm.deptAddress,
      deptType: state.DepForm.deptType,
      deptIsActivate: state.DepForm.deptIsActivate,
      deptActivateDate: deptActivateDate,
      deptNoActivateDate: deptNoActivateDates,
      // deptIsOutpatientService: state.DepForm.deptIsOutpatientService,
      // deptIsEmergencyTreatment: state.DepForm.deptIsEmergencyTreatment,
      // deptIsPhysicalExamination: state.DepForm.deptIsPhysicalExamination,
      // deptIsBeHospitalized: state.DepForm.deptIsBeHospitalized,
      departmentWardList,
      caty: state.DepForm.caty, //科别
      hospDeptName: state.DepForm.hospDeptName, //医保医院名称
      itro: state.DepForm.itro, //简介
      deptResperName: state.DepForm.deptResperName, //负责人姓名
      deptResperTel: state.DepForm.deptResperTel, //负责人电话
      deptEstbdat: state.DepForm.deptEstbdat, //成立日期
      departmentPropertyMappingParams,
      aprvBedCnt: state.DepForm.aprvBedCnt, //批准床位数量
      // poolareaNo: state.DepForm.poolareaNo, //统筹区编号
      // drPsncnt: state.DepForm.drPsncnt, //医师人数
      // pharPsncnt: state.DepForm.pharPsncnt, //药师人数
      // nursPsncnt: state.DepForm.nursPsncnt, //护士人数
      // tecnPsncnt: state.DepForm.tecnPsncnt, //技师人数
      deptTel: state.DepForm.deptTel, //电话
      deptIco: state.DepForm.deptIco, //图标
      deptDescription: state.DepForm.deptDescription, //描述
      // isAllLimitsAuthority: state.DepForm.isAllLimitsAuthority, //全院权限
    }
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['DepForm'].validate((valid) => {
      if (valid) {
        state.deptSaveLoading = true
        _this.$http
          .requestJSON('post', url, params)
          .then((res) => {
            if (res.code === 200) {
              message(res.message, 'success')
              state.FormVisible = false
              onQuery(0, state.PageSize)
            } else {
            }
            state.deptSaveLoading = false
          })
          .catch((err) => {
            console.log(err)
            message('网络异常', 'error')
            state.deptSaveLoading = false
          })
      }
    })
  }
  //修改
  const onUpdate = function () {
    const url = APP_GLOBAL.API['BASIS']['department-update']
    let deptActivateDate = tool.dateformat(new Date(state.DepForm.deptActivateDate), 'yyyy-mm-dd hh:mm:ss')
    let deptNoActivateDates = ''
    if (state.DepForm.deptNoActivateDate) {
      deptNoActivateDates = tool.dateformat(new Date(state.DepForm.deptNoActivateDate), 'yyyy-mm-dd hh:mm:ss')
    }
    const { wardType, propertyCode } = state.DepForm
    const departmentWardList = (wardType || []).map((item) => {
      return { deptWardWardId: item }
    })
    const departmentPropertyMappingParams = (propertyCode || []).map((item) => {
      return {
        baseDepartmentId: state.DepForm.deptId,
        propertyCode: item, //科室属性
      }
    })
    const params = {
      deptId: state.DepForm.deptId,
      orgId: state.DepForm.orgId,
      deptParentId: state.DepForm.deptParentId,
      deptCode: state.DepForm.deptCode,
      deptName: state.DepForm.deptName,
      deptInternationalCode: state.DepForm.deptInternationalCode,
      deptInternationalName: state.DepForm.deptInternationalName,
      deptAddress: state.DepForm.deptAddress,
      deptType: state.DepForm.deptType,
      deptIsActivate: state.DepForm.deptIsActivate,
      deptActivateDate: deptActivateDate,
      deptNoActivateDate: deptNoActivateDates,
      // deptIsOutpatientService: state.DepForm.deptIsOutpatientService,
      // deptIsEmergencyTreatment: state.DepForm.deptIsEmergencyTreatment,
      // deptIsPhysicalExamination: state.DepForm.deptIsPhysicalExamination,
      // deptIsBeHospitalized: state.DepForm.deptIsBeHospitalized,
      departmentWardList,

      caty: state.DepForm.caty,
      hospDeptName: state.DepForm.hospDeptName,
      itro: state.DepForm.itro,
      deptResperName: state.DepForm.deptResperName,
      deptResperTel: state.DepForm.deptResperTel,
      deptEstbdat: state.DepForm.deptEstbdat,
      departmentPropertyMappingParams,
      // aprvBedCnt: state.DepForm.aprvBedCnt,
      // poolareaNo: state.DepForm.poolareaNo,
      // drPsncnt: state.DepForm.drPsncnt,
      // pharPsncnt: state.DepForm.pharPsncnt,
      // nursPsncnt: state.DepForm.nursPsncnt,
      // tecnPsncnt: state.DepForm.tecnPsncnt,
      deptTel: state.DepForm.deptTel, //电话
      deptIco: state.DepForm.deptIco, //图标
      deptDescription: state.DepForm.deptDescription, //描述
      // isAllLimitsAuthority: state.DepForm.isAllLimitsAuthority, //全院权限
    }
    //对表单规则校验，校验结果通过发送api请求
    _this.$refs['DepForm'].validate((valid) => {
      if (valid) {
        state.deptupdateLoading = true
        _this.$http
          .requestJSON('post', url, params)
          .then((res) => {
            if (res.data == true) {
              message(res.message, 'success')
              state.FormVisible = false
              onQuery(0, state.PageSize)
            } else {
            }
            state.deptupdateLoading = false
          })
          .catch((err) => {
            console.log(err)
            message('网络异常', 'error')
          })
        state.deptupdateLoading = false
      }
    })
  }
  const onDelete = function (row) {
    const url = APP_GLOBAL.API['BASIS']['department-delete']
    const params = [row.deptId]
    _this
      .$confirm('此操作将永久删除【' + row.deptName + '】' + DO + ',是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then(() => {
        state.deptRemoveLoading = true
        _this.$http
          .requestJSON('post', url, params)
          .then((res) => {
            if (res.data == true) {
              message(res.message, 'success')
              onQuery(0, state.PageSize)
            } else {
            }
            state.deptRemoveLoading = false
          })
          .catch((err) => {
            console.log(err)
            message('网络异常', 'error')
            state.deptRemoveLoading = false
          })
      })
      .catch(() => {
        _this.$message({
          type: 'info',
          message: '取消删除',
        })
      })
  }
  const onEdit = function (row) {
    getDepartmentPropertyMappings()
    for (var k in state.DepForm) {
      // if (k == 'isAllLimitsAuthority') state.DepForm[k] = 0
      // else state.DepForm[k] = ''
      state.DepForm[k] = ''
      // if(k=='propertyCode')state.DepForm.propertyCode = []
      if (['wardType', 'propertyCode'].includes(k)) state.DepForm[k] = row[k] || []
      if (!['wardType', 'propertyCode'].includes(k)) state.DepForm[k] = row[k] ||''
    }
    state.DepForm.deptId = row.deptId
    //生效状态显示特殊，单独再赋值
    state.DepForm['deptIsActivate'] = row.deptIsActivate
    state.DepForm.wardType = (row.departmentWardList || []).map((item) => item.deptWardWardId)
    state.DepForm.propertyCode = (row.departmentPropertyMappingList || []).map((item) => item.propertyCode)
    queryAll()
    state.FormVisible = true
  }
  // 获取病区列表
  const getWardList = () => {
    // department-listByCondition
    const url = APP_GLOBAL.API['BASIS']['department-listByCondition']
    _this.$http.requestJSON('post', url, { deptType: 'FH0020.02' }).then((res) => {
      state.Ward_Ary = res.data || []
    })
  }
  // 获取列表
  const getDeptList = () => {
    // department-listByCondition
    const url = APP_GLOBAL.API['BASIS']['department-findListByCondition']
    _this.$http.requestJSON('post', url, { orgId: state.LOGON['ORG.ID'], isQueryLastStage: false }).then((res) => {
      state.Dept_Ary = res.data || []
    })
  }
  const initDictInfo = function (row, event, column) {
    const url = APP_GLOBAL.API['BASIS']['dict-query']
    const params = {
      orgId: state.LOGON['ORG.ID'],
      dictCode: 'FH0020',
      dictName: APP_GLOBAL.CONFIG.PRODUCTORG == 'MSC' ? null : '科室类型',
    }
    return _this.$http.requestJSON('post', url, params).then((response) => {
      if ((response.code = 200)) {
        let records = response.data
        if (records !== undefined && records.length > 0) {
          state.Type_Ary = records.map((item) => {
            return { CODE: item.dictItemCode, NAME: item.dictItemName }
          })
        }
      } else {
        message(response.message, 'error')
      }
    })
  }

  const getFile = function (file, fileList) {
    getBase64(file.raw).then((res) => {
      const params = res
      const index = params.lastIndexOf(',') + 1
      const deptIco = params.substring(index, params.length)
      state.DepForm.deptIco = deptIco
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
  // 查科室属性列表
  const getDepartmentPropertyMappings = async () => {
    const url = window.APP_GLOBAL.CONFIG.BASE_URL + '/system/department/getDepartmentPropertyMappings'
    await _this.$http.requestJSON('post', url, {}).then((res) => {
      state.propertyCode_Ary = (res.data || []).map((item) => {
        return { CODE: item.key, NAME: item.value }
      })
    })
  }
  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    state.formInline.orgId = state.LOGON['ORG.ID']
    getDeptList()
    onQuery(0, state.PageSize)
    getWardList()
    initDictInfo().then(() => {
      onQuery(0, state.PageSize)
    })
  }
  Initializer()
</script>

<style lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
  }

  .just-center {
    justify-content: center;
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
