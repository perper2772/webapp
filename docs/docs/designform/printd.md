## 打印

打印需要安装打印插件, 前端使用 `@e-hit/shared--i-designer` 中的 `Print`方法执行打印，打印时需要保证打印插件运行。

```js
import { Print } from '@e-hit/shared--i-designer'
```

### 参数说明

`Print` 方法接收三个参数，参数说明如下：

```js
Print(
  html: string,  // 打印内容
  config: PrintConfig,  // 打印配置， 如纸张大小，方向等
  type?: string // 打印类型，可选值：'pdf' | 'print'，默认为 'print' ，print 为浏览器打印，pdf 为打印为生成pdf文件
)

// 打印配置具体参数
interface PrintConfig {
  fileName?: string  // 打印pdf时，文件名
  title?: string  // 打印pdf时，文件名
  deviceName?: string  // 打印pdf时，指定打印机
  silent?: boolean // true=静默打印，无弹窗
  printBackground?: boolean // 打印背景颜色
  landscape?: boolean // false=纵向, true=横向
  pageSize?: string // 'A5', // 纸张大小
  margins?: { marginType: 'default' } // 可选 "none" | "default" | "custom"
}
```

### 示例

```js
import { Print } from '@e-hit/shared--i-designer'

Print(
  '<div>打印内容</div>',
  '<style>body {background-color: red;}</style>',
  '打印标题'
```
