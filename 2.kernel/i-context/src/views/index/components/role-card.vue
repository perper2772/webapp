<template>
  <v-main>
    <template #header>
      <el-form inline>
        <el-form-item label="关键字">
          <el-input v-model="state.keyword" placeholder="关键字" @keyup.enter.prevent="onQuery" clearable style="width: 180px;" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onQuery">查询</el-button>
        </el-form-item>
      </el-form>
    </template>
    <template #default>
      <el-table :data="state.UA_Ary" border :height="268" highlight-current-row @current-change="CurrentChange">
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column prop="orgName" :label="state.productorg == 'MSC' ? '平台' : '组织/机构'"></el-table-column>
        <el-table-column prop="deptName" :label="state.productorg == 'MSC' ? '机构' : '科室/部门'"></el-table-column>
        <el-table-column prop="roleName" label="角色/权限"></el-table-column>
        <el-table-column label="操作" fixed="right" width="80">
          <template #default="scope">
            <el-button @click="checkUA(scope.row)" link type="primary" icon="Link"></el-button>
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
        :page-sizes="[20, 50, 100]"
        :page-size="state.PageSize"
        layout="total, sizes, prev, pager, next"
        :total="state.Total"
      >
      </el-pagination>
    </template>
  </v-main>
</template>

<script setup>
  import { inject, reactive, getCurrentInstance, computed } from 'vue'
  import { useAppStore, useViewStore } from '@e-hit/shared--stores'
  import { useRouter } from 'vue-router'
  import { func } from '@e-hit/shared--utils'
  import { UA_FORMAT } from '../../login/login'
  import { removeLoadEvent } from '../index.ts'
  const router = useRouter()
  let { proxy } = getCurrentInstance()
  const _this = proxy
  const AppStore = useAppStore()
  const theme = computed(() => {
    return AppStore.GET_THEME()
  })
  const ViewStore = useViewStore()
  const props = defineProps({})
  const state = reactive({
    LOGON: null,
    keyword: '',
    CurUA: null,
    UA_Ary: [],
    Total: 1,
    PageSize: 20,
    CurPage: 1,
    productorg: APP_GLOBAL.CONFIG.PRODUCTORG,
  })

  const onQuery = function () {
    let LOGON = func.GET_LOGON()
    if (LOGON) {
      const url = APP_GLOBAL.API['BASIS']['user-access-query']
      const params = {
        keyword: state.keyword,
        userId: LOGON['USER.ID'],
        // access_id: '',
        roleNature: APP_GLOBAL.CONFIG.PRODUCTORG === 'MSC' ? func.GET_LOGON()['roleNature'] : null,
        pageNum: state.CurPage,
        pageSize: state.PageSize,
      }
      return _this.$http.requestJSON('post', url, params).then((response) => {
        const { records, total } = response.data || {}
        state.UA_Ary = records || []
        state.Total = total
      })
    } else {
      state.UA_Ary = []
    }
    /*
  String sql="SELECT A.UA_ID AS UA_ID,A.USER_ID AS USER_ID,A.ROLE_ID AS ROLE_ID,A.DEP_ID AS DEP_ID,A.EMPL_ID AS EMPL_ID,A.ISDEFAULT,"
         +" B.ROLE_CODE AS ROLE_CODE,B.ROLE_NAME AS ROLE_NAME,B.ROLE_HOME AS ROLE_HOME,B.ROLE_WF,"
         +" C.Dep_Code,C.Dep_Name,"
         +" D.ORG_ID AS ORG_ID,D.Org_Code,D.Org_Name,"
         +" E.EMPL_CODE,E.EMPL_NAME,"
         +" F.USER_CODE,F.USER_NAME"
         +" FROM user_access A" 
         +" LEFT JOIN app_roles B ON A.ROLE_ID=B.ROLE_ID"
         +" LEFT JOIN org_department C ON A.DEP_ID=C.DEP_ID"
         +" LEFT JOIN org_master D ON C.ORG_ID=D.ORG_ID"
         +" LEFT JOIN org_employee E ON E.EMPL_ID=A.EMPL_ID"
         +" LEFT JOIN app_user F ON F.USER_ID=A.USER_ID"
         +" WHERE A.USER_ID='"+user_id+"' AND A.AUDIT_CODE='V'";
  if (access_id!=null && !access_id.isEmpty()) {
    sql+=" AND A.UA_ID='"+access_id+"'";
  }
	
  sql ="SELECT X.* FROM ("+sql+") X ";
  if (keyword!=null && !keyword.isEmpty()) {
    sql +=" WHERE"
      +" X.ORG_NAME LIKE '%"+keyword+"%' OR X.DEP_NAME LIKE '%"+keyword+"%' OR X.EMPL_NAME LIKE '%"+keyword+"%' OR X.ROLE_NAME='"+keyword+"'";
      }
  sql +=" ORDER BY CAST(X.ROLE_ID AS DECIMAL) ASC";
  */
  }

  const emits = defineEmits(['reset', 'InitHeader'])

  const checkUA = function (row) {
    if (state.LOGON.accId === row.accId)
      return proxy.$message({ type: 'warning', message: `当前科室为${row.deptName},不需要切换` })

    const url = APP_GLOBAL.API['BASE']['user-role-login']
    const params = {
      loginName: state.LOGON['USER.CODE'],
      accId: row.accId,
      type: APP_GLOBAL.CONFIG.PRODUCTORG === 'MSC' ? 1 : null,
    }

    proxy.$http.requestJSON('post', url, params).then((res) => {
      if (res.data) {
        // state.ACCESS = data.ACCESS
        // const DefAccess = GET_DEFAULT_UA(state.ACCESS)

        state.LOGON = UA_FORMAT({ ...res.data, accId: row.accId }, true)
        if (APP_GLOBAL.CONFIG.PRODUCTORG === 'MSC') {
          state.LOGON.business = {
            orgName: state.LOGON.deptName,
            orgCode: state.LOGON.deptCode,
            orgId: state.LOGON.deptId,
            emplCode: state.LOGON.empCode,
            emplName: state.LOGON.empName,
            emplId: state.LOGON.empId,
            //平台名称
            platformName: state.LOGON.orgName,
            //平台编码
            platformCode: state.LOGON.orgCode,
            //平台id
            platformId: state.LOGON.orgId,
          }
        }
        func.SET_TOKEN(res.data.userToken)
        func.SET_LOGON(state.LOGON, true)
        ViewStore.CLEAR_VIEWS()

        removeLoadEvent()
        window.location.reload()
        proxy.$message({ type: 'success', message: '科室切换成功' })

        emits('reset')
        if (state.LOGON) {
          router.push({ name: 'index' })
        }
      }
    })
  }

  const CurrentChange = (row) => {
    state.CurUA = row
  }
  const SizeChange = function (val) {
    state.CurPage = 1
    state.PageSize = val
    onQuery()
  }

  const CurChange = function (page) {
    state.CurPage = page
    onQuery()
  }

  const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    onQuery()
  }
  Initializer()
</script>

<style lang="scss" scoped>

:deep(.el-form-item){
    width: initial !important;;
}
</style>
