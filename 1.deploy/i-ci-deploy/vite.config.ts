import { resolve } from 'path'
import path from 'path'
import { defineConfig, loadEnv, UserConfigExport, ConfigEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
// // import { createVersion } from './builds/version'
//import AutoImport from 'unplugin-auto-import/vite'
//import Components from 'unplugin-vue-components/vite'
//import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

const pathResolve = (dir: string): string => resolve(__dirname, '.', dir)

// https://vitejs.dev/config/
const config = ({ command, mode }: ConfigEnv): UserConfigExport => {
  // 环境变量
  const env = loadEnv(mode, process.cwd())
  // 生产环境判断
  const isEnvProduction = mode === 'production'

  // 只有生产环境创建 版本号
  // // if (isEnvProduction) createVersion()

  //开发环境代理地址
  const PROXY_URL = isEnvProduction ? '/' : env.VITE_BASE_URL

  // 读取 npm 命令行参数
  const buildPath: any = process.env['npm_config_build_path'] || process.env.build_path

  if (isEnvProduction) {
    console.log(`命令行构建路径===>`, buildPath)
  }

  // 构建不同环境动态配置命令行的参数
  const buildSpecifyPath = buildPath ? `/${buildPath}` : ``

  if (isEnvProduction) {
    console.log(`服务请求构建路径===>`, `${buildSpecifyPath}`)
    console.log(`打包路径===>`, `${buildSpecifyPath}`)
  }

  // vite插件
  const plugins = [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => /^micro-app/.test(tag),
        },
      },
    }),
    /*
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
    */
  ]

  return defineConfig({
    // 基础路径，配合vue-router的createWebHashHistory使用
    base: `${buildSpecifyPath}`,
    publicDir: 'public',
    plugins,
    define: {
      // setting vue-i18-next
      // Suppress warning
      __VUE_I18N_LEGACY_API__: false,
      __VUE_I18N_FULL_INSTALL__: false,
      __INTLIFY_PROD_DEVTOOLS__: false,
    },
    server: {
      host: '0.0.0.0',
      port: 3088,
      open: false,
      cors: true,
      strictPort: false,
      https: false,
      proxy: {
        '/api': {
          target: PROXY_URL,
          changeOrigin: true,
          timeout: 6 * 60000,
          rewrite: (path) => path.replace(/^\/api/, ''), //路径重写
        },
      },
    },
    // alias 现在会被传递给 @rollup/plugin-alias 并不再需要开始/结尾处的斜线了。
    // 此行为目前是一个直接替换，所以 1.0 风格的目录别名需要删除其结尾处的斜线：
    resolve: {
      alias: [
        { find: '@', replacement: pathResolve('src') },
        { find: '@public', replacement: pathResolve('public') },
        // { find: '@e-hit/shared--modules', replacement: path.resolve('E:/work/basesys/basedocs/packages/modules') },
        // { find: '@e-hit/shared--utils', replacement: path.resolve('E:/work/basesys/basedocs/packages/utils') },
        // { find: '@e-hit/shared--installs', replacement: path.resolve('E:/work/basesys/basedocs/packages/installs') },
        // { find: '@e-hit/shared--plugins', replacement: path.resolve('E:/work/basesys/basedocs/packages/plugins') },
        // { find: '@e-hit/shared--stores', replacement: path.resolve('E:/work/basesys/basedocs/packages/stores') },

        // { find: '@e-hit/shared--modules', replacement: path.resolve('E:/work/Kezhuo/front/wos-e-hit/packages/modules') },
        // { find: '@e-hit/shared--utils', replacement: path.resolve('E:/work/Kezhuo/front/wos-e-hit/packages/utils') },
        // { find: '@e-hit/shared--stores', replacement: path.resolve('E:/work/Kezhuo/front/wos-e-hit/packages/stores') },
        // 解决警告You are running the esm-bundler build of vue-i18n. It is recommended to configure your bundler to explicitly replace feature flag globals with boolean literals to get proper tree-shaking in the final bundle.
        /*{
          find: 'vue-i18n',
          replacement: 'vue-i18n/dist/vue-i18n.cjs.js'
        }
        */
      ],
    },
    // 引入第三方的配置
    optimizeDeps: {
      include: [],
      exclude: [],
    },
    build: {
      target: 'esnext',
      outDir: buildPath || 'dist',
      assetsDir: 'static',
      // assetsInlineLimit: 5096,
      cssCodeSplit: true,
      // manifest: true,
      // Terser 相对较慢，但大多数情况下构建后的文件体积更小。ESbuild 最小化混淆更快但构建后的文件相对更大。
      minify: !isEnvProduction ? 'esbuild' : 'terser',
      // chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]',
        },
        manualChunks: function (id) {
          //静态资源分拆打包
          if (id.includes('node_modules')) {
            const parts = id.toString().split('node_modules/')[1]
            if (parts) {
              const chunk = parts.split('/')[0]
              return chunk || null
            }
          }
          return null
        },
        onwarn(warning, warn) {
          console.warn(`[rollup warning] ${warning.message}`)
        },
      },
      terserOptions: {
        compress: {
          // 生产环境去除console
          drop_console: false,
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler', // or "modern"
        },
      },
    },
  })
}
export default config
