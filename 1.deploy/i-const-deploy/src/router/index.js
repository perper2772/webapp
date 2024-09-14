import { createRouter, createWebHashHistory } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import { Index, Login, ViewWindow } from '@e-hci/kernel--i-context'
//ViewManager
import { useSessionStore } from '@e-hci/shared--stores'
import { func } from '@e-hci/shared--utils'
import { createBaseRouter } from '@e-hci/kernel--i-context'
import { formatTilte } from '@e-hci/kernel--i-context'

const login = window.APP_GLOBAL.LOGIN ? 'test1' : Login //Login ViewManager

// 简单配置  进度条
NProgress.inc(0.2)
NProgress.configure({ easing: 'ease', speed: 500, showSpinner: true })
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
    component: login, //Login ViewManager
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

constRouter.forEach((item) => {
  router.addRoute(item.name, item)
})

router.beforeEach((to, from, next) => {
  NProgress.start()

  // 设置浏览器标题
  formatTilte(to)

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
