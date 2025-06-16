### 子应用与主应用交互

此方法不需要通过 import 导入，直接使用 window.microAppData 获取数据，获取到的数据是主应用传入子应用的数据，子应用可以获取主应用传入的数据，也可以获取主应用传入的函数，通过调用函数获取主应用的数据。

```js
window.microAppData.getData()
```

为了便于管理和后期维护，都使用以下方法调用传入子应用的数据

### 子应用获取主应用数据

以下方法都在 `@e-hit/shared--utils` 中，都是引入可以直接使用

```js
import { GET_LOGON } from '@e-hit/shared--utils'
```

#### 系统内获取登录用户信息

使用 `GET_LOGON` 获取登录用户信息

```js
import { GET_LOGON } from '@e-hit/shared--utils'
const GET_LOGON = GET_LOGON()
```

#### 获取当前页面的路由信息

`getMicRoute`和 useRoute 是一样的

```js
import { getMicRoute } from '@e-hit/shared--utils'
const route = getMicRoute()
```

#### 获取当前路由对象信息

`getMicRouter`和 useRouter 是一样的

```js
import { getMicRouter } from '@e-hit/shared--utils'
const route = getMicRouter()
```
