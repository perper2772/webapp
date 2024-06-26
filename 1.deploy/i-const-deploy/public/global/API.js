APP_GLOBAL.API = {
    FUNC:{//基础工具方法
        datastore:APP_GLOBAL.CONFIG.BASE_URL+"/func/datastore",
        executeSQL:APP_GLOBAL.CONFIG.BASE_URL+"/func/datastore/executeSQL",
    },
	BASE:{//基础服务
        'user-login':APP_GLOBAL.CONFIG.BASE_URL+'/base/user/login',
        'user-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/query",//用户查询
        'user-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/delete",//用户删除
        'user-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/save",//用户保存
        'user-access-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/access/query",//访问设置查询
        'user-access-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/access/save",//访问设置保存
        'user-access-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/access/delete",//访问删除
        'user-access-change':APP_GLOBAL.CONFIG.BASE_URL+"/base/user/access/change",//访问权限切换

        'app-store-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/store/query",//应用查询
        'app-store-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/store/delete",//应用删除
        'app-store-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/store/save",//应用保存
        'app-module-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/module/query",//组件查询
        'app-module-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/module/delete",//组件删除
        'app-module-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/module/save",//组件保存

        'app-view-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/view/query",//视图查询
        'app-view-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/view/delete",//视图删除
        'app-view-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/view/save",//视图保存

        'work-flow-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/query",//工作流查询
        'work-flow-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/save",//工作流保存
        'work-flow-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/delete",//工作流删除
        'work-flow-menu-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/menu/query",//菜单查询
        'work-flow-menu-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/menu/save",//菜单保存
        'work-flow-menu-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/workflow/menu/delete",//菜单删除
        
        'app-role-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/query",//角色查询
        'app-role-delete':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/delete",//角色删除
        'app-role-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/save",//角色保存

        'app-role-menu-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/query",//角色菜单查询
        'app-role-menu-dicquery':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/dicquery",//角色菜单查询
        
        'app-role-menu-access-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/access/query",//角色菜单权限查询
        'app-role-menu-access-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/access/save",//角色菜单权限保存
        'app-role-menu-access-sethome':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/access/sethome",//设置角色首页

        'app-role-menu-shortcut-query':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/shortcut/query",//快捷菜单查询
        'app-role-menu-shortcut-save':APP_GLOBAL.CONFIG.BASE_URL+"/base/app/role/menu/shortcut/save",//快捷菜单保存
       
        
        'app-config-query':APP_GLOBAL.CONFIG.BASE_URL+'/base/app/config/query',
        'app-config-save':APP_GLOBAL.CONFIG.BASE_URL+'/base/app/config/save',
        
        'kernel-execute':APP_GLOBAL.CONFIG.BASE_URL+'/kernel/execute',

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
    BDP:{
        'org-master-query':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/master/query",
        'org-master-save':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/master/save",
        'org-master-delete':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/master/delete",
        'org-department-query':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/department/query",
        'org-department-save':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/department/save",
        'org-department-delete':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/department/delete",
        'org-employee-query':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/employee/query",
        'org-employee-save':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/employee/save",
        'org-employee-delete':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/employee/delete",
        'org-position-query':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/position/query",
        'org-position-save':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/position/save",
        'org-position-delete':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/position/delete",
        'org-station-query':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/station/query",
        'org-station-save':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/station/save",
        'org-station-delete':APP_GLOBAL.CONFIG.BASE_URL+"/bdp/org/station/delete",
    },
    
    
};