APP_GLOBAL.API = {
  FUNC: {
    //基础工具方法
    datastore: APP_GLOBAL.CONFIG.BASE_URL + '/func/datastore',
    executeSQL: APP_GLOBAL.CONFIG.BASE_URL + '/func/datastore/executeSQL',
  },
  BASE: {
    //基础服务
    'user-login': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/login',
    'user-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/query', //用户查询
    'user-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/delete', //用户删除
    'user-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/save', //用户保存
    'user-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/access/query', //访问设置查询
    'user-access-change': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/access/change', //访问权限切换

    'app-store-query': '/appStore/findListByCondition', //应用查询
    'app-store-delete': '/appStore/deleteByIds', //应用删除
    'app-store-save': '/appStore/save', //应用保存
    'app-store-update': '/appStore/saveOrUpdate', //应用修改

    'app-module-query': '/appModule/pageList', //组件列表分页查询
    'app-module-save': '/appModule/saveOrUpdate', //组件列表新增或修改
    'app-module-delete': '/appModule/deleteByIds', //组件列表删除

    'app-view-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/view/query', //视图查询

    'work-flow-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/query', //工作流查询
    'work-flow-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/save', //工作流保存
    'work-flow-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/delete', //工作流删除
    'work-flow-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/menu/query', //菜单查询
    'work-flow-menu-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/menu/save', //菜单保存
    'work-flow-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/workflow/menu/delete', //菜单删除

    'app-role-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/query', //角色查询
    'app-role-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/delete', //角色删除
    'app-role-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/save', //角色保存

    'app-role-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/query', //角色菜单查询
    'app-role-menu-dicquery': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/dicquery', //角色菜单查询

    'app-role-menu-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/access/query', //角色菜单权限查询
    'app-role-menu-access-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/access/save', //角色菜单权限保存
    'app-role-menu-access-sethome': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/access/sethome', //设置角色首页

    'app-role-menu-shortcut-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/shortcut/query', //快捷菜单查询
    'app-role-menu-shortcut-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/role/menu/shortcut/save', //快捷菜单保存

    'app-config-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/config/query',
    'app-config-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/app/config/save',

    'kernel-execute': APP_GLOBAL.CONFIG.BASE_URL + '/kernel/execute',

    'role-menu-query': '/system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-query': '/system/sysUser/sysUserFindListByUserIdAndRoleId', // 获取用户快捷菜单信息
    'app-role-menu-shortcut-save': '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': '/system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': '/system/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名
    login: '/system/sysUser/sysUserLogin', // 登录

    //基础服务
    'get-count': '/base/sysmgr/get-count', //判断数据重复

    'organiz-query': '/organization/pageList',
    'organiz-save': '/organization/save',
    'organiz-delete': '/organization/deleteByIds',
    'organiz-update': '/organization/updateById',
    'department-findListByCondition': '/department/findListByCondition', //部门查询
    'department-listByCondition': '/department/listByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': '/department/pageByDeptId', //根据科室id查关联病区
    'department-query': '/department/pageList',
    'department-getById': '/department/getById', //根据id查询
    'department-list': '/department/findListByCondition',
    'department-save': '/department/save',
    'department-update': '/department/update', //科室信息修改(可修改上级科室)
    'department-delete': '/department/deleteByIds',
    'dict-query': '/basic/dictDictionary/getItemList', //字典表查询
    'access-role-query': '/sysRole/queryConfigPageList', //配置页面角色列表查询
    'access-worker-query': '/sysWorker/queryAccessWorkerList', //配置页面职工列表查询
    'dict-query': '/basic/dictDictionary/getItemList', //字典表查询

    // deptId = 当前登录科室empType = FH0005.01-医生 FH0005.02-护士
    'worker-findListByCondition': '/sysWorker/listByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': '/sysWorker/pageList', //人员列表
    'worker-pageByCondition': '/sysWorker/pageByCondition', //根据条件分页查询医护信息
    'worker-update': '/sysWorker/updateById', //人员更新
    'worker-save': '/sysWorker/saveSysWorker', //人员新增
    'worker-delete': '/sysWorker/deleteByIds', //人员删除

    'position-query': '/sysPosition/pageList', //职位列表
    'position-save': '/sysPosition/save', //职位保存
    'position-update': '/sysPosition/updateById', //职位保存
    'position-delete': '/sysPosition/deleteByIds', //职位删除
    'station-query': '/sysStation/pageList', //岗位列表
    'station-save': '/sysStation/save', //岗位保存
    'station-update': '/sysStation/updateById', //岗位保存
    'station-delete': '/sysStation/deleteByIds', //岗位删除

    //职称维护
    'title-query': '/basic/doctorTitle/getDoctorTitlePage',
    'title-save': '/basic/doctorTitle/saveDoctorTitle',
    'title-update': '/basic/doctorTitle/updateDoctorTitle',
    'title-delete': '/basic/doctorTitle/removeDoctorTitle',

    'work-flow-menu-delete': '/workFlowMenu/deleteByIds',
    'operateLog-pageList': '/operateLog/pageList',
    'metadata-directory': '/metadataManager/getMetadataDirectory',
    'metadata-directory-save': '/metadataManager/saveMetadataDirectory',
    'metadata-directory-update': '/metadataManager/updateMetadataDirectoryById',
    'metadata-directory-delete': '/metadataManager/deleteMetadataDirectoryById',
    'metadata-table-list': '/metadataManager/getMetadataTableByDirectoryId',
    'metadata-table-save': '/metadataManager/saveMetadataTable',
    'metadata-table-update': '/metadataManager/updateMetadataTableById',
    'metadata-table-delete': '/metadataManager/deleteMetadataTableById',
    'metadata-field-list': '/metadataManager/getMetadataFieldById',
    'metadata-field-save': '/metadataManager/saveMetadataField',
    'metadata-field-update': '/metadataManager/updateMetadataFieldById',
    'metadata-field-delete': '/metadataManager/deleteMetadataFieldByIds',
    'metadata-template-page-list': '/template/pageList',
    'metadata-template-save': '/template/saveMetadataTemplate',
    'metadata-template-update': '/template/updateMetadataTemplate',
    'metadata-template-delete': '/template/deleteMetadataTemplateById',
    'metadata-template-fields-list': '/template/getMetadataTemplateById',
    'metadata-template-data-list': 'template/queryTemplateDataPage',

    'app-menu-query': '/menu/findListByCondition', //菜单查询
    'app-menu-queryActivate': '/menu/findMenuListByActivate', //菜单查询
    'app-menu-delete': '/menu/deleteByIds', //菜单删除
    'app-menu-save': '/menu/save', //菜单保存
    'app-menu-update': '/menu/updateById', //菜单修改

    'user-query': '/sysUser/pageList', //用户查询
    'user-delete': '/sysUser/deleteByIds', //用户删除
    'user-save': '/sysUser/saveSysUser', //用户保存
    'user-update': '/sysUser/updateById', //用户修改

    'update-password': '/sysUser/updatePassword', //密码修改

    'user-config-query': '/sysUser/queryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': '/workFlowMenu/findListByCondition', //角色权限查询

    'role-query': '/sysRole/pageList', //角色查询
    'role-delete': '/sysRole/deleteByIds', //角色删除
    'role-save': '/sysRole/saveSysRole', //角色保存
    'role-update': '/sysRole/updateById', //角色修改
    'work-unit-access-query': '/base/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': '/workFlowMenuAccess/saveBatch', //角色权限保存
    'role-sethome': '/sysRole/saveRoleHome', //设置角色首页

    'user-access-query': '/sysUserAccess/pageList', //访问设置查询
    'user-access-save': '/sysUserAccess/saveSysUserAccess', //访问设置保存
    'user-access-delete': '/sysUserAccess/deleteByIds', //访问删除
    'user-access-update': '/sysUserAccess/updateById', //角色权限修改

    'work-flow-query': '/workFlow/pageList', // 工作流查询
    'work-flow-save': '/workFlow/save', //工作流新增保存
    'work-flow-delete': '/workFlow/deleteByIds', // 工作流删除
    'work-flow-condition': '/workFlow/findListByCondition', //工作流查询

    'work-flow-menu': '/workFlowMenu/findListByCondition', //  查询角色菜单列表
    'work-flow-update': '/workFlow/updateById', //工作流根据ID修改
    'work-flow-menu-save': '/workFlowMenu/saveOrUpdate', // 工作流保存
    'work-menu-delete': '/workFlowMenu/deleteByIds', // 工作流删除

    'app-view-page': '/appView/pageList', // 应用视图列表查询
    'app-view-delete': '/appView/deleteByIds', // 应用视图删除
    'app-view-save': '/appView/save', // 应用视图新增
    'app-view-update': '/appView/updateById', // 应用视图更新

    'work-assembly-query': '/workAssembly/findListByCondition', //工作组查询
    'work-assembly-save': '/workAssembly/save', //工作组保存
    'work-assembly-update': '/workAssembly/updateById', //工作组修改
    'work-assembly-delete': '/workAssembly/deleteByIds', //工作组删除

    'work-unit-query': '/workUnit/findListByCondition', //工作单元查询
    'work-unit-save': '/workUnit/save', //工作单元保存
    'work-unit-update': '/workUnit/updateById', //工作单元修改
    'work-unit-delete': '/workUnit/deleteByIds', //工作单元删除

    'work-menu-query': '/workMenu/findListByCondition', //工作单元菜单查询
    'work-menu-save': '/workMenu/save', //工作单元菜单保存
    'work-menu-update': '/workMenu/updateById', //工作单元菜单修改
    'work-menu-delete': '/workMenu/deleteByIds', //工作单元菜单删除

    'app-config-query': '/appUserSetting/get',
    'app-config-save': '/appUserSetting/saveOrUpdate',

    'message-record-send': '/messageRecord/sendUnMessage',
    'message-record-query-list': '/messageRecord/pageListUnMessage',
    'message-record-status': '/messageRecord/updateMessageRecordStatus',

    'role-menu-query': '/system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-query': '/sysUser/findListByUserIdAndRoleId', // 获取用户快捷菜单信息
    'app-role-menu-shortcut-save': '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': '/system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': '/sysUser/beforeLoginGetUserName', //登录根据账号查用户名

    'dyn-module-query': '/base/portal/dyn-module-query', //动态组件查询
    'dyn-module-save': '/base/portal/dyn-module-save', //动态组件保存
    'dyn-module-delete': '/base/portal/dyn-module-delete', //动态组件删除

    'login-out': '/sysUser/loginOut', // 登出
    'user-role-query': '/sysUser/getRoleList', // 查询当前用户角色列表
    'user-role-login': '/sysUser/changeDeptLogin', // 切换用户登录

    //系统参数
    'parameter-type-list': '/parameterOptionTemplate/getParameterOptionTemplateParameterTypeList',
    'parameter-table-list': '/parameterOptionTemplate/findListByCondition',
    'parameter-save': '/parameterOptionTemplate/saveParameterOptionTemplate',
    'parameter-update-value': '/parameterOptionTemplate/updateParameterOptionTemplateById',
    'parameter-update-Status': '/parameterOptionTemplate/updateParameterOptionTemplateStatusById',
    'parameter-Code': '/parameterOptionTemplate/getParameterOptionTemplateVoByCode',

    'patient-info-card-read': '/patientInfo/findPatientByCardRead',

    //系统更新
    'systemUpdate-query': '/sysUpgradation/getSysUpgradationPage',
    'systemUpdate-update': '/sysUpgradation/updateSysUpgradation',
    /*
        executeSQL:APP_GLOBAL.CONFIG.BASE_URL+"/infra/datastore/executeSQL",
        getProperty:APP_GLOBAL.CONFIG.BASE_URL+"/infra/auth/getProperty",
        getPropertys:APP_GLOBAL.CONFIG.BASE_URL+"/infra/auth/getPropertys",
        getmenu:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/getmenu',
        login:APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/login',
        tokenLogin:APP_GLOBAL.CONFIG.BASE_URL+'infra/auth/tokenSign',
        GetUAppConfig:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetUAppConfig',
        chgGroup:APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/chgGroup',
        GetUAppConfig:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetUAppConfig',
        SetUAppConfig:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/SetUAppConfig',
        regist:APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/regist',
        GetMapDataAry:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetMapDataAry',
        GetPDataAry:APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetPDataAry'
        */
  },
  BDP: {
    'org-master-query': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/master/query',
    'org-master-save': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/master/save',
    'org-master-delete': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/master/delete',
    'org-department-query': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/department/query',
    'org-department-save': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/department/save',
    'org-department-delete': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/department/delete',
    'org-employee-query': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/employee/query',
    'org-employee-save': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/employee/save',
    'org-employee-delete': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/employee/delete',
    'org-position-query': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/position/query',
    'org-position-save': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/position/save',
    'org-position-delete': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/position/delete',
    'org-station-query': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/station/query',
    'org-station-save': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/station/save',
    'org-station-delete': APP_GLOBAL.CONFIG.BASE_URL + '/bdp/org/station/delete',
  },
}
