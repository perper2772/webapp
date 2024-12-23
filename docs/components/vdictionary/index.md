# v-dictionary 组件文档

`v-dictionary` 是一个基于 Vue.js 的字典选择组件，用于动态加载和展示字典数据，支持远程数据加载和本地搜索功能。

## 一、使用示例

### 基础用法

:::demo

vdictionary/vdictionaryDemo1

:::

### 远程搜索

:::demo

vdictionary/vdictionaryDemo2

:::

### 自动选中第一项

:::demo

vdictionary/vdictionaryDemo3

:::

## 二、属性

| 属性名        | 描述                         | 类型                       | 默认值     |
| ------------- | ---------------------------- | -------------------------- | ---------- |
| `modelValue`  | 绑定的选中值                 | `string \| number \| null` | `''`       |
| `inputlabel`  | 显示的标签值                 | `string \| number`         | `''`       |
| `placeholder` | 占位符文字                   | `string`                   | `'请选择'` |
| `url`         | 数据加载的远程 URL           | `string`                   | `null`     |
| `code`        | 数据项的键名，用于绑定选中值 | `string`                   | `'value'`  |
| `label`       | 数据项的显示标签             | `string`                   | `'label'`  |
| `params`      | 请求参数                     | `Record<string, unknown>`  | `{}`       |
| `type`        | 请求类型 (GET 或 POST)       | `string`                   | `'post'`   |
| `options`     | 本地选项列表                 | `Option[]`                 | `[]`       |
| `filterable`  | 是否启用本地过滤搜索         | `boolean`                  | `true`     |
| `remote`      | 是否启用远程搜索             | `boolean`                  | `false`    |
| `autoSelect`  | 是否默认选中第一项           | `boolean`                  | `false`    |
| `initFetch`   | 是否在首次加载时请求数据     | `boolean`                  | `true`     |

## 三、事件

| 事件名               | 描述               | 参数                       |
| -------------------- | ------------------ | -------------------------- |
| `update:modelValue`  | 更新绑定值         | `string \| number`         |
| `update:inputlabel`  | 更新显示的标签值   | `string \| number`         |
| `update:remoteQuery` | 远程搜索的查询参数 | `string`                   |
| `focus`              | 获取焦点事件       | 无                         |
| `input`              | 输入事件           | `string \| number`         |
| `change`             | 选项改变事件       | `string \| number, object` |
| `blur`               | 失去焦点事件       | 无                         |
| `loadComplete`       | 数据加载完成回调   | 无                         |

## 四、方法

| 方法名         | 描述                                               | 参数                                        |
| -------------- | -------------------------------------------------- | ------------------------------------------- |
| `remoteMethod` | 触发远程搜索，根据输入的关键词更新选项列表。       | `query: string` - 搜索关键词。              |
| `initData`     | 初始化数据加载，根据组件配置从远程或本地加载数据。 | 无参数。                                    |
| `blur`         | 触发失去焦点事件回调。                             | 无参数。                                    |
| `focus`        | 触发获取焦点事件回调。                             | 无参数。                                    |
| `inputChage`   | 输入值变化时触发的回调。                           | `val: string \| number` - 当前输入的值。    |
| `change`       | 当选项改变时触发的回调。                           | `oldvalue: string \| number` - 改变前的值。 |

## 五、使用说明

1. 如果`code`值为公共字典的分类编码，则选项列表为该字典分类的字典项列表。
2. `props.url`和`props.options`只能使用其中一种方式来提供数据展示，如果同时设置会在控制台发出警告。
3. 在使用远程搜索功能时，需要确保后端接口能够正确处理查询参数并返回相应的数据。。
4. 若设置了`autoSelect`，在数据加载后如果没有选中值，将自动选中第一条数据。

---
