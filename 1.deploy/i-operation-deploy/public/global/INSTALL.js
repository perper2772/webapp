function nameSpace(name, alias) {
  var arr = name.split('.')
  var parent = 'window'
  for (var i = 0; i < arr.length; i++) {
    var next = parent + '.' + arr[i]
    if (typeof eval(next) == 'undefined') {
      eval(next + '= {}')
      parent = next
    }
  }
  eval(alias + ' = ' + name)
}
//var vframe = window.NameSpace || {};
nameSpace('APP_GLOBAL')

const __ENV__ = 'PRO'

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  STATIC_PATH: './',
  SERVER_PATH: '/api/',
  STATIC_IP: 'http://localhost:3080',
  SERVER_IP: 'http://127.0.0.1:8181',
}

//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  STATIC_PATH: '/web/hit-internal-operation/static/',
  SERVER_PATH: '/api/',
  STATIC_IP: window.location.protocol + '//' + window.location.host,
  SERVER_IP: window.location.protocol + '//' + window.location.host,
}
//注册全局方法
APP_GLOBAL.FUNC = {}
//基础配置
APP_GLOBAL.CONFIG = {
  NEED_TOKEN: 'N',
  STATIC_PATH: APP_GLOBAL.ENV[__ENV__].STATIC_PATH,
  SERVER_PATH: APP_GLOBAL.ENV[__ENV__].SERVER_PATH,
  STATIC_URL: APP_GLOBAL.ENV[__ENV__].STATIC_IP + APP_GLOBAL.ENV[__ENV__].STATIC_PATH,
  SERVER_URL: APP_GLOBAL.ENV[__ENV__].SERVER_IP + APP_GLOBAL.ENV[__ENV__].SERVER_PATH,
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: APP_GLOBAL.ENV[__ENV__].STATIC_IP + APP_GLOBAL.ENV[__ENV__].STATIC_PATH + 'image/logo/kzdz.png',
  APP_NAME: '开发管理平台',
  APP_NAME_EN: 'Development management platform',
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [
  { fit: 'fill', url: APP_GLOBAL.ENV[__ENV__].STATIC_IP + APP_GLOBAL.ENV[__ENV__].STATIC_PATH + 'image/carousel/2.jpg' },
]

APP_GLOBAL.ICONS = [
  { type: 'el', label: 'Menu', value: 'Menu' },
  { type: 'element', label: 'Link', value: 'Link' },
  { type: 'el', label: 'Star', value: 'Star' },
  { type: 'el', label: 'Setting', value: 'Setting' },
  { type: 'el', label: 'Position', value: 'Position' },
  { type: 'el', label: 'User', value: 'User' },
  { type: 'el', label: 'Warning', value: 'Warning' },
  { type: 'el', label: 'More', value: 'More' },
  { type: 'el', label: 'Edit', value: 'Edit' },
  { type: 'el', label: 'Delete', value: 'Delete' },
  { type: 'el', label: 'Operation', value: 'Operation' },
  { type: 'el', label: 'InfoFilled', value: 'InfoFilled' },
  { type: 'el', label: 'WarningFilled', value: 'WarningFilled' },
  { type: 'el', label: 'HomeFilled', value: 'HomeFilled' },
  { type: 'el', label: 'Tools', value: 'Tools' },
  { type: 'el', label: 'UploadFilled', value: 'UploadFilled' },
  { type: 'el', label: 'Histogram', value: 'Histogram' },
  { type: 'el', label: 'Share', value: 'Share' },
  { type: 'el', label: 'Grid', value: 'Grid' },
  { type: 'el', label: 'Promotion', value: 'Promotion' },
  { type: 'el', label: 'FolderOpened', value: 'FolderOpened' },
  { type: 'el', label: 'Tickets', value: 'Tickets' },
  { type: 'el', label: 'FirstAidKit', value: 'FirstAidKit' },
  { type: 'el', label: 'Platform', value: 'Platform' },
  { type: 'el', label: 'BellFilled', value: 'BellFilled' },
  { type: 'el', label: 'Printer', value: 'Printer' },
  { type: 'el', label: 'Phone', value: 'Phone' },
  {
    type: 'image',
    value: 'avatar',
    value: APP_GLOBAL.ENV[__ENV__].STATIC_IP + APP_GLOBAL.ENV[__ENV__].STATIC_PATH + 'image/avatar/Avatar.jpg',
  }, //图片
]

//配置工作流菜单
APP_GLOBAL.WORK_FLOW = [
  {
    MENU_PID: '',
    MENU_ID: '1',
    MENU_CODE: '1',
    MENU_NAME: '系统管理',
    MENU_OPEN: 'TAB',
    MENU_ICON: 'el#Setting',
    MENU_KEEP: 'N',
    MENU_VIEW: {
      VIEW_UNIT: [],
    },
  },
  {
    MENU_PID: '1',
    MENU_ID: '2',
    MENU_CODE: '2',
    MENU_NAME: '组件管理',
    MENU_OPEN: 'TAB',
    MENU_ICON: 'el#Setting',
    MENU_KEEP: 'N',
    MENU_VIEW: {
      VIEW_UNIT: [
        {
          UNIT_I: '1',
          UNIT_PI: '',
          UNIT_LAYOUT: 'singlepanel',
          UNIT_W: '100%',
          UNIT_H: '100%',
          UNIT_X: '0',
          UNIT_Y: '0',
          APP_CODE: 'kernel--i-swiftdp',
          MOD_TYPE: 'vue',
          MOD_PATH: 'kernel/i-swiftdp/src/views/bundle/bundleMgr.vue',
        },
      ],
    },
  },
  {
    MENU_PID: '1',
    MENU_ID: '3',
    MENU_CODE: '3',
    MENU_NAME: '程序管理',
    MENU_OPEN: 'TAB',
    MENU_ICON: 'el#Setting',
    MENU_KEEP: 'N',
    MENU_VIEW: {
      VIEW_UNIT: [
        {
          UNIT_I: '1',
          UNIT_PI: '',
          UNIT_LAYOUT: 'singlepanel',
          UNIT_W: '100%',
          UNIT_H: '100%',
          UNIT_X: '0',
          UNIT_Y: '0',
          APP_CODE: 'kernel--i-swiftdp',
          MOD_TYPE: 'vue',
          MOD_PATH: 'kernel/i-swiftdp/src/views/process/procMgr.vue',
        },
      ],
    },
  },
  {
    MENU_PID: '1',
    MENU_ID: '4',
    MENU_CODE: '4',
    MENU_NAME: '程序测试',
    MENU_OPEN: 'TAB',
    MENU_ICON: 'el#Setting',
    MENU_KEEP: 'N',
    MENU_VIEW: {
      VIEW_UNIT: [
        {
          UNIT_I: '1',
          UNIT_PI: '',
          UNIT_LAYOUT: 'singlepanel',
          UNIT_W: '100%',
          UNIT_H: '100%',
          UNIT_X: '0',
          UNIT_Y: '0',
          APP_CODE: 'kernel--i-context',
          MOD_TYPE: 'vue',
          MOD_PATH: 'kernel/i-context/src/views/demo/executor.vue',
        },
      ],
    },
  },
]
