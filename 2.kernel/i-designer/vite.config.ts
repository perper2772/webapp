import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    //打包文件目录
    outDir: 'dist',
    //压缩
    // minify: true,
    //css分离
    sourcemap: true,
    cssCodeSplit: false,
    // rbga色值禁止转成十六进制
    lib: {
      entry: './src/index.ts',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      // 排除打包的库
      external: [
        'vue',
        'element-plus',
        '@element-plus/icons-vue',
        'vuedraggable',
        '@e-hit/shared--utils',
        'lodash-es',
        'wangeditor',
        'lodash',
        'vue-prism-editor',
      ],
      // output: {
      //   globals: {
      //     vue: 'Vue',
      //     'element-plus': 'ElementPlus',
      //     '@element-plus/icons-vue': 'ElementPlusIconsVue',
      //     lodash: '_',
      //     'lodash-es': 'lodashEs',
      //     '@e-hit/shared--utils': 'SharedUtils',
      //   },
      // },
    },
  },
})
