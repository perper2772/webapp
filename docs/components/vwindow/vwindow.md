# v-window弹框

在保留当前页面状态的情况下，告知用户并承载相关操作

[//]: # ':::tip'
[//]: #
[//]: # 'This component requires the `<client-only></client-only>` wrap when used in SSR (eg: [Nuxt](https://nuxt.com/v3)) and SSG (eg: [VitePress](https://vitepress.vuejs.org/)).'
[//]: #
[//]: # ':::'

## 基本用法

v-window 弹出一个弹框，适合需要定制性更大的场景。

需要设置`model-value / v-model`属性，它接收`Boolean`，当为`true`时显示弹框。弹框分为两个部分：`body`和`footer`，`footer`需要具名为`footer`的`slot`。`title`属性用于定义标题，它是可选的，默认值为空。 最后，本例还展示了`before-close`的用法。

:::demo

vwindow/basic-usage

:::

:::tip

`before-close` 只会在用户点击关闭按钮或者弹框的遮罩区域时被调用。 如果你在`footer`具名 slot 里添加了用于关闭弹框的按钮，那么可以在按钮的点击回调函数里加入 `before-close` 的相关逻辑。

:::

## 自定义内容

弹框的内容可以是任何东西，甚至是一个表格或表单。 此示例显示如何在弹框中使用 Element Plus 的表格和表单。

:::demo

vwindow/customization-content

:::

## 自定义表头

`header` 可用于自定义显示标题的区域。 为了保持可用性，除了使用此插槽外，使用 `title` 属性，或者使用 `titleId` 插槽属性来指定哪些元素应该读取为弹框标题。

:::demo

vwindow/customization-header

:::

## 嵌套弹框

如果需要在一个弹框内部嵌套另一个弹框，需要使用 `append-to-body`属性。

通常我们不建议使用嵌套弹框。 如果你需要在页面上呈现多个弹框，你可以简单地打平它们，以便它们彼此之间是平级关系。 如果必须要在一个弹框内展示另一个弹框，可以将内部嵌套的弹框属性`append-to-body`设置为 true，嵌套的弹框将附加到 body 而不是其父节点，这样两个弹框都可以被正确地渲染。

:::demo

vwindow/nested-dialog

:::

## 内容居中

弹框的内容可以居中。

将 `center` 设置为 `true` 即可使标题和底部居中。`center` 仅影响标题和底部区域。弹框的内容是任意的，在一些情况下，内容并不适合居中布局。 如果需要内容也水平居中，请自行为其添加 CSS 样式。

:::demo

vwindow/centered-content

:::

:::tip

弹框的内容是惰性渲染的，这意味着默认插槽在首次打开之前不会被渲染到DOM上。因此，如果你需要执行DOM操作或者使用`ref`来访问一个组件，那么请在`open`事件的回调函数中进行操作。

:::

## 居中对齐弹框

从屏幕中心打开弹框。

将`align-center`设置为`true`会使弹框在水平和垂直方向上都居中。同时，`top`属性将不起作用，因为弹框在弹性盒子中是垂直居中的。

:::demo

vwindow/align-center

:::

## 关闭时销毁

启用此功能时，默认栏位下的内容将使用`v-if`指令销毁。 当出现性能问题时，可以启用此功能。

需要注意的是，当这个属性被启用时，在`transition.beforeEnter`事件卸载前，除了`overlay`、`header`(可选)与`footer`(可选) ，Dialog 内不会有其它任何其它的 DOM 节点存在。

:::demo

vwindow/destroy-on-close

:::

## 可拖拽弹框

试着拖动一下`header`部分吧.

设置`draggable`属性为`true`以做到拖拽.

:::demo

vwindow/draggable-dialog

:::

:::tip

当`modal`的值为 **false** 时，请一定要确保`append-to-body`属性为`true`，由于弹框使用`position: relative`定位，当外层的遮罩层被移除时，弹框则会根据当前 DOM 上的祖先节点来定位，因此可能造成定位问题。

:::

## Attributes

### Attributes

| 参数                      | 说明                                                          | 类型                   | 默认  |
| ------------------------- | ------------------------------------------------------------- | ---------------------- | ----- |
| model-value / v-model     | 是否显示弹框                                                  | `boolean`              | —     |
| title                     | 弹框的标题，也可通过具名 slot （见下表）传入                  | `string`               | ''    |
| width                     | 弹框宽度，默认值为 50%                                        | `string` / `number`    | ''    |
| fullscreen                | 弹框是否占满全屏。                                            | `boolean`              | false |
| top                       | 弹框CSS 中 margin-top 的值，默认是 15vh                       | `string`               | ''    |
| modal                     | 是否显示遮罩                                                  | `boolean`              | true  |
| modal-class               | 遮罩的自定义类名                                              | `string`               | —     |
| append-to-body            | 是否将弹框自身添加到 body 元素上。嵌套弹框应将此属性设为 true | `boolean`              | false |
| lock-scroll               | 当弹框显示时， body 的滚动是否被禁用                          | `boolean`              | true  |
| custom-class ^(已弃用)    | 弹框的自定义类名（已弃用）                                    | `string`               | ''    |
| open-delay                | 打开前的时间（单位：毫秒）                                    | `number`               | 0     |
| close-delay               | 关闭前的时间（单位：毫秒）                                    | `number`               | 0     |
| close-on-click-modal      | 能否通过点击遮罩来关闭弹框                                    | `boolean`              | true  |
| close-on-press-escape     | 能否通过按下 Esc 键来关闭弹框                                 | `boolean`              | true  |
| show-close                | 是否显示关闭按钮                                              | `boolean`              | true  |
| before-close              | 关闭前的回调，会暂停弹框的关闭。 done 参数方法用于关闭弹框    | `Function`             | —     |
| draggable                 | 启用弹框的拖动功能                                            | `boolean`              | false |
| center                    | 是否将头部和底部居中对齐                                      | `boolean`              | false |
| align-center ^(2.2.16)    | 是否将弹框在水平和垂直方向上都居中对齐                        | `boolean`              | false |
| destroy-on-close          | 关闭时销毁弹框内的元素                                        | `boolean`              | false |
| close-icon                | 自定义关闭图标，默认是 “关闭” 图标                            | `string` / `Component` | —     |
| z-index                   | 与原生 CSS 中的 z-index 相同，即弹框的层叠顺序                | `number`               | —     |
| header-aria-level ^(a11y) | 头部的 `aria-level` 属性                                      | `string`               | 2     |

:::warning

`custom-class` 已经被 **弃用**, 之后将会在 ^(2.4.0) **移除** , 请使用 `class`.

:::

### Slots

| 参数            | 说明                                               |
| --------------- | -------------------------------------------------- |
| —               | 弹框的内容                                         |
| header          | 弹框标题的内容；会替换标题部分，但不会移除关闭按钮 |
| title ^(已弃用) | 与 header 作用相同 请使用 header                   |
| footer          | 弹框底部的内容                                     |

:::warning

`title` 已被 **弃用** ，将会于 ^(2.4.0) **移除** , 请使用 `header`.

:::

### Events

| 参数             | 说明                           | 类型                    |
| ---------------- | ------------------------------ | ----------------------- |
| open             | 弹框打开的回调                 | ^[Function]`() => void` |
| opened           | 弹框打开动画结束时的回调       | ^[Function]`() => void` |
| close            | 弹框关闭的回调                 | ^[Function]`() => void` |
| closed           | 弹框关闭动画结束时的回调       | ^[Function]`() => void` |
| open-auto-focus  | 输入焦点聚焦在弹框内容时的回调 | ^[Function]`() => void` |
| close-auto-focus | 输入焦点从弹框内容失焦时的回调 | ^[Function]`() => void` |

## 常见问题解答

#### 在 SFC 文件中使用对话框，scope 样式不会生效。

典型议题: [#10515](https://github.com/element-plus/element-plus/issues/10515)

PS：既然对话框是使用`Teleport`渲染的，建议在全局范围写入根节点的样式。

#### 当对话框被显示及隐藏时，页面元素会来回移动（抖动）。

典型议题: [#10481](https://github.com/element-plus/element-plus/issues/10481)

PS：建议将滚动区域放置在一个挂载的 vue 节点，如`<div id="app" />`下，并对 body 使用`overflow: hidden`样式。
