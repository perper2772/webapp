# 系统 shared 方法

### 业务系统路由跳转

`routeJump` 路由跳转方法，可接收两个参数，

第一个参数为*页面路径*或者*路由名(name)*

第二个参数为路由参数, 该参数会传给 route query

```js
import { routeJump } from '@e-hci/kernel--i-context'

routeJump('dts/clinic/doctorAdvice/expenseEntry/expenseEntry.vue', query)

routeJump('18aed4c9fa0f19befe527b89ce542c85', query)
```

### 获取url参数

之前系统是根据 `$route.query` 获取 url参数，现在需要根据 `getUrlParam` 获取 url 参数, `getUrlParam` 方法在 `@e-hci/kernel--i-context` 中

```js
import { getUrlParam } from '@e-hci/kernel--i-context'

// 获取获取所有参数
const params = getUrlParam()

// 获取指定参数
// 之前使用 $route.query.id
const id = getUrlParam('id')
```

### 系统内获取登录用户信息

1. 使用 `GET_LOGON` 获取登录用户信息

```js
// 方法一
import { func } from '@e-hci/shared--utils'
const GET_LOGON = func.GET_LOGON()

// 方法二
import { GET_LOGON } from '@e-hci/shared--utils'
const GET_LOGON = GET_LOGON()
```
