## 系统颜色设置

以下颜色都是设置在 `root` 下，可以直接使用 `var()` 获取，全局使用。

### 系统主题色 `--theme-color`

```css
color: var(--theme-color);
```

### 系统主题字体大小 `--theme-font-size`

默认 `12px`

```css
{
  color: var(--theme-font-size)
}
```

如果要设置大字体跟随系统， 则设置 `font-size: 1.2rem`，小字体则设置 `font-size: 0.875rem`,设置后会根据`root`下的`font-size`自适应计算大小。

设置自适应宽度则使用 `sizeCalc`函数，如 `sizeCalc(12px)`，则根据屏幕宽度自动计算字体大小。

```css
:root {
  --theme-font-size: 12px;
  --theme-color: #4a90e2;
  --small-padding: 4px;
  --text-color: #2c3e50;
  --bg-color: #fff;
  --border-color: #eaecef;
  --box-shadow: #f0f1f2;
  --card-shadow: rgba(0, 0, 0, 0.15);
  --black: #000;
  --dark-grey: #666;
  --light-grey: #999;
  --theme-padding: var(--theme-default-padding);
  --theme-margin: var(--theme-default-margin);
  --white: #fff;
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans',
    'Helvetica Neue', STHeiti, 'Microsoft YaHei', SimSun, sans-serif;
  --font-family-fancy: Georgia Pro, Crimson, Georgia, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu,
    Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', STHeiti, 'Microsoft YaHei', SimSun, sans-serif;
  --font-family-code: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;
  --success-color: var(--el-color-success);
  --warning-color: var(--el-color-warning);
  --danger-color: var(--el-color-danger);
  --color-transition: 0.3s ease;
  --transform-transition: 0.3s ease;
  --text-color-light: #3a5169;
  --text-color-lighter: #476582;
  --text-color-bright: #6a8bad;
  --border-color-light: #eceef1;
  --border-color-dark: #cfd4db;
  --theme-color-dark: #0862c3;
  --theme-color-light: #0a7bf4;
  --theme-color-mask: rgba(9, 109, 217, 0.15);
  --theme-default-margin: 12px 8px;
  --theme-default-padding: 12px 8px;
  --theme-small-padding: 6px 4px;
  --theme-list-margin: 4px 0;
  --theme-list-padding: var(--small-padding) 0;
}
```
