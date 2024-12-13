## vSelect

### 基础用法

`v-select` 组件使用获取数据有两种方式

- 前端直接写数组,通过 `v-model` 方式， `v-model`设置值, 通过`options`传入数组来设置`v-model`和`code`需要绑定当前行的选中数据的值 ::: demo

vselect/vSelect

:::

从后端获取值，通过设置`url`与`params`获取数组的值,

## combogrid API

### combogrid Attributes

| 可接收参数 | 参数类型                | Type   | 默认值 |
| ---------- | ----------------------- | ------ | ------ |
| options    | **传入数据源**          | Array  | ----   |
| url        | 请求后端数据的 URL 地址 | String | ----   |
