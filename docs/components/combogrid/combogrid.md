# 下拉表格组件

### 基础用法

`v-combogrid` 组件使用获取数据有两种方式

- 通过 `v-model` 方式， `v-model`和`v-model:inputlabel`是设置当前行数据的 id 和输入框显示的值, 通过`fields`传入数组来设置`v-model`和`v-model:inputlabel`需要绑定当前行的选中数据的值

  选中值默认是通过传入的 `fields` 设置, `fields` 是选中当前行后 v-model 绑定的值和显示值的字段。操作默认支持键盘上下键切换数据源

::: demo

combogrid/base

:::

- 另一种是通过`rowClick`事件获取当前行所有数据

::: demo

combogrid/base2

:::

### 分组

通过设置 `row-key`当前行数据的 id 和 `pid` 当行数据的父元素的字段。

<p>表格分组目前只支持将数据源传入的方式分组，通过设置 `row-key`当前行数据的 id 和 `pid` 当行数据的父元素
      `menuPid`，然后组件内部进行分组逻辑的处理。组件内部分组模式当前不支持分页。</p>

::: demo

combogrid/group

:::

表格分组默认支持数据过滤，根据 filterCode 字段的 第二个值来进行数据过滤

::: demo

combogrid/groupFilter

:::

### 分页

::: demo `pagination`属性控制是否分页

combogrid/page

:::

### 基本事件

::: demo 表格选中事件默认是 `row-dbclick`, `row-dbclick`触发后才会关闭下拉弹窗。 `element-plus` 表格事件都可以使用。 如 `row-click`

combogrid/event

:::

## combogrid API

### combogrid Attributes

| 可接收参数 | 参数类型 | Type | 默认值 |
| --- | --- | --- | --- |
| model-value / v-model | 选择数据绑定的 Code 值 | ---- | ---- |
| v-model:inputlabel | 选择数据绑定的 展示的值，input 框输入的文本值 | ---- | ---- |
| columns | 表格展示数据, 与 element-plus 的表格中列参数一致 | Array | ---- |
| data | 自定义数据源,数据源有两种模式，一种是**传入数据源**，一种是 **url** 地址请求 | Array | ---- |
| options | **传入数据源** | Array | ---- |
| width | 弹框宽度 | String/Number | 300 |
| height | 弹框高度 | String/Number | 200 |
| url | 请求后端数据的 URL 地址 | String | ---- |
| fields | 数组字符串, 对应后端返回数据的字段，0 是数据的 key, 1 是数据表格展示的字段 | Array | ['value', 'label'] |
| requestArgs | 请求后端接口传的动态参数，对象形式 | ^Object | {} |
| pagination | Boolean 展示是否分页 | ^[boolean] | false |
| filterCode | URL 请求后端时，后端模糊查询接收的字段 | String | ---- |
| rowKey | 行数据的 Key，用来优化 Table 的渲染，当表格树状结构展示的时候需要 | String | ---- |
| pid | 树状结构转树的父 id | String/number | ---- |
| placeholder | input 输入框提示语 | String | ---- |
| value | 需要绑定数据在行的 Value ，当需要表格树展示时，也是 row 的 key 值, 建议使用 `fields 传value label` | String | value |
| label | 输入框占位文本 , 建议使用 `fields 传value label` | String | label |
| focusQuery | 是否默认自动查询 | ^[boolean] | true |
| autoSelect | 第一次默认选中第一条数据 | ^[boolean] | false |
| autoVisible | 聚焦时是否显示弹窗 | ^[boolean] | true |
| requestEvent | 改变输入框内容请求的方式 | string['change'] | [] |

export type requestEvent = string[] //

### combogrid Slots

| Name    | Description                 |
| ------- | --------------------------- |
| default | customize default content   |
| loading | customize loading component |
| icon    | customize icon component    |

### combogrid Exposes

| Name | Description | Type |
| --- | --- | --- |
| ref | button html element | ^[object]`Ref<HTMLButtonElement>` |
| size | button size | ^[object]`ComputedRef<'' \| 'small' \| 'default' \| 'large'>` |
| type | button type | ^[object]`ComputedRef<'' \| 'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger' \| 'text'>` |
| disabled | button disabled | ^[object]`ComputedRef<boolean>` |
| shouldAddSpace | whether adding space | ^[object]`ComputedRef<boolean>` |

### 基本参数

```js
interface NumberArray {
  [index: number]: number
}

export interface Option {
  label: string
  code: string
}

// export type RequestUrl = function (x: number, y: number): number {
//   return x + y
// }

export type autoSelect = true | false
export type defaultExpand = true | false // 树结构时是否展开
export type Pid = string | number // 传入数据需要组装成树结构时传入的 父id
export type rowKey = number | string // 表格折叠行key
export type Width = number | string // 下拉展示表格宽度
export type gridWidth = number | string // 下拉展示表格宽度
export type gridHeight = number | string
export type Height = number | string
export type autoVisible = true | false // 聚焦时是否显示弹窗
export type pageSizes = number[] // 分页参数
export type rowStyle = Function // 行样式添加
export type userDbClick = true | false // 是否用户自定义点击事件
export type gridInputIcon = string
export type initRequesUrl = true | false //默认初始化加载列表
export type treeProps = Record<string, unknown>
export interface CombogridProps {
  autoSelect?: autoSelect
  requestArgs?: requestArgs
  defaultExpand?: defaultExpand
  rowKey?: rowKey
  pid?: Pid
  pageSizes?: pageSizes
  autoVisible?: autoVisible
  rowStyle?: rowStyle
  userDbClick?: userDbClick
  gridInputIcon?: gridInputIcon
  initRequesUrl?: initRequesUrl
  treeProps?: treeProps
  suffixIcon?: string
}

```
