## 基础用法

### 基本使用

`fields` 传入数组表格项， `model` 表格数据值的数据源

`subassembly` 表示组件，可以是组件名称、Vnode、或者渲染函数。组将名称时为字符串形式，默认全局的组件都可以用，如`element-plus`的。

`subOptions` 表示的是组件对象相关的属性。 对象下的所有属性是把 element-plus dom 上的属性转换为 js 形式展示

::: demo

vform/base

:::

也可以使用 v-form、 v-form-item 组件

::: demo

vform/formItem

:::

### 行展示

通过设置`inline`属性，让表格横向自定义展示

::: demo

vform/inline

:::

### 文本宽度

通过设置`label-width`属性设置 label 文本宽度， 可设置整个 form 也可以单独设置某一个的宽度

::: demo

vform/labelwidth

:::

### 栅格化布局

通过设置`span`属性，可以栅格化布局

::: demo

vform/spanform

:::

### 组件

需要使用自定义组件时，如果自定义组件不是全局，则需要在页面引入再使用

::: demo

vform/customComponents

:::

### 表单验证

表单验证只需添加 `required: true`就会自动设置必填验证，或者 在`subOptions?.rules`设置自定义验证规则。 表单验证和自定义验证 `btnGroup` 插槽自定义末尾区域的

`showMessage` 控制错误信息文本提示显示，默认不显示，如需要显示则设置为 true

::: demo

vform/validate

:::

## Form API

`VForm` 表格参数和 `el-form` 表格参数一致

### Form Attributes

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| model | Data of form component. | ^[object]`Record<string, any>` | — |
| fields | form component.展示每一项数据，和 el-form-item 保持一致 | ^[Array]`Record<string, any>` | — |
| rules | Validation rules of form. | ^[object]`FormRules` | — |
| inline | Whether the form is inline. | ^[boolean] | false |
| label-position | Position of label. If set to `'left'` or `'right'`, `label-width` prop is also required. | ^[enum]`'left' \| 'right' \| 'top'` | right |
| label-width | Width of label, e.g. `'50px'`. All its direct child form items will inherit this value. `auto` is supported. | ^[string] / ^[number] | '' |
| label-suffix | Suffix of the label. | ^[string] | '' |
| hide-required-asterisk | Whether to hide required fields should have a red asterisk (star) beside their labels. | ^[boolean] | false |
| require-asterisk-position | Position of asterisk. | ^[enum]`'left' \| 'right'` | left |
| show-message | Whether to show the error message. | ^[boolean] | true |
| inline-message | Whether to display the error message inline with the form item. | ^[boolean] | false |
| status-icon | Whether to display an icon indicating the validation result. | ^[boolean] | false |
| validate-on-rule-change | Whether to trigger validation when the `rules` prop is changed. | ^[boolean] | true |
| size | Control the size of components in this form. | ^[enum]`'' \| 'large' \| 'default' \| 'small'` | — |
| disabled | Whether to disable all components in this form. If set to `true`, it will override the `disabled` prop of the inner component. | ^[boolean] | false |
| scroll-to-error | When validation fails, scroll to the first error form entry. | ^[boolean] | false |
| scroll-into-view-options ^(2.3.2) | When validation fails, it scrolls to the first error item based on the scrollIntoView option. [scrollIntoView](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView). | ^[object]`Record<string, any>` / ^[boolean] | — |
| isGroup | 是否展示分组线，默认 false，不展示 | ^[boolean] | false |
| pageSize | 当前页显示条数，用于前端分页 | - | - |
| pageNum | 当前页页数，用于前端分页 | - | - |
| groupProp | 需要显示分组线的列 | - | - |
| groupMark | 判断同组标识 | ^[boolean] | false |

### Form Slots

| Name    | Description                 |
| ------- | --------------------------- |
| default | customize default content   |
| loading | customize loading component |
| icon    | customize icon component    |

### Form Exposes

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
