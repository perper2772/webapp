## 系统使用

### 前端主应用

先拉取主框架 `webApp` （http://124.239.143.69:7010/E-HCI-SE/BASIS/webapp.git）, 所有基础组件、公共方法都在主程序下，主应用是所有项目的入口， 切换到 `dev`分支。

```javascript
├─1.deploy
│  └─i-const-deploy              // 应用发布包
├─2.kernel                       // 主框架应用内核
│  ├─i-bdp                       // 基础数据
│  ├─i-context                   // web框架
│  └─i-system                    // 系统管理
├─3.project                      // 应用模块包  业务项目
│  └─i-hos-base                  // his基础模块
│  └─i-hos-dts                   // his诊疗模块
│  └─i-hos-pharmacy              // his药房模块
│  └─i-hos-nurse                 // his护士工作站
│  └─i-hos-bill                  // his账单计费
│  └─i-hos-path                  // 临床路径
│  └─i-hos-report                // 报表
│  └─i-hos-material              // 材料
│  └─i-hos-pay                   // 支付模块
│  └─I-EMR                       // emr系统
├─4.shared                       // 共享资源
│  ├─constants                   // 常量
│  ├─directives                  // vue指令
│  ├─hooks                       // vue hook钩子
│  ├─installs                    // 安装命令包
│  ├─modules                     // 公共组件
│  ├─plugins                     // 插件
│  ├─stores                      // 状态管理
│  ├─typings                     // 类型定义
│  └─utils                       // 工具函数    http、 tool
├─5.static
└─docs                           // 文档
```

### 子应用

进入 `3.project` 目录，在产品文件夹下直接拉取子应用，不需要建文件夹。子应用是业务模块，主应用会根据路由加载子程序

如

```
 cd 3.project
 git clone http://124.239.143.69:7010/E-HCI-SE/HIS/I_HOS/i-hos-base.git
```

其他模块也是通过 `git` 拉下来，放在 `3.project` 下

执行 `pnpm install` 安装依赖

依赖安装完后 `npm run dev`

### 启动服务

启动服务后会有几个地址。主应用入口是 `http://localhost:3088`，负责基础的路由和组件加载，就是系统外面这个‘壳子’， 代码在 `1.deploy/i-const-deploy` 下。 菜单等基础的数据连接的是公司测试环境 ` 192.168.110.72  his_sys_dev`。 所以前端 .env 下的后端地址一般不要修改。

主系统管理登录账号是 `system`，密码是 `123456`，HIS 系统管理员账号 `admin `, 密码 `ca2023`

**主应用和子应用后端服务室分开的**。

HIS系统如果需要修改后端链接地址在 `3.project/i-hos-base` 目录下 修改 `.env`文件后端连接地址就行

### 如何配置 npm run dev 启动服务

1. 在产品目录下vite.config.ts中配置子应用服务
2. 1.deploy/i-const-deploy/public/global/INSTALL.js 中配置子应用服务
3. 配置 `1.deploy/i-const-deploy` 下package.json中dev命令
4. 修改产品目录下 `.env` 中 `VITE_APP_CODE`， 与组件维护中的应用编码保持一致

`npm run dev` 命令会执行 `1.deploy/i-const-deploy`下package.json中dev命令，该命令会执行 `npm-run-all --parallel dev-main dev-child:*`，即同时执行 `dev-main` 和 `dev-child:*` 命令, 新加一个项目直接在 `dev-child:*` 下添加一个项目就行，如 `dev-child:his`

```
  {
  "name": "@v-hci/i-const-deploy",
  "private": true,
  "version": "0.0.0",
  "scripts": {
    "dev": "npm-run-all --parallel dev-main dev-child:*",
    "dev-main": "vite",
    "dev-child:his": "pnpm --dir ../../3.project/I-HOS run dev", // 业务系统启动命令配置
    "build": "vite build",
    "preview": "vite preview"
  }
}

```

`dev-child:xx`是业务系统项目，如 `dev-child:base` 是 HIS 系统基础配置

#### 如何只启动某个子应用

在 `1.deploy/i-const-deploy` 下package.json中配置 `dev` 命令，

```
{
  "name": "@v-hci/i-const-deploy",
  "private": true,
  "version": "0.0.0",
  "scripts": {
    "dev": "npm-run-all --parallel dev-main dev-child:*",
    "dev-main": "vite",
    "dev-child:base": "pnpm --dir ../../3.project/i-hos-base run dev",
    "dev-child:dts": "pnpm --dir ../../3.project/i-hos-dts run dev",
    "dev-child:nurse": "pnpm --dir ../../3.project/i-hos-nurse run dev",
    "dev-child:pharmacy": "pnpm --dir ../../3.project/i-hos-pharmacy run dev",
    "dev-child:report": "pnpm --dir ../../3.project/i-hos-report run dev",
    "dev-child:pay": "pnpm --dir ../../3.project/i-hos-pay run dev",
    "dev-child:material": "pnpm --dir ../../3.project/i-hos-material run dev",
    "dev-child:bill": "pnpm --dir ../../3.project/i-hos-bill run dev",
    "dev-child:path": "pnpm --dir ../../3.project/i-hos-path run dev",
    "build": "vite build",
    "preview": "vite preview"
  }
}

```

如只启动 住院医生站 `dts` 则把除了 `"dev-child:dts": "pnpm --dir ../../3.project/i-hos-dts run dev"` 命令的其他 `dev-child:*` 命令删除即可，但不要提交到代码库中。

### 启动报错

启动报错类似于这种是因为 `3.project/i-hos-base` 下没有 对应模块仓库，这种情况可以直接拉取对应仓库代码，也可以执行上述操作将对应启动命令删除。 ![error](../assets/error1.png)

### 业务系统路由跳转

`routeJump` 路由跳转方法，可接收两个参数，

第一个参数为*页面路径*或者*路由名(name)*

第二个参数为路由参数, 该参数会传给 route query

```js
import { routeJump } from '@e-hci/kernel--i-context'

routeJump('dts/clinic/doctorAdvice/expenseEntry/expenseEntry.vue', query)

routeJump('18aed4c9fa0f19befe527b89ce542c85', query)
```

### 获取url参数

之前系统是根据 `$route.query` 获取 url参数，现在需要根据 `getUrlParam` 获取 url 参数, `getUrlParam` 方法在 `@e-hci/kernel--i-context` 中

```js
import { getUrlParam } from '@e-hci/kernel--i-context'

// 获取获取所有参数
const params = getUrlParam()

// 获取指定参数
// 之前使用 $route.query.id
const id = getUrlParam('id')
```

### 菜单配置tab多页面

1. 打开系统配置 => 视图管理， 点击新增

![alt text](../assets/system/image-1.png)

2. 填写视图名称、视图说明，点击添加，
3. 面板设置中点击页签面板，填写名称后点击保存 ![alt text](../assets/system/image.png)
4. 保存后点击操作按钮，给对应的tabs父菜单配置tabs页面 ![alt text](../assets/system/image-3.png)
5. 点击组件面板新增页面 ![alt text](../assets/system/image-4.png)
6. 新增的tabs是页面和tab有关联关系，然后点击保存。 ![alt text](../assets/system/image-5.png)

### 系统内获取登录用户信息

1. 使用 `GET_LOGON` 获取登录用户信息

```js
// 方法一
import { func } from '@e-hci/shared--utils'
const GET_LOGON = func.GET_LOGON()

// 方法二
import { GET_LOGON } from '@e-hci/shared--utils'
const GET_LOGON = GET_LOGON()
```
