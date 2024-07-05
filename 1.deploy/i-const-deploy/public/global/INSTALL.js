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

//基础配置
APP_GLOBAL.CONFIG = {
  NEED_TOKEN: 'N',
  BASE_URL: 'http://127.0.0.1:8020/vframe',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: '/image/logo/kzdz.png',
  APP_NAME: '医院信息管理系统',
  APP_NAME_EN: 'Hospital Information System'
}
//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: '../image/carousel/1.png' }]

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
  { type: 'image', value: 'avatar', value: '/image/avatar/Avatar.jpg' } //图片
]

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'basis--i-context': 'http://localhost:3080',
  'demo--i-test': 'http://localhost:3081'
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'basis--i-context': 'http://localhost:4004',
  'demo--i-test': 'http://localhost:4005'
}
//注册全局方法
APP_GLOBAL.FUNC = {}
