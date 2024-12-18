APP_GLOBAL.API = {
  FUNC: {
    //基础工具方法
    datastore: APP_GLOBAL.CONFIG.BASE_URL + '/func/datastore',
    executeSQL: APP_GLOBAL.CONFIG.BASE_URL + '/func/datastore/executeSQL',
  },
  BASIS: {
    //基础模块
    //人员
    // deptId = 当前登录科室empType = FH0005.01-医生 FH0005.02-护士
    'worker-findListByCondition': '/basis/sysWorker/sysWorkerListByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': '/basis/sysWorker/sysWorkerPageList', //人员列表
    'worker-pageByCondition': '/basis/sysWorker/sysWorkerPageByCondition', //根据条件分页查询医护信息
    'worker-update': '/basis/sysWorker/sysWorkerUpdateById', //人员更新
    'worker-save': '/basis/sysWorker/sysWorkerSaveSysWorker', //人员新增
    'worker-delete': '/basis/sysWorker/sysWorkerDeleteByIds', //人员删除
    //用户
    'before-role-list-query': '/basis/sysUser/sysUserBeforeLoginGetRoleList', //用户角色菜单查询
    login: '/basis/sysUser/sysUserLogin', // 登录
    'before-login-getName': '/basis/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名
    'user-query': '/basis/sysUser/sysUserPageList', //用户查询
    'user-delete': '/basis/sysUser/sysUserDeleteByIds', //用户删除
    'user-save': '/basis/sysUser/sysUserSaveSysUser', //用户保存
    'user-update': '/basis/sysUser/sysUserUpdateById', //用户修改
    //应用
    'app-store-query': '/basis/appStore/appStoreFindListByCondition', //应用查询
    'app-store-delete': '/basis/appStore/appStoreDeleteByIds', //应用删除
    'app-store-save': '/basis/appStore/appStoreSave', //应用保存
    'app-store-update': '/basis/appStore/appStoreSaveOrUpdate', //应用修改

    'app-module-query': '/basis/appModule/appModulePageList', //组件列表分页查询
    'app-module-save': '/basis/appModule/appModuleSaveOrUpdate', //组件列表新增或修改
    'app-module-delete': '/basis/appModule/appModuleDeleteByIds', //组件列表删除
    //工作流
    'work-flow-query': '/basis/workFlow/workFlowPageList', // 工作流查询
    'work-flow-save': '/basis/workFlow/workFlowSave', //工作流新增保存
    'work-flow-delete': '/basis/workFlow/workFlowDeleteByIds', // 工作流删除
    'work-flow-condition': '/basis/findListByCondition', //工作流查询
    'work-flow-menu': '/basis/workFlowMenu/workFlowMenuFindListByCondition', //  查询角色菜单列表
    'work-flow-update': '/basis/workFlow/workFlowUpdateById', //工作流根据ID修改
    'work-flow-saveOrUpdate': '/basis/workFlow/workFlowSaveOrUpdate', //工作流根据ID修改
    'work-flow-menu-save': '/basis/workFlowMenu/workFlowMenuSaveOrUpdate', // 工作流保存
    'work-menu-delete': '/basis/workFlowMenu/workFlowMenuDeleteByIds', // 工作流删除
    'work-flow-menu-delete': '/basis/workFlowMenu/workFlowMenuDeleteByIds', //工作流右侧菜单删除
    //视图
    'app-view-page': '/basis/appView/appViewPageList', // 应用视图列表查询
    'app-view-delete': '/basis/appView/appViewDeleteByIds', // 应用视图删除
    'app-view-save': '/basis/appView/appViewSave', // 应用视图新增
    'app-view-update': '/basis/appView/appViewUpdateById', // 应用视图更新
    //角色
    'role-menu-query': '/basis/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'update-password': '/basis/sysUser/sysUserUpdatePassword', //密码修改

    'user-config-query': '/basis/sysUser/sysUserQueryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': '/basis/workFlowMenu/workFlowMenuFindListByCondition', //角色权限查询

    'role-query': '/basis/sysRole/sysRolePageList', //角色查询
    'role-delete': '/basis/sysRole/sysRoleDeleteByIds', //角色删除
    'role-save': '/basis/sysRole/sysRoleSaveSysRole', //角色保存
    'role-update': '/basis/sysRole/sysRoleUpdateById', //角色修改
    'work-unit-access-query': '/basis/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': '/basis/workFlowMenuAccess/workFlowMenuAccessSaveBatch', //角色权限保存
    'role-sethome': '/basis/sysRole/sysRoleSaveRoleHome', //设置角色首页

    'user-access-query': '/basis/sysUserAccess/sysUserAccessPageList', //访问设置查询
    'user-access-save': '/basis/sysUserAccess/sysUserAccessSave', //访问设置保存
    'user-access-delete': '/basis/sysUserAccess/sysUserAccessDeleteByIds', //访问删除
    'user-access-update': '/basis/sysUserAccess/sysUserAccessUpdateById', //角色权限修改
    //角色菜单权限
    //组织机构
    'organization-query': '/basis/organization/organizationPageList',
    'organization-save': '/basis/organization/organizationSave',
    'organization-delete': '/basis/organization/organizationDeleteByIds',
    'organization-update': '/basis/organization/organizationUpdateById',
    //科室/部门
    'department-findListByCondition': '/basis/department/departmentFindListByCondition', //部门查询
    'department-listByCondition': '/system/sysDepartment/sysDepartmentListByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': '/basis/department/departmentPageByDeptId', //根据科室id查关联病区
    'department-query': '/basis/department/departmentPageList',
    'department-getById': '/basis/department/departmentGetById', //根据id查询
    'department-list': '/basis/department/departmentFindListByCondition',
    'department-save': '/basis/department/departmentSave',
    'department-update': '/basis/department/departmentUpdate', //科室信息修改(可修改上级科室)
    'department-delete': '/basis/department/departmentDeleteByIds',
    //职称维护
    'title-query': '/basis/doctorTitle/doctorTitleGetDoctorTitlePage',
    'title-save': '/basis/doctorTitle/doctorTitleSaveDoctorTitle',
    'title-update': '/basis/doctorTitle/doctorTitleUpdateDoctorTitle',
    'title-delete': '/basis/doctorTitle/doctorTitleRemoveDoctorTitle',
    //岗位
    'position-query': '/basis/sysPosition/sysPositionPageList', //职位列表
    'position-save': '/basis/sysPosition/sysPositionSave', //职位保存
    'position-update': '/basis/sysPosition/sysPositionUpdateById', //职位保存
    'position-delete': '/basis/sysPosition/sysPositionDeleteByIds', //职位删除
    //职位
    'station-query': '/basis/sysStation/sysStationPageList', //岗位列表
    'station-save': '/basis/sysStation/sysStationSave', //岗位保存
    'station-update': '/basis/sysStation/sysStationUpdateById', //岗位保存
    'station-delete': '/basis/sysStation/sysStationDeleteByIds', //岗位删除
    // 主题和布局配置
    'app-config-query': '/basis/appUserSetting/appUserSettingGet',
    'app-config-save': '/basis/appUserSetting/appUserSettingSaveOrUpdate',
    //系统参数
    'parameter-type-list': '/parameterOptionTemplate/getParameterOptionTemplateParameterTypeList',
    'parameter-table-list': '/base/parameterOptionTemplate/parameterOptionTemplateFindListByCondition',
    'parameter-save': '/parameterOptionTemplate/saveParameterOptionTemplate',
    'parameter-update-value': '/parameterOptionTemplate/updateParameterOptionTemplateById',
    'parameter-update-Status': '/parameterOptionTemplate/updateParameterOptionTemplateStatusById',
    'parameter-Code': '/parameterOptionTemplate/getParameterOptionTemplateVoByCode',
  },
  BASE: {
    //基础服务
    'user-login': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/login',
    'user-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/query', //用户查询
    'user-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/delete', //用户删除
    'user-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/save', //用户保存
    'user-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/access/query', //访问设置查询
    'user-access-change': APP_GLOBAL.CONFIG.BASE_URL + '/base/user/access/change', //访问权限切换

    'app-store-query': '/system/appStore/appStoreFindListByCondition', //应用查询
    'app-store-delete': '/system/appStore/appStoreDeleteByIds', //应用删除
    'app-store-save': '/system/appStore/appStoreSave', //应用保存
    'app-store-update': '/system/appStore/appStoreSaveOrUpdate', //应用修改

    'app-module-query': '/system/appModule/appModulePageList', //组件列表分页查询
    'app-module-save': '/system/appModule/appModuleSaveOrUpdate', //组件列表新增或修改
    'app-module-delete': '/system/appModule/appModuleDeleteByIds', //组件列表删除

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
    login: '/basis/sysUser/sysUserLogin', // 登录

    //基础服务
    'get-count': '/base/sysmgr/get-count', //判断数据重复

    'organiz-query': '/basis/organization/organizationPageList',
    'organiz-save': '/system/organization/organizationSave',
    'organiz-delete': '/system/organization/organizationDeleteByIds',
    'organiz-update': '/system/organization/organizationUpdateById',
    'department-findListByCondition': '/system/department/departmentFindListByCondition', //部门查询
    'department-listByCondition': '/system/sysDepartment/sysDepartmentListByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': '/system/sysDepartment/sysDepartmentPageByDeptId', //根据科室id查关联病区
    'department-query': '/basis/department/departmentPageList',
    'department-getById': '/system/department/departmentGetById', //根据id查询
    'department-list': '/system/department/departmentFindListByCondition',
    'department-save': '/system/department/departmentSave',
    'department-update': '/system/department/departmentUpdate', //科室信息修改(可修改上级科室)
    'department-delete': '/system/department/departmentDeleteByIds',
    'dict-query': '/base/basicDictDictionary/basicDictDictionaryGetItemList', //字典表查询
    'access-role-query': '/system/sysRole/sysRoleQueryConfigPageList', //配置页面角色列表查询
    'access-worker-query': '/system/sysWorker/sysWorkerQueryAccessWorkerList', //配置页面职工列表查询

    // deptId = 当前登录科室empType = FH0005.01-医生 FH0005.02-护士
    'worker-findListByCondition': '/basis/sysWorker/sysWorkerListByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': '/basis/sysWorker/sysWorkerPageList', //人员列表
    'worker-pageByCondition': '/system/sysWorker/sysWorkerPageByCondition', //根据条件分页查询医护信息
    'worker-update': '/system/sysWorker/sysWorkerUpdateById', //人员更新
    'worker-save': '/system/sysWorker/sysWorkerSaveSysWorker', //人员新增
    'worker-delete': '/system/sysWorker/sysWorkerDeleteByIds', //人员删除

    'position-query': '/system/sysPosition/sysPositionPageList', //职位列表
    'position-save': '/system/sysPosition/sysPositionSave', //职位保存
    'position-update': '/system/sysPosition/sysPositionUpdateById', //职位保存
    'position-delete': '/system/sysPosition/sysPositionDeleteByIds', //职位删除
    'station-query': '/system/sysStation/sysStationPageList', //岗位列表
    'station-save': '/system/sysStation/sysStationSave', //岗位保存
    'station-update': '/system/sysStation/sysStationUpdateById', //岗位保存
    'station-delete': '/system/sysStation/sysStationDeleteByIds', //岗位删除

    //职称维护
    'title-query': '/base/doctorTitle/doctorTitleGetDoctorTitlePage',
    'title-save': '/base/doctorTitle/doctorTitleSaveDoctorTitle',
    'title-update': '/base/doctorTitle/doctorTitleUpdateDoctorTitle',
    'title-delete': '/base/doctorTitle/doctorTitleRemoveDoctorTitle',

    'work-flow-menu-delete': '/system/workFlowMenu/workFlowMenuDeleteByIds',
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

    'user-query': '/system/sysUser/sysUserPageList', //用户查询
    'user-delete': '/system/sysUser/sysUserDeleteByIds', //用户删除
    'user-save': '/system/sysUser/sysUserSaveSysUser', //用户保存
    'user-update': '/system/sysUser/sysUserUpdateById', //用户修改

    'update-password': '/system/sysUser/sysUserUpdatePassword', //密码修改

    'user-config-query': '/system/sysUser/sysUserQueryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': '/system/workFlowMenu/workFlowMenuFindListByCondition', //角色权限查询

    'role-query': '/system/sysRole/sysRolePageList', //角色查询
    'role-delete': '/system/sysRole/sysRoleDeleteByIds', //角色删除
    'role-save': '/system/sysRole/sysRoleSaveSysRole', //角色保存
    'role-update': '/system/sysRole/sysRoleUpdateById', //角色修改
    'work-unit-access-query': '/base/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': '/system/workFlowMenuAccess/workFlowMenuAccessSaveBatch', //角色权限保存
    'role-sethome': '/system/sysRole/sysRoleSaveRoleHome', //设置角色首页

    'user-access-query': '/system/sysUserAccess/sysUserAccessPageList', //访问设置查询
    'user-access-save': '/system/sysUserAccess/sysUserAccessSave', //访问设置保存
    'user-access-delete': '/system/sysUserAccess/sysUserAccessDeleteByIds', //访问删除
    'user-access-update': '/system/sysUserAccess/sysUserAccessUpdateById', //角色权限修改

    'work-flow-query': '/system/workFlow/workFlowPageList', // 工作流查询
    'work-flow-save': '/system/workFlow/workFlowSave', //工作流新增保存
    'work-flow-delete': '/system/workFlow/workFlowDeleteByIds', // 工作流删除
    'work-flow-condition': '/workFlow/findListByCondition', //工作流查询

    'work-flow-menu': '/system/workFlowMenu/workFlowMenuFindListByCondition', //  查询角色菜单列表
    'work-flow-update': '/system/workFlow/workFlowUpdateById', //工作流根据ID修改
    'work-flow-saveOrUpdate': '/system/workFlow/workFlowSaveOrUpdate', //工作流根据ID修改
    'work-flow-menu-save': '/system/workFlowMenu/workFlowMenuSaveOrUpdate', // 工作流保存
    'work-menu-delete': '/system/workFlowMenu/workFlowMenuDeleteByIds', // 工作流删除

    'app-view-page': '/system/appView/appViewPageList', // 应用视图列表查询
    'app-view-delete': '/system/appView/appViewDeleteByIds', // 应用视图删除
    'app-view-save': '/system/appView/appViewSave', // 应用视图新增
    'app-view-update': '/system/appView/appViewUpdateById', // 应用视图更新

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
    // 主题和布局配置
    'app-config-query': '/system/appUserSetting/appUserSettingGet',
    'app-config-save': '/basis/appUserSetting/appUserSettingSaveOrUpdate',

    'message-record-send': '/messageRecord/sendUnMessage',
    'message-record-query-list': '/messageRecord/pageListUnMessage',
    'message-record-status': '/messageRecord/updateMessageRecordStatus',

    'role-menu-query': '/system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-query': '/system/sysUser/sysUserFindListByUserIdAndRoleId', // 获取用户快捷菜单信息
    'app-role-menu-shortcut-save': '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': '/system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': '/system/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名

    'dyn-module-query': '/base/portal/dyn-module-query', //动态组件查询
    'dyn-module-save': '/base/portal/dyn-module-save', //动态组件保存
    'dyn-module-delete': '/base/portal/dyn-module-delete', //动态组件删除

    'login-out': '/basis/sysUser/sysUserLoginOut', // 登出
    'user-role-query': '/system/sysUser/sysUserGetRoleList', // 查询当前用户角色列表
    'user-role-login': '/basis/sysUser/sysUserChangeDeptLogin', // 切换用户登录

    //系统参数
    'parameter-type-list': '/parameterOptionTemplate/getParameterOptionTemplateParameterTypeList',
    'parameter-table-list': '/base/parameterOptionTemplate/parameterOptionTemplateFindListByCondition',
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
  FORM_URL: {
    dynamicMetadataSaveForms: '/swiftdp/dynamicMetadata/dynamicMetadataSaveForms', //保存表单
    dynamicMetadataGetDynamicFormsMetadataPage: '/swiftdp/dynamicMetadata/dynamicMetadataGetDynamicFormsMetadataPage', // 根据条件获取表单
    dynamicMetadataRemoveForms: '/swiftdp/dynamicMetadata/dynamicMetadataRemoveForms', // 删除表单
    dynamicMetadataSaveOrUpdateForms: '/swiftdp/dynamicMetadata/dynamicMetadataSaveOrUpdateForms', // 保存或修改表单
    dynamicMetadataSaveComponentsBatch: '/swiftdp/dynamicMetadata/dynamicMetadataSaveComponentsBatch', // 批量保存组件
    dynamicMetadataGetDynamicComponentsMetadataPage: '/swiftdp/dynamicMetadata/dynamicMetadataGetDynamicComponentsMetadataPage', // 批量保存组件
  },
}
