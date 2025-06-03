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
    'worker-findListByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/listByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/pageList', //人员列表
    'worker-pageByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/pageByCondition', //根据条件分页查询医护信息
    'worker-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/updateById', //人员更新
    'worker-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/saveSysWorker', //人员新增
    'worker-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/deleteByIds', //人员删除
    //用户
    'before-role-list-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/beforeLoginGetRoleList', //用户角色菜单查询
    login: APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/login', // 登录
    'before-login-getName': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/beforeLoginGetUserName', //登录根据账号查用户名
    'user-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/pageList', //用户查询
    'user-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/deleteByIds', //用户删除
    'user-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/saveSysUser', //用户保存
    'user-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/updateById', //用户修改
    //应用
    'app-store-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appStore/findListByCondition', //应用查询
    'app-store-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appStore/deleteByIds', //应用删除
    'app-store-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appStore/save', //应用保存
    'app-store-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appStore/saveOrUpdate', //应用修改

    'app-module-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appModule/pageList', //组件列表分页查询
    'app-module-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appModule/saveOrUpdate', //组件列表新增或修改
    'app-module-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appModule/deleteByIds', //组件列表删除
    //工作流
    'work-flow-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlow/pageList', // 工作流查询
    'work-flow-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlow/save', //工作流新增保存
    'work-flow-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlow/deleteByIds', // 工作流删除
    'work-flow-condition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/findListByCondition', //工作流查询
    'work-flow-menu': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenu/findListByCondition', //  查询角色菜单列表
    'work-flow-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlow/updateById', //工作流根据ID修改
    'work-flow-saveOrUpdate': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlow/saveOrUpdate', //工作流根据ID修改
    'work-flow-menu-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenu/saveOrUpdate', // 工作流保存
    'work-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenu/deleteByIds', // 工作流删除
    'work-flow-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenu/deleteByIds', //工作流右侧菜单删除
    //视图
    'app-view-page': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appView/pageList', // 应用视图列表查询
    'app-view-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appView/deleteByIds', // 应用视图删除
    'app-view-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appView/save', // 应用视图新增
    'app-view-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appView/updateById', // 应用视图更新
    //角色
    'role-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/getMenuByUserId', //角色菜单查询
    'update-password': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/updatePassword', //密码修改

    'user-config-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/queryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenu/findListByCondition', //角色权限查询

    'role-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/pageList', //角色查询
    'role-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/deleteByIds', //角色删除
    'role-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/saveSysRole', //角色保存
    'role-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/updateById', //角色修改
    'work-unit-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenuAccess/saveBatch', //角色权限保存
    'role-sethome': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/saveRoleHome', //设置角色首页

    'user-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/pageList', //访问设置查询
    'user-access-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/save', //访问设置保存
    'user-access-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/deleteByIds', //访问删除
    'user-access-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/updateById', //角色权限修改
    //角色菜单权限
    //组织机构
    'organization-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/organization/pageList',
    'organization-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/organization/save',
    'organization-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/organization/deleteByIds',
    'organization-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/organization/updateById',
    //科室/部门
    'department-findListByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/findListByCondition', //部门查询
    'department-listByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/hos-system/sysDepartment/listByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/pageByDeptId', //根据科室id查关联病区
    'department-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/pageList',
    'department-getById': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/getById', //根据id查询
    'department-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/findListByCondition',
    'department-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/save',
    'department-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/update', //科室信息修改(可修改上级科室)
    'department-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/deleteByIds',
    //职称维护
    'title-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/basic/doctorTitle/getDoctorTitlePage',
    'title-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/basic/doctorTitle/saveDoctorTitle',
    'title-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/basic/doctorTitle/updateDoctorTitle',
    'title-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/basic/doctorTitle/removeDoctorTitle',
    //岗位
    'position-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/pageList', //职位列表
    'position-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/save', //职位保存
    'position-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/updateById', //职位保存
    'position-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/deleteByIds', //职位删除
    //职位
    'station-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/pageList', //岗位列表
    'station-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/save', //岗位保存
    'station-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/updateById', //岗位保存
    'station-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/deleteByIds', //岗位删除
    // 主题和布局配置
    'app-config-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appUserSetting/get',
    'app-config-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appUserSetting/saveOrUpdate',
    //系统参数
    'parameter-type-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/parameterOptionTemplate/getParameterTypeList',
    'parameter-table-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/base/parameterOptionTemplate/findListByCondition',
    'parameter-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/parameterOptionTemplate/save',
    'parameter-update-value': APP_GLOBAL.CONFIG.BASE_URL + '/origin/parameterOptionTemplate/updateById',
    'parameter-update-Status': APP_GLOBAL.CONFIG.BASE_URL + '/origin/parameterOptionTemplate/updateStatusById',
    'parameter-Code': APP_GLOBAL.CONFIG.BASE_URL + '/origin/parameterOptionTemplate/getVoByCode',
    'dict-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/base/basicDictDictionary/getItemList', //字典表查询
    'appview-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appView/pageList',
  },
  BASE: {
    'app-store-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appStore/appStoreSave', //应用保存

    'app-module-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appModule/appModulePageList', //组件列表分页查询
    'app-module-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appModule/appModuleSaveOrUpdate', //组件列表新增或修改
    'app-module-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appModule/appModuleDeleteByIds', //组件列表删除

    'role-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-save': APP_GLOBAL.CONFIG.BASE_URL + '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名
    login: APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/login', // 登录

    //基础服务
    'get-count': APP_GLOBAL.CONFIG.BASE_URL + '/base/sysmgr/get-count', //判断数据重复

    'organiz-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/organization/pageList',
    'organiz-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/organization/organizationSave',
    'organiz-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/organization/organizationDeleteByIds',
    'organiz-update': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/organization/organizationUpdateById',
    'department-findListByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/findListByConditionForSend', //部门查询
    'department-listByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/hos-system/sysDepartment/listByCondition', //病区查询（可根据就诊类型、科室属性（临床）查科室）
    'department-pageByDeptId': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysDepartment/sysDepartmentPageByDeptId', //根据科室id查关联病区
    'department-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/pageList',
    'department-getById': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/department/departmentGetById', //根据id查询
    'department-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/department/findListByConditionForSend',
    'department-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/department/departmentSave',
    'department-update': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/department/departmentUpdate', //科室信息修改(可修改上级科室)
    'department-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/department/departmentDeleteByIds',
    'access-role-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/queryConfigPageList', //配置页面角色列表查询
    'access-worker-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/queryAccessWorkerList', //配置页面职工列表查询

    // deptId = 当前登录科室empType = FH0005.01-医生 FH0005.02-护士
    'worker-findListByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/listByCondition', //人员列表（所有医生和护士都可查,公共）
    'worker-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/pageList', //人员列表
    'worker-pageByCondition': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/pageByCondition', //根据条件分页查询医护信息
    'worker-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/updateById', //人员更新
    'worker-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/saveSysWorker', //人员新增
    'worker-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysWorker/deleteByIds', //人员删除

    'position-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/pageList', //职位列表
    'position-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/save', //职位保存
    'position-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/updateById', //职位保存
    'position-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysPosition/deleteByIds', //职位删除
    'station-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/pageList', //岗位列表
    'station-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/save', //岗位保存
    'station-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/updateById', //岗位保存
    'station-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysStation/deleteByIds', //岗位删除

    //职称维护
    'title-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/doctorTitle/doctorTitleGetDoctorTitlePage',
    'title-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/doctorTitle/doctorTitleSaveDoctorTitle',
    'title-update': APP_GLOBAL.CONFIG.BASE_URL + '/base/doctorTitle/doctorTitleUpdateDoctorTitle',
    'title-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/doctorTitle/doctorTitleRemoveDoctorTitle',

    'work-flow-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlowMenu/workFlowMenuDeleteByIds',
    'operateLog-pageList': APP_GLOBAL.CONFIG.BASE_URL + '/operateLog/pageList',
    'metadata-directory': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/getMetadataDirectory',
    'metadata-directory-save': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/saveMetadataDirectory',
    'metadata-directory-update': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/updateMetadataDirectoryById',
    'metadata-directory-delete': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/deleteMetadataDirectoryById',
    'metadata-table-list': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/getMetadataTableByDirectoryId',
    'metadata-table-save': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/saveMetadataTable',
    'metadata-table-update': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/updateMetadataTableById',
    'metadata-table-delete': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/deleteMetadataTableById',
    'metadata-field-list': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/getMetadataFieldById',
    'metadata-field-save': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/saveMetadataField',
    'metadata-field-update': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/updateMetadataFieldById',
    'metadata-field-delete': APP_GLOBAL.CONFIG.BASE_URL + '/metadataManager/deleteMetadataFieldByIds',
    'metadata-template-page-list': APP_GLOBAL.CONFIG.BASE_URL + '/template/pageList',
    'metadata-template-save': APP_GLOBAL.CONFIG.BASE_URL + '/template/saveMetadataTemplate',
    'metadata-template-update': APP_GLOBAL.CONFIG.BASE_URL + '/template/updateMetadataTemplate',
    'metadata-template-delete': APP_GLOBAL.CONFIG.BASE_URL + '/template/deleteMetadataTemplateById',
    'metadata-template-fields-list': APP_GLOBAL.CONFIG.BASE_URL + '/template/getMetadataTemplateById',
    'metadata-template-data-list': APP_GLOBAL.CONFIG.BASE_URL + 'template/queryTemplateDataPage',

    'app-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/menu/findListByCondition', //菜单查询
    'app-menu-queryActivate': APP_GLOBAL.CONFIG.BASE_URL + '/menu/findMenuListByActivate', //菜单查询
    'app-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/menu/deleteByIds', //菜单删除
    'app-menu-save': APP_GLOBAL.CONFIG.BASE_URL + '/menu/save', //菜单保存
    'app-menu-update': APP_GLOBAL.CONFIG.BASE_URL + '/menu/updateById', //菜单修改

    'user-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserPageList', //用户查询
    'user-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserDeleteByIds', //用户删除
    'user-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserSaveSysUser', //用户保存
    'user-update': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserUpdateById', //用户修改

    'update-password': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserUpdatePassword', //密码修改

    'user-config-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/queryConfigPageList', //用户配置页面用户查询
    'work-unit-access-role-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlowMenu/workFlowMenuFindListByCondition', //角色权限查询

    'role-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/pageList', //角色查询
    'role-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/deleteByIds', //角色删除
    'role-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/saveSysRole', //角色保存
    'role-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/updateById', //角色修改
    'work-unit-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/sysmgr/work-unit-access-query', //角色权限查询
    'work-unit-access-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/workFlowMenuAccess/saveBatch', //角色权限保存
    'role-sethome': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysRole/saveRoleHome', //设置角色首页

    'user-access-query': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/pageList', //访问设置查询
    'user-access-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/save', //访问设置保存
    'user-access-delete': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/deleteByIds', //访问删除
    'user-access-update': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUserAccess/updateById', //角色权限修改

    'work-flow-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlow/workFlowPageList', // 工作流查询
    'work-flow-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlow/workFlowSave', //工作流新增保存
    'work-flow-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlow/workFlowDeleteByIds', // 工作流删除
    'work-flow-condition': APP_GLOBAL.CONFIG.BASE_URL + '/workFlow/findListByCondition', //工作流查询

    'work-flow-menu': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlowMenu/workFlowMenuFindListByCondition', //  查询角色菜单列表
    'work-flow-update': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlow/workFlowUpdateById', //工作流根据ID修改
    'work-flow-saveOrUpdate': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlow/workFlowSaveOrUpdate', //工作流根据ID修改
    'work-flow-menu-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlowMenu/workFlowMenuSaveOrUpdate', // 工作流保存
    'work-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/workFlowMenu/workFlowMenuDeleteByIds', // 工作流删除

    'app-view-page': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appView/appViewPageList', // 应用视图列表查询
    'app-view-delete': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appView/appViewDeleteByIds', // 应用视图删除
    'app-view-save': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appView/appViewSave', // 应用视图新增
    'app-view-update': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appView/appViewUpdateById', // 应用视图更新

    'work-assembly-query': APP_GLOBAL.CONFIG.BASE_URL + '/workAssembly/findListByCondition', //工作组查询
    'work-assembly-save': APP_GLOBAL.CONFIG.BASE_URL + '/workAssembly/save', //工作组保存
    'work-assembly-update': APP_GLOBAL.CONFIG.BASE_URL + '/workAssembly/updateById', //工作组修改
    'work-assembly-delete': APP_GLOBAL.CONFIG.BASE_URL + '/workAssembly/deleteByIds', //工作组删除

    'work-unit-query': APP_GLOBAL.CONFIG.BASE_URL + '/workUnit/findListByCondition', //工作单元查询
    'work-unit-save': APP_GLOBAL.CONFIG.BASE_URL + '/workUnit/save', //工作单元保存
    'work-unit-update': APP_GLOBAL.CONFIG.BASE_URL + '/workUnit/updateById', //工作单元修改
    'work-unit-delete': APP_GLOBAL.CONFIG.BASE_URL + '/workUnit/deleteByIds', //工作单元删除

    'work-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/workMenu/findListByCondition', //工作单元菜单查询
    'work-menu-save': APP_GLOBAL.CONFIG.BASE_URL + '/workMenu/save', //工作单元菜单保存
    'work-menu-update': APP_GLOBAL.CONFIG.BASE_URL + '/workMenu/updateById', //工作单元菜单修改
    'work-menu-delete': APP_GLOBAL.CONFIG.BASE_URL + '/workMenu/deleteByIds', //工作单元菜单删除
    // 主题和布局配置
    'app-config-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/appUserSetting/appUserSettingGet',
    'app-config-save': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/appUserSetting/saveOrUpdate',

    'message-record-send': APP_GLOBAL.CONFIG.BASE_URL + '/messageRecord/sendUnMessage',
    'message-record-query-list': APP_GLOBAL.CONFIG.BASE_URL + '/messageRecord/pageListUnMessage',
    'message-record-status': APP_GLOBAL.CONFIG.BASE_URL + '/messageRecord/updateMessageRecordStatus',

    'role-menu-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserGetMenuByUserId', //角色菜单查询
    'app-role-menu-shortcut-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserFindListByUserIdAndRoleId', // 获取用户快捷菜单信息
    'app-role-menu-shortcut-save': APP_GLOBAL.CONFIG.BASE_URL + '/workFlowMenuShortcut/save', // 快捷菜单保存
    'before-role-list-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserBeforeLoginGetRoleList', //角色菜单查询
    'before-login-getName': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/sysUserBeforeLoginGetUserName', //登录根据账号查用户名

    'dyn-module-query': APP_GLOBAL.CONFIG.BASE_URL + '/base/portal/dyn-module-query', //动态组件查询
    'dyn-module-save': APP_GLOBAL.CONFIG.BASE_URL + '/base/portal/dyn-module-save', //动态组件保存
    'dyn-module-delete': APP_GLOBAL.CONFIG.BASE_URL + '/base/portal/dyn-module-delete', //动态组件删除

    'login-out': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/loginOut', // 登出
    'user-role-query': APP_GLOBAL.CONFIG.BASE_URL + '/hos-system/sysUser/getRoleList', // 查询当前用户角色列表
    'user-role-login': APP_GLOBAL.CONFIG.BASE_URL + '/origin/system/sysUser/changeDeptLogin', // 切换用户登录

    //系统参数
    'parameter-type-list': APP_GLOBAL.CONFIG.BASE_URL + '/parameterOptionTemplate/getParameterOptionTemplateParameterTypeList',
    'parameter-table-list': APP_GLOBAL.CONFIG.BASE_URL + '/origin/base/parameterOptionTemplate/findListByCondition',
    'parameter-save': APP_GLOBAL.CONFIG.BASE_URL + '/parameterOptionTemplate/saveParameterOptionTemplate',
    'parameter-update-value': APP_GLOBAL.CONFIG.BASE_URL + '/parameterOptionTemplate/updateParameterOptionTemplateById',
    'parameter-update-Status': APP_GLOBAL.CONFIG.BASE_URL + '/parameterOptionTemplate/updateParameterOptionTemplateStatusById',
    'parameter-Code': APP_GLOBAL.CONFIG.BASE_URL + '/parameterOptionTemplate/getParameterOptionTemplateVoByCode',

    'patient-info-card-read': APP_GLOBAL.CONFIG.BASE_URL + '/patientInfo/findPatientByCardRead',

    //系统更新
    'systemUpdate-query': APP_GLOBAL.CONFIG.BASE_URL + '/sysUpgradation/getSysUpgradationPage',
    'systemUpdate-update': APP_GLOBAL.CONFIG.BASE_URL + '/sysUpgradation/updateSysUpgradation',
    /*
        executeSQL: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+"/infra/datastore/executeSQL",
        getProperty: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+"/infra/auth/getProperty",
        getPropertys: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+"/infra/auth/getPropertys",
        getmenu: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/getmenu',
        login: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/login',
        tokenLogin: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'infra/auth/tokenSign',
        GetUAppConfig: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetUAppConfig',
        chgGroup: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/chgGroup',
        GetUAppConfig: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetUAppConfig',
        SetUAppConfig: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/SetUAppConfig',
        regist: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/auth/regist',
        GetMapDataAry: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetMapDataAry',
        GetPDataAry: APP_GLOBAL.CONFIG.BASE_URL + APP_GLOBAL.CONFIG.BASE_URL+'/infra/web/GetPDataAry'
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
    dynamicMetadataSaveForms: APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/saveForms', //保存表单
    dynamicMetadataGetDynamicFormsMetadataPage:
      APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/getDynamicFormsMetadataPage', // 根据条件获取表单
    dynamicMetadataRemoveForms: APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/removeForms', // 删除表单
    dynamicMetadataSaveOrUpdateForms: APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/saveOrUpdateForms', // 保存或修改表单
    dynamicMetadataSaveComponentsBatch: APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/saveComponentsBatch', // 批量保存组件
    dynamicMetadataGetDynamicComponentsMetadataPage:
      APP_GLOBAL.CONFIG.BASE_URL + '/origin/swiftdp/dynamicMetadata/getDynamicComponentsMetadataPage', // 批量保存组件
  },
}
