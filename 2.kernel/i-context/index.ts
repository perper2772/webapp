import { withInstall } from '@e-hit/shared--utils'

import Index1 from './src/views/index/index.vue'
import Login1 from './src/views/login/login.vue'
import LoginMsc from './src/views/login/loginMSC.vue'
import ssoMsc from './src/views/index/components/sso.vue'
import ViewWindow1 from './src/views/display/view-window.vue'

// 系统框架样式
/*
import Flow from './src/views/demo/flow.vue' 
import Executor from './src/views/demo/executor.vue' 
import Designer from './src/views/demo/designer.vue' 
import ViewManager from './src/views/display/view-manager.vue'
import ViewModule from './src/views/display/view-module.vue'
import Home from './src/views/home/index.vue' 
import RoleCard from './src/views/index/components/role-card.vue'
import Logoncard from './src/views/index/components/logon-card.vue'
import MsgCard from './src/views/index/components/msg-card.vue'
import ShortCut from './src/views/index/components/short-cut.vue'

import DepView from './src/views/home/topicview/DepView.vue'
import EmplView from './src/views/home/topicview/EmplView.vue'
import OperationView from './src/views/home/topicview/OperationView.vue'
import OrganizView from './src/views/home/topicview/OrganizView.vue'
import SystemView from './src/views/home/topicview/SystemView.vue'
*/

import { createBaseRouter, routeJump, formatTilte, refreshDirection } from './src/router/index'

// 版本管理
export * from './src/utils'

export const Index = withInstall(Index1)
export const Login = withInstall(Login1)
export const LoginMSC = withInstall(LoginMsc)
export const sso = withInstall(ssoMsc)
export const ViewWindow = withInstall(ViewWindow1)

export {
  createBaseRouter,
  routeJump,
  formatTilte,
  refreshDirection,
  /*RoleCard,Logoncard,MsgCard,ShortCut,
    Flow,Executor,Designer,
    ViewModule,
    ViewManager,
    ViewWindow,
    Home,
    DepView,
    EmplView,
    OperationView,
    OrganizView,
    SystemView,   
    */
}
