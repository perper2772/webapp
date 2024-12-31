# 自定义表格组件

### 基础用法

::: demo

Table/base

:::

## 编辑模式

在 `column` 行设置 `subassembly`用来设置使用组件，与 v-form 使用用法相同。 将行数据设置 `edit` 开启行组件编辑模式

::: demo

Table/editTable

:::

### 分组符号

::: demo

Table/splitgroup

:::

### 表单必填设置

::: demo

Table/vaild

:::

## Table API

`Table` 表格参数和 `el-table` 表格参数一致

### Table Attributes

| Name      | Description                                   |
| --------- | --------------------------------------------- |
| columns   | 展示列字段数据，和 el-table Table-column 保持 |
| data      | 表格数据源，与 el-table 保持一致              |
| isGroup   | 是否展示分组线，默认 false，不展示            |
| pageSize  | 当前页显示条数，用于前端分页                  |
| pageNum   | 当前页页数，用于前端分页                      |
| groupProp | 需要显示分组线的列                            |
| groupMark | 判断同组标识                                  |

### Table Slots

| Name    | Description                 |
| ------- | --------------------------- |
| default | customize default content   |
| loading | customize loading component |
| icon    | customize icon component    |

### Table Exposes

| Name | Description | Type |
| --- | --- | --- |
| ref | button html element | ^[object]`Ref<HTMLButtonElement>` |
| size | button size | ^[object]`ComputedRef<'' \| 'small' \| 'default' \| 'large'>` |
| type | button type | ^[object]`ComputedRef<'' \| 'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger' \| 'text'>` |
| disabled | button disabled | ^[object]`ComputedRef<boolean>` |
| shouldAddSpace | whether adding space | ^[object]`ComputedRef<boolean>` |

## ButtonGroup API

### ButtonGroup Attributes

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| size | control the size of buttons in this button-group | ^[enum]`'large'\| 'default'\| 'small'` | — |
| type | control the type of buttons in this button-group | ^[enum]`'primary'\| 'success'\| 'warning'\| 'danger'\| 'info'` | — |

### ButtonGroup Slots

| Name    | Description                    | Subtags |
| ------- | ------------------------------ | ------- |
| default | customize button group content | Button  |
