import { createApp } from 'vue'
import App from './App.vue'

// 公共css样式
import '@e-hit/kernel--i-context/styles/index.scss'

// sessionStorage.setItem(
//   'Authorization',
//   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MzE0NjYzODYsInVzZXJuYW1lIjoic3lzdGVtIn0.RbDe15ePV6skVELnG2fqkcekktD3lS3gB_yIbqvGFpI'
// )
// const session =
//   '{"TOKEN":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MzE0NjYzODYsInVzZXJuYW1lIjoic3lzdGVtIn0.RbDe15ePV6skVELnG2fqkcekktD3lS3gB_yIbqvGFpI","INDUSTRIAL_INJURY_TOKEN":"","LOGON":{"userId":3502,"userLoginName":"system","userDisplayName":"系统管理员","userLoginPassword":null,"userToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MzE0NjYzODYsInVzZXJuYW1lIjoic3lzdGVtIn0.RbDe15ePV6skVELnG2fqkcekktD3lS3gB_yIbqvGFpI","orgId":1,"orgCode":"H13042400333","orgName":"成安县人民医院","deptId":1127,"deptCode":"52101","deptName":"信息科","deptType":"FH0020.08","empId":3557,"empCode":"SYS000001","empName":"系统管理员","empType":"","posId":null,"posCode":null,"posName":null,"stationId":null,"stationCode":null,"stationName":null,"roleId":10,"roleCode":"R000002","roleName":"系统管理员","workFlowId":33,"home":"","orgMedCode":null,"empMedCode":null,"isAllLimitsAuthority":1,"accId":4008,"ACC.ID":4008,"ORG.ID":1,"ORG.CODE":"H13042400333","ORG.NAME":"成安县人民医院","DEP.ID":1127,"DEP.CODE":"52101","DEP.NAME":"信息科","EMP.ID":3557,"EMP.EMPCODE":"SYS000001","EMP.NAME":"系统管理员","POSITION.ID":"","POSITION.CODE":"","POSITION.NAME":"","STATION.ID":"","STATION.CODE":"","STATION.NAME":"","ROLE.ID":10,"ROLE.CODE":"R000002","ROLE.NAME":"系统管理员","ROLE.WF":33,"ROLE.HOME":"","USER.ID":3502,"USER.CODE":"system","USER.NAME":"系统管理员"},"LOCK":""}'

// sessionStorage.setItem('SessionStore', session)

// sessionStorage.setItem(
//   'AuthUser',
//   '{"userId":3502,"userLoginName":"system","userDisplayName":"系统管理员","userLoginPassword":null,"userToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MzE0NjYzODYsInVzZXJuYW1lIjoic3lzdGVtIn0.RbDe15ePV6skVELnG2fqkcekktD3lS3gB_yIbqvGFpI","orgId":1,"orgCode":"H13042400333","orgName":"成安县人民医院","deptId":1127,"deptCode":"52101","deptName":"信息科","deptType":"FH0020.08","empId":3557,"empCode":"SYS000001","empName":"系统管理员","empType":"","posId":null,"posCode":null,"posName":null,"stationId":null,"stationCode":null,"stationName":null,"roleId":10,"roleCode":"R000002","roleName":"系统管理员","workFlowId":33,"home":"","orgMedCode":null,"empMedCode":null,"isAllLimitsAuthority":1,"accId":4008,"ACC.ID":4008,"ORG.ID":1,"ORG.CODE":"H13042400333","ORG.NAME":"成安县人民医院","DEP.ID":1127,"DEP.CODE":"52101","DEP.NAME":"信息科","EMP.ID":3557,"EMP.EMPCODE":"SYS000001","EMP.NAME":"系统管理员","POSITION.ID":"","POSITION.CODE":"","POSITION.NAME":"","STATION.ID":"","STATION.CODE":"","STATION.NAME":"","ROLE.ID":10,"ROLE.CODE":"R000002","ROLE.NAME":"系统管理员","ROLE.WF":33,"ROLE.HOME":"","USER.ID":3502,"USER.CODE":"system","USER.NAME":"系统管理员"}'
// )

console.log(11111111111111)
//依赖安装
import install from './install'
const app = createApp(App)
install(app)
app.mount('#app')
