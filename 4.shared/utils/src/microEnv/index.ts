// 获取当前页面的路由信息
export const getMicRoute = (path?: string) => {
  return window.microApp.getData().route
}

// 获取当前页面的路由信息
export const getMicRouter = (path?: string) => {
  return window.microApp.getData().router
}
