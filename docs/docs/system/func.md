# 系统 shared 方法

引入方法无特殊说明，都参考如下引入：

```js
import { getType } from '@e-hci/shared--utils'
```

## 系统 base 模块

### `getType`获取数据类型

一个参数，传需要判断的值，返回参数：`"String","Object","Array"...`

```js
// 传入字符串123，返回 String
getType('123')
```

### `isDef`判断数据非 `nll` 且非 `undefined`

```js
// 传入字符串123，返回 true 或false，如下示例返回true
isDef('123')
// 返回false
isDef(null)
```

### `isNumberStr`判断数据是否为数字包含小数等

一个参数

### `deepClone`对象深度深度克隆

一个参数，可传入对象`null, undefined, non-object, function`、Dom、Date、RegExp 等

### `deepAssignObj`对象深度 copy 赋值

参数一：`target`要赋值的对象

参数二 ：`source`取值对象

```js
deepAssignObj(target, source)
```

### `getUrlParam`获取 url 参数

之前系统是根据 `$route.query` 获取 url 参数，现在需要根据 `getUrlParam` 获取 url 参数, `getUrlParam` 方法在 `@e-hci/shared--utils` 中

```js
import { getUrlParam } from '@e-hci/shared--utils'

// 获取获取所有参数
const params = getUrlParam()

// 获取指定参数
// 之前使用 $route.query.id
const id = getUrlParam('id')
// 如再加一路由地址参数，即可获取对应路由地址上的字段参数
getUrlParam('字段', '路由')
```

### `isParent`从当前节点一级一级往上查找传入的对应节点

参数一当前 dom 节点，参数二为需查找节点，返回布尔值

### `convert2Tree`扁平数据转树

参数一： 数据对象，必传

参数二： 数据 id 属性名，默认 `id `，必传

参数三： 上一级数据 id 属性名，默认`pid`，必传

参数四： 根节点值

## 系统 encrypt 模块

### `md5`格式转成 md5 数据

```js
// text为需转格式的字符串
md5(text)
```

### `EncryptB64`格式转成 Base64 数据

```js
// textString为需转格式的字符串
EncryptB64(textString)
```

### `DecryptB64`解码 Base64 数据

```js
// textString为需转格式的字符串
DecryptB64(textString)
```

## 系统 feedback 模块

### `message`消息提示

参数一：`msg`提示内容，字符串，必传

参数二：`type`类型，默认`success`，可选值：`success`、`warning`、`error`等

```js
message('提示信息', 'warning')
```

### `confirm`确认框

参数一：`text`提示内容，字符串，必传

```js
confirm('确认关闭弹框？')
```

### `notify`弹出通知信息

参数一：`msg`默认通知内容为`消息`，字符串，必传

参数二：`type`类型，默认`success`，可选值：`success`、`warning`、`error`、`info`等

```js
notify('您有新的患者！', 'warning')
```

## 系统 format 模块

## 系统 func 模块

### 业务系统路由跳转

`routeJump` 路由跳转方法，可接收两个参数，

第一个参数为*页面路径*或者*路由名(name)*

第二个参数为路由参数, 该参数会传给 route query

```js
import { routeJump } from '@e-hci/kernel--i-context'

routeJump('dts/clinic/doctorAdvice/expenseEntry/expenseEntry.vue', query)

routeJump('18aed4c9fa0f19befe527b89ce542c85', query)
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
