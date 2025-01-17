# v-title

`v-title`组件是一个用于展示标题的Vue组件，它支持在标题左侧显示图标、文本以及可选的必填标识，标题文本支持自定义字体大小，同时在底部有一条边框线，整体样式美观且具有一定的可定制性。

## 一、使用示例

### 基本用法

:::demo

vtitle/vtitleDemo1

:::

### 带有图标

:::demo

vtitle/vtitleDemo2

:::

### 自定义字体大小

:::demo

vtitle/vtitleDemo3

:::

### 必填标题

:::demo

vtitle/vtitleDemo4

:::

<!-- ### 自定义插槽

:::demo

vtitle/vtitleDemo5

::: -->

## 二、属性说明

| 参数     | 说明                                                       | 类型              | 默认值    |
| -------- | ---------------------------------------------------------- | ----------------- | --------- |
| text     | 标题显示的文本内容                                         | String或undefined | -         |
| icon     | 在标题左侧显示的图标的名称，需对应相应的图标库中的图标名称 | String            | 'Tickets' |
| size     | 标题文本的字体大小，单位为像素（px）                       | String或Number    | -         |
| required | 是否显示必填标识（红色星号）在标题左侧                     | Boolean           | false     |
