import { defineConfig } from 'vitepress'

// import { demoblockPlugin, demoblockVitePlugin } from 'vitepress-theme-demoblock'
// import vueJsx from '@vitejs/plugin-vue-jsx'

import { mdPlugin } from './config/plugins'

export default defineConfig({
  title: 'svmp',
  description: '基于Element-plus基础组件封装使用',
  lang: 'cn-ZH',
  base: '/',
  lastUpdated: true,
  themeConfig: {
    logo: '/p.png',
    siteTitle: '基础文档',
    outline: 3,
    socialLinks: [{ icon: 'github', link: '/' }],
    nav: [
      {
        text: '主体框架',
        link: '/docs/system/',
      },
      // {
      //   text: '基础文档',
      //   link: '/docs/',
      // },
      {
        text: '开发规范',
        link: '/docs/guide/',
      },
      {
        text: '基础组件',
        link: '/components/',
      },
      {
        text: '动态表单',
        link: '/docs/designform/',
      },
      {
        text: '资源下载',
        link: '/docs/resources/',
      },
    ],
    sidebar: {
      '/components': [
        {
          text: '常用组件',
          items: [
            { text: '字典下拉组件', link: '/components/vselect/index.md' },
            { text: '下拉表格组件', link: '/components/combogrid/combogrid.md' },
            { text: '分区拖拽', link: '/components/splitpane/splitpane.md' },
            { text: '图标组件', link: '/components/vicon/index.md' },
            { text: '标题组件', link: '/components/vtitle/index.md' },
            { text: '字典选择器', link: '/components/vdictionary/index.md' },
            { text: '工具箱', link: '/components/box/index.md' },
            // { text: 'Button组件', link: '/components/TButton/base.md' },
          ],
        },
        {
          text: '复杂组件',
          items: [
            {
              text: '表单',
              link: '/components/vform/vform.md',
            },
            {
              text: '表格组件',
              link: '/components/Table/base.md',
            },
            {
              text: '弹框',
              link: '/components/vwindow/vwindow.md',
            },
            {
              text: '通用方法',
              link: '/components/utils/index.md',
            },
            {
              text: '动态表单',
              link: '/components/autoform/',
            },
          ],
        },
        {
          text: '示例',
          items: [
            { text: '页面增删改查', link: '/components/demo/index.md' },
            // { text: 'Button组件', link: '/components/TButton/base.md' },
          ],
        },
      ],
      // '/docs/': [
      //   { text: '兼容', link: '/docs/index.md' },
      //   { text: 'lodop 设计模式', link: '/docs/lodopdesign.md' },
      // ],
      '/docs/guide/': [
        {
          text: '规范',
          items: [
            { text: '代码规范', link: '/docs/guide/html/code.md' },
            { text: 'JS规范', link: '/docs/guide/html/js.md' },
          ],
        },
        {
          text: 'css规范',
          items: [
            { text: '代码规范', link: '/docs/guide/css/norm.md' },
            { text: 'SASS规范', link: '/docs/guide/css/sass.md' },
            { text: '移动端', link: '/docs/guide/css/webkit.md' },
            { text: '常见样式', link: '/docs/guide/css/query.md' },
          ],
        },
      ],
      '/docs/system/': [
        { text: '基础服务', link: '/docs/system/index.md' },
        { text: '系统配置', link: '/docs/system/sysconfig.md' },
        { text: '公共方法', link: '/docs/system/func.md' },
        { text: 'css样式', link: '/docs/system/css.md' },
        { text: '子、主应用交互', link: '/docs/system/communicate.md' },
      ],
      '/docs/designform/': [
        {
          text: '表单基本设计',
          link: '/docs/designform/',
        },
        {
          text: 'electron 设计',
          link: '/docs/designform/electron',
        },
        {
          text: '打印插件',
          link: '/docs/designform/printd',
        },
      ],
    },
  },
  markdown: {
    headers: {
      level: [0, 0],
    },
    // light: #f9fafb, dark: --vp-code-block-bg
    theme: { light: 'github-light', dark: 'github-dark' },
    config: (md) => mdPlugin(md),
  },

  // markdown: {
  //   theme: { light: 'github-light', dark: 'github-dark' },

  //   config: (md) => {
  //     md.use(demoblockPlugin, {
  //       customClass: 'demoblock-custom',
  //     })
  //   },
  // },

  vite: {
    // plugins: [demoblockVitePlugin(), vueJsx()],
    // resolve: {
    //   alias: {
    //     '@alias': path.resolve(__dirname, '../'),
    //   },
    // },
  },
})
