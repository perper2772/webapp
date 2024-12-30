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
    'worker-findListByCondition': '/origin/basis/sysWorker/listByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': '/origin/basis/sysWorker/pageList', //人员列表
    'worker-pageByCondition': '/origin/basis/sysWorker/pageByCondition', //根据条件分页查询医护信息
    'worker-update': '/origin/basis/sysWorker/updateById', //人员更新
    'worker-save': '/origin/basis/sysWorker/saveSysWorker', //人员新增
    'worker-delete': '/origin/basis/sysWorker/deleteByIds', //人员删除
    //用户
    'before-role-list-query': '/origin/basis/sysUser/beforeLoginGetRoleList', //用户角色菜单查询
    login: '/origin/basis/sysUser/login', // 登录
    'before-login-getName': '/origin/basis/sysUser/beforeLoginGetUserName', //登录根据账号查用户名
    'user-query': '/origin/basis/sysUser/pageList', //用户查询
    'user-delete': '/origin/basis/sysUser/deleteByIds', //用户删除
    'user-save': '/origin/basis/sysUser/saveSysUser', //用户保存
    'user-update': '/origin/basis/sysUser/updateById', //用户修改
    //应用
    'app-store-query': '/origin/basis/appStore/findListByCondition', //应用查询
    'app-store-delete': '/origin/basis/appStore/deleteByIds', //应用删除
    'app-store-save': '/origin/basis/appStore/save', //应用保存
    'app-store-update': '/origin/basis/appStore/saveOrUpdate', //应用修改

    'app-module-query': '/origin/basis/appModule/pageList', //组件列表分页查询
    'app-module-save': '/origin/basis/appModule/saveOrUpdate', //组件列表新增或修改
    'app-module-delete': '/origin/basis/appModule/deleteByIds', //组件列表删除
    //工作流
    'work-flow-query': '/origin/basis/workFlow/pageList', // 工作流查询
    'work-flow-save': '/origin/basis/workFlow/save', //工作流新增保存
    'work-flow-delete': '/origin/basis/workFlow/deleteByIds', // 工作流删除
    'work-flow-condition': '/origin/basis/findListByCondition', //工作流查询
    'work-flow-menu': '/origin/basis/workFlowMenu/findListByCondition', //  查询角色菜单列表
    'work-flow-update': '/origin/basis/workFlow/updateById', //工作流根据ID修改
    'work-flow-saveOrUpdate': '/origin/basis/workFlow/saveOrUpdate', //工作流根据ID修改
    'work-flow-menu-save': '/origin/basis/workFlowMenu/saveOrUpdate', // 工作流保存
    'work-menu-delete': '/origin/basis/workFlowMenu/deleteByIds', // 工作流删除
    'work-flow-menu-delete': '/origin/basis/workFlowMenu/deleteByIds', //工作流右侧菜单删除
    //视图
    'app-view-page': '/origin/basis/appView/pageList', // 应用视图列表查询
    'app-view-delete': '/origin/basis/appView/deleteByIds', // 应用视图删除
    'app-view-save': '/origin/basis/appView/save', // 应用视图新增
    'app-view-update': '/origin/basis/appView/updateById', // 应用视图更新
    //角色
    'role-menu-query': '/origin/basis/sysUser/getMenuByUserId', //角色菜单查询
    'update-password': '/origin/basis/sysUser/updatePassword', //密码修改

    'user-config-query': '/origin/basis/sysUser/queryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': '/origin/basis/workFlowMenu/findListByCondition', //角色权限查询

    'role-query': '/origin/basis/sysRole/pageList', //角色查询
    'role-delete': '/origin/basis/sysRole/deleteByIds', //角色删除
    'role-save': '/origin/basis/sysRole/saveSysRole', //角色保存
    'role-update': '/origin/basis/sysRole/updateById', //角色修改
    'work-unit-access-query': '/origin/basis/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': '/origin/basis/workFlowMenuAccess/saveBatch', //角色权限保存
    'role-sethome': '/origin/basis/sysRole/saveRoleHome', //设置角色首页

    'user-access-query': '/origin/basis/sysUserAccess/pageList', //访问设置查询
    'user-access-save': '/origin/basis/sysUserAccess/save', //访问设置保存
    'user-access-delete': '/origin/basis/sysUserAccess/deleteByIds', //访问删除
    'user-access-update': '/origin/basis/sysUserAccess/updateById', //角色权限修改
    //角色菜单权限
    //组织机构
    'organization-query': '/origin/basis/organization/pageList',
    'organization-save': '/origin/basis/organization/save',
    'organization-delete': '/origin/basis/organization/deleteByIds',
    'organization-update': '/origin/basis/organization/updateById',
    //科室/部门
    'department-findListByCondition': '/origin/basis/department/findListByCondition', //部门查询
    'department-listByCondition': '/origin/system/sysDepartment/listByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': '/origin/basis/department/pageByDeptId', //根据科室id查关联病区
    'department-query': '/origin/basis/department/pageList',
    'department-getById': '/origin/basis/department/getById', //根据id查询
    'department-list': '/origin/basis/department/findListByCondition',
    'department-save': '/origin/basis/department/save',
    'department-update': '/origin/basis/department/update', //科室信息修改(可修改上级科室)
    'department-delete': '/origin/basis/department/deleteByIds',
    //职称维护
    'title-query': '/origin/basis/basic/doctorTitle/getDoctorTitlePage',
    'title-save': '/origin/basis/basic/doctorTitle/saveDoctorTitle',
    'title-update': '/origin/basis/basic/doctorTitle/updateDoctorTitle',
    'title-delete': '/origin/basis/basic/doctorTitle/removeDoctorTitle',
    //岗位
    'position-query': '/origin/basis/sysPosition/pageList', //职位列表
    'position-save': '/origin/basis/sysPosition/save', //职位保存
    'position-update': '/origin/basis/sysPosition/updateById', //职位保存
    'position-delete': '/origin/basis/sysPosition/deleteByIds', //职位删除
    //职位
    'station-query': '/origin/basis/sysStation/pageList', //岗位列表
    'station-save': '/origin/basis/sysStation/save', //岗位保存
    'station-update': '/origin/basis/sysStation/updateById', //岗位保存
    'station-delete': '/origin/basis/sysStation/deleteByIds', //岗位删除
    // 主题和布局配置
    'app-config-query': '/origin/basis/appUserSetting/get',
    'app-config-save': '/origin/basis/appUserSetting/saveOrUpdate',
    //系统参数
    'parameter-type-list': '/origin/parameterOptionTemplate/getParameterTypeList',
    'parameter-table-list': '/origin/base/parameterOptionTemplate/findListByCondition',
    'parameter-save': '/origin/parameterOptionTemplate/save',
    'parameter-update-value': '/origin/parameterOptionTemplate/updateById',
    'parameter-update-Status': '/origin/parameterOptionTemplate/updateStatusById',
    'parameter-Code': '/origin/parameterOptionTemplate/getVoByCode',
  },
  BASE: {
    'app-store-save': '/system/appStore/appStoreSave', //应用保存

    'app-module-query': '/system/appModule/appModulePageList', //组件列表分页查询
    'app-module-save': '/system/appModule/appModuleSaveOrUpdate', //组件列表新增或修改
    'app-module-delete': '/system/appModule/appModuleDeleteByIds', //组件列表删除

    'role-menu-query': '/system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-save': '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': '/system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': '/system/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名
    login: '/origin/basis/sysUser/login', // 登录

    //基础服务
    'get-count': '/base/sysmgr/get-count', //判断数据重复

    'organiz-query': '/origin/basis/organization/pageList',
    'organiz-save': '/system/organization/organizationSave',
    'organiz-delete': '/system/organization/organizationDeleteByIds',
    'organiz-update': '/system/organization/organizationUpdateById',
    'department-findListByCondition': '/system/department/departmentFindListByCondition', //部门查询
    'department-listByCondition': '/system/sysDepartment/sysDepartmentListByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': '/system/sysDepartment/sysDepartmentPageByDeptId', //根据科室id查关联病区
    'department-query': '/origin/basis/department/pageList',
    'department-getById': '/system/department/departmentGetById', //根据id查询
    'department-list': '/system/department/departmentFindListByCondition',
    'department-save': '/system/department/departmentSave',
    'department-update': '/system/department/departmentUpdate', //科室信息修改(可修改上级科室)
    'department-delete': '/system/department/departmentDeleteByIds',
    'dict-query': '/origin/base/basicDictDictionary/getItemList', //字典表查询
    'access-role-query': '/system/sysRole/sysRoleQueryConfigPageList', //配置页面角色列表查询
    'access-worker-query': '/system/sysWorker/sysWorkerQueryAccessWorkerList', //配置页面职工列表查询

    // deptId = 当前登录科室empType = FH0005.01-医生 FH0005.02-护士
    'worker-findListByCondition': '/origin/basis/sysWorker/listByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': '/origin/basis/sysWorker/pageList', //人员列表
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
    'app-config-save': '/origin/basis/appUserSetting/saveOrUpdate',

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

    'login-out': '/origin/basis/sysUser/loginOut', // 登出
    'user-role-query': '/system/sysUser/getRoleList', // 查询当前用户角色列表
    'user-role-login': '/origin/basis/sysUser/login', // 切换用户登录

    //系统参数
    'parameter-type-list': '/parameterOptionTemplate/getParameterOptionTemplateParameterTypeList',
    'parameter-table-list': '/origin/base/parameterOptionTemplate/findListByCondition',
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
