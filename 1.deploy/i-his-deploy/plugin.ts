import { Plugin } from 'vite'

export default function myVitePlugin(): Plugin {
  return {
    name: 'my-vite-plugin', // 插件名称
    enforce: 'pre', // 插件调用阶段，可选 'pre' | 'post'

    // 钩子：在配置解析后调用
    configResolved(config) {
      console.log('Vite 配置解析完成:', config)
    },

    // 钩子：在构建前调用
    buildStart() {
      console.log('构建开始...')
    },

    // 钩子：处理加载的模块
    load(id) {
      console.log('加载模块:', id)
      return null // 如果不修改模块，返回 null
    },

    // 钩子：处理模块转换
    transform(code, id) {
      if (id.endsWith('.vue')) {
        console.log('转换模块:', id)
        // 示例：在代码中添加注释
        return {
          code: `/* vvvvvvvvvvvvvvvvTransformed by my-vite-plugin */\n${code}//\n/* encccccd*/`,
          map: null, // 提供 source map 可选
        }
      }
      return null
    },

    // 钩子：构建完成
    buildEnd() {
      console.log('构建结束！')
    },

    // 钩子：服务器启动时
    configureServer(server) {
      console.log('开发服务器启动中...')
      server.middlewares.use((req, res, next) => {
        // console.log(`收到请求: ${req.url}`);
        next()
      })
    },
    configurePreviewServer(server) {
      // return a post hook that is called after other middlewares are
      // installed
      console.log(`output->server`, server)
      return () => {
        server.middlewares.use((req, res, next) => {
          // custom handle request...
        })
      }
    },
  }
}
