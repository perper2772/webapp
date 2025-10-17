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
  BASE_URL: 'http://192.168.110.90:8181/api/',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: './image/logo/kzdz.png',
  APP_NAME: '医院信息管理系统',
  APP_NAME_EN: 'Hospital Information System',
  APP_NAME_ICON: './image/logo/from_title.png',
  AVATAR: './image/avatar/Avatar_02.gif',
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/carousel/login_bg_01.png' }]

APP_GLOBAL.APP_LOGIN_ICON = {
  userIcon: './image/icon/user.png',
  pwdIcon: './image/icon/pwd.png',
  roleIcon: './image/icon/role.png',
}

APP_GLOBAL.ICONS = [
  { type: 'image', value: 'avatar', value: './image/avatar/Avatar.jpg' }, //图片
]

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'basis--i-context': 'http://localhost:3080',
  'demo--i-test': 'http://localhost:3081',
  'i-hos-base': 'http://localhost:3098',
  'i-emr': 'http://localhost:3099',
  'i-hos-dts': 'http://localhost:3068', // 医生工作站
  'i-hos-nurse': 'http://localhost:3069', // 护士工作站
  'i-hos-pharmacy': 'http://localhost:3070', // 药房药库
  'i-hos-bill': 'http://localhost:3071', // 账单计费
  'i-hos-pay': 'http://localhost:3072', // 支付
  'i-hos-material': 'http://localhost:3074', // 材料
  'i-hos-report': 'http://localhost:3075', // 报表
  'i-hos-path': 'http://localhost:3076', // 临床路径
  'i-hos-peis': 'http://localhost:3077', // 体检
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'i-emr': 'http://192.168.110.90/cadev/',
  'i-hos-base': 'http://192.168.110.90/dev/webapp/i-hos-base/',
  'i-hos-dts': 'http://192.168.110.90/dev/webapp/i-hos-dts/',
  'i-hos-nurse': 'http://192.168.110.90/dev/webapp/i-hos-nurse/',
  'i-hos-pharmacy': 'http://192.168.110.90/dev/webapp/i-hos-pharmacy/',
  'i-hos-bill': 'http://192.168.110.90/dev/webapp/i-hos-bill/',
  'i-hos-pay': 'http://192.168.110.90/dev/webapp/i-hos-pay/',
  'i-hos-material': 'http://192.168.110.90/dev/webapp/i-hos-material/',
  'i-hos-report': 'http://192.168.110.90/dev/webapp/i-hos-report/',
  'i-hos-path': 'http://192.168.110.90/dev/webapp/i-hos-path/',
  'i-hos-peis': 'http://192.168.110.90/dev/webapp/i-hos-peis/',
}
//注册全局方法
APP_GLOBAL.FUNC = {}