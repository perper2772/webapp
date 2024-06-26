
import { http,tool,func } from '@e-hci/shared--utils';
import {APP_GLOBAL} from "@e-hci/shared--constants"
//用户登录验证
export function UA_VERIFY (USER_CODE:string,USER_PWD:string,UA_ID:string) {
    return new Promise((resolve, reject) => {
      //用户密码验证
      const url = APP_GLOBAL.API['BASE']['user-login'];
      const params = { usercode: USER_CODE, password: tool.EncryptB64(USER_PWD), access: UA_ID };
      http.request('post', url, params).then((response:any) => {
        if (response.success == true) {
          resolve(response.data)
        } else {
          reject(response.message)
        }
      })
    })
  }
  export function UA_FORMAT (USER:any,ACCESS:any) {
    let LOGON:any={}
    if(USER){
      LOGON['USER.ID']=USER['USER_ID']//用户ID
      LOGON['USER.CODE']=USER['USER_CODE']//用户编码
      LOGON['USER.NAME']=USER['USER_NAME']//用户名称
    }
    if(ACCESS){
      LOGON['ORG.ID']= ACCESS['ORG_ID']//组织ID
      LOGON['ORG.CODE']= ACCESS['ORG_CODE']//组织编码
      LOGON['ORG.NAME']= ACCESS['ORG_NAME']//组织名称
  
      LOGON['DEP.ID']= ACCESS['DEP_ID']//部门、科室ID
      LOGON['DEP.CODE']= ACCESS['DEP_CODE']//部门编码
      LOGON['DEP.NAME']=ACCESS['DEP_NAME']//部门名称
      LOGON['DEP.TYPE']=ACCESS['DEP_TYPE']//科室类型
  
      LOGON['EMPL.ID']=ACCESS['EMPL_ID']//人员ID
      LOGON['EMPL.CODE']=ACCESS['EMPL_CODE']//人员编码
      LOGON['EMPL.NAME']= ACCESS['EMPL_NAME']//人员名称
   
      LOGON['ROLE.ID']=ACCESS['ROLE_ID']//角色ID
      LOGON['ROLE.CODE']= ACCESS['ROLE_CODE']//角色编码
      LOGON['ROLE.NAME']= ACCESS['ROLE_NAME']//角色名称
      LOGON['ROLE.WF']= ACCESS['ROLE_WF']//角色工作流
      LOGON['ROLE.HOME']= ACCESS['ROLE_HOME']//角色首页
      LOGON['UA.ID']= ACCESS['UA_ID']//权限ID
    }
    return LOGON;
  }
  export function GET_DEFAULT_UA(ua_ary:any) {
    let def = {}, first = {};
    for (let i = 0; i < ua_ary.length; i++) {
      const row = ua_ary[i];
      if (i == 0) {
        first = row;
      }
      if (row['ISDEFAULT'] == 'Y') {
        def = row;
        break;
      }
    }
    if (JSON.stringify(def == "{}")) {
      def = first;
    }
    return def
}


