# v-select 组件文档

`v-select` 是一个基于 `Element UI` 的下拉选择组件，支持多种功能，包括远程搜索、过滤、清除等。该组件使用 `Vue 3` 的 Composition API 和 TypeScript 编写。通过 `v-model` 方式， `v-model`设置值, 通过`options`传入数组来设置`v-model`和`code`需要绑定当前行的选中数据的值

## 一、使用示例

### 基本用法（单选）

:::demo

vselect/vSelectDemo1

:::

### 基本用法（多选）

:::demo

vselect/vSelectDemo2

:::

### 启用搜索过滤

通过 `filterable` 属性启用搜索过滤，用户可以在下拉框中搜索选项。

:::demo

vselect/vSelectDemo3

:::

### 清除选择项

通过 `clearable` 属性启用清除按钮，允许用户清空已选择的项。

:::demo

vselect/vSelectDemo3

:::

### 获取远程数据

通过 `url` 属性设置远程数据访问地址，用户在输入框中输入内容时，会自动向服务器发送请求获取匹配的选项。

:::demo

vselect/vSelectDemourl

:::

通过 `requestConfig` 属性设置远程数据访问请求设置，默认会与 `axios` 请求参数合并.

此例通过设置 `baseURL` 修改请求基础地址，也可以通过 `headers` 设置请求头.

:::demo

vselect/vSelectDemourlConfig

:::

## 二、属性

| 参数          | 说明                               | 类型                                   | 默认值 |
| ------------- | ---------------------------------- | -------------------------------------- | ------ |
| modelValue    | 绑定值，支持单选或多选             | `string / number / null / Array<any>`  | ''     |
| inputlabel    | 输入框的标签值，常用于显示选中的项 | ` string / number / null / Array<any>` | null   |
| placeholder   | 输入框的占位符                     | `string `                              | 请选择 |
| url           | 远程请求数据的接口地址             | `string`                               | ''     |
| code          | 选项的值字段                       | `string `                              | value  |
| label         | 选项的标签字段                     | `string`                               | label  |
| params        | 远程请求时传递的参数               | `Record<string, unknown>`              | {}     |
| type          | 请求类型，post 或 get              | `string`                               | post   |
| options       | 本地提供的选项数组                 | `Option[] `                            | []     |
| filterable    | 是否启用过滤功能                   | `boolean `                             | true   |
| remote        | 是否启用远程搜索                   | `boolean `                             | false  |
| autoSelect    | 是否自动选择第一项                 | `boolean `                             | false  |
| initFetch     | 是否在初始化时自动请求数据         | `boolean `                             | true   |
| clearable     | 是否显示清除按钮                   | `boolean`                              | true   |
| requestConfig | 自定义设置远程请求参数             | `Object`                               | true   |

## 三、事件

| 事件名             | 说明                                     | 参数             |
| ------------------ | ---------------------------------------- | ---------------- |
| update:modelValue  | 当值改变时触发，传递新的选中值           | `value`          |
| update:inputlabel  | 当输入标签改变时触发，传递新的标签值     | `label`          |
| update:remoteQuery | 远程搜索时，传递查询条件                 | `query`          |
| focus              | 输入框获得焦点时触发                     | `-`              |
| input              | 输入框内容改变时触发                     | `value`          |
| change             | 选项值改变时触发，传递旧值和当前项的数据 | `oldValue, item` |
| blur               | 输入框失去焦点时触发                     | `-`              |
| loadComplete       | 数据加载完成时触发                       | `-`              |
| options            | 选项列表数据更新时触发，传递当前选项列表 | `options`        |

## 四、方法

- `remoteMethod(query: string)`: 触发远程搜索方法，传递查询字符串。
- `clear()`: 清除选中的值。

## 五、使用说明

1. **初始化请求**: `v-select` 可以通过传入 `url` 或 `options` 进行初始化请求。`url` 用于远程请求数据，`options` 用于本地选项数据。
2. **远程搜索**: 当 `remote`设置为 `true` 时，启用远程搜索功能，用户输入时会触发 `remoteMethod` 事件。
3. **自动选择**: `autoSelect` 设置为 `true` 时，选项列表非空且未选择任何项时会自动选择第一项。

---
