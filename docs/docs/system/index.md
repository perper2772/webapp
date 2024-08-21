### 如何开始

#### 主应用

先拉取主框架 `webApp` , 所有基础组件、公共方法都在主程序下，主应用是所有项目的入口

执行 `pnpm install` 安装依赖

#### 子应用

进入 `project` 目录，建产品文件夹，在产品文件夹下拉取子应用 ，子应用是业务模块，主应用会根据路由加载子程序

如

```shell
cd 3.project
git clone git@github.com/I-HOS.git

执行 `pnpm install` 安装依赖
```

### 业务系统路由跳转

`routeJump` 路由跳转方法，可接收两个参数，

第一个参数为*页面路径*或者*路由名(name)*

第二个参数为路由参数, 该参数会传给 route query

```js
import { routeJump } from '@e-hci/kernel--i-context'

routeJump('dts/clinic/doctorAdvice/expenseEntry/expenseEntry.vue', query)

routeJump('18aed4c9fa0f19befe527b89ce542c85', query)
```
