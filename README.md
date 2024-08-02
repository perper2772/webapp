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

### 主应用

先拉取主框架 `webApp` , 所有基础组件、公共方法都在主程序下，主应用是所有项目的入口

执行 `pnpm install` 安装依赖

### 子应用

进入 `project` 目录，建产品文件夹，在产品文件夹下拉取子应用 ，子应用是业务模块，主应用会根据路由加载子程序

如

```
 cd 3.project
 mkdir i-his
 cd i-his
 git clone git@github.com/i-his.git
```

```

执行 `pnpm install` 安装依赖
```
