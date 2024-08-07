<template>
  <div class="content flex-column" style="height: 100%; width: 100%">
    <div style="padding: 2px">
      <div class="v-table-toolbar border-bottom">
        <el-input
          v-model="state.formInline.keyword"
          style="width: 200px"
          size="small"
          placeholder="关键字"
          @keyup.enter="onQuery()"
        >
        </el-input>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onQuery">查询</el-button>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onAdd">新增</el-button>
      </div>
    </div>
    <div class="flex-column" style="padding: 2px; height: calc(100% - 64px)">
      <el-table
        :data="state.Org_Ary"
        border
        :height="'100%'"
        @selection-change="C_SelectionChange"
        highlight-current-row
        @row-click="rowClick"
        style="width: 100%"
        size="small"
      >
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column type="selection" width="45"></el-table-column>
        <el-table-column type="expand">
          <template #default="props">
            <el-form label-position="right" label-width="150px">
              <el-form-item label-width="0px">
                <el-row style="width: 100%">
                  <el-col :span="12">
                    <el-form-item label="组织地址">
                      <span>{{ props.row.ORG_ADDR }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="组织简介">
                      <span>{{ props.row.ORG_DESC }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form-item>
            </el-form>
          </template>
        </el-table-column>
        <el-table-column prop="ORG_CODE" label="组织编码" width="120" show-overflow-tooltip></el-table-column>
        <el-table-column prop="ORG_NAME" label="组织名称" width="150" show-overflow-tooltip>
          <template #default="scope">
            <span :style="{ color: scope.row['ORG_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['ORG_NAME'] }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="ORG_SHORT" label="组织简称" width="120" show-overflow-tooltip></el-table-column>
        <el-table-column prop="ORG_TELL" label="组织电话" width="100" show-overflow-tooltip></el-table-column>
        <el-table-column prop="ORG_TYPE" label="组织类型" width="100" :formatter="formatter_OrgType"> </el-table-column>
        <el-table-column prop="LONG_ITUDE" label="经度坐标" width="80" show-overflow-tooltip></el-table-column>
        <el-table-column prop="LAT_ITUDE" label="纬度坐标" width="80" show-overflow-tooltip></el-table-column>
        <el-table-column prop="ORG_ADDR" label="组织地址" show-overflow-tooltip></el-table-column>

        <!--<el-table-column prop="ORG_STATE" label="生效状态" width="80"></el-table-column>-->
        <el-table-column label="操作" fixed="right" width="180">
          <template #default="scope">
            <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small"> </el-button>
            <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="flex-column" style="padding: 2px; height: 24px">
      <el-pagination
        small
        background
        @size-change="OrgSizeChange"
        @current-change="OrgCurChange"
        :current-page="state.Org_CurPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="state.PageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="state.Org_Total"
      >
      </el-pagination>
    </div>
    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight" :init-width="state.wwidth">
      <template #head>
        <div>组织信息</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-form
            :model="state.OrgForm"
            label-position="right"
            :rules="state.rules"
            label-width="120px"
            onsubmit="return false;"
          >
            <!--<UnivTitle text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />-->
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="组织类型" prop="type">
                    <el-radio-group v-model="state.OrgForm.ORG_TYPE" size="small">
                      <el-radio v-for="item in state.Type_Ary" :key="item.CODE" :value="item.CODE">
                        {{ item.VALUE }}
                      </el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="组织编码" prop="ORG_CODE">
                    <el-input v-model="state.OrgForm.ORG_CODE" size="small"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="组织名称" prop="ORG_NAME">
                    <el-input v-model="state.OrgForm.ORG_NAME" size="small"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="组织简称" prop="ORG_SHORT">
                    <el-input v-model="state.OrgForm.ORG_SHORT" size="small"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="组织电话" prop="ORG_TELL">
                    <el-input v-model="state.OrgForm.ORG_TELL" size="small"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="组织邮箱" prop="ORG_EMAIL">
                    <el-input v-model="state.OrgForm.ORG_EMAIL" size="small"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="组织地址" prop="ORG_ADDR">
                    <el-input
                      type="textarea"
                      v-model="state.OrgForm.ORG_ADDR"
                      size="small"
                      maxlength="300"
                      show-word-limit
                      :autosize="{ minRows: 1, maxRows: 2 }"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="24">
                  <el-form-item label="组织简介" prop="ORG_DESC">
                    <el-input
                      type="textarea"
                      v-model="state.OrgForm.ORG_DESC"
                      size="small"
                      maxlength="300"
                      show-word-limit
                      :autosize="{ minRows: 1, maxRows: 2 }"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="经度坐标" prop="LONG_ITUDE">
                    <el-input v-model="state.OrgForm.LONG_ITUDE" size="small"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="纬度坐标" prop="LAT_ITUDE">
                    <el-input v-model="state.OrgForm.LAT_ITUDE" size="small"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width: 100%">
                <el-col :span="12">
                  <el-form-item label="生效状态" prop="ORG_STATE">
                    <el-switch
                      active-color="#13ce66"
                      inactive-color="#ff4949"
                      active-value="Y"
                      inactive-value="N"
                      v-model="state.OrgForm.ORG_STATE"
                    >
                    </el-switch>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.FormVisible = false" size="small" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="onSave" size="small" style="width: 80px">保存</el-button>
        </div>
      </div>
    </VWindow>
  </div>
</template>

<script setup>
  import { reactive, nextTick, onMounted } from 'vue'
  import { VWindow } from '@e-hci/shared--modules'
  import { http, tool, func } from '@e-hci/shared--utils'
  const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',

    formInline: {
      keyword: '',
    },
    OrgForm: {
      ORG_ID: '',
      ORG_CODE: '',
      ORG_NAME: '',
      ORG_SHORT: '',
      ORG_EMAIL: '',
      ORG_TELL: '',
      ORG_TYPE: '',
      ORG_STATE: '',
      LONG_ITUDE: '',
      LAT_ITUDE: '',
      ORG_ADDR: '',
      ORG_DESC: '',
    },
    rules: {
      ORG_CODE: [{ required: true, message: '请输入编码', trigger: 'blur' }],
      ORG_NAME: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    },
    C_Selection: [],
    FormVisible: false,
    CurOrg: null,
    Org_Ary: [],
    Org_Total: 0,
    start: 0,
    PageSize: 20,
    Org_CurPage: 1,
    Type_Ary: [
      { CODE: 'MANAGE', VALUE: '管理组织' },
      { CODE: 'MEDICAL', VALUE: '医疗组织' },
      { CODE: 'RESTS', VALUE: '其他' },
    ],
  })

  const formatter_OrgType = function (row, column) {
    if (state.Type_Ary && row.ORG_TYPE) {
      return state.Type_Ary.filter((data) => data.CODE == row.ORG_TYPE)[0].VALUE
    }
    return ''
  }
  const C_SelectionChange = function (selection) {
    state.C_Selection = selection
  }
  const rowClick = function (row, event, column) {
    state.CurOrg = row
  }
  const onQuery = function () {
    const url = APP_GLOBAL.API['BDP']['org-master-query']
    const params = {
      keyword: state.formInline.keyword,
      start: state.start,
      limit: state.PageSize,
    }
    http
      .request('post', url, params)
      .then((response) => {
        state.Org_Ary = response.root
        state.Org_Total = response.total
        if (response.message) {
          tool.message(response.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const OrgSizeChange = function (val) {
    state.start = 0
    state.PageSize = val
    onQuery()
  }
  const OrgCurChange = function (page) {
    state.Org_CurPage = page
    state.start = (state.Org_CurPage - 1) * state.PageSize
    onQuery()
  }
  const onAdd = function () {
    state.FormVisible = true
    for (var k in state.OrgForm) {
      state.OrgForm[k] = ''
    }
  }
  const onSave = function () {
    const url = APP_GLOBAL.API['BDP']['org-master-save']
    const params = { data: JSON.stringify([state.OrgForm]) }
    http
      .request('post', url, params)
      .then((res) => {
        if (res.success == true) {
          tool.message(res.message, 'success')
          state.FormVisible = false
          onQuery()
        } else {
          tool.message(res.message, 'error')
        }
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }
  const onDelete = function (row) {
    tool
      .confirm('确定删除')
      .then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BDP']['org-master-delete']
        const params = { data: JSON.stringify(data) }
        http
          .request('post', url, params)
          .then((res) => {
            if (res.success == true) {
              tool.message(res.message, 'success')
              onQuery()
            } else {
              tool.message(res.message, 'error')
            }
          })
          .catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error')
          })
      })
      .catch((err) => {
        console.log('取消')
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
</style>
