import { createRouter, createWebHashHistory } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import { Index, ViewWindow } from '@e-hit/kernel--i-context'

import { Login } from '@e-hit/kernel--i-operation'

import { useSessionStore } from '@e-hit/shared--stores'
import { func } from '@e-hit/shared--utils'

// 简单配置  进度条
NProgress.inc(0.2)
NProgress.configure({ easing: 'ease', speed: 500, showSpinner: true })
const constRouter = [
  {
    path: '',
    name: 'index',
    redirect: '/index', //默认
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
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: constRouter,
})

router.beforeEach((to, from, next) => {
  NProgress.start()
  const SessionStore = useSessionStore()
  if (SessionStore.GET_LOCK() && to.name !== 'login') {
    console.log('页面已锁定,无法跳转')
    next(false)
  } else {
    const TOKEN = func.GET_TOKEN()
    if (!TOKEN && to.name !== 'login') {
      next({ name: 'login' })
    } else {
      if (to.matched.length === 0) {
        next({ name: 'index' })
      } else {
        next()
      }
    }
  }
})
router.afterEach(() => {
  NProgress.done()
})

export default router
