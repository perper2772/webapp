# vm manage

```
pnpm add package --filter @svmp/hosapp
```

## 如果想把它安装到根目录下，执行命令时需要增加-w 标识（或者 --workspace-root）

```
pnpm install package -w
```

## 代码格式化

```
npx prettier --write "src/**/*.vue"
```

## 系统使用

### 前端主应用

先拉取主框架 `webApp` （http://124.239.143.69:7010/E-HCI-SE/BASIS/webapp.git）, 所有基础组件、公共方法都在主程序下，主应用是所有项目的入口， 切换到 `dev`分支。

### 子应用

进入 `3.project` 目录，在产品文件夹下直接拉取子应用，不需要建文件夹。子应用是业务模块，主应用会根据路由加载子程序

如

```
 cd 3.project
 git clone http://124.239.143.69:7010/E-HCI-SE/HIS/I-HOS.git
```

```
执行 `pnpm install` 安装依赖
```

依赖安装完后 `npm run dev`

### 启动服务

启动服务后会有几个地址。主应用入口是 `http://localhost:3088`，负责基础的路由和组件加载，就是系统外面这个‘壳子’， 代码在 `1.deploy/i-const-deploy` 下。 菜单等基础的数据连接的是 `dz-sit / his_sys_dev`。 所以前端 .env 下的后端地址一般不要修改。

主系统管理登录账号是 `system`，密码是 `123456`，HIS 系统管理员账号 `admin `, 密码 `ca2023`

**主应用和子应用后端服务室分开的**。

HIS系统如果需要修改后端链接地址在 `3.project/I-HOS` 目录下 修改 `.env`文件后端连接地址就行
