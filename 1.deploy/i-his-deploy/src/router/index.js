import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import { Index, Login, ViewWindow } from '@e-hit/kernel--i-context'
//ViewManager
import { createBaseRouter } from '@e-hit/kernel--i-context'

// 简单配置  进度条
// NProgress.inc(0.2)
// NProgress.configure({ easing: 'ease', speed: 500, showSpinner: true })
const router = createBaseRouter()
const constRouter = [
  {
    path: '',
    name: 'index',
    redirect: '/index', // 默认
  },
  {
    path: '/login',
    name: 'login',
    component: Login, //Login ViewManager
  },
  {
    path: '/index',
    component: Index, //应用布局页
    name: 'index',
    children: [
      /*{
          path: '/home',//走配置
          component: Home,
          name: 'home',
          meta: {
            title: "工作台",
            icon: 'el-icon-s-home'
          }
        }
        */
    ],
  },
  {
    path: '/ViewWindow', //新窗口需要一个能匹配的路由
    name: 'ViewWindow',
    component: ViewWindow,
  },
  {
    path: '/vdesigner', //新窗口需要一个能匹配的路由
    name: 'vdesigner',
    component: () => import('./designer.vue'),
  },
]

constRouter.forEach((item) => {
  router.addRoute(item)
})

export default router
