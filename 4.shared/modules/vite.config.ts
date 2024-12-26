import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import type { OutputOptions } from 'rollup'
export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    //打包文件目录
    outDir: 'lib',
    //压缩
    minify: true,
    //css分离
    cssCodeSplit: false,
    // rbga色值禁止转成十六进制
    lib: {
      entry: 'index.ts',
      formats: ['es', 'umd', 'cjs'],
      name: 'e-hit',
      fileName: (format) => `e-hit.${format}.js`,
    },
    rollupOptions: {
      // 排除打包的库
      external: ['vue', 'element-plus', '@element-plus/icons-vue', 'lodash', 'axios'],
      input: ['./index.ts'],
      output: {
        globals: {
          vue: 'Vue',
        },
      },
    },
  },
})
