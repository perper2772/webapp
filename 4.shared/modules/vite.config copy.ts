import { defineConfig, normalizePath } from 'vite'
import vue from '@vitejs/plugin-vue'
import type { OutputOptions } from 'rollup'
import path from 'path'

// 用 normalizePath 解决 window 下的路径问题
const variablePath = normalizePath(path.resolve('./src/assets/scss/variables.scss'))

export default defineConfig({
  plugins: [vue()],
  // css 相关的配置
  css: {
    preprocessorOptions: {
      scss: {
        // additionalData 的内容会在每个 scss 文件的开头自动注入
        // additionalData: `"${variablePath}"`,
      },
    },
  },
  build: {
    lib: {
      entry: './index.ts', // 你的入口文件路径
      name: 'e-hit', // 你的库名称
      fileName: (format) => `e-hit.${format}.js`, // 打包后的文件名
      formats: ['es', 'umd', 'cjs'],
    },
    sourcemap: true, // 输出.map文件
    rollupOptions: {
      // 此处添加外部依赖项（如 Vue），以避免将其打包进你的库中
      external: ['vue'],
      //input: ["index.ts"],
      output: {
        globals: {
          vue: 'Vue',
        },
        dir: 'dist',
      },
    },
  },
})
