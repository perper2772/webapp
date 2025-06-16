# 系统 shared 方法

引入方法无特殊说明，都参考如下引入：

```js
import { getType } from '@e-hit/shared--utils'
```

## 系统 base 模块

### `getType`获取数据类型

一个参数，传需要判断的值，返回参数：`"String","Object","Array"...`

```js
// 传入字符串123，返回 String
getType('123')
```

### `isDef`判断数据非 `null` 且非 `undefined`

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

### `getUrlParam`获取 浏览器地址栏参数

之前系统是根据 `$route.query` 获取 url 参数，现在需要根据 `getUrlParam` 获取 url 参数, `getUrlParam` 方法在 `@e-hit/shared--utils` 中。

```js
import { getUrlParam } from '@e-hit/shared--utils'

// 获取获取所有参数
const params = getUrlParam()

// 获取指定参数
// 之前使用 $route.query.id
const id = getUrlParam('id')
// 如再加一路由地址参数，即可获取对应路由地址上的字段参数
getUrlParam('字段', '路由')
```

如需获取路由参数则可以通过 [获取当前页面的路由信息](./communicate.md#获取当前页面的路由信息) 路由模块中的 `getMicRoute` 方法获取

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

### `dateformat`日期格格式化

参数一：date 传需处理成日期格式的数据，默认当前日期

参数二：formatstr 传需处理成日期格式的字符串，默认`yyyymmdd`,格式如下： `yyyy-mm-dd`、`y-m-d`、`yyyy-mm`、`dd/mm/yyyy`、`mm/dd/yyyy`、`mm/dd/yyyy hh:mm:ss`、`yyyy-mm-dd hh:mm:ss`、 `hh:mm:ss`、`yyyymm`、`yyyymmddhhmmss`、`yymm`、`yyyy`、`yyyymmdd`

```js
const time = '2024-12-12 12:00:00'
dateformat(time, 'yyyy-mm-dd') // 返回 2024-12-12
```

## 系统 func 模块

### 获取主应用传入子应用的数据

此方法不需要通过 import 导入，直接使用 window.microAppData 获取数据

```js
window.microAppData.getData()
```

### 业务系统路由跳转

`routeJump` 路由跳转方法，可接收两个参数，

第一个参数为*页面路径*或者*路由名(name)*

第二个参数为路由参数, 该参数会传给 route query

```js
import { routeJump } from '@e-hit/kernel--i-context'

routeJump('dts/clinic/doctorAdvice/expenseEntry/expenseEntry.vue', query)

routeJump('18aed4c9fa0f19befe527b89ce542c85', query)
```

常规的页面跳转可以使用以上方法，如从一个页面跳转到另一个无关页面。

当页面需要跳转到一个 `tab公共页面时`, 如一个列表页面需要跳转到公共详情页面，可以展示多个不同的详情页面，则需要在`query` 对象需要添加 `pathId` 属性，`pathId` 为 tab 页面唯一标识，`titleName` 为 tab 页面标题。

```js
const query = {
  ...row,
  pathId: row.id, // tab 页面唯一标识
  titleName: row.tabName, // tab 页面标题
}

routeJump('页面路径名 || 路由名', query)
```

:::tip

1. 需要跳转的详情页面需要在系统中配置路由和相关信息，在工作流管理中可将展示菜单设置为否。

2. 跳转过去的详情页面将 `query` 数据放在 `route.meta` 中， 可通过 [`getMicRoute`](./communicate.md#获取当前页面的路由信息)方法获取

:::

## 系统 utils 模块

### `mergeColumnMethod`列单元格合并

参数一：table 列表数据

参数二：要合并的字段 ['name','age']

el-table 的 span-method 方法 回调参数 `{ row, column, rowIndex, columnIndex }`

### `sumTotalMethod`表格合计

参数一：{ columns, data } :summary-method 回调

参数二：columnKeys 要合计列的 key ['amountTotal','number']，如果是空的默认计算所有 column

参数三：sumKey 要在那列展示 '总计' 默认第一个

参数四：sumText 显示摘要行第一列的文本 默认总计
