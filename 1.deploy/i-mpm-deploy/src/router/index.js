import { createRouter, createWebHashHistory } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import { Index, Login, ViewWindow } from '@e-hit/kernel--i-context'
//ViewManager
import { useSessionStore } from '@e-hit/shared--stores'
import { func } from '@e-hit/shared--utils'
import { createBaseRouter } from '@e-hit/kernel--i-context'
import { formatTilte, refreshDirection } from '@e-hit/kernel--i-context'

const login = window.APP_GLOBAL.LOGIN ? 'test1' : Login //Login ViewManager

// 简单配置  进度条
NProgress.inc(0.2)
NProgress.configure({ easing: 'ease', speed: 500, showSpinner: true })
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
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
    {
      path: '/vdesigner', //新窗口需要一个能匹配的路由
      name: 'vdesigner',
      component: () => import('./designer.vue'),
    },
  ],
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
        // 刷新页面时，定位到刷新之前的页面，如果路由未匹配到，则跳转到首页
        if (refreshDirection(router)) return next()
        else return next({ name: 'index' })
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
