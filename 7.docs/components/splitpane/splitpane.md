### 基本使用

默认情况是左右布局，

::: demo

vsplitpane/base

:::

通过设置`horizontal` 竖向布局

::: demo

vsplitpane/horizontal

:::

### 最小或最大值

通过 `minSize` 设置最小值， 设置 `maxSize` 能拖动的最大值

::: demo

vsplitpane/size

:::

### vSplitPane Attributes

| Name          | Description          | Type       | Default |
| ------------- | -------------------- | ---------- | ------- |
| horizontal    | 是否竖向展示         | ^[boolean] | false   |
| splitterColor | 分隔符的颜色         | string     | -       |
| activeColor   | 分隔符鼠标悬浮的颜色 | string     | -       |
| splitterSize  | 分隔符宽度           | string     | 1px     |

<!-- | pushOtherPanes | 是否将               | ^[boolean] | false   | -->

### vPane Attributes

| Name    | Description          | Type    | Default |
| ------- | -------------------- | ------- | ------- |
| size    | 是否竖向展示         | string  | false   |
| minSize | 最小宽度或高度       | string  | false   |
| maxSize | 最大宽度或高度       | string  | -       |
| style   | 分隔符鼠标悬浮的颜色 | ^Object | -       |
