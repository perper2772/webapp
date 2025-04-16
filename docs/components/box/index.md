# 工具箱

工具箱可以在任意页面使用，通过调用方法，传入参数，即可生成对应的工具箱。

::: demo

box/box

:::

### 内嵌弹框

```js
import { disPatchData } from '@e-hit/shared--hooks'

// 需要传入的参数     data为对象
disPatchData(data)
```

`disPatchData` 方法是在弹框中调用，传入的参数为对象，传入的数据在 `fn` 回调中获取

`path` 为弹框的路径

::: demo

box/boxdialogue

:::

## vBox API

### vBox Attributes

| 可接收参数 | 参数类型                      | Type   | 默认值 |
| ---------- | ----------------------------- | ------ | ------ |
| list       | 展示图标的数组 **传入数据源** | Array  | ----   |
| top        | 距离顶部的位置                | Number | 无     |
| left       | 距离左侧的位置                | Number | 无     |
| right      | 距离右侧的位置                | Number | 无     |
| bottom     | 距离底部的位置                | Number | 无     |
